const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const HOST = "127.0.0.1";
const DEFAULT_PORT = 4173;
const MAX_BODY_BYTES = 240 * 1024;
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

const STRING_SCHEMA = { type: "string" };
const STRING_ARRAY_SCHEMA = { type: "array", items: STRING_SCHEMA };
const PROJECT_SYNC_SCHEMA = {
  type: "object",
  properties: {
    audience: STRING_SCHEMA,
    problem: STRING_SCHEMA,
    solution: STRING_SCHEMA,
    pricing: STRING_SCHEMA,
    alternative: STRING_SCHEMA
  },
  required: ["audience", "problem", "solution", "pricing", "alternative"]
};
const PROJECT_SUMMARY_SCHEMA = {
  type: "object",
  properties: {
    oneLine: STRING_SCHEMA,
    audience: STRING_SCHEMA,
    problem: STRING_SCHEMA,
    solution: STRING_SCHEMA,
    pricing: STRING_SCHEMA,
    alternative: STRING_SCHEMA,
    valueProof: STRING_SCHEMA,
    unknowns: STRING_ARRAY_SCHEMA
  },
  required: ["oneLine", "audience", "problem", "solution", "pricing", "alternative", "valueProof", "unknowns"]
};
const PERSONA_RECOMMENDATION_SCHEMA = {
  type: "object",
  properties: {
    personaIds: STRING_ARRAY_SCHEMA,
    reasons: {
      type: "array",
      items: {
        type: "object",
        properties: {
          personaId: STRING_SCHEMA,
          reason: STRING_SCHEMA
        },
        required: ["personaId", "reason"]
      }
    },
    diversityRationale: STRING_SCHEMA,
    detailedInfoSuggestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          personaId: STRING_SCHEMA,
          detailedInfo: STRING_SCHEMA
        },
        required: ["personaId", "detailedInfo"]
      }
    }
  },
  required: ["personaIds", "reasons", "diversityRationale", "detailedInfoSuggestions"]
};
const PERSONA_FEEDBACK_SCHEMA = {
  type: "object",
  properties: {
    personaId: STRING_SCHEMA,
    score: { type: "integer" },
    intent: { type: "string", enum: ["strong_yes", "weak_yes", "unsure", "weak_no", "strong_no"] },
    urgency: { type: "string", enum: ["low", "medium", "high"] },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    verdict: STRING_SCHEMA,
    adoptReason: STRING_SCHEMA,
    rejectReason: STRING_SCHEMA,
    unansweredQuestion: STRING_SCHEMA,
    improvement: STRING_SCHEMA,
    competitorComparison: STRING_SCHEMA,
    citedFact: STRING_SCHEMA
  },
  required: ["personaId", "score", "intent", "urgency", "confidence", "verdict", "adoptReason", "rejectReason", "unansweredQuestion", "improvement", "competitorComparison", "citedFact"]
};
const PERSONA_VALIDATION_SCHEMA = {
  type: "object",
  properties: {
    feedback: {
      type: "array",
      items: PERSONA_FEEDBACK_SCHEMA
    }
  },
  required: ["feedback"]
};
const PERSONA_INTERVIEW_SCHEMA = {
  type: "object",
  properties: {
    reply: STRING_SCHEMA
  },
  required: ["reply"]
};
const INTERVIEW_SUMMARY_SCHEMA = {
  type: "object",
  properties: {
    summary: STRING_SCHEMA,
    strongestRemainingObjection: STRING_SCHEMA,
    recommendedNextEdit: STRING_SCHEMA,
    insightClaim: STRING_SCHEMA,
    evidence: STRING_ARRAY_SCHEMA,
    impact: { type: "string", enum: ["low", "medium", "high"] },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    recommendedAction: STRING_SCHEMA
  },
  required: ["summary", "strongestRemainingObjection", "recommendedNextEdit", "insightClaim", "evidence", "impact", "confidence", "recommendedAction"]
};

loadLocalEnv();

