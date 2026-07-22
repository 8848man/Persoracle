function createGeminiProvider({ getApiKey, model, fetchImpl = fetch }) {
  return {
    hasKey() {
      return Boolean(getApiKey());
    },

    async callJson(prompt, maxOutputTokens, responseSchema) {
      const apiKey = getApiKey();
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

        response = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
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
  };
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

module.exports = {
  createGeminiProvider
};
