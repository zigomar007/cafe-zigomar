import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { parse as parseCookie } from "cookie";
import type { Request, Response } from "express";
import { ENV } from "./_core/env";
import { getSessionCookieOptions } from "./_core/cookies";

export const ADMIN_SESSION_COOKIE = "zigomar_admin_session";
const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 8;

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

function sessionToken() {
  const signingSecret = ENV.cookieSecret || ENV.adminPassword;
  return createHmac("sha256", signingSecret)
    .update("radio-zigomar-admin-session")
    .digest("hex");
}

export function isAdminPasswordValid(password: string) {
  if (!ENV.adminPassword || !ENV.cookieSecret) return false;
  return timingSafeEqual(digest(password), digest(ENV.adminPassword));
}

export function hasAdminSession(req: Request) {
  if (!ENV.cookieSecret) return false;
  const cookies = parseCookie(req.headers.cookie ?? "");
  const provided = cookies[ADMIN_SESSION_COOKIE];
  if (!provided) return false;

  const expected = sessionToken();
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);
  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  );
}

export function setAdminSession(res: Response, req: Request) {
  res.cookie(ADMIN_SESSION_COOKIE, sessionToken(), {
    ...getSessionCookieOptions(req),
    maxAge: ADMIN_SESSION_TTL_SECONDS * 1000,
  });
}

export function clearAdminSession(res: Response, req: Request) {
  res.clearCookie(ADMIN_SESSION_COOKIE, getSessionCookieOptions(req));
}
