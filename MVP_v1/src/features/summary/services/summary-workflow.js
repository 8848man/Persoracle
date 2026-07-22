(function registerPersoracleSummaryWorkflow(globalObject) {
  function createPersoracleSummaryWorkflow(deps) {
    function getEmptySummaryPreview(project) {
      return deps.summaryService.getEmptySummaryPreview(project);
    }

    async function runSummaryGeneration() {
      if (deps.isSummaryGenerationActive()) return;
      const project = deps.getActiveProject();
      if (!deps.summaryService.canGenerateSummary(project)) {
        deps.showToast(deps.t("toast.summaryUnavailable"));
        return;
      }
      if (project.inputMode === "narrative") {
        if (!project.narrative.trim() && deps.countFilledBriefFields(project)) {
          project.narrative = deps.buildNarrativeFromStructured(project);
          deps.setBriefForm(project);
        }
        const synced = await deps.syncNarrativeIntoFields(false);
        if (!synced) {
          deps.showToast(deps.t("toast.noNarrative"));
          return;
        }
      }
      deps.setButtonBusy(deps.els.summarizeProject, true);
      deps.setSummaryGenerationActive(true);
      deps.renderSummary();
      try {
        const [summary] = await Promise.all([
          deps.summaryService.requestProjectSummary(project),
          deps.delay(720)
        ]);
        project.summary = summary;
        deps.projectStore.touchProject(project);
        await deps.refreshRecommendationsWithAi(project, true);
        deps.saveState();
        deps.setSummaryGenerationActive(false);
        deps.setButtonBusy(deps.els.summarizeProject, false);
        deps.render();
        deps.showToast(deps.t("toast.summaryGenerated"));
      } finally {
        if (deps.isSummaryGenerationActive()) {
          deps.setSummaryGenerationActive(false);
          deps.setButtonBusy(deps.els.summarizeProject, false);
          deps.renderSummary();
        }
      }
    }

    function canGenerateSummary(project) {
      return deps.summaryService.canGenerateSummary(project);
    }

    function getProjectSummaryPayload(project) {
      return deps.summaryService.getProjectSummaryPayload(project);
    }

    function getProjectAiPayload(project) {
      return {
        id: project.id,
        ...getProjectSummaryPayload(project),
        summary: getSummaryView(project)
      };
    }

    function normalizeGeneratedSummary(input, project) {
      return deps.summaryService.normalizeGeneratedSummary(input, project);
    }

    function buildProjectSummary(project) {
      return deps.summaryService.buildProjectSummary(project);
    }

    function getSummaryView(project) {
      return deps.summaryService.getSummaryView(project);
    }

    return {
      getEmptySummaryPreview,
      runSummaryGeneration,
      canGenerateSummary,
      getProjectSummaryPayload,
      getProjectAiPayload,
      normalizeGeneratedSummary,
      buildProjectSummary,
      getSummaryView
    };
  }

  globalObject.createPersoracleSummaryWorkflow = createPersoracleSummaryWorkflow;
})(window);
