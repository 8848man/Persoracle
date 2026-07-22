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

    async function requestProjectSync(narrative, options = {}) {
      let extracted = null;
      if (!options.localOnly) {
        extracted = normalizeSyncedFields(await deps.requestAi("project-sync", {
          lang: deps.currentLang(),
          narrative
        }));
      }
      if (!hasSyncedField(extracted)) {
        extracted = localProjectSyncFilter(narrative);
      }
      return extracted;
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

    function localProjectSyncFilter(narrative) {
      const lines = narrative
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);
      const sentences = narrative
        .split(/(?<=[.!?\u3002\uFF01\uFF1F])\s+|\n+/)
        .map((sentence) => sentence.trim())
        .filter(Boolean);

      return {
        audience: extractByLabel(lines, ["target", "audience", "customer", "user", "\uD0C0\uAE43", "\uB300\uC0C1", "\uACE0\uAC1D", "\uC0AC\uC6A9\uC790"]) ||
          pickSentence(sentences, ["for ", "target", "audience", "customer", "user", "\uD0C0\uAE43", "\uB300\uC0C1", "\uACE0\uAC1D", "\uC0AC\uC6A9\uC790"]),
        problem: extractByLabel(lines, ["problem", "pain", "issue", "\uBB38\uC81C", "\uBD88\uD3B8", "\uD398\uC778"]) ||
          pickSentence(sentences, ["problem", "pain", "hard", "struggle", "\uBB38\uC81C", "\uBD88\uD3B8", "\uC5B4\uB824\uC6C0", "\uACE0\uBBFC"]),
        solution: extractByLabel(lines, ["solution", "mvp", "product", "service", "\uC194\uB8E8\uC158", "\uD574\uACB0", "\uC11C\uBE44\uC2A4", "\uC571", "\uC81C\uD488"]) ||
          pickSentence(sentences, ["solution", "mvp", "product", "service", "app", "solve", "\uC194\uB8E8\uC158", "\uD574\uACB0", "\uC11C\uBE44\uC2A4", "\uC571", "\uC81C\uD488"]),
        pricing: extractByLabel(lines, ["pricing", "price", "business model", "revenue", "\uAC00\uACA9", "\uC694\uAE08", "\uC218\uC775", "\uBE44\uC988\uB2C8\uC2A4 \uBAA8\uB378"]) ||
          pickSentence(sentences, ["price", "pricing", "subscription", "paid", "free", "\uAC00\uACA9", "\uC694\uAE08", "\uAD6C\uB3C5", "\uC720\uB8CC", "\uBB34\uB8CC", "\uC218\uC775"]),
        alternative: extractByLabel(lines, ["alternative", "competitor", "substitute", "\uB300\uC548", "\uACBD\uC7C1", "\uAE30\uC874", "\uD604\uC7AC"]) ||
          pickSentence(sentences, ["alternative", "competitor", "instead", "currently", "\uB300\uC548", "\uACBD\uC7C1", "\uAE30\uC874", "\uD604\uC7AC", "\uB300\uCCB4"])
      };
    }

    function extractByLabel(lines, labels) {
      const normalizedLabels = labels.map((label) => label.toLowerCase());
      for (const line of lines) {
        const normalized = line.toLowerCase();
        const match = normalizedLabels.find((label) => normalized.startsWith(`${label}:`) || normalized.startsWith(`${label}\uFF1A`) || normalized.startsWith(`${label} -`));
        if (match) {
          return line.replace(/^[^:\uFF1A-]+[:\uFF1A-]\s*/, "").trim();
        }
      }
      return "";
    }

    function pickSentence(sentences, keywords) {
      const normalizedKeywords = keywords.map((keyword) => keyword.toLowerCase());
      const found = sentences.find((sentence) => {
        const normalized = sentence.toLowerCase();
        return normalizedKeywords.some((keyword) => normalized.includes(keyword));
      });
      return found ? deps.compactLine(found) : "";
    }

    return {
      requestProjectSync,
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
