(function registerPersoraclePersonaRecommendationService(globalObject) {
  function createPersoraclePersonaRecommendationService(deps) {
    function getLocalRecommendedPersonaIds(project, rotation = Number(project.recommendationRefreshCount) || 0) {
      return deps.recommendForProject(project, rotation).slice(0, 5).map((persona) => persona.id);
    }

    function applyRecommendedPersonaIds(project, ids, selectIfEmpty) {
      project.recommendedPersonaIds = ids;
      deps.ensurePersonaInstances(project, ids);
      if (selectIfEmpty || project.selectedPersonaIds.length === 0) {
        project.selectedPersonaIds = [...ids];
      }
      syncRecommendedWithSelection(project);
      deps.touchProject(project);
    }

    function syncRecommendedWithSelection(project, focusedId = "") {
      if (!project) return;
      const validIds = new Set(deps.getLibrary(project).map((persona) => persona.id));
      const selectedIds = normalizePersonaIdList(project.selectedPersonaIds, validIds);
      const recommendedIds = normalizePersonaIdList(project.recommendedPersonaIds, validIds);
      const nextIds = [];
      const add = (id) => {
        if (validIds.has(id) && !nextIds.includes(id) && nextIds.length < 5) nextIds.push(id);
      };
      if (selectedIds.includes(focusedId)) add(focusedId);
      selectedIds.forEach(add);
      recommendedIds.forEach(add);
      project.selectedPersonaIds = selectedIds.slice(0, 5);
      project.recommendedPersonaIds = nextIds;
      deps.ensurePersonaInstances(project, nextIds);
    }

    function normalizePersonaIdList(ids, validIds) {
      return (Array.isArray(ids) ? ids : [])
        .map((id) => String(id || "").trim())
        .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
    }

    function normalizeRecommendedPersonaIds(input, fallbackIds, project, rotation = 0) {
      const validIds = new Set(deps.getLibrary(project).map((persona) => persona.id));
      const rawIds = Array.isArray(input && input.personaIds) ? input.personaIds : [];
      const ids = rawIds
        .map((id) => String(id || "").trim())
        .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
      fallbackIds.forEach((id) => {
        if (ids.length < 5 && validIds.has(id) && !ids.includes(id)) ids.push(id);
      });
      return deps.diversifyPersonaIds(ids, fallbackIds, project, rotation).slice(0, 5);
    }

    return {
      getLocalRecommendedPersonaIds,
      applyRecommendedPersonaIds,
      syncRecommendedWithSelection,
      normalizePersonaIdList,
      normalizeRecommendedPersonaIds
    };
  }

  globalObject.createPersoraclePersonaRecommendationService = createPersoraclePersonaRecommendationService;
})(window);
