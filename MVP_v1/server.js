const http = require("http");
const { createRuntimeConfig } = require("./server/config/runtime-config");
const { createAiController } = require("./server/controllers/ai-controller");
const { createCreditController } = require("./server/controllers/credit-controller");
const { createHealthController } = require("./server/controllers/health-controller");
const { createGeminiProvider } = require("./server/providers/gemini-provider");
const { createApiRouter } = require("./server/routes/api-routes");
const { createAiService } = require("./server/services/ai-service");
const { createCreditBucketResolver } = require("./server/services/credit-bucket-resolver");
const { createCreditService } = require("./server/services/credit-service");
const { isAllowedOrigin, setCorsHeaders } = require("./server/middleware/cors");
const { createReadJsonBody, endNoContent, logLocalApiError, sendJson } = require("./server/utils/http");
const { createStaticServer } = require("./server/utils/static-server");
const { createAiValidation } = require("./server/validation/ai-validation");

const config = createRuntimeConfig(__dirname);
const readJsonBody = createReadJsonBody(config.maxBodyBytes);
const aiProvider = createGeminiProvider({
  getApiKey: config.getGeminiKey,
  model: config.model
});
const creditBucketResolver = createCreditBucketResolver(config.creditPolicy);
const creditService = createCreditService(config.creditPolicy);
const aiService = createAiService({ aiProvider, creditService });
const aiValidation = createAiValidation();
const aiController = createAiController({ aiService, aiValidation, creditBucketResolver, readJsonBody, sendJson });
const creditController = createCreditController({ creditService, creditBucketResolver, sendJson });
const healthController = createHealthController({ config, aiProvider, sendJson });
const routeApi = createApiRouter({ healthController, creditController, aiController, sendJson });
const serveStatic = createStaticServer({
  root: config.root,
  designSystemRoot: config.designSystemRoot,
  sendJson
});

const server = http.createServer(async (req, res) => {
  try {
    if (!isAllowedOrigin(req.headers.origin)) {
      return sendJson(res, 403, { error: { code: "origin_not_allowed", message: "Only localhost origins can call this local AI proxy." } });
    }
    setCorsHeaders(req, res, [config.creditPolicy.bucketHeader]);
    if (req.method === "OPTIONS") return endNoContent(res);

    const url = new URL(req.url, `http://${config.host}:${config.port}`);
    if (await routeApi(req, res, url)) return;
    return serveStatic(url.pathname, res);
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
});

server.listen(config.port, config.host, () => {
  console.log(`Persoracle MVP v1 running at http://${config.host}:${config.port}`);
  console.log(`Gemini model: ${config.model}`);
  console.log(`Gemini key loaded: ${config.getGeminiKey() ? "yes" : "no"}`);
});
