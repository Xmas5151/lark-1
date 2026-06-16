export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Generate login URL at runtime. The server creates and validates the OAuth state,
// keeps the WeChat AppSecret private, then redirects the browser to WeChat QR login.
export const getLoginUrl = (redirectTo?: string) => {
  if (typeof window === "undefined") {
    const suffix = redirectTo ? `?redirect=${encodeURIComponent(redirectTo)}` : "";
    return `/api/auth/wechat/login${suffix}`;
  }

  const redirect = redirectTo ?? `${window.location.pathname}${window.location.search}`;
  const url = new URL("/api/auth/wechat/login", window.location.origin);
  url.searchParams.set("redirect", redirect || "/");
  return url.toString();
};

export const getDemoLoginUrl = (redirectTo?: string) => {
  if (typeof window === "undefined") {
    const suffix = redirectTo ? `?redirect=${encodeURIComponent(redirectTo)}` : "";
    return `/api/auth/demo-login${suffix}`;
  }

  const redirect = redirectTo ?? `${window.location.pathname}${window.location.search}`;
  const url = new URL("/api/auth/demo-login", window.location.origin);
  url.searchParams.set("redirect", redirect || "/");
  return url.toString();
};
