import { AXIOS_TIMEOUT_MS, COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import axios from "axios";
import { parse as parseCookieHeader } from "cookie";
import { randomBytes } from "crypto";
import type { Express, Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { ENV } from "./env";
import { sdk } from "./sdk";

const WECHAT_OAUTH_STATE_COOKIE = "wechat_oauth_state";
const TEN_MINUTES_MS = 10 * 60 * 1000;
const WECHAT_QRCONNECT_URL = "https://open.weixin.qq.com/connect/qrconnect";
const WECHAT_ACCESS_TOKEN_URL = "https://api.weixin.qq.com/sns/oauth2/access_token";
const WECHAT_USERINFO_URL = "https://api.weixin.qq.com/sns/userinfo";

type WechatError = {
  errcode?: number;
  errmsg?: string;
};

type WechatAccessTokenResponse = WechatError & {
  access_token?: string;
  expires_in?: number;
  refresh_token?: string;
  openid?: string;
  scope?: string;
  unionid?: string;
};

type WechatUserInfoResponse = WechatError & {
  openid?: string;
  nickname?: string;
  sex?: number;
  province?: string;
  city?: string;
  country?: string;
  headimgurl?: string;
  privilege?: string[];
  unionid?: string;
};

function getQueryParam(req: Request, key: string): string | undefined {
  const value = req.query[key];
  return typeof value === "string" ? value : undefined;
}

function readCookie(req: Request, name: string): string | undefined {
  const cookies = parseCookieHeader(req.headers.cookie ?? "");
  return cookies[name];
}

function encodeStateCookie(payload: { state: string; redirectPath: string }) {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

function decodeStateCookie(value: string | undefined) {
  if (!value) return null;
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
    if (typeof parsed?.state !== "string" || typeof parsed?.redirectPath !== "string") {
      return null;
    }
    return parsed as { state: string; redirectPath: string };
  } catch {
    return null;
  }
}

function normalizeRedirectPath(raw: string | undefined) {
  if (!raw) return "/";
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    value = raw;
  }
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return "/";
  }
  return value;
}

function assertWechatConfig() {
  const missing: string[] = [];
  if (!ENV.wechatOpenAppId) missing.push("WECHAT_OPEN_APP_ID");
  if (!ENV.wechatOpenAppSecret) missing.push("WECHAT_OPEN_APP_SECRET");
  if (!ENV.wechatOpenRedirectUri) missing.push("WECHAT_OPEN_REDIRECT_URI");
  if (!ENV.cookieSecret) missing.push("JWT_SECRET");
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}

function buildWechatAuthorizeUrl(state: string) {
  const params = new URLSearchParams({
    appid: ENV.wechatOpenAppId,
    redirect_uri: ENV.wechatOpenRedirectUri,
    response_type: "code",
    scope: "snsapi_login",
    state,
  });
  return `${WECHAT_QRCONNECT_URL}?${params.toString()}#wechat_redirect`;
}

function getWechatErrorMessage(data: WechatError) {
  if (!data.errcode) return null;
  return `WeChat API error ${data.errcode}: ${data.errmsg ?? "unknown error"}`;
}

async function exchangeWechatCodeForToken(code: string) {
  const { data } = await axios.get<WechatAccessTokenResponse>(WECHAT_ACCESS_TOKEN_URL, {
    params: {
      appid: ENV.wechatOpenAppId,
      secret: ENV.wechatOpenAppSecret,
      code,
      grant_type: "authorization_code",
    },
    timeout: AXIOS_TIMEOUT_MS,
  });

  const errorMessage = getWechatErrorMessage(data);
  if (errorMessage) throw new Error(errorMessage);
  if (!data.access_token || !data.openid) {
    throw new Error("WeChat access_token or openid missing from token response");
  }
  return data;
}

async function fetchWechatUserInfo(accessToken: string, openid: string) {
  const { data } = await axios.get<WechatUserInfoResponse>(WECHAT_USERINFO_URL, {
    params: {
      access_token: accessToken,
      openid,
      lang: "zh_CN",
    },
    timeout: AXIOS_TIMEOUT_MS,
  });

  const errorMessage = getWechatErrorMessage(data);
  if (errorMessage) throw new Error(errorMessage);
  return data;
}

