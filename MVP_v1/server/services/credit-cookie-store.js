const crypto = require("crypto");
const { appendSetCookieHeader, isSecureRequest, parseCookieHeader, serializeCookie } = require("../utils/cookies");

const DEFAULT_COOKIE_NAME = "persoracle-credit-state";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

function createCreditCookieStore({ cookieName = DEFAULT_COOKIE_NAME, getCookieSecret } = {}) {
  const normalizedCookieName = normalizeCookieName(cookieName) || DEFAULT_COOKIE_NAME;

  function read(req) {
    const secret = resolveSecret(getCookieSecret);
    if (!secret) return null;
    const cookies = parseCookieHeader(req && req.headers ? req.headers.cookie : "");
    const rawCookie = cookies[normalizedCookieName];
    if (!rawCookie) return null;
    return decodeSignedPayload(rawCookie, secret);
  }

  function write(req, res, context) {
    const secret = resolveSecret(getCookieSecret);
    if (!secret || !res || !context) return;
    const cookieValue = encodeSignedPayload({
      bucketId: context.bucketId,
      bucketState: sanitizeBucketState(context.bucketState)
    }, secret);
    appendSetCookieHeader(res, serializeCookie(normalizedCookieName, cookieValue, {
      httpOnly: true,
      maxAge: COOKIE_MAX_AGE_SECONDS,
      path: "/",
      sameSite: "Lax",
      secure: isSecureRequest(req)
    }));
  }

  return {
    read,
    write,
    getCookieName: () => normalizedCookieName
  };
}

function encodeSignedPayload(payload, secret) {
  const json = JSON.stringify(payload);
  const encodedPayload = Buffer.from(json, "utf8").toString("base64url");
  const signature = sign(encodedPayload, secret);
  return `v1.${encodedPayload}.${signature}`;
}

function decodeSignedPayload(rawValue, secret) {
  const parts = String(rawValue || "").split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return null;
  const encodedPayload = parts[1];
  const signature = parts[2];
  const expectedSignature = sign(encodedPayload, secret);
  if (!timingSafeEquals(signature, expectedSignature)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    if (!parsed || typeof parsed !== "object") return null;
    return {
      bucketId: parsed.bucketId,
      bucketState: parsed.bucketState
    };
  } catch {
    return null;
  }
}

function sign(value, secret) {
  return crypto.createHmac("sha256", String(secret || "")).update(String(value || "")).digest("base64url");
}

function timingSafeEquals(left, right) {
  const leftBuffer = Buffer.from(String(left || ""), "utf8");
  const rightBuffer = Buffer.from(String(right || ""), "utf8");
  if (leftBuffer.length !== rightBuffer.length) return false;
  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function sanitizeBucketState(bucketState) {
  return {
    remainingCredits: Number.isFinite(Number(bucketState && bucketState.remainingCredits))
      ? Math.max(0, Math.round(Number(bucketState.remainingCredits)))
      : 0,
    lastRefillDate: typeof (bucketState && bucketState.lastRefillDate) === "string"
      ? bucketState.lastRefillDate
      : "",
    updatedAt: typeof (bucketState && bucketState.updatedAt) === "string"
      ? bucketState.updatedAt
      : ""
  };
}

function normalizeCookieName(value) {
  const normalized = String(value || "").trim();
  return /^[A-Za-z0-9._-]+$/.test(normalized) ? normalized : "";
}

function resolveSecret(getCookieSecret) {
  const secret = typeof getCookieSecret === "function" ? getCookieSecret() : "";
  return String(secret || "").trim();
}

module.exports = {
  createCreditCookieStore
};
