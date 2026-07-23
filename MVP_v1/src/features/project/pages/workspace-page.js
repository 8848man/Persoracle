(function registerPersoracleProjectWorkspacePage(globalObject) {
  function createPersoracleProjectWorkspacePage(deps) {
    function renderWorkspacePage(projects, activeProjectId, activeProject) {
      if (!projects.length) {
        return {
          projectListHtml: `
            <article class="empty-project-state">
              <p class="eyebrow">${deps.escapeHTML(deps.t("workspace.eyebrow"))}</p>
              <h3>${deps.escapeHTML(deps.t("workspace.emptyTitle"))}</h3>
              <p>${deps.escapeHTML(deps.t("workspace.emptyCopy"))}</p>
            </article>
          `,
          activeProjectName: deps.t("workspace.emptyTitle"),
          workspaceSelected: "0",
          workspaceSignal: "0"
        };
      }
      return {
        projectListHtml: projects.map((project) => deps.renderProjectCard(project, activeProjectId)).join(""),
        activeProjectName: activeProject.name || deps.t("project.untitled"),
        workspaceSelected: String(activeProject.selectedPersonaIds.length),
        workspaceSignal: String(deps.getProjectSignal(activeProject))
      };
    }

    function renderProjectChrome(project) {
      if (!project || !project.id) {
        return {
          title: deps.t("workspace.emptyTitle"),
          signal: "0",
          selected: "0",
          insightCount: "0"
        };
      }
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
