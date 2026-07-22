function createAiController({ aiService, aiValidation, readJsonBody, sendJson }) {
  return {
    projectSync: createJsonHandler(readJsonBody, sendJson, aiValidation.projectSync, aiService.generateProjectSync),
    projectSummary: createJsonHandler(readJsonBody, sendJson, aiValidation.projectSummary, aiService.generateProjectSummary),
    personaRecommendation: createJsonHandler(readJsonBody, sendJson, aiValidation.personaRecommendation, aiService.generatePersonaRecommendation),
    personaValidation: createJsonHandler(readJsonBody, sendJson, aiValidation.personaValidation, aiService.generatePersonaValidation),
    personaInterview: createJsonHandler(readJsonBody, sendJson, aiValidation.personaInterview, aiService.generatePersonaInterview),
    interviewSummary: createJsonHandler(readJsonBody, sendJson, aiValidation.interviewSummary, aiService.generateInterviewSummary)
  };
}

function createJsonHandler(readJsonBody, sendJson, validateBody, serviceMethod) {
  return async function handleJsonRequest(req, res) {
    const body = await readJsonBody(req);
    const input = validateBody(body);
    return sendJson(res, 200, { result: await serviceMethod(input) });
  };
}

module.exports = {
  createAiController
};
