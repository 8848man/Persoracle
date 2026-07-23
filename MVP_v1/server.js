const http = require("http");
const { createRequestHandler } = require("./server/app/create-request-handler");
const { createServerContext } = require("./server/app/create-server-context");

const context = createServerContext(__dirname);
const server = http.createServer(createRequestHandler(context));
const { config } = context;

server.listen(config.port, config.host, () => {
  console.log(`Persoracle MVP v1 running at http://${config.host}:${config.port}`);
  console.log(`Gemini model: ${config.model}`);
  console.log(`Gemini key loaded: ${config.getGeminiKey() ? "yes" : "no"}`);
});
