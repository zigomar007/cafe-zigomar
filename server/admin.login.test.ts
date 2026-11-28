import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createAdminContext() {
  const cookies: Array<{ name: string; value: string; options: Record<string, unknown> }> = [];
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      cookie: (name: string, value: string, options: Record<string, unknown>) => {
        cookies.push({ name, value, options });
      },
    } as TrpcContext["res"],
  };

  return { ctx, cookies };
}

describe("admin.login", () => {
  it("accepts the configured server secret and creates an HttpOnly session cookie", async () => {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) throw new Error("ADMIN_PASSWORD is not configured for this test");

    const { ctx, cookies } = createAdminContext();
    const result = await appRouter.createCaller(ctx).admin.login({ password });

    expect(result).toEqual({ success: true });
    expect(cookies).toHaveLength(1);
    expect(cookies[0]?.name).toBe("zigomar_admin_session");
    expect(cookies[0]?.options).toMatchObject({
      httpOnly: true,
      maxAge: 8 * 60 * 60 * 1000,
      secure: true,
    });
  });
});
