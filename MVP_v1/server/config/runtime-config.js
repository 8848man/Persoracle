const fs = require("fs");
const path = require("path");

const HOST = "127.0.0.1";
const DEFAULT_PORT = 4173;
const DEFAULT_MODEL = "gemini-2.5-flash";
const MAX_BODY_BYTES = 240 * 1024;
const DEFAULT_DAILY_CREDIT_FLOOR = 300;

function createRuntimeConfig(root) {
  loadLocalEnv(root);
  return {
    root,
    host: HOST,
    port: Number(process.env.PERSORACLE_LOCAL_PORT || process.env.PORT || DEFAULT_PORT),
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    maxBodyBytes: MAX_BODY_BYTES,
    designSystemRoot: path.resolve(root, "..", "design-system-samples"),
    corsPolicy: {
      allowSameHost: true,
      allowedOrigins: readCsvList("PERSORACLE_ALLOWED_ORIGINS"),
      allowedOriginHosts: readCsvList("PERSORACLE_ALLOWED_ORIGIN_HOSTS")
    },
    creditPolicy: {
      statePath: process.env.PERSORACLE_CREDIT_STATE_PATH || path.resolve(root, ".local", "credit-state.json"),
      defaultBucketId: process.env.PERSORACLE_DEFAULT_CREDIT_BUCKET_ID || "",
      bucketHeader: process.env.PERSORACLE_CREDIT_BUCKET_HEADER || "x-persoracle-user-id",
      cookieName: process.env.PERSORACLE_CREDIT_COOKIE_NAME || "persoracle-credit-state",
      dailyRefillTarget: readNonNegativeInteger("PERSORACLE_DAILY_CREDIT_FLOOR", DEFAULT_DAILY_CREDIT_FLOOR),
      costs: {
        projectSync: readClampedInteger("PERSORACLE_PROJECT_SYNC_REQUEST_CREDIT", 1, 1, 5),
        projectSummary: readClampedInteger("PERSORACLE_PROJECT_SUMMARY_REQUEST_CREDIT", 2, 1, 5),
        personaRecommendation: readClampedInteger("PERSORACLE_PERSONA_RECOMMEND_REQUEST_CREDIT", 3, 1, 5),
        personaValidation: readClampedInteger("PERSORACLE_PERSONA_VALIDATION_REQUEST_CREDIT", 5, 1, 5),
        personaInterview: readClampedInteger("PERSORACLE_PERSONA_INTERVIEW_REQUEST_CREDIT", 2, 1, 5),
        interviewSummary: readClampedInteger("PERSORACLE_INTERVIEW_SUMMARY_REQUEST_CREDIT", 2, 1, 5)
      },
      getCookieSecret: getCreditCookieSecret
    },
    getGeminiKey
  };
}

function loadLocalEnv(root) {
  [
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), ".env.local"),
    path.resolve(process.cwd(), "MVP_v1", ".env"),
    path.resolve(process.cwd(), "MVP_v1", ".env.local"),
    path.resolve(root, ".env"),
    path.resolve(root, ".env.local"),
    path.resolve(root, "..", ".env"),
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

function getCreditCookieSecret() {
  const explicit = String(process.env.PERSORACLE_CREDIT_COOKIE_SECRET || "").trim();
  if (explicit) return explicit;
  const geminiKey = getGeminiKey();
  if (geminiKey) return geminiKey;
  if (process.env.VERCEL || process.env.VERCEL_ENV || process.env.NODE_ENV === "production") return "";
  return "persoracle-local-credit-dev-secret";
}

function readClampedInteger(name, fallback, min, max) {
  const value = Number(process.env[name]);
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function readNonNegativeInteger(name, fallback) {
  const value = Number(process.env[name]);
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.round(value));
}

function readCsvList(name) {
  return String(process.env[name] || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

module.exports = {
  createRuntimeConfig
};
