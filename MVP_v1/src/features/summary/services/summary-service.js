(function registerPersoracleSummaryService(globalObject) {
  function createPersoracleSummaryService(deps) {
    async function requestProjectSummary(project) {
      const input = await deps.requestAi("project-summary", {
        lang: deps.currentLang(),
        project: getProjectSummaryPayload(project)
      });
      return normalizeGeneratedSummary(input, project) || buildProjectSummary(project);
    }

    function canGenerateSummary(project) {
      if (!project) return false;
      const narrative = String(project.narrative || "").trim();
      const title = deps.isDefaultProjectName(project.name) ? "" : String(project.name || "").trim();
      const audience = String(project.audience || "").trim();
      const problem = String(project.problem || "").trim();
      const solution = String(project.solution || "").trim();
      const pricing = String(project.pricing || "").trim();
      const alternative = String(project.alternative || "").trim();
      const totalLength = [title, audience, problem, solution, pricing, alternative, narrative].join(" ").trim().length;
      return narrative.length >= 18 || ((problem || solution) && totalLength >= 18);
    }

    function getProjectSummaryPayload(project) {
      return {
        name: project.name,
        audience: project.audience,
        problem: project.problem,
        solution: project.solution,
        pricing: project.pricing,
        alternative: project.alternative
      };
    }

    function buildProjectSummary(project) {
      const audience = project.audience.trim() || deps.t("summary.defaultAudience");
      const problem = project.problem.trim() || deps.t("summary.defaultProblem");
      const solution = project.solution.trim() || deps.t("summary.defaultSolution");
      const pricing = project.pricing.trim() || deps.t("summary.defaultPricing");
      const alternative = project.alternative.trim() || deps.t("summary.defaultAlternative");
      const name = project.name || deps.t("project.untitled");
      return {
        lang: deps.currentLang(),
        oneLine: deps.t("summary.oneLine", { name, audience }),
        audience,
        problem,
        solution,
        pricing,
        alternative,
        valueProof: solution.length > 90 ? deps.compactLine(solution) : solution,
        unknowns: [
          project.pricing ? deps.t("summary.unknownWithPricing") : deps.t("summary.unknownNoPricing"),
          deps.t("summary.unknownObjection"),
          deps.t("summary.unknownSignal")
        ],
        generatedAt: new Date().toISOString()
      };
    }

    function normalizeGeneratedSummary(input, project) {
      if (!input || typeof input !== "object") return null;
      const fallback = buildProjectSummary(project);
      const unknowns = Array.isArray(input.unknowns)
        ? input.unknowns.map((item) => String(item || "").trim()).filter(Boolean).slice(0, 3)
        : [];
      while (unknowns.length < 3) {
        unknowns.push(fallback.unknowns[unknowns.length] || fallback.unknowns[0]);
      }
      return {
        lang: deps.currentLang(),
        oneLine: String(input.oneLine || fallback.oneLine).trim(),
        audience: String(input.audience || fallback.audience).trim(),
        problem: String(input.problem || fallback.problem).trim(),
        solution: String(input.solution || fallback.solution).trim(),
        pricing: String(input.pricing || fallback.pricing).trim(),
        alternative: String(input.alternative || fallback.alternative).trim(),
        valueProof: String(input.valueProof || fallback.valueProof).trim(),
        unknowns,
        generatedAt: new Date().toISOString()
      };
    }

    function getSummaryView(project) {
      if (!project.summary) return null;
      return project.summary.lang === deps.currentLang() ? project.summary : buildProjectSummary(project);
    }

    function getEmptySummaryPreview(project) {
      const name = deps.isDefaultProjectName(project.name) ? deps.t("project.untitled") : project.name;
      const audience = project.audience.trim();
      const solution = project.solution.trim();
      return {
        oneLine: audience ? deps.t("summary.oneLine", { name, audience }) : deps.t("summary.emptyOneLine"),
        audience: audience || deps.t("summary.emptyAudience"),
        valueProof: solution ? deps.compactLine(solution) : deps.t("summary.emptyValueProof"),
        unknown: project.pricing ? deps.t("summary.unknownWithPricing") : deps.t("summary.emptyUnknown")
      };
    }

    return {
      requestProjectSummary,
      canGenerateSummary,
      getProjectSummaryPayload,
      buildProjectSummary,
      normalizeGeneratedSummary,
      getSummaryView,
      getEmptySummaryPreview
    };
  }

  globalObject.createPersoracleSummaryService = createPersoracleSummaryService;
})(window);