const PORT = Number(process.env.PERSORACLE_LOCAL_PORT || process.env.PORT || DEFAULT_PORT);
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const server = http.createServer(async (req, res) => {
  try {
    if (!isAllowedOrigin(req.headers.origin)) {
      return sendJson(res, 403, { error: { code: "origin_not_allowed", message: "Only localhost origins can call this local AI proxy." } });
    }
    setCorsHeaders(req, res);
    if (req.method === "OPTIONS") return endNoContent(res);

    const url = new URL(req.url, `http://${HOST}:${PORT}`);
    if (url.pathname === "/api/health" && req.method === "GET") {
      return sendJson(res, 200, { ok: true, model: MODEL, hasKey: Boolean(getGeminiKey()) });
    }
    if (url.pathname === "/api/ai/project-sync" && req.method === "POST") {
      const body = await readJsonBody(req);
      return sendJson(res, 200, { result: await generateProjectSync(body) });
    }
    if (url.pathname === "/api/ai/project-summary" && req.method === "POST") {
      const body = await readJsonBody(req);
      return sendJson(res, 200, { result: await generateProjectSummary(body) });
    }
    if (url.pathname === "/api/ai/persona-recommend" && req.method === "POST") {
      const body = await readJsonBody(req);
      return sendJson(res, 200, { result: await generatePersonaRecommendation(body) });
    }
    if (url.pathname === "/api/ai/persona-validation" && req.method === "POST") {
      const body = await readJsonBody(req);
      return sendJson(res, 200, { result: await generatePersonaValidation(body) });
    }
    if (url.pathname === "/api/ai/persona-interview" && req.method === "POST") {
      const body = await readJsonBody(req);
      return sendJson(res, 200, { result: await generatePersonaInterview(body) });
    }
    if (url.pathname === "/api/ai/interview-summary" && req.method === "POST") {
      const body = await readJsonBody(req);
      return sendJson(res, 200, { result: await generateInterviewSummary(body) });
    }
    if (url.pathname.startsWith("/api/")) {
      return sendJson(res, 404, { error: { code: "not_found", message: "Unknown local API path." } });
    }
    return serveStatic(url.pathname, res);
  } catch (error) {
    const status = error.statusCode || 500;
    logLocalApiError(error);
    return sendJson(res, status, {
      error: {
        code: error.code || "local_ai_error",
        message: error.safeMessage || "Local AI request failed.",
        providerStatus: error.providerStatus || null,
        providerMessage: error.providerMessage || null
      }
    });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Persoracle MVP v1 running at http://${HOST}:${PORT}`);
  console.log(`Gemini model: ${MODEL}`);
  console.log(`Gemini key loaded: ${getGeminiKey() ? "yes" : "no"}`);
});

function loadLocalEnv() {
  [
    path.resolve(process.cwd(), ".env.local"),
    path.resolve(process.cwd(), "MVP_v1", ".env.local"),
    path.resolve(ROOT, ".env.local"),
    path.resolve(ROOT, "..", ".env.local")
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

function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    return parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost";
  } catch {
    return false;
  }
}

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
}

function endNoContent(res) {
  res.statusCode = 204;
  res.end();
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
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

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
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
}

function serveStatic(pathname, res) {
  const cleanPath = decodeURIComponent(pathname.split("?")[0]);
  if (cleanPath.startsWith("/design-system-samples/")) {
    return serveFromRoot(
      path.resolve(ROOT, "..", "design-system-samples"),
      cleanPath.replace(/^\/design-system-samples\/?/, ""),
      res
    );
  }
  const relativePath = cleanPath === "/" ? "index.html" : cleanPath.replace(/^\/+/, "");
  return serveFromRoot(ROOT, relativePath, res);
}

