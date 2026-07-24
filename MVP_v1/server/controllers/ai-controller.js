function createAiController({ aiService, aiValidation, creditSessionService, readJsonBody, sendJson }) {
  return {
    projectSync: createJsonHandler(readJsonBody, sendJson, creditSessionService, aiValidation.projectSync, aiService.generateProjectSync),
    projectSummary: createJsonHandler(readJsonBody, sendJson, creditSessionService, aiValidation.projectSummary, aiService.generateProjectSummary),
    personaRecommendation: createJsonHandler(readJsonBody, sendJson, creditSessionService, aiValidation.personaRecommendation, aiService.generatePersonaRecommendation),
    personaValidation: createJsonHandler(readJsonBody, sendJson, creditSessionService, aiValidation.personaValidation, aiService.generatePersonaValidation),
    personaInterview: createJsonHandler(readJsonBody, sendJson, creditSessionService, aiValidation.personaInterview, aiService.generatePersonaInterview),
    interviewSummary: createJsonHandler(readJsonBody, sendJson, creditSessionService, aiValidation.interviewSummary, aiService.generateInterviewSummary)
  };
}

function createJsonHandler(readJsonBody, sendJson, creditSessionService, validateBody, serviceMethod) {
  return async function handleJsonRequest(req, res) {
    const body = await readJsonBody(req);
    const input = validateBody(body);
    const creditContext = creditSessionService.resolveRequest(req);
    try {
      const result = await serviceMethod(input, { creditContext, bucketId: creditContext.bucketId, bucketSource: creditContext.source });
      creditSessionService.commit(req, res, creditContext);
      return sendJson(res, 200, { result });
    } catch (error) {
      creditSessionService.commit(req, res, creditContext);
      throw error;
    }
  };
}

module.exports = {
  createAiController
};
