(function registerPersoracleResultInsightService(globalObject) {
  function createPersoracleResultInsightService(deps) {
    function extractInsights(project, run) {
      const sorted = [...run.feedback].sort((a, b) => a.score - b.score);
      const lowest = sorted[0];
      const highest = sorted[sorted.length - 1];
      const lowPersona = deps.getPersonaById(lowest.personaId);
      const highPersona = deps.getPersonaById(highest.personaId);
      const lowName = lowPersona ? deps.getPersonaDisplayName(lowPersona, project) : lowest.personaDisplayName || lowest.personaId;
      const highName = highPersona ? deps.getPersonaDisplayName(highPersona, project) : highest.personaDisplayName || highest.personaId;
      return [
        {
          id: `ins-${Date.now()}-risk`,
          kind: "risk",
          projectId: project.id,
          sourceType: "validation",
          personaIds: [lowest.personaId],
          claim: deps.t("insight.riskClaim", { name: lowName }),
          evidence: [lowest.rejectReason, lowest.unansweredQuestion],
          impact: lowest.score < 45 ? "high" : "medium",
          confidence: lowest.confidence,
          recommendedAction: lowest.improvement,
          status: "new"
        },
        {
          id: `ins-${Date.now()}-pull`,
          kind: "pull",
          projectId: project.id,
          sourceType: "validation",
          personaIds: [highest.personaId],
          claim: deps.t("insight.pullClaim", { name: highName }),
          evidence: [highest.adoptReason],
          impact: highest.score > 72 ? "high" : "medium",
          confidence: highest.confidence,
          recommendedAction: deps.t("insight.pullAction"),
          status: "new"
        }
      ];
    }

    function getInsightView(insight, project) {
      const persona = deps.getPersonaById((insight.personaIds || [])[0]);
      if (insight.kind === "risk" && persona) {
        return {
          claim: deps.t("insight.riskClaim", { name: deps.getPersonaDisplayName(persona, project) }),
          recommendedAction: deps.buildImprovement(persona)
        };
      }
      if (insight.kind === "pull" && persona) {
        return {
          claim: deps.t("insight.pullClaim", { name: deps.getPersonaDisplayName(persona, project) }),
          recommendedAction: deps.t("insight.pullAction")
        };
      }
      if (insight.kind === "interview" && persona) {
        return {
          claim: deps.t("insight.interviewClaim", { name: deps.getPersonaDisplayName(persona, project) }),
          recommendedAction: insight.recommendedAction || ""
        };
      }
      return {
        claim: insight.claim || "",
        recommendedAction: insight.recommendedAction || ""
      };
    }

    function estimateProjectCompleteness(project) {
      const fields = [project.name, project.audience, project.problem, project.solution, project.pricing, project.alternative];
      const filled = fields.filter((value) => value && value.trim().length > 0).length;
      const lengthScore = Math.min(30, Math.round(((project.problem || "").length + (project.solution || "").length) / 18));
      return deps.clamp(10 + filled * 10 + lengthScore, 0, 92);
    }

    function getProjectSignal(project) {
      const latestRun = getLatestRun(project);
      return latestRun ? averageSignal(latestRun) : estimateProjectCompleteness(project);
    }

    function averageSignal(run) {
      if (!run || !run.feedback || !run.feedback.length) return 0;
      return Math.round(run.feedback.reduce((sum, item) => sum + item.score, 0) / run.feedback.length);
    }

    function getLatestRun(project) {
      return project.validationRuns && project.validationRuns[0];
    }

    return {
      extractInsights,
      getInsightView,
      estimateProjectCompleteness,
      getProjectSignal,
      averageSignal,
      getLatestRun
    };
  }

  globalObject.createPersoracleResultInsightService = createPersoracleResultInsightService;
})(window);
