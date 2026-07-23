function parseCookieHeader(headerValue) {
  return String(headerValue || "")
    .split(";")
    .map((segment) => segment.trim())
    .filter(Boolean)
    .reduce((cookies, segment) => {
      const separatorIndex = segment.indexOf("=");
      if (separatorIndex <= 0) return cookies;
      const name = segment.slice(0, separatorIndex).trim();
      const value = segment.slice(separatorIndex + 1).trim();
      cookies[name] = safeDecodeCookieValue(value);
      return cookies;
    }, {});
}

function serializeCookie(name, value, options = {}) {
  const attributes = [`${name}=${encodeURIComponent(String(value || ""))}`];
  if (Number.isFinite(Number(options.maxAge))) attributes.push(`Max-Age=${Math.max(0, Math.round(Number(options.maxAge)))}`);
  if (options.path) attributes.push(`Path=${options.path}`);
  if (options.httpOnly) attributes.push("HttpOnly");
  if (options.sameSite) attributes.push(`SameSite=${options.sameSite}`);
  if (options.secure) attributes.push("Secure");
  return attributes.join("; ");
}

function appendSetCookieHeader(res, cookieValue) {
  const existing = res.getHeader("Set-Cookie");
  if (!existing) {
    res.setHeader("Set-Cookie", cookieValue);
    return;
  }
  if (Array.isArray(existing)) {
    res.setHeader("Set-Cookie", existing.concat(cookieValue));
    return;
  }
  res.setHeader("Set-Cookie", [existing, cookieValue]);
}

function isSecureRequest(req) {
  const forwardedProto = readForwardedValue(req && req.headers ? req.headers["x-forwarded-proto"] : "");
  if (forwardedProto) return forwardedProto === "https";
  return Boolean(req && req.socket && req.socket.encrypted);
}

function readForwardedValue(value) {
  if (Array.isArray(value)) return readForwardedValue(value[0]);
  return String(value || "").split(",")[0].trim().toLowerCase();
}

function safeDecodeCookieValue(value) {
  try {
    return decodeURIComponent(String(value || ""));
  } catch {
    return String(value || "");
  }
}

module.exports = {
  parseCookieHeader,
  serializeCookie,
  appendSetCookieHeader,
  isSecureRequest
};