function serveFromRoot(staticRoot, relativePath, res) {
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

async function generateProjectSync(body) {
  const narrative = String(body && body.narrative ? body.narrative : "").trim();
  if (!narrative) {
    const error = new Error("Narrative is required.");
    error.statusCode = 400;
    error.code = "missing_narrative";
    error.safeMessage = "Narrative is required.";
    throw error;
  }
  const lang = body.lang === "ko" ? "Korean" : "English";
  const prompt = [
    "You are the Persoracle project brief sync filter.",
    `Return concise ${lang} JSON only.`,
    "Extract only facts present in the narrative. If a field is unknown, return an empty string.",
    'Required JSON keys: "audience", "problem", "solution", "pricing", "alternative".',
    "",
    "Narrative:",
    narrative
  ].join("\n");
  return callGeminiJson(prompt, 900, PROJECT_SYNC_SCHEMA);
}

async function generateProjectSummary(body) {
  const project = body && body.project ? body.project : {};
  const lang = body.lang === "ko" ? "Korean" : "English";
  const prompt = [
    "You are the Persoracle Project Summary generator.",
    `Return ${lang} JSON only. Do not invent facts beyond the project brief.`,
    "Unknowns must be framed as validation questions, not answers.",
    'Required JSON keys: "oneLine", "audience", "problem", "solution", "pricing", "alternative", "valueProof", "unknowns".',
    '"unknowns" must be an array of exactly 3 short questions.',
    "",
    "Project brief JSON:",
    JSON.stringify({
      name: project.name || "",
      audience: project.audience || "",
      problem: project.problem || "",
      solution: project.solution || "",
      pricing: project.pricing || "",
      alternative: project.alternative || ""
    })
  ].join("\n");
  return callGeminiJson(prompt, 1400, PROJECT_SUMMARY_SCHEMA);
}

async function generatePersonaRecommendation(body) {
  const project = body && body.project ? body.project : {};
  const personas = Array.isArray(body && body.personas) ? body.personas : [];
  const count = clampNumber(Number(body && body.count) || 5, 3, 5);
  const lang = body.lang === "ko" ? "Korean" : "English";
  const prompt = [
    "You are the Persoracle Persona recommender.",
    `Return ${lang} JSON only.`,
    `Choose ${count} Persona IDs from the provided candidates. Use only candidate IDs.`,
    "Choose a decision-diverse panel across at least 3 Persona types when possible. Avoid returning only similar startup/product Personas unless the project truly requires it.",
    "A strong panel may include end users, buyers, operators, creators, technical reviewers, legal/privacy reviewers, or skeptical mainstream users depending on fit.",
    "Base the selection on project fit, distinct objections, buying triggers, goals, pains, context, and tags.",
    "If a candidate includes user-provided detailedInfo, treat it as project-specific context and weigh it more strongly than generic tags.",
    "For each recommended Persona, generate a short project-specific detailedInfo suggestion that reads like a realistic fictional person or situation, not an evaluation sentence.",
    "The suggestion should describe a concrete role, need, ownership situation, usage moment, or constraint that connects the project concept to the Persona's context, goal, pain, or tags.",
    "For example, for a space rental marketplace, suitable details might be a band leader looking for rehearsal space, a local space owner with idle off-hours, or a legal reviewer checking liability terms.",
    "Age band may be used only as a soft life-stage clue when helpful, never as deterministic stereotyping. Do not invent sensitive demographics or private biography.",
    "If the Persona already has user-provided detailedInfo, preserve that meaning instead of replacing it.",
    "Do not use age or gender as causal evidence. They are display attributes only.",
    'Required JSON keys: "personaIds", "reasons", "diversityRationale", "detailedInfoSuggestions".',
    '"personaIds" must be an array of 3 to 5 strings.',
    '"reasons" must be an array of objects with "personaId" and "reason".',
    '"detailedInfoSuggestions" must be an array of objects with "personaId" and "detailedInfo".',
    "",
    "Project JSON:",
    JSON.stringify(project),
    "",
    "Candidate Personas JSON:",
    JSON.stringify(personas.map(compactPersonaForPrompt))
  ].join("\n");
  return callGeminiJson(prompt, 1800, PERSONA_RECOMMENDATION_SCHEMA);
}

async function generatePersonaValidation(body) {
  const project = body && body.project ? body.project : {};
  const personas = Array.isArray(body && body.personas) ? body.personas : [];
  const lang = body.lang === "ko" ? "Korean" : "English";
  const prompt = [
    "You are the Persoracle Persona Validation engine.",
    `Return ${lang} JSON only.`,
    "Generate one validation feedback object per selected Persona, preserving the input order.",
    "If a Persona includes displayName, use that as the human name in user-facing strings. Treat baseName as the reusable archetype, not as the spoken name.",
    "Use Persona goals, pains, context, tags, and project facts. Do not stereotype from age or gender.",
    "If a Persona includes user-provided detailedInfo, integrate it directly into the verdict, adoption reason, rejection reason, question, and improvement when relevant.",
    "Example: if detailedInfo says the Persona is a band vocalist who needs practice space, and the project is a space rental platform, judge the concept through that concrete situation.",
    "If a project fact is missing, frame it as an unanswered validation question instead of inventing it.",
    'Required top-level JSON key: "feedback".',
    'Each feedback item requires: "personaId", "score", "intent", "urgency", "confidence", "verdict", "adoptReason", "rejectReason", "unansweredQuestion", "improvement", "competitorComparison", "citedFact".',
    '"score" must be an integer from 0 to 100.',
    '"intent" must be one of: strong_yes, weak_yes, unsure, weak_no, strong_no.',
    '"urgency" and "confidence" must be one of: low, medium, high.',
    "",
    "Project JSON:",
    JSON.stringify(project),
    "",
    "Selected Personas JSON:",
    JSON.stringify(personas.map(compactPersonaForPrompt))
  ].join("\n");
  return callGeminiJson(prompt, 3200, PERSONA_VALIDATION_SCHEMA);
}

async function generatePersonaInterview(body) {
  const project = body && body.project ? body.project : {};
  const persona = body && body.persona ? body.persona : {};
  const feedback = body && body.feedback ? body.feedback : {};
  const messages = Array.isArray(body && body.messages) ? body.messages.slice(-8) : [];
  const lang = body.lang === "ko" ? "Korean" : "English";
  const prompt = [
    "You are answering as the selected Persoracle Persona in a follow-up interview.",
    `Return ${lang} JSON only.`,
    "Stay consistent with the Persona's goal, pain, context, and validation feedback.",
    "If the Persona includes displayName, answer using that human name. Treat baseName as the reusable archetype, not as the spoken name.",
    "If the Persona has user-provided detailedInfo, answer through that concrete situation when it is relevant.",
    "Answer the user's latest question directly in 2 to 4 concise sentences.",
    "Cite project facts when useful. If you are assuming something, say it is an assumption.",
    "Do not expose hidden reasoning. Do not invent private biographical facts.",
    'Required JSON key: "reply".',
    "",
    "Project JSON:",
    JSON.stringify(project),
    "",
    "Persona JSON:",
    JSON.stringify(compactPersonaForPrompt(persona)),
    "",
    "Validation Feedback JSON:",
    JSON.stringify(feedback),
    "",
    "Recent Messages JSON:",
    JSON.stringify(messages)
  ].join("\n");
  return callGeminiJson(prompt, 1200, PERSONA_INTERVIEW_SCHEMA);
}

async function generateInterviewSummary(body) {
  const project = body && body.project ? body.project : {};
  const persona = body && body.persona ? body.persona : {};
  const feedback = body && body.feedback ? body.feedback : {};
  const messages = Array.isArray(body && body.messages) ? body.messages : [];
  const lang = body.lang === "ko" ? "Korean" : "English";
  const prompt = [
    "You are the Persoracle Interview Summary and Insight extractor.",
    `Return ${lang} JSON only.`,
    "Summarize only the interview content and known project/persona facts.",
    "If the Persona includes displayName, use that human name in summary and insightClaim.",
    "If user-provided detailedInfo shaped the interview, preserve that connection in the summary and recommended action.",
    "Extract a concrete next product or validation edit.",
    'Required JSON keys: "summary", "strongestRemainingObjection", "recommendedNextEdit", "insightClaim", "evidence", "impact", "confidence", "recommendedAction".',
    '"evidence" must be an array of 2 short strings.',
    '"impact" and "confidence" must be one of: low, medium, high.',
    "",
    "Project JSON:",
    JSON.stringify(project),
    "",
    "Persona JSON:",
    JSON.stringify(compactPersonaForPrompt(persona)),
    "",
    "Validation Feedback JSON:",
    JSON.stringify(feedback),
    "",
    "Interview Messages JSON:",
    JSON.stringify(messages)
  ].join("\n");
  return callGeminiJson(prompt, 1600, INTERVIEW_SUMMARY_SCHEMA);
}

function compactPersonaForPrompt(persona) {
  return {
    id: persona.id || "",
    name: persona.name || "",
    displayName: persona.displayName || persona.name || "",
    baseName: persona.baseName || "",
    localizedBaseName: persona.localizedBaseName || persona.baseName || "",
    personaCanonicalName: persona.personaCanonicalName || persona.canonicalName || "",
    instanceId: persona.instanceId || "",
    ageBand: persona.ageBand || persona.age || "",
    genderPresentation: persona.genderPresentation || persona.gender || "",
    context: persona.context || "",
    summary: persona.summary || "",
    goal: persona.goal || "",
    pain: persona.pain || "",
    risk: persona.risk || "",
    price: persona.price || "",
    adoption: persona.adoption || "",
    tags: Array.isArray(persona.tags) ? persona.tags.slice(0, 12) : [],
    detailedInfo: persona.projectPatch || persona.detailedInfo || ""
  };
}

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

async function callGeminiJson(prompt, maxOutputTokens, responseSchema) {
  const apiKey = getGeminiKey();
  if (!apiKey) {
    const error = new Error("Gemini API key is not configured.");
    error.statusCode = 503;
    error.code = "missing_gemini_api_key";
    error.safeMessage = "Gemini API key is not configured on the local server.";
    throw error;
  }
  let response;
  try {
    const generationConfig = {
      temperature: 0.1,
      topP: 0.8,
      maxOutputTokens,
      responseMimeType: "application/json"
    };
    if (responseSchema) generationConfig.responseSchema = responseSchema;

    response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig
      })
    });
  } catch {
    const error = new Error("Could not reach Gemini provider.");
    error.statusCode = 502;
    error.code = "gemini_network_error";
    error.safeMessage = "Could not reach Gemini provider.";
    throw error;
  }
  const raw = await response.text();
  if (!response.ok) {
    const providerMessage = extractProviderMessage(raw);
    const error = new Error(`Gemini request failed with ${response.status}.`);
    error.statusCode = 502;
    error.code = "gemini_provider_error";
    error.providerStatus = response.status;
    error.providerMessage = providerMessage;
    error.safeMessage = providerMessage
      ? `Gemini provider request failed: ${providerMessage}`
      : `Gemini provider request failed with status ${response.status}.`;
    throw error;
  }
  const data = JSON.parse(raw);
  const text = extractGeminiText(data);
  return parseJsonText(text);
}

