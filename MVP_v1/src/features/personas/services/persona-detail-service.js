(function registerPersoraclePersonaDetailService(globalObject) {
  function createPersoraclePersonaDetailService(deps) {
    function applyRecommendedPersonaDetails(project, ids, aiResult) {
      if (!project.personaPatches) project.personaPatches = {};
      if (!project.personaPatchMeta) project.personaPatchMeta = {};
      const suggestions = normalizeDetailedInfoSuggestions(aiResult);
      ids.forEach((id) => {
        const current = String(project.personaPatches[id] || "").trim();
        if (current && !shouldReplacePersonaDetail(project, id, current)) return;
        const persona = deps.getPersonaById(id);
        const suggested = suggestions.get(id) || buildLocalDetailedInfoSuggestion(persona, project);
        if (suggested) {
          project.personaPatches[id] = suggested;
          project.personaPatchMeta[id] = {
            source: suggestions.has(id) ? "gemini_auto" : "local_auto",
            generatedAt: new Date().toISOString()
          };
        }
      });
    }

    function shouldReplacePersonaDetail(project, id, current) {
      const meta = project.personaPatchMeta && project.personaPatchMeta[id];
      if (meta && String(meta.source || "").includes("auto")) return true;
      return isLegacyAutoPersonaDetail(current);
    }

    function isLegacyAutoPersonaDetail(value) {
      const text = String(value || "").trim();
      if (!text) return false;
      return (text.includes(" evaluating ") && text.includes("Needs proof")) ||
        (text.includes(" \uC785\uC7A5\uC5D0\uC11C ") && text.includes("\uAC80\uD1A0\uD569\uB2C8\uB2E4") && text.includes("\uADFC\uAC70\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4"));
    }

    function normalizeDetailedInfoSuggestions(input) {
      const validIds = new Set(deps.getLibrary().map((persona) => persona.id));
      const map = new Map();
      const rows = Array.isArray(input && input.detailedInfoSuggestions) ? input.detailedInfoSuggestions : [];
      rows.forEach((row) => {
        const personaId = String(row && row.personaId || "").trim();
        const detailedInfo = String(row && row.detailedInfo || "").trim();
        if (validIds.has(personaId) && detailedInfo && !isLowQualityAutoDetail(detailedInfo)) map.set(personaId, detailedInfo);
      });
      return map;
    }

    function isLowQualityAutoDetail(value) {
      const text = String(value || "").trim();
      return isLegacyAutoPersonaDetail(text) ||
        text.includes("\uAC80\uD1A0\uD569\uB2C8\uB2E4") ||
        text.includes("\uADFC\uAC70\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4") ||
        text.includes(" evaluating ") ||
        text.includes("Needs proof");
    }

    function buildLocalDetailedInfoSuggestion(persona, project) {
      if (!persona) return "";
      const projectKind = inferProjectKind(project);
      if (projectKind === "space_rental") return deps.buildPersonaInstanceSpaceRentalDetail(persona, project);
      return deps.buildPersonaInstanceGeneralDetail(persona, project);
    }

    function inferProjectKind(project) {
      const text = [
        project.name,
        project.audience,
        project.problem,
        project.solution,
        project.alternative,
        project.narrative,
        project.summary && project.summary.oneLine,
        project.summary && project.summary.solution
      ].join(" ").toLowerCase();
      const readableSpaceKeywords = [
        "space", "venue", "room", "rental", "rent", "booking", "reservation", "studio", "practice room",
        "\uACF5\uAC04", "\uB300\uC5EC", "\uB300\uAD00", "\uC608\uC57D", "\uC5F0\uC2B5\uC2E4", "\uD569\uC8FC\uC2E4", "\uC2A4\uD29C\uB514\uC624", "\uD30C\uD2F0\uB8F8", "\uACF5\uC720\uACF5\uAC04"
      ];
      if (readableSpaceKeywords.some((keyword) => text.includes(keyword))) return "space_rental";
      const spaceKeywords = [
        "space", "venue", "room", "rental", "rent", "booking",
        "\uACF5\uAC04", "\uB300\uC5EC", "\uB300\uAD00", "\uC608\uC57D", "\uC5F0\uC2B5\uC2E4", "\uD569\uC8FC\uC2E4", "\uC2A4\uD29C\uB514\uC624", "\uD30C\uD2F0\uB8F8"
      ];
      if (spaceKeywords.some((keyword) => text.includes(keyword))) return "space_rental";
      return "general";
    }

    return {
      applyRecommendedPersonaDetails,
      shouldReplacePersonaDetail,
      isLegacyAutoPersonaDetail,
      normalizeDetailedInfoSuggestions,
      isLowQualityAutoDetail,
      buildLocalDetailedInfoSuggestion,
      inferProjectKind
    };
  }

  globalObject.createPersoraclePersonaDetailService = createPersoraclePersonaDetailService;
})(window);
