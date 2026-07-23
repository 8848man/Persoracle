const path = require("path");
const { createVercelHandler } = require("../server/app/create-vercel-handler");

module.exports = createVercelHandler(path.resolve(__dirname, ".."));
