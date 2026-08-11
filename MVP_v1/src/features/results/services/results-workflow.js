(function registerPersoracleResultsWorkflow(globalObject) {
  function createPersoracleResultsWorkflow(deps) {
    async function runValidation() {
      const project = deps.getActiveProject();
      if (!project.summary) {
        deps.showToast(deps.t("toast.summaryFirst"));
        deps.setStep("define");
        return;
      }
      if (project.selectedPersonaIds.length < 3) {
        deps.showToast(deps.t("toast.selectThree"));
        deps.setStep("personas");
        return;
      }
      deps.setButtonBusy(deps.els.runValidation, true);
      deps.document.body.classList.add("is-busy");
      const stages = [
        { label: deps.t("progress.queue"), value: 12 },
        { label: deps.t("progress.context"), value: 32 },
        { label: deps.t("progress.validation"), value: 62 },
        { label: deps.t("progress.insight"), value: 86 },
        { label: deps.t("progress.completed"), value: 100 }
      ];
      const selectedPersonas = project.selectedPersonaIds.map(deps.getPersonaById).filter(Boolean);
      const validationRequest = deps.feedbackService.requestPersonaValidation(project, selectedPersonas);
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("validation_requested", {
          projectId: project.id,
          props: {
            selectedPersonaCount: selectedPersonas.length
          }
        });
      }

      updateProgress(stages[0]);
      await deps.delay(420);
      updateProgress(stages[1]);
      await deps.delay(420);
      updateProgress(stages[2]);
      await deps.delay(420);
      updateProgress(stages[3]);

      try {
        const feedback = await validationRequest;
        const run = {
          id: `run-${Date.now()}`,
          status: "completed",
          createdAt: new Date().toISOString(),
          feedback
        };
        updateProgress(stages[4]);
        project.validationRuns.unshift(run);
        project.insights.unshift(...extractInsights(project, run));
        deps.projectStore.touchProject(project);
        deps.saveState();
        deps.setButtonBusy(deps.els.runValidation, false);
        deps.document.body.classList.remove("is-busy");
        deps.render();
        if (typeof deps.trackEvent === "function") {
          deps.trackEvent("validation_completed", {
            projectId: project.id,
            status: "success",
            props: {
              selectedPersonaCount: selectedPersonas.length,
              feedbackCount: feedback.length
            }
          });
        }
        deps.showToast(deps.t("toast.validationSaved"));
      } catch (error) {
        if (typeof deps.trackEvent === "function") {
          deps.trackEvent("validation_failed", {
            projectId: project.id,
            status: "error",
            props: {
              selectedPersonaCount: selectedPersonas.length
            }
          });
        }
        throw error;
      }
    }

    function updateProgress(stage) {
      deps.progressPanelComponent.applyProgress(stage, deps.els);
    }

    function generateFeedback(persona, project, index) {
      return deps.feedbackService.generateFeedback(persona, project, index);
    }

    function normalizeValidationFeedback(input, project) {
      return deps.feedbackService.normalizeValidationFeedback(input, project);
    }

    function normalizeEnum(value, allowed, fallback) {
      return deps.feedbackService.normalizeEnum(value, allowed, fallback);
    }

    function intentFromScore(score) {
      return deps.feedbackService.intentFromScore(score);
    }

    function buildVerdict(persona, intent, project = deps.getActiveProject()) {
      return deps.feedbackService.buildVerdict(persona, intent, project);
    }

    function getPersonaDetailsForProject(persona, project) {
      return deps.feedbackService.getPersonaDetailsForProject(persona, project);
    }

    function buildAdoptReason(persona, fact, personaDetails) {
      return deps.feedbackService.buildAdoptReason(persona, fact, personaDetails);
    }

    function buildRejectReason(persona, alternative, personaDetails) {
      return deps.feedbackService.buildRejectReason(persona, alternative, personaDetails);
    }

    function buildQuestion(persona, audience, personaDetails = "") {
      return deps.feedbackService.buildQuestion(persona, audience, personaDetails);
    }

    function buildImprovement(persona, personaDetails = "") {
      return deps.feedbackService.buildImprovement(persona, personaDetails);
    }

    function getFeedbackView(feedback, persona, project) {
      return deps.feedbackService.getFeedbackView(feedback, persona, project);
    }

    function extractInsights(project, run) {
      return deps.resultInsightService.extractInsights(project, run);
    }

    function getInsightView(insight) {
      return deps.resultInsightService.getInsightView(insight, deps.getActiveProject());
    }

    return {
      runValidation,
      updateProgress,
      generateFeedback,
      normalizeValidationFeedback,
      normalizeEnum,
      intentFromScore,
      buildVerdict,
      getPersonaDetailsForProject,
      buildAdoptReason,
      buildRejectReason,
      buildQuestion,
      buildImprovement,
      getFeedbackView,
      extractInsights,
      getInsightView
    };
  }

  globalObject.createPersoracleResultsWorkflow = createPersoracleResultsWorkflow;
})(window);
