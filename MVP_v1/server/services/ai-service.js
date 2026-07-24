const {
  PROJECT_SYNC_SCHEMA,
  PROJECT_SUMMARY_SCHEMA,
  PERSONA_RECOMMENDATION_SCHEMA,
  PERSONA_VALIDATION_SCHEMA,
  PERSONA_INTERVIEW_SCHEMA,
  INTERVIEW_SUMMARY_SCHEMA
} = require("../dto/ai-response-schemas");

function createAiService({ aiProvider, creditService }) {
  return {
    generateProjectSync: (body, requestMeta) => generateProjectSync(body, aiProvider, creditService, requestMeta),
    generateProjectSummary: (body, requestMeta) => generateProjectSummary(body, aiProvider, creditService, requestMeta),
    generatePersonaRecommendation: (body, requestMeta) => generatePersonaRecommendation(body, aiProvider, creditService, requestMeta),
    generatePersonaValidation: (body, requestMeta) => generatePersonaValidation(body, aiProvider, creditService, requestMeta),
    generatePersonaInterview: (body, requestMeta) => generatePersonaInterview(body, aiProvider, creditService, requestMeta),
    generateInterviewSummary: (body, requestMeta) => generateInterviewSummary(body, aiProvider, creditService, requestMeta)
  };
}

async function generateProjectSync(body, aiProvider, creditService, requestMeta) {
  const prompt = [
    "You are the Persoracle project brief sync filter.",
    `Return concise ${body.lang} JSON only.`,
    "Extract only facts present in the narrative. If a field is unknown, return an empty string.",
    'Required JSON keys: "audience", "problem", "solution", "pricing", "alternative".',
    "",
    "Narrative:",
    body.narrative
  ].join("\n");
  return callMeteredJson("projectSync", prompt, 900, PROJECT_SYNC_SCHEMA, aiProvider, creditService, requestMeta);
}

async function generateProjectSummary(body, aiProvider, creditService, requestMeta) {
  const prompt = [
    "You are the Persoracle Project Summary generator.",
    `Return ${body.lang} JSON only. Do not invent facts beyond the project brief.`,
    "Unknowns must be framed as validation questions, not answers.",
    'Required JSON keys: "oneLine", "audience", "problem", "solution", "pricing", "alternative", "valueProof", "unknowns".',
    '"unknowns" must be an array of exactly 3 short questions.',
    "",
    "Project brief JSON:",
    JSON.stringify({
      name: body.project.name || "",
      audience: body.project.audience || "",
      problem: body.project.problem || "",
      solution: body.project.solution || "",
      pricing: body.project.pricing || "",
      alternative: body.project.alternative || ""
    })
  ].join("\n");
  return callMeteredJson("projectSummary", prompt, 1400, PROJECT_SUMMARY_SCHEMA, aiProvider, creditService, requestMeta);
}

async function generatePersonaRecommendation(body, aiProvider, creditService, requestMeta) {
  const prompt = [
    "You are the Persoracle Persona recommender.",
    `Return ${body.lang} JSON only.`,
    `Choose ${body.count} Persona IDs from the provided candidates. Use only candidate IDs.`,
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
    JSON.stringify(body.project),
    "",
    "Candidate Personas JSON:",
    JSON.stringify(body.personas.map(compactPersonaForPrompt))
  ].join("\n");
  return callMeteredJson("personaRecommendation", prompt, 1800, PERSONA_RECOMMENDATION_SCHEMA, aiProvider, creditService, requestMeta);
}

async function generatePersonaValidation(body, aiProvider, creditService, requestMeta) {
  const prompt = [
    "You are the Persoracle Persona Validation engine.",
    `Return ${body.lang} JSON only.`,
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
    JSON.stringify(body.project),
    "",
    "Selected Personas JSON:",
    JSON.stringify(body.personas.map(compactPersonaForPrompt))
  ].join("\n");
  return callMeteredJson("personaValidation", prompt, 3200, PERSONA_VALIDATION_SCHEMA, aiProvider, creditService, requestMeta);
}

async function generatePersonaInterview(body, aiProvider, creditService, requestMeta) {
  const prompt = [
    "You are answering as the selected Persoracle Persona in a follow-up interview.",
    `Return ${body.lang} JSON only.`,
    "Stay consistent with the Persona's goal, pain, context, and validation feedback.",
    "If the Persona includes displayName, answer using that human name. Treat baseName as the reusable archetype, not as the spoken name.",
    "If the Persona has user-provided detailedInfo, answer through that concrete situation when it is relevant.",
    "Answer the user's latest question directly in 2 to 4 concise sentences.",
    "Cite project facts when useful. If you are assuming something, say it is an assumption.",
    "Do not expose hidden reasoning. Do not invent private biographical facts.",
    'Required JSON key: "reply".',
    "",
    "Project JSON:",
    JSON.stringify(body.project),
    "",
    "Persona JSON:",
    JSON.stringify(compactPersonaForPrompt(body.persona)),
    "",
    "Validation Feedback JSON:",
    JSON.stringify(body.feedback),
    "",
    "Recent Messages JSON:",
    JSON.stringify(body.messages)
  ].join("\n");
  return callMeteredJson("personaInterview", prompt, 1200, PERSONA_INTERVIEW_SCHEMA, aiProvider, creditService, requestMeta);
}

async function generateInterviewSummary(body, aiProvider, creditService, requestMeta) {
  const prompt = [
    "You are the Persoracle Interview Summary and Insight extractor.",
    `Return ${body.lang} JSON only.`,
    "Summarize only the interview content and known project/persona facts.",
    "If the Persona includes displayName, use that human name in summary and insightClaim.",
    "If user-provided detailedInfo shaped the interview, preserve that connection in the summary and recommended action.",
    "Extract a concrete next product or validation edit.",
    'Required JSON keys: "summary", "strongestRemainingObjection", "recommendedNextEdit", "insightClaim", "evidence", "impact", "confidence", "recommendedAction".',
    '"evidence" must be an array of 2 short strings.',
    '"impact" and "confidence" must be one of: low, medium, high.',
    "",
    "Project JSON:",
    JSON.stringify(body.project),
    "",
    "Persona JSON:",
    JSON.stringify(compactPersonaForPrompt(body.persona)),
    "",
    "Validation Feedback JSON:",
    JSON.stringify(body.feedback),
    "",
    "Interview Messages JSON:",
    JSON.stringify(body.messages)
  ].join("\n");
  return callMeteredJson("interviewSummary", prompt, 1600, INTERVIEW_SUMMARY_SCHEMA, aiProvider, creditService, requestMeta);
}

async function callMeteredJson(actionKey, prompt, maxOutputTokens, responseSchema, aiProvider, creditService, requestMeta) {
  if (typeof aiProvider.hasKey === "function" && !aiProvider.hasKey()) {
    return aiProvider.callJson(prompt, maxOutputTokens, responseSchema);
  }
  creditService.consume(requestMeta && requestMeta.creditContext, actionKey);
  return aiProvider.callJson(prompt, maxOutputTokens, responseSchema);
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

module.exports = {
  createAiService
};
