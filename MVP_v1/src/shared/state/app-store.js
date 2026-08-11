(function registerPersoracleAppStore(globalObject) {
  function createPersoracleAppStore(deps) {
    function normalizeProject(project) {
      return {
        id: project.id || `proj-${Date.now()}`,
        name: project.name || deps.t("project.untitled"),
        audience: project.audience || "",
        problem: project.problem || "",
        solution: project.solution || "",
        pricing: project.pricing || "",
        alternative: project.alternative || "",
        inputMode: project.inputMode === "structured" ? "structured" : "narrative",
        narrative: project.narrative || "",
        syncState: project.syncState || { fieldCount: 0, missing: [], updatedAt: null },
        summary: project.summary || null,
        selectedPersonaIds: Array.isArray(project.selectedPersonaIds) ? project.selectedPersonaIds : [],
        recommendedPersonaIds: Array.isArray(project.recommendedPersonaIds) ? project.recommendedPersonaIds : [],
        recommendationRefreshCount: Number.isFinite(Number(project.recommendationRefreshCount)) ? Number(project.recommendationRefreshCount) : 0,
        personaInstances: project.personaInstances || {},
        personaPatches: project.personaPatches || {},
        personaPatchMeta: project.personaPatchMeta || {},
        customPersonas: Array.isArray(project.customPersonas) ? project.customPersonas : [],
        validationRuns: Array.isArray(project.validationRuns) ? project.validationRuns : [],
        insights: Array.isArray(project.insights) ? project.insights : [],
        interviewSummaries: Array.isArray(project.interviewSummaries) ? project.interviewSummaries : [],
        memos: Array.isArray(project.memos) ? project.memos : [],
        createdAt: project.createdAt || new Date().toISOString(),
        updatedAt: project.updatedAt || new Date().toISOString()
      };
    }

    function createProject(seed = {}) {
      const timestamp = Date.now();
      return normalizeProject({
        id: `proj-${timestamp}-${Math.random().toString(16).slice(2, 7)}`,
        name: seed.name || deps.t("project.untitled"),
        audience: seed.audience || "",
        problem: seed.problem || "",
        solution: seed.solution || "",
        pricing: seed.pricing || "",
        alternative: seed.alternative || "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    function normalizeState(input) {
      const currentLanguage = deps.getActiveLanguage();
      const hasProjects = Array.isArray(input.projects);
      const projects = hasProjects ? input.projects.map(normalizeProject) : [createProject()];
      const preferences = { motion: true, lang: currentLanguage, ...(input.preferences || {}) };
      if (!deps.supportedLangs.includes(preferences.lang)) preferences.lang = currentLanguage;
      deps.setActiveLanguage(preferences.lang);
      return {
        version: 2,
        activeProjectId: input.activeProjectId || (projects[0] ? projects[0].id : ""),
        projects,
        preferences,
        ui: {
          view: input.ui && input.ui.view ? input.ui.view : "landing",
          step: input.ui && input.ui.step ? input.ui.step : "define"
        }
      };
    }

    function loadState() {
      try {
        const raw = deps.storage.getItem(deps.storageKey);
        if (raw) {
          return normalizeState(JSON.parse(raw));
        }
      } catch (error) {
        console.warn("Could not load MVP state", error);
      }
      const firstProject = createProject({
        name: "AI landing page validation",
        audience: "Startup teams and product builders",
        problem: "Teams write landing pages before they know which Persona objections will block purchase intent.",
        solution: "A local MVP that recommends Personas, runs simulated validation, and extracts action-ready insight signals.",
        pricing: "Free local prototype now, paid team workspace later",
        alternative: "Generic AI chat, manual interviews, or ad-hoc founder feedback"
      });
      firstProject.summary = deps.buildProjectSummary(firstProject);
      firstProject.selectedPersonaIds = deps.getLocalRecommendedPersonaIds(firstProject, 0);
      firstProject.recommendedPersonaIds = [...firstProject.selectedPersonaIds];
      deps.ensurePersonaInstances(firstProject, firstProject.selectedPersonaIds);
      return {
        version: 2,
        activeProjectId: firstProject.id,
        projects: [firstProject],
        preferences: { motion: true, lang: deps.getActiveLanguage() },
        ui: { view: "landing", step: "define" }
      };
    }

    function saveState(state) {
      deps.storage.setItem(deps.storageKey, JSON.stringify(state));
    }

    function clearState() {
      deps.storage.removeItem(deps.storageKey);
    }

    function getActiveProject(state) {
      if (!state || !Array.isArray(state.projects) || !state.projects.length) return null;
      const project = state.projects.find((item) => item.id === state.activeProjectId) || state.projects[0];
      if (project && state.activeProjectId !== project.id) state.activeProjectId = project.id;
      return project || null;
    }

    return {
      loadState,
      saveState,
      clearState,
      createProject,
      getActiveProject,
      normalizeState,
      normalizeProject
    };
  }

  globalObject.createPersoracleAppStore = createPersoracleAppStore;
})(window);
