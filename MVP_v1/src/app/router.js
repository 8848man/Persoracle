(function registerPersoracleAppRouter(globalObject) {
  function createPersoracleAppRouter(deps) {
    function renderViews(state, els) {
      const view = deps.uiStore.getView(state);
      const step = deps.uiStore.getStep(state);
      deps.document.body.dataset.view = view;
      els.landingView.hidden = view !== "landing";
      els.workspaceView.hidden = view !== "workspace";
      els.projectView.hidden = view !== "project";
      deps.document.querySelectorAll(".step-panel").forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.stepPanel === step);
      });
      deps.document.querySelectorAll(".step-button").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.step === step);
      });
    }

    function showView(view, state) {
      const previousView = deps.uiStore.getView(state);
      deps.uiStore.setView(state, view);
      deps.saveState();
      deps.render();
      if (view === "landing") deps.window.setTimeout(deps.resizeCanvas, 0);
      if (view !== previousView && typeof deps.onViewChanged === "function") {
        deps.onViewChanged(view, previousView, state);
      }
    }

    function setStep(step, state, shouldSave = true) {
      const previousStep = deps.uiStore.getStep(state);
      if (!deps.uiStore.setStep(state, step)) return;
      if (step === "personas") deps.ensureRecommendations(deps.getActiveProject(), true);
      if (shouldSave) deps.saveState();
      deps.render();
      if (step !== previousStep && typeof deps.onStepChanged === "function") {
        deps.onStepChanged(step, previousStep, state);
      }
    }

    return {
      renderViews,
      showView,
      setStep
    };
  }

  globalObject.createPersoracleAppRouter = createPersoracleAppRouter;
})(window);
