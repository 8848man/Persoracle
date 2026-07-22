(function registerPersoracleInterviewService(globalObject) {
  function createPersoracleInterviewService(deps) {
    function normalizeInterviewReply(input) {
      if (typeof input === "string") return input.trim();
      if (!input || typeof input !== "object") return "";
      return String(input.reply || "").trim();
    }

    function buildLocalInterviewSummary(interview, persona, feedback, project) {
      const userQuestions = interview.messages.filter((message) => message.role === "user").map((message) => message.content);
      const feedbackView = deps.getFeedbackView(feedback, persona, project);
      return {
        id: `iv-${Date.now()}`,
        personaId: interview.personaId,
        createdAt: new Date().toISOString(),
        summary: deps.t("interview.summary", { name: deps.getPersonaDisplayName(persona, project), topic: userQuestions[0] || feedbackView.unansweredQuestion }),
        strongestRemainingObjection: feedbackView.rejectReason,
        recommendedNextEdit: feedbackView.improvement
      };
    }

    function normalizeInterviewSummary(input, interview, persona, feedback, project) {
      if (!input || typeof input !== "object") return null;
      const fallback = buildLocalInterviewSummary(interview, persona, feedback, project);
      const evidence = Array.isArray(input.evidence)
        ? input.evidence.map((item) => String(item || "").trim()).filter(Boolean).slice(0, 2)
        : [];
      return {
        ...fallback,
        source: "gemini",
        summary: String(input.summary || fallback.summary).trim(),
        strongestRemainingObjection: String(input.strongestRemainingObjection || fallback.strongestRemainingObjection).trim(),
        recommendedNextEdit: String(input.recommendedNextEdit || fallback.recommendedNextEdit).trim(),
        insightClaim: String(input.insightClaim || "").trim(),
        evidence: evidence.length ? evidence : [fallback.summary, fallback.strongestRemainingObjection],
        impact: deps.normalizeEnum(input.impact, ["low", "medium", "high"], "medium"),
        confidence: deps.normalizeEnum(input.confidence, ["low", "medium", "high"], feedback.confidence || "medium"),
        recommendedAction: String(input.recommendedAction || input.recommendedNextEdit || fallback.recommendedNextEdit).trim()
      };
    }

    return {
      normalizeInterviewReply,
      buildLocalInterviewSummary,
      normalizeInterviewSummary
    };
  }

  globalObject.createPersoracleInterviewService = createPersoracleInterviewService;
})(window);
