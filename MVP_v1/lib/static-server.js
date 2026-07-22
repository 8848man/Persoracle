const fs = require("fs");
const path = require("path");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8"
};

function createStaticServer({ root, designSystemRoot, sendJson }) {
  return function serveStatic(pathname, res) {
    const cleanPath = decodeURIComponent(pathname.split("?")[0]);
    if (cleanPath.startsWith("/design-system-samples/")) {
      return serveFromRoot(
        designSystemRoot,
        cleanPath.replace(/^\/design-system-samples\/?/, ""),
        res,
        sendJson
      );
    }
    const relativePath = cleanPath === "/" ? "index.html" : cleanPath.replace(/^\/+/, "");
    return serveFromRoot(root, relativePath, res, sendJson);
  };
}

function serveFromRoot(staticRoot, relativePath, res, sendJson) {
  const resolvedRoot = path.resolve(staticRoot);
  const resolved = path.resolve(resolvedRoot, relativePath);
  if (!resolved.startsWith(`${resolvedRoot}${path.sep}`) && resolved !== resolvedRoot) {
    return sendJson(res, 403, { error: { code: "forbidden", message: "Forbidden path." } });
  }
  const filePath = fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()
    ? path.join(resolved, "index.html")
    : resolved;
  if (!fs.existsSync(filePath)) {
    return sendJson(res, 404, { error: { code: "not_found", message: "File not found." } });
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    "Cache-Control": "no-store"
  });
  fs.createReadStream(filePath).pipe(res);
}

module.exports = {
  createStaticServer
};
