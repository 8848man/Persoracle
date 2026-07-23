(function registerPersoracleProjectStore(globalObject) {
  function createPersoracleProjectStore(deps) {
    const projectLimit = Number.isFinite(Number(deps.projectLimit)) && Number(deps.projectLimit) > 0
      ? Number(deps.projectLimit)
      : 3;

    function createProject(seed = {}) {
      return deps.createProject(seed);
    }

    function touchProject(project) {
      if (!project || typeof project !== "object") return project;
      project.updatedAt = new Date().toISOString();
      return project;
    }

    function setProjectField(project, field, value) {
      if (!project || typeof project !== "object") return project;
      project[field] = value;
      return touchProject(project);
    }

    function mergeProject(project, updates) {
      if (!project || typeof project !== "object" || !updates || typeof updates !== "object") return project;
      Object.assign(project, updates);
      return touchProject(project);
    }

    function canCreateProject(state) {
      return !state || !Array.isArray(state.projects) || state.projects.length < projectLimit;
    }

    function createAndOpenProject(state, seed = {}) {
      if (!canCreateProject(state)) return null;
      const project = createProject(seed);
      state.projects.unshift(project);
      state.activeProjectId = project.id;
      state.ui.view = "project";
      state.ui.step = "define";
      return project;
    }

    function openProject(state, projectId) {
      state.activeProjectId = projectId;
      state.ui.view = "project";
      state.ui.step = "define";
      return getActiveProject(state);
    }

    function deleteProject(state, projectId) {
      if (!state || !Array.isArray(state.projects) || !projectId) return null;
      const index = state.projects.findIndex((item) => item.id === projectId);
      if (index === -1) return null;
      const deletingActiveProject = state.activeProjectId === projectId;
      const deleted = state.projects.splice(index, 1)[0];
      if (deletingActiveProject) {
        const nextProject = state.projects[index] || state.projects[index - 1] || null;
        state.activeProjectId = nextProject ? nextProject.id : "";
      }
      state.ui.view = "workspace";
      state.ui.step = "define";
      return deleted;
    }

    function getActiveProject(state) {
      if (!state || !Array.isArray(state.projects) || !state.projects.length) return null;
      const project = state.projects.find((item) => item.id === state.activeProjectId) || state.projects[0];
      if (project && state.activeProjectId !== project.id) state.activeProjectId = project.id;
      return project || null;
    }

    return {
      createProject,
      touchProject,
      setProjectField,
      mergeProject,
      canCreateProject,
      getProjectLimit: () => projectLimit,
      createAndOpenProject,
      openProject,
      deleteProject,
      getActiveProject
    };
  }

  globalObject.createPersoracleProjectStore = createPersoracleProjectStore;
})(window);
