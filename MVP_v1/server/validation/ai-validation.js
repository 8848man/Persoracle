const {
  createProjectSyncRequestDto,
  createProjectSummaryRequestDto,
  createPersonaRecommendationRequestDto,
  createPersonaValidationRequestDto,
  createPersonaInterviewRequestDto,
  createInterviewSummaryRequestDto
} = require("../dto/ai-request-dto");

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
      return createProjectSyncRequestDto({
        narrative,
        lang: toPromptLanguage(body)
      });
    },

    projectSummary(body) {
      return createProjectSummaryRequestDto({
        project: getObjectOrEmpty(body && body.project),
        lang: toPromptLanguage(body)
      });
    },

    personaRecommendation(body) {
      return createPersonaRecommendationRequestDto({
        project: getObjectOrEmpty(body && body.project),
        personas: getArrayOrEmpty(body && body.personas),
        count: clampNumber(Number(body && body.count) || 5, 3, 5),
        lang: toPromptLanguage(body)
      });
    },

    personaValidation(body) {
      return createPersonaValidationRequestDto({
        project: getObjectOrEmpty(body && body.project),
        personas: getArrayOrEmpty(body && body.personas),
        lang: toPromptLanguage(body)
      });
    },

    personaInterview(body) {
      return createPersonaInterviewRequestDto({
        project: getObjectOrEmpty(body && body.project),
        persona: getObjectOrEmpty(body && body.persona),
        feedback: getObjectOrEmpty(body && body.feedback),
        messages: getArrayOrEmpty(body && body.messages).slice(-8),
        lang: toPromptLanguage(body)
      });
    },

    interviewSummary(body) {
      return createInterviewSummaryRequestDto({
        project: getObjectOrEmpty(body && body.project),
        persona: getObjectOrEmpty(body && body.persona),
        feedback: getObjectOrEmpty(body && body.feedback),
        messages: getArrayOrEmpty(body && body.messages),
        lang: toPromptLanguage(body)
      });
    }
  };
}

function toPromptLanguage(body) {
  return body && body.lang === "ko" ? "Korean" : "English";
}

function getObjectOrEmpty(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function getArrayOrEmpty(value) {
  return Array.isArray(value) ? value : [];
}

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

module.exports = {
  createAiValidation
};
