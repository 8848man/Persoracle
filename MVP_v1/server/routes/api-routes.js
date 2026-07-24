function createApiRouter({ healthController, creditController, aiController, sendJson }) {
  const routes = [
    { method: "GET", pathname: "/api/health", handler: healthController.show },
    { method: "GET", pathname: "/api/credits", handler: creditController.show },

    // Legacy AI compatibility routes
    { method: "POST", pathname: "/api/ai/project-sync", handler: aiController.projectSync },
    { method: "POST", pathname: "/api/ai/project-summary", handler: aiController.projectSummary },
    { method: "POST", pathname: "/api/ai/persona-recommend", handler: aiController.personaRecommendation },
    { method: "POST", pathname: "/api/ai/persona-validation", handler: aiController.personaValidation },
    { method: "POST", pathname: "/api/ai/persona-interview", handler: aiController.personaInterview },
    { method: "POST", pathname: "/api/ai/interview-summary", handler: aiController.interviewSummary },

    // Resource-oriented compatibility aliases for project-scoped operations
    { method: "POST", pathname: "/api/projects/sync", handler: aiController.projectSync },
    { method: "POST", pathname: "/api/projects/summary", handler: aiController.projectSummary },
    { method: "POST", pathname: "/api/projects/persona-recommendations", handler: aiController.personaRecommendation },
    { method: "POST", pathname: "/api/projects/persona-validations", handler: aiController.personaValidation },

    // Resource-oriented compatibility aliases for interview workflows
    { method: "POST", pathname: "/api/interviews/messages", handler: aiController.personaInterview },
    { method: "POST", pathname: "/api/interviews/summary", handler: aiController.interviewSummary }
  ];

  return async function routeApi(req, res, url) {
    const route = routes.find((candidate) => candidate.method === req.method && candidate.pathname === url.pathname);
    if (route) {
      await route.handler(req, res);
      return true;
    }
    if (url.pathname.startsWith("/api/")) {
      sendJson(res, 404, { error: { code: "not_found", message: "Unknown local API path." } });
      return true;
    }
    return false;
  };
}

module.exports = {
  createApiRouter
};
