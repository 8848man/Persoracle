(function registerPersoracleProjectWorkspacePage(globalObject) {
  function createPersoracleProjectWorkspacePage(deps) {
    function renderWorkspacePage(projects, activeProjectId, activeProject) {
      return {
        projectListHtml: projects.map((project) => deps.renderProjectCard(project, activeProjectId)).join(""),
        activeProjectName: activeProject.name || deps.t("project.untitled"),
        workspaceSelected: String(activeProject.selectedPersonaIds.length),
        workspaceSignal: String(deps.getProjectSignal(activeProject))
      };
    }

    function renderProjectChrome(project) {
      return {
        title: project.name || deps.t("project.untitled"),
        signal: String(deps.getProjectSignal(project)),
        selected: String(project.selectedPersonaIds.length),
        insightCount: String(project.insights.length)
      };
    }

    return {
      renderWorkspacePage,
      renderProjectChrome
    };
  }

  globalObject.createPersoracleProjectWorkspacePage = createPersoracleProjectWorkspacePage;
})(window);
