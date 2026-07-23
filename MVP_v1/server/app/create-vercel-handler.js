const { createRequestHandler } = require("./create-request-handler");
const { createServerContext } = require("./create-server-context");

function createVercelHandler(root) {
  return createRequestHandler(createServerContext(root), { serveStatic: false });
}

module.exports = {
  createVercelHandler
};