function extractProviderMessage(raw) {
  try {
    const parsed = JSON.parse(raw);
    return String(parsed && parsed.error && parsed.error.message ? parsed.error.message : "").slice(0, 500);
  } catch {
    return String(raw || "").replace(/\s+/g, " ").trim().slice(0, 500);
  }
}

function extractGeminiText(data) {
  const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
  if (!Array.isArray(parts)) {
    const finishReason = data && data.candidates && data.candidates[0] && data.candidates[0].finishReason;
    const error = new Error("Gemini returned an empty response.");
    error.statusCode = 502;
    error.code = "empty_gemini_response";
    error.safeMessage = finishReason ? `Gemini returned an empty response. Finish reason: ${finishReason}.` : "Gemini returned an empty response.";
    throw error;
  }
  return parts.map((part) => part.text || "").join("").trim();
}

function parseJsonText(text) {
  const cleaned = normalizeJsonCandidate(text);
  const candidates = collectJsonCandidates(cleaned);
  for (const candidate of candidates) {
    const normalized = normalizeJsonCandidate(candidate);
    try {
      return JSON.parse(normalized);
    } catch {
      try {
        return JSON.parse(removeTrailingJsonCommas(normalized));
      } catch {
        // Try the next candidate.
      }
    }
  }
  const error = new Error("Gemini returned non-JSON output.");
  error.statusCode = 502;
  error.code = "invalid_gemini_json";
  error.safeMessage = "Gemini returned output that could not be parsed as JSON.";
  throw error;
}

