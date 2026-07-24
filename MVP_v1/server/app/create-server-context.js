const { createRuntimeConfig } = require("../config/runtime-config");
const { createAiController } = require("../controllers/ai-controller");
const { createCreditController } = require("../controllers/credit-controller");
const { createHealthController } = require("../controllers/health-controller");
const { createCorsPolicy, isAllowedOrigin, setCorsHeaders } = require("../middleware/cors");
const { createGeminiProvider } = require("../providers/gemini-provider");
const { createApiRouter } = require("../routes/api-routes");
const { createAiService } = require("../services/ai-service");
const { createCreditBucketResolver } = require("../services/credit-bucket-resolver");
const { createCreditCookieStore } = require("../services/credit-cookie-store");
const { createCreditSessionService } = require("../services/credit-session-service");
const { createCreditService } = require("../services/credit-service");
const { createAiValidation } = require("../validation/ai-validation");
const { createReadJsonBody, endNoContent, logLocalApiError, sendJson } = require("../utils/http");
const { createStaticServer } = require("../utils/static-server");

function createServerContext(root) {
  const config = createRuntimeConfig(root);
  const readJsonBody = createReadJsonBody(config.maxBodyBytes);
  const aiProvider = createGeminiProvider({
    getApiKey: config.getGeminiKey,
    model: config.model
  });
  const creditBucketResolver = createCreditBucketResolver(config.creditPolicy);
  const creditService = createCreditService(config.creditPolicy);
  const creditCookieStore = createCreditCookieStore(config.creditPolicy);
  const creditSessionService = createCreditSessionService({ creditService, creditBucketResolver, creditCookieStore });
  const aiService = createAiService({ aiProvider, creditService });
  const aiValidation = createAiValidation();
  const aiController = createAiController({ aiService, aiValidation, creditSessionService, readJsonBody, sendJson });
  const creditController = createCreditController({ creditService, creditSessionService, sendJson });
  const healthController = createHealthController({ config, aiProvider, sendJson });
  const routeApi = createApiRouter({ healthController, creditController, aiController, sendJson });
  const serveStatic = createStaticServer({
    root: config.root,
    designSystemRoot: config.designSystemRoot,
    sendJson
  });

  return {
    config,
    corsPolicy: createCorsPolicy(config.corsPolicy),
    routeApi,
    serveStatic,
    sendJson,
    endNoContent,
    logLocalApiError,
    isAllowedOrigin,
    setCorsHeaders
  };
}

module.exports = {
  createServerContext
};
