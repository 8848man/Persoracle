(function registerPersoracleProgressPanelComponent(globalObject) {
  function createPersoracleProgressPanelComponent() {
    function applyProgress(stage, elements) {
      if (!stage) return;
      elements.progressStage.textContent = stage.label;
      elements.progressValue.textContent = `${stage.value}%`;
      elements.progressBar.style.width = `${stage.value}%`;
      const track = elements.progressBar.closest(".progress-track");
      track.setAttribute("aria-valuenow", String(stage.value));
    }

    return {
      applyProgress
    };
  }

  globalObject.createPersoracleProgressPanelComponent = createPersoracleProgressPanelComponent;
})(window);
