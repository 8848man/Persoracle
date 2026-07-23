function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    return parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost";
  } catch {
    return false;
  }
}

function setCorsHeaders(req, res, extraAllowedHeaders = []) {
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  const allowedHeaders = ["Content-Type", ...extraAllowedHeaders]
    .map((value) => String(value || "").trim())
    .filter(Boolean);
  res.setHeader("Access-Control-Allow-Headers", [...new Set(allowedHeaders)].join(", "));
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
}

module.exports = {
  isAllowedOrigin,
  setCorsHeaders
};
