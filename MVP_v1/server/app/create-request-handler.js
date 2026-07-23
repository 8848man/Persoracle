function createRequestHandler(context, options = {}) {
  const {
    config,
    corsPolicy,
    routeApi,
    serveStatic,
    sendJson,
    endNoContent,
    logLocalApiError,
    isAllowedOrigin,
    setCorsHeaders
  } = context;
  const staticFallback = typeof options.serveStatic === "function"
    ? options.serveStatic
    : (options.serveStatic === false ? null : serveStatic);

  return async function handleRequest(req, res) {
    try {
      const origin = req.headers.origin;
      if (!isAllowedOrigin(origin, req, corsPolicy)) {
        return sendJson(res, 403, { error: { code: "origin_not_allowed", message: "Only allowed browser origins can call this AI proxy." } });
      }
      setCorsHeaders(req, res, [config.creditPolicy.bucketHeader], corsPolicy);
      if (req.method === "OPTIONS") return endNoContent(res);

      const url = new URL(req.url, resolveBaseUrl(req, config));
      if (await routeApi(req, res, url)) return;
      if (staticFallback) return staticFallback(url.pathname, res);
      return sendJson(res, 404, { error: { code: "not_found", message: "Unknown API path." } });
    } catch (error) {
      const status = error.statusCode || 500;
      logLocalApiError(error);
      return sendJson(res, status, {
        error: {
          code: error.code || "local_ai_error",
          message: error.safeMessage || "Local AI request failed.",
          providerStatus: error.providerStatus || null,
          providerMessage: error.providerMessage || null,
          ...(error.credits ? { credits: error.credits } : {})
        }
      });
    }
  };
}

function resolveBaseUrl(req, config) {
  const proto = readForwardedValue(req.headers["x-forwarded-proto"]) || "http";
  const host = readForwardedValue(req.headers["x-forwarded-host"]) || req.headers.host || `${config.host}:${config.port}`;
  return `${proto}://${host}`;
}

function readForwardedValue(value) {
  if (Array.isArray(value)) return readForwardedValue(value[0]);
  return String(value || "").split(",")[0].trim();
}

module.exports = {
  createRequestHandler
};
