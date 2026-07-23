function createAiController({ aiService, aiValidation, creditBucketResolver, readJsonBody, sendJson }) {
  return {
    projectSync: createJsonHandler(readJsonBody, sendJson, creditBucketResolver, aiValidation.projectSync, aiService.generateProjectSync),
    projectSummary: createJsonHandler(readJsonBody, sendJson, creditBucketResolver, aiValidation.projectSummary, aiService.generateProjectSummary),
    personaRecommendation: createJsonHandler(readJsonBody, sendJson, creditBucketResolver, aiValidation.personaRecommendation, aiService.generatePersonaRecommendation),
    personaValidation: createJsonHandler(readJsonBody, sendJson, creditBucketResolver, aiValidation.personaValidation, aiService.generatePersonaValidation),
    personaInterview: createJsonHandler(readJsonBody, sendJson, creditBucketResolver, aiValidation.personaInterview, aiService.generatePersonaInterview),
    interviewSummary: createJsonHandler(readJsonBody, sendJson, creditBucketResolver, aiValidation.interviewSummary, aiService.generateInterviewSummary)
  };
}

function createJsonHandler(readJsonBody, sendJson, creditBucketResolver, validateBody, serviceMethod) {
  return async function handleJsonRequest(req, res) {
    const body = await readJsonBody(req);
    const input = validateBody(body);
    const bucket = creditBucketResolver.resolveBucket(req);
    return sendJson(res, 200, { result: await serviceMethod(input, { bucketId: bucket.id, bucketSource: bucket.source }) });
  };
}

module.exports = {
  createAiController
};
