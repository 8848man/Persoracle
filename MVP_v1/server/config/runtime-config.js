const fs = require("fs");
const path = require("path");

const HOST = "127.0.0.1";
const DEFAULT_PORT = 4173;
const DEFAULT_MODEL = "gemini-2.5-flash";
const MAX_BODY_BYTES = 240 * 1024;

function createRuntimeConfig(root) {
  loadLocalEnv(root);
  return {
    root,
    host: HOST,
    port: Number(process.env.PERSORACLE_LOCAL_PORT || process.env.PORT || DEFAULT_PORT),
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    maxBodyBytes: MAX_BODY_BYTES,
    designSystemRoot: path.resolve(root, "..", "design-system-samples"),
    getGeminiKey
  };
}

function loadLocalEnv(root) {
  [
    path.resolve(process.cwd(), ".env.local"),
    path.resolve(process.cwd(), "MVP_v1", ".env.local"),
    path.resolve(root, ".env.local"),
    path.resolve(root, "..", ".env.local")
  ].forEach((filePath) => {
    if (!fs.existsSync(filePath)) return;
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    lines.forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const index = trimmed.indexOf("=");
      if (index <= 0) return;
      const key = trimmed.slice(0, index).trim();
      let value = trimmed.slice(index + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    });
  });
}

function getGeminiKey() {
  const key = process.env.GEMINI_API_KEY || "";
  return key === "replace_with_your_local_gemini_api_key" ? "" : key;
}

module.exports = {
  createRuntimeConfig
};
