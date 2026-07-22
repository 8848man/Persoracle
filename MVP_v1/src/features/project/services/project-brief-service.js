(function registerPersoracleProjectBriefService(globalObject) {
  function createPersoracleProjectBriefService(deps) {
    function normalizeSyncedFields(input) {
      if (!input || typeof input !== "object") return null;
      return {
        audience: String(input.audience || "").trim(),
        problem: String(input.problem || "").trim(),
        solution: String(input.solution || "").trim(),
        pricing: String(input.pricing || "").trim(),
        alternative: String(input.alternative || "").trim()
      };
    }

    function hasSyncedField(input) {
      return Boolean(input && ["audience", "problem", "solution", "pricing", "alternative"].some((field) => input[field]));
    }

    function buildNarrativeFromStructured(project) {
      const parts = [];
      if (project.audience) parts.push(`${deps.t("define.targetAudience")}: ${project.audience}`);
      if (project.problem) parts.push(`${deps.t("define.problem")}: ${project.problem}`);
      if (project.solution) parts.push(`${deps.t("define.solution")}: ${project.solution}`);
      if (project.pricing) parts.push(`${deps.t("define.pricing")}: ${project.pricing}`);
      if (project.alternative) parts.push(`${deps.t("define.alternative")}: ${project.alternative}`);
      return parts.join("\n");
    }

    function getExampleBrief() {
      return deps.exampleBriefs[deps.currentLang()] || deps.exampleBriefs.en;
    }

    function countFilledBriefFields(project) {
      return ["audience", "problem", "solution", "pricing", "alternative"].filter((field) => String(project[field] || "").trim()).length;
    }

    function getMissingBriefFields(project) {
      const labelMap = {
        audience: deps.t("define.targetAudience"),
        problem: deps.t("define.problem"),
        solution: deps.t("define.solution"),
        pricing: deps.t("define.pricing"),
        alternative: deps.t("define.alternative")
      };
      return Object.keys(labelMap).filter((field) => !String(project[field] || "").trim()).map((field) => labelMap[field]);
    }

    function isProjectBriefEmpty(project) {
      return deps.isDefaultProjectName(project.name) && countFilledBriefFields(project) === 0 && !String(project.narrative || "").trim();
    }

    return {
      normalizeSyncedFields,
      hasSyncedField,
      buildNarrativeFromStructured,
      getExampleBrief,
      isProjectBriefEmpty,
      countFilledBriefFields,
      getMissingBriefFields
    };
  }

  globalObject.createPersoracleProjectBriefService = createPersoracleProjectBriefService;
})(window);
