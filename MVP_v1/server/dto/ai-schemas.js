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

module.exports = {
  PROJECT_SYNC_SCHEMA,
  PROJECT_SUMMARY_SCHEMA,
  PERSONA_RECOMMENDATION_SCHEMA,
  PERSONA_VALIDATION_SCHEMA,
  PERSONA_INTERVIEW_SCHEMA,
  INTERVIEW_SUMMARY_SCHEMA
};
