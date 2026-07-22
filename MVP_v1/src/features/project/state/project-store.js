(function registerPersoracleProjectStore(globalObject) {
  function createPersoracleProjectStore(deps) {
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

    function createAndOpenProject(state, seed = {}) {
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

    function getActiveProject(state) {
      let project = state.projects.find((item) => item.id === state.activeProjectId);
      if (!project) {
        project = state.projects[0] || createProject();
        if (!state.projects.length) state.projects.push(project);
        state.activeProjectId = project.id;
      }
      return project;
    }

    return {
      createProject,
      touchProject,
      setProjectField,
      mergeProject,
      createAndOpenProject,
      openProject,
      getActiveProject
    };
  }

  globalObject.createPersoracleProjectStore = createPersoracleProjectStore;
})(window);
