import { describe, expect, it } from "vitest";

describe("Lark credentials validation", () => {
  it("should obtain a tenant_access_token with configured credentials", async () => {
    const appId = process.env.LARK_APP_ID;
    const appSecret = process.env.LARK_APP_SECRET;

    expect(appId).toBeTruthy();
    expect(appSecret).toBeTruthy();

    const res = await fetch("https://open.larksuite.com/open-apis/auth/v3/tenant_access_token/internal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ app_id: appId, app_secret: appSecret }),
    });

    const data = await res.json();
    expect(res.ok).toBe(true);
    expect(data.code).toBe(0);
    expect(data.tenant_access_token).toBeTruthy();
    expect(typeof data.tenant_access_token).toBe("string");
  });

  it("should have LARK_WENKE_APP_TOKEN and LARK_RIKE_APP_TOKEN configured", () => {
    expect(process.env.LARK_WENKE_APP_TOKEN).toBeTruthy();
    expect(process.env.LARK_WENKE_TABLE_ID).toBeTruthy();
    expect(process.env.LARK_RIKE_APP_TOKEN).toBeTruthy();
    expect(process.env.LARK_RIKE_TABLE_ID).toBeTruthy();
  });
});
