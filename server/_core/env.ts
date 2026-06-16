export const ENV = {
  appId: process.env.VITE_APP_ID ?? process.env.WECHAT_OPEN_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
  wechatOpenAppId: process.env.WECHAT_OPEN_APP_ID ?? "",
  wechatOpenAppSecret: process.env.WECHAT_OPEN_APP_SECRET ?? "",
  wechatOpenRedirectUri:
    process.env.WECHAT_OPEN_REDIRECT_URI ??
    "https://gos.qichengshu.com/api/auth/wechat/callback",
  demoAuthEnabled: process.env.DEMO_AUTH_ENABLED === "1",
};
