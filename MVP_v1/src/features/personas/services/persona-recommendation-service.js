(function registerPersoraclePersonaRecommendationService(globalObject) {
  function createPersoraclePersonaRecommendationService(deps) {
    async function requestPersonaRecommendations(project, rotation = Number(project.recommendationRefreshCount) || 0) {
      const fallbackIds = getLocalRecommendedPersonaIds(project, rotation);
      const aiResult = await deps.requestAi("persona-recommend", {
        lang: deps.currentLang(),
        count: 5,
        rotation,
        project: deps.getProjectAiPayload(project),
        personas: deps.getLibrary(project).map((persona) => deps.getPersonaAiPayload(persona, project))
      });
      return {
        ids: normalizeRecommendedPersonaIds(aiResult, fallbackIds, project, rotation),
        aiResult
      };
    }

    function getLocalRecommendedPersonaIds(project, rotation = Number(project.recommendationRefreshCount) || 0) {
      return recommendForProject(project, rotation).slice(0, 5).map((persona) => persona.id);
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
      return diversifyPersonaIds(ids, fallbackIds, project, rotation).slice(0, 5);
    }

    function diversifyPersonaIds(candidateIds, fallbackIds, project, rotation = 0) {
      const validIds = new Set(deps.getLibrary(project).map((persona) => persona.id));
      const orderedIds = [...candidateIds, ...fallbackIds]
        .map((id) => String(id || "").trim())
        .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
      const scored = orderedIds.map((id, index) => {
        const persona = deps.getPersonaById(id, project);
        return {
          persona,
          score: 100 - index * 3 + (deps.hashString(`${project.id}|${rotation}|${id}|normalize`) % 7)
        };
      }).filter((item) => item.persona);
      return selectDiversePersonas(scored, 5, rotation).map((persona) => persona.id);
    }

    function recommendForProject(project, rotation = 0) {
      const text = [
        project.name,
        project.audience,
        project.problem,
        project.solution,
        project.pricing,
        project.alternative,
        project.narrative,
        project.summary && project.summary.oneLine,
        project.summary && project.summary.solution
      ].join(" ").toLowerCase();
      const completed = deps.estimateProjectCompleteness(project);
      const scored = deps.getLibrary(project)
        .map((persona, index) => {
          let score = 0;
          (persona.tags || []).forEach((tag) => {
            if (text.includes(tag)) score += 14;
          });
          if (text.includes("ai") && ["PP-001", "PP-004", "PP-023", "PP-037", "PP-047"].includes(persona.id)) score += 9;
          if (text.includes("landing") && ["PP-003", "PP-005", "PP-009", "PP-038"].includes(persona.id)) score += 9;
          if ((text.includes("local") || text.includes("\uACF5\uAC04") || text.includes("\uB300\uC5EC") || text.includes("\uB300\uAD00")) && ["PP-007", "PP-029", "PP-030", "PP-031", "PP-033", "PP-049"].includes(persona.id)) score += 9;
          if (text.includes("privacy") && ["PP-020", "PP-021", "PP-032", "PP-038"].includes(persona.id)) score += 9;
          if ((text.includes("space") || text.includes("venue") || text.includes("rental") || text.includes("booking") || text.includes("\uC5F0\uC2B5\uC2E4") || text.includes("\uD569\uC8FC\uC2E4")) && ["PP-007", "PP-020", "PP-024", "PP-029", "PP-030", "PP-031", "PP-033", "PP-036", "PP-038", "PP-049"].includes(persona.id)) score += 12;
          score += completed / 10;
          score += (deps.hashString(`${project.id}-${persona.id}`) % 7) - index / 100;
          score += (deps.hashString(`${project.id}-${rotation}-${persona.id}`) % 13) - 6;
          return { persona, score };
        });
      return selectDiversePersonas(scored, 5, rotation);
    }

    function selectDiversePersonas(scored, count, rotation = 0) {
      const pool = [...scored].sort((a, b) => b.score - a.score);
      const selected = [];
      while (selected.length < count && pool.length) {
        let bestIndex = 0;
        let bestValue = -Infinity;
        pool.forEach((item, index) => {
          const category = getPersonaCategory(item.persona);
          const categoryCount = selected.filter((persona) => getPersonaCategory(persona) === category).length;
          const riskCount = selected.filter((persona) => persona.risk === item.persona.risk).length;
          const adoptionCount = selected.filter((persona) => persona.adoption === item.persona.adoption).length;
          const priceCount = selected.filter((persona) => persona.price === item.persona.price).length;
          const rotationJitter = deps.hashString(`${rotation}|${item.persona.id}|${index}`) % 5;
          const adjustedScore = item.score - categoryCount * 18 - riskCount * 4 - adoptionCount * 3 - priceCount * 2 + rotationJitter;
          if (adjustedScore > bestValue) {
            bestValue = adjustedScore;
            bestIndex = index;
          }
        });
        const picked = pool.splice(bestIndex, 1)[0];
        selected.push(picked.persona);
      }
      return selected;
    }

    function getPersonaCategory(persona) {
      const text = [
        persona.name,
        persona.context,
        persona.summary,
        persona.goal,
        persona.pain,
        ...(persona.tags || [])
      ].join(" ").toLowerCase();
      const has = (...keywords) => keywords.some((keyword) => text.includes(keyword));
      if (has("devops", "developer", "api", "technical", "infra", "data", "ml")) return "technical";
      if (has("legal", "privacy", "compliance", "procurement", "government", "security")) return "governance";
      if (has("growth", "marketing", "sales", "conversion", "ecommerce", "ads")) return "growth-sales";
      if (has("product", "research", "ux", "accessibility", "evidence", "roadmap")) return "product-research";
      if (has("smb", "local", "restaurant", "retail", "salon", "real estate", "fitness", "hospitality")) return "local-operator";
      if (has("creator", "content", "community", "game", "streaming")) return "creator-community";
      if (has("student", "education", "teacher", "learner", "career", "teen", "senior", "consumer", "family", "travel")) return "consumer-life";
      if (has("operations", "warehouse", "support", "hr", "finance", "executive", "consulting")) return "business-ops";
      if (has("investor", "mentor", "startup", "founder", "indie")) return "startup-strategy";
      return "general";
    }

    return {
      requestPersonaRecommendations,
      getLocalRecommendedPersonaIds,
      applyRecommendedPersonaIds,
      syncRecommendedWithSelection,
      normalizePersonaIdList,
      normalizeRecommendedPersonaIds
    };
  }

  globalObject.createPersoraclePersonaRecommendationService = createPersoraclePersonaRecommendationService;
})(window);
