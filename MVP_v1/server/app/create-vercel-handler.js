const { createRequestHandler } = require("./create-request-handler");
const { createServerContext } = require("./create-server-context");

function createVercelHandler(root) {
  const handleRequest = createRequestHandler(createServerContext(root), { serveStatic: false });
  return function handleVercelRequest(req, res) {
    req.url = normalizeVercelRequestUrl(req.url);
    return handleRequest(req, res);
  };
}

function normalizeVercelRequestUrl(inputUrl) {
  const url = new URL(inputUrl || "/", "http://vercel.local");
  const routedApiPath = url.searchParams.get("__vercel_api_path");
  if (!routedApiPath) return inputUrl;

  url.searchParams.delete("__vercel_api_path");
  const normalizedPath = String(routedApiPath)
    .split("/")
    .map((segment) => segment.trim())
    .filter(Boolean)
    .join("/");

  url.pathname = normalizedPath ? `/api/${normalizedPath}` : "/api";
  const search = url.searchParams.toString();
  return search ? `${url.pathname}?${search}` : url.pathname;
}

module.exports = {
  createVercelHandler,
  normalizeVercelRequestUrl
};
