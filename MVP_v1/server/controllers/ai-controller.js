function createAiController({ aiService, readJsonBody, sendJson }) {
  return {
    projectSync: createJsonHandler(readJsonBody, sendJson, aiService.generateProjectSync),
    projectSummary: createJsonHandler(readJsonBody, sendJson, aiService.generateProjectSummary),
    personaRecommendation: createJsonHandler(readJsonBody, sendJson, aiService.generatePersonaRecommendation),
    personaValidation: createJsonHandler(readJsonBody, sendJson, aiService.generatePersonaValidation),
    personaInterview: createJsonHandler(readJsonBody, sendJson, aiService.generatePersonaInterview),
    interviewSummary: createJsonHandler(readJsonBody, sendJson, aiService.generateInterviewSummary)
  };
}

function createJsonHandler(readJsonBody, sendJson, serviceMethod) {
  return async function handleJsonRequest(req, res) {
    const body = await readJsonBody(req);
    return sendJson(res, 200, { result: await serviceMethod(body) });
  };
}

module.exports = {
  createAiController
};