function normalizeJsonCandidate(value) {
  return String(value || "")
    .replace(/^\uFEFF/, "")
    .trim();
}

function collectJsonCandidates(text) {
  const candidates = [];
  const cleaned = normalizeJsonCandidate(text);
  if (cleaned) candidates.push(cleaned);

  const fencePattern = /```(?:json)?\s*([\s\S]*?)```/gi;
  let fenceMatch;
  while ((fenceMatch = fencePattern.exec(cleaned))) {
    if (fenceMatch[1]) candidates.push(fenceMatch[1]);
  }

  const objectCandidate = extractBalancedJson(cleaned, "{", "}");
  if (objectCandidate) candidates.push(objectCandidate);
  const arrayCandidate = extractBalancedJson(cleaned, "[", "]");
  if (arrayCandidate) candidates.push(arrayCandidate);

  return [...new Set(candidates.map(normalizeJsonCandidate).filter(Boolean))];
}

function extractBalancedJson(text, openChar, closeChar) {
  const start = text.indexOf(openChar);
  if (start < 0) return "";
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (char === "\\") {
      escaped = inString;
      continue;
    }
    if (char === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;
    if (char === openChar) depth += 1;
    if (char === closeChar) depth -= 1;
    if (depth === 0) return text.slice(start, index + 1);
  }
  return "";
}

function removeTrailingJsonCommas(value) {
  return value.replace(/,\s*([}\]])/g, "$1");
}
