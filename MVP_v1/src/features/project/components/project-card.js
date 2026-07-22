(function registerPersoracleProjectCardComponent(globalObject) {
  function createPersoracleProjectCardComponent(deps) {
    function renderProjectCard(project, activeProjectId) {
      const latestRun = deps.getLatestRun(project);
      const signal = latestRun ? deps.averageSignal(latestRun) : deps.estimateProjectCompleteness(project);
      const summary = deps.getSummaryView(project);
      const status = latestRun ? deps.t("project.status.results") : project.summary ? deps.t("project.status.summary") : deps.t("project.status.draft");
      return `
      <button class="project-card ${project.id === activeProjectId ? "is-active" : ""}" type="button" data-open-project="${deps.escapeHTML(project.id)}">
        <div>
          <p class="eyebrow">${deps.escapeHTML(status)}</p>
          <h3>${deps.escapeHTML(project.name || deps.t("project.untitled"))}</h3>
          <p>${deps.escapeHTML(deps.compactLine(project.summary ? summary.oneLine : project.problem || deps.t("project.noBrief")))}</p>
        </div>
        <div class="card-meta">
          <span class="status-label">${deps.escapeHTML(deps.t("result.signal", { value: signal }))}</span>
          <span class="status-label">${project.selectedPersonaIds.length} ${deps.escapeHTML(deps.t("metric.personas"))}</span>
          <span class="status-label">${project.insights.length} ${deps.escapeHTML(deps.t("metric.insights"))}</span>
        </div>
      </button>
    `;
    }

    return {
      renderProjectCard
    };
  }

  globalObject.createPersoracleProjectCardComponent = createPersoracleProjectCardComponent;
})(window);
