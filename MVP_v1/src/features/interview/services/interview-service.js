(function registerPersoracleInterviewService(globalObject) {
  function createPersoracleInterviewService(deps) {
    async function requestInterviewReply(question, persona, feedback, project, messages) {
      const input = await deps.requestAi("persona-interview", {
        lang: deps.currentLang(),
        project: deps.getProjectAiPayload(project),
        persona: deps.getPersonaAiPayload(persona, project),
        feedback: deps.getFeedbackAiPayload(feedback, persona, project),
        messages
      });
      return normalizeInterviewReply(input) || buildInterviewReply(question, persona, feedback, project);
    }

    async function requestInterviewSummary(interview, persona, feedback, project, messages) {
      const input = await deps.requestAi("interview-summary", {
        lang: deps.currentLang(),
        project: deps.getProjectAiPayload(project),
        persona: deps.getPersonaAiPayload(persona, project),
        feedback: deps.getFeedbackAiPayload(feedback, persona, project),
        messages
      });
      return normalizeInterviewSummary(input, interview, persona, feedback, project) ||
        buildLocalInterviewSummary(interview, persona, feedback, project);
    }

    function normalizeInterviewReply(input) {
      if (typeof input === "string") return input.trim();
      if (!input || typeof input !== "object") return "";
      return String(input.reply || "").trim();
    }

    function buildInterviewReply(question, persona, feedback, project) {
      const displayName = deps.getPersonaDisplayName(persona, project);
      const lower = question.toLowerCase();
      const view = deps.getFeedbackView(feedback, persona, project);
      const personaView = deps.getPersonaLocalizedView(persona);
      const summary = deps.getSummaryView(project);
      const fact = summary ? summary.solution : project.solution || deps.t("feedback.defaultFact");
      if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost") || lower.includes("가격") || lower.includes("비용")) {
        return deps.t("interview.replyPrice", { name: displayName, question: view.unansweredQuestion });
      }
      if (lower.includes("why") || lower.includes("reject") || lower.includes("왜") || lower.includes("거절")) {
        return deps.t("interview.replyWhy", { name: displayName, goal: personaView.goal, pain: personaView.pain.toLowerCase() });
      }
      if (lower.includes("improve") || lower.includes("change") || lower.includes("개선") || lower.includes("변경")) {
        return deps.t("interview.replyImprove", { name: displayName, improvement: view.improvement, fact: deps.compactLine(fact) });
      }
      return deps.t("interview.replyDefault", { name: displayName, adoptReason: view.adoptReason, rejectReason: view.rejectReason });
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
      requestInterviewReply,
      requestInterviewSummary,
      normalizeInterviewReply,
      buildInterviewReply,
      buildLocalInterviewSummary,
      normalizeInterviewSummary
    };
  }

  globalObject.createPersoracleInterviewService = createPersoracleInterviewService;
})(window);
