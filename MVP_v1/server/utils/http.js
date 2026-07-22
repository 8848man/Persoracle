function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function endNoContent(res) {
  res.statusCode = 204;
  res.end();
}

function logLocalApiError(error) {
  const parts = [
    `[local-ai] ${error.code || "local_ai_error"}`,
    error.safeMessage || error.message || "Local AI request failed."
  ];
  if (error.providerStatus) parts.push(`providerStatus=${error.providerStatus}`);
  if (error.providerMessage) parts.push(`providerMessage=${error.providerMessage}`);
  console.warn(parts.join(" | "));
}

function createReadJsonBody(maxBodyBytes) {
  return function readJsonBody(req) {
    return new Promise((resolve, reject) => {
      let size = 0;
      const chunks = [];
      req.on("data", (chunk) => {
        size += chunk.length;
        if (size > maxBodyBytes) {
          const error = new Error("Request body is too large.");
          error.statusCode = 413;
          error.code = "body_too_large";
          error.safeMessage = "Request body is too large.";
          req.destroy(error);
          return;
        }
        chunks.push(chunk);
      });
      req.on("end", () => {
        try {
          const raw = Buffer.concat(chunks).toString("utf8") || "{}";
          resolve(JSON.parse(raw));
        } catch {
          const error = new Error("Invalid JSON.");
          error.statusCode = 400;
          error.code = "invalid_json";
          error.safeMessage = "Invalid JSON body.";
          reject(error);
        }
      });
      req.on("error", reject);
    });
  };
}

module.exports = {
  sendJson,
  endNoContent,
  logLocalApiError,
  createReadJsonBody
};
