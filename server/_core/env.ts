export const ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
  demoAuthEnabled: process.env.DEMO_AUTH_ENABLED === "1",
  // Lark / 飞书 应用凭证
  larkAppId: process.env.LARK_APP_ID ?? "",
  larkAppSecret: process.env.LARK_APP_SECRET ?? "",
  larkWenkeAppToken: process.env.LARK_WENKE_APP_TOKEN ?? "",
  larkWenkeTableId: process.env.LARK_WENKE_TABLE_ID ?? "",
  larkRikeAppToken: process.env.LARK_RIKE_APP_TOKEN ?? "",
  larkRikeTableId: process.env.LARK_RIKE_TABLE_ID ?? "",
};