function buildStoredOpenId(token: WechatAccessTokenResponse, userInfo: WechatUserInfoResponse | null) {
  const externalId = userInfo?.unionid || token.unionid || token.openid;
  if (!externalId) throw new Error("WeChat openid/unionid missing");
  return `wechat_open:${externalId}`;
}

export function registerOAuthRoutes(app: Express) {

  app.get("/api/auth/demo-status", (_req: Request, res: Response) => {
    res.json({ enabled: ENV.demoAuthEnabled });
  });

  app.get("/api/auth/demo-login", async (req: Request, res: Response) => {
    if (!ENV.demoAuthEnabled) {
      res.status(404).json({ error: "Demo login is disabled" });
      return;
    }

    try {
      if (!ENV.cookieSecret) {
        throw new Error("JWT_SECRET is required for demo login");
      }
      const redirectPath = normalizeRedirectPath(getQueryParam(req, "redirect"));
      const demoOpenId = "demo:student-local";
      const demoName = "演示学员";
      const now = new Date();
      await db.upsertUser({
        openId: demoOpenId,
        name: demoName,
        chineseName: demoName,
        subject: "liberal_arts",
        profileCompleted: 1,
        crmVerified: 1,
        profileCompletedAt: now,
        crmCheckedAt: now,
        loginMethod: "demo",
        role: "user",
        lastSignedIn: now,
      });
      const sessionToken = await sdk.createSessionToken(demoOpenId, {
        name: demoName,
        expiresInMs: ONE_YEAR_MS,
      });
      res.cookie(COOKIE_NAME, sessionToken, { ...getSessionCookieOptions(req), maxAge: ONE_YEAR_MS });
      res.redirect(302, redirectPath || "/");
    } catch (error) {
      console.error("[Demo Auth] Failed to create demo session", error);
      res.status(500).json({ error: "Demo login failed" });
    }
  });

  app.get("/api/auth/wechat/login", (req: Request, res: Response) => {
    try {
      assertWechatConfig();
      const state = randomBytes(18).toString("base64url");
      const redirectPath = normalizeRedirectPath(getQueryParam(req, "redirect"));
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(WECHAT_OAUTH_STATE_COOKIE, encodeStateCookie({ state, redirectPath }), {
        ...cookieOptions,
        maxAge: TEN_MINUTES_MS,
      });
      res.redirect(302, buildWechatAuthorizeUrl(state));
    } catch (error) {
      console.error("[WeChat OAuth] Failed to start login", error);
      res.status(500).json({ error: "WeChat login is not configured correctly" });
    }
  });

  app.get("/api/auth/wechat/callback", async (req: Request, res: Response) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");
    const savedState = decodeStateCookie(readCookie(req, WECHAT_OAUTH_STATE_COOKIE));
    const cookieOptions = getSessionCookieOptions(req);
    res.clearCookie(WECHAT_OAUTH_STATE_COOKIE, cookieOptions);

    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }
    if (!savedState || savedState.state !== state) {
      res.status(400).json({ error: "invalid OAuth state" });
      return;
    }

    try {
      assertWechatConfig();
      const tokenResponse = await exchangeWechatCodeForToken(code);
      let userInfo: WechatUserInfoResponse | null = null;
      try {
        userInfo = await fetchWechatUserInfo(tokenResponse.access_token!, tokenResponse.openid!);
      } catch (error) {
        console.warn("[WeChat OAuth] Failed to fetch user info; continuing with openid", error);
      }

      const storedOpenId = buildStoredOpenId(tokenResponse, userInfo);
      const displayName = userInfo?.nickname || `微信用户${tokenResponse.openid!.slice(-6)}`;

      await db.upsertUser({
        openId: storedOpenId,
        name: displayName,
        email: null,
        loginMethod: "wechat_open",
        lastSignedIn: new Date(),
      });

      const sessionToken = await sdk.createSessionToken(storedOpenId, {
        name: displayName,
        expiresInMs: ONE_YEAR_MS,
      });

      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      res.redirect(302, savedState.redirectPath || "/");
    } catch (error) {
      console.error("[WeChat OAuth] Callback failed", error);
      res.status(500).json({ error: "WeChat OAuth callback failed" });
    }
  });

  app.get("/api/oauth/callback", (_req: Request, res: Response) => {
    res.redirect(302, "/api/auth/wechat/login");
  });
}
