function createCorsPolicy(input = {}) {
  return {
    allowSameHost: input.allowSameHost !== false,
    allowedOrigins: normalizeOriginList(input.allowedOrigins),
    allowedOriginHosts: normalizeHostList(input.allowedOriginHosts)
  };
}

function isAllowedOrigin(origin, req = null, corsPolicy = createCorsPolicy()) {
  if (!origin) return true;
  try {
    const parsedOrigin = new URL(origin);
    if (isLocalhostHost(parsedOrigin.hostname)) return true;

    const normalizedOrigin = normalizeOrigin(origin);
    if (normalizedOrigin && corsPolicy.allowedOrigins.includes(normalizedOrigin)) return true;
    if (corsPolicy.allowedOriginHosts.includes(parsedOrigin.hostname.toLowerCase())) return true;

    if (!corsPolicy.allowSameHost) return false;
    const requestHost = normalizeHost(readRequestHost(req));
    return Boolean(requestHost) && parsedOrigin.host.toLowerCase() === requestHost;
  } catch {
    return false;
  }
}

function setCorsHeaders(req, res, extraAllowedHeaders = [], corsPolicy = createCorsPolicy()) {
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin, req, corsPolicy)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  const allowedHeaders = ["Content-Type", ...extraAllowedHeaders]
    .map((value) => String(value || "").trim())
    .filter(Boolean);
  res.setHeader("Access-Control-Allow-Headers", [...new Set(allowedHeaders)].join(", "));
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
}

function readRequestHost(req) {
  if (!req || !req.headers) return "";
  return req.headers["x-forwarded-host"] || req.headers.host || "";
}

function normalizeOrigin(value) {
  try {
    const parsed = new URL(String(value || ""));
    return parsed.origin.toLowerCase();
  } catch {
    return "";
  }
}

function normalizeHost(value) {
  if (Array.isArray(value)) return normalizeHost(value[0]);
  return String(value || "").split(",")[0].trim().toLowerCase();
}

function normalizeOriginList(values) {
  return toArray(values)
    .map(normalizeOrigin)
    .filter(Boolean);
}

function normalizeHostList(values) {
  return toArray(values)
    .map((value) => String(value || "").trim().toLowerCase())
    .filter(Boolean);
}

function toArray(values) {
  return Array.isArray(values) ? values : [values];
}

function isLocalhostHost(hostname) {
  const normalized = String(hostname || "").toLowerCase();
  return normalized === "127.0.0.1" || normalized === "localhost";
}

module.exports = {
  createCorsPolicy,
  isAllowedOrigin,
  setCorsHeaders
};
