function createAiValidation() {
  return {
    projectSync(body) {
      const narrative = String(body && body.narrative ? body.narrative : "").trim();
      if (!narrative) {
        const error = new Error("Narrative is required.");
        error.statusCode = 400;
        error.code = "missing_narrative";
        error.safeMessage = "Narrative is required.";
        throw error;
      }
      return {
        narrative,
        lang: toPromptLanguage(body)
      };
    },

    projectSummary(body) {
      return {
        project: body && body.project ? body.project : {},
        lang: toPromptLanguage(body)
      };
    },

    personaRecommendation(body) {
      return {
        project: body && body.project ? body.project : {},
        personas: Array.isArray(body && body.personas) ? body.personas : [],
        count: clampNumber(Number(body && body.count) || 5, 3, 5),
        lang: toPromptLanguage(body)
      };
    },

    personaValidation(body) {
      return {
        project: body && body.project ? body.project : {},
        personas: Array.isArray(body && body.personas) ? body.personas : [],
        lang: toPromptLanguage(body)
      };
    },

    personaInterview(body) {
      return {
        project: body && body.project ? body.project : {},
        persona: body && body.persona ? body.persona : {},
        feedback: body && body.feedback ? body.feedback : {},
        messages: Array.isArray(body && body.messages) ? body.messages.slice(-8) : [],
        lang: toPromptLanguage(body)
      };
    },

    interviewSummary(body) {
      return {
        project: body && body.project ? body.project : {},
        persona: body && body.persona ? body.persona : {},
        feedback: body && body.feedback ? body.feedback : {},
        messages: Array.isArray(body && body.messages) ? body.messages : [],
        lang: toPromptLanguage(body)
      };
    }
  };
}

function toPromptLanguage(body) {
  return body && body.lang === "ko" ? "Korean" : "English";
}

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

module.exports = {
  createAiValidation
};
