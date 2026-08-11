(function registerPersoracleProjectWorkflow(globalObject) {
  function createPersoracleProjectWorkflow(deps) {
    function setBriefForm(project) {
      deps.els.projectName.value = project.name || "";
      deps.els.projectAudience.value = project.audience || "";
      deps.els.projectProblem.value = project.problem || "";
      deps.els.projectSolution.value = project.solution || "";
      deps.els.projectPricing.value = project.pricing || "";
      deps.els.projectAlternative.value = project.alternative || "";
      deps.els.projectNarrative.value = project.narrative || "";
    }

    function setInputMode(mode) {
      const project = deps.getActiveProject();
      const previousMode = project.inputMode === "narrative" ? "narrative" : "structured";
      project.inputMode = mode === "narrative" ? "narrative" : "structured";
      if (project.inputMode === "narrative" && !project.narrative.trim()) {
        project.narrative = buildNarrativeFromStructured(project);
      }
      if (project.inputMode === "structured" && project.narrative.trim()) {
        syncNarrativeIntoFields(false, { localOnly: true });
      }
      deps.projectStore.touchProject(project);
      deps.saveState();
      setBriefForm(project);
      renderInputMode();
      deps.renderSummary();
      deps.renderWorkspace();
      deps.renderProjectChrome();
      if (project.inputMode !== previousMode && typeof deps.trackEvent === "function") {
        deps.trackEvent("project_input_mode_changed", {
          projectId: project.id,
          props: {
            mode: project.inputMode,
            filledFieldCount: countFilledBriefFields(project)
          }
        });
      }
    }

    function renderInputMode() {
      const project = deps.getActiveProject();
      const mode = project.inputMode === "narrative" ? "narrative" : "structured";
      const fieldCount = countFilledBriefFields(project);
      const missing = getMissingBriefFields(project);
      const status = project.syncState && project.syncState.updatedAt
        ? deps.t("sync.quality", { count: fieldCount })
        : deps.t("sync.ready");

      deps.document.getElementById("defineStep").dataset.inputMode = mode;
      deps.els.structuredMode.classList.toggle("is-active", mode === "structured");
      deps.els.narrativeMode.classList.toggle("is-active", mode === "narrative");
      deps.els.structuredMode.setAttribute("aria-pressed", String(mode === "structured"));
      deps.els.narrativeMode.setAttribute("aria-pressed", String(mode === "narrative"));
      deps.els.inputModeCopy.textContent = mode === "narrative" ? deps.t("define.modeCopyNarrative") : deps.t("define.modeCopyStructured");
      deps.els.syncStatus.textContent = status;
      deps.els.syncStatus.title = missing.length ? deps.t("sync.missing", { fields: missing.join(", ") }) : deps.t("sync.updated");
    }

    async function syncNarrativeIntoFields(shouldToast, options = {}) {
      const project = deps.getActiveProject();
      const narrative = (project.narrative || deps.els.projectNarrative.value || "").trim();
      if (!narrative) {
        if (shouldToast) deps.showToast(deps.t("toast.noNarrative"));
        return false;
      }
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("project_sync_requested", {
          projectId: project.id,
          props: {
            hasNarrative: Boolean(narrative),
            narrativeLength: narrative.length,
            localOnly: Boolean(options.localOnly)
          }
        });
      }
      try {
        const extracted = await deps.projectBriefService.requestProjectSync(narrative, options);
        ["audience", "problem", "solution", "pricing", "alternative"].forEach((field) => {
          if (extracted[field]) project[field] = extracted[field];
        });
        project.narrative = narrative;
        project.syncState = {
          fieldCount: countFilledBriefFields(project),
          missing: getMissingBriefFields(project),
          updatedAt: new Date().toISOString()
        };
        deps.projectStore.touchProject(project);
        setBriefForm(project);
        deps.saveState();
        renderInputMode();
        deps.renderWorkspace();
        deps.renderProjectChrome();
        if (typeof deps.trackEvent === "function") {
          deps.trackEvent("project_sync_completed", {
            projectId: project.id,
            status: "success",
            props: {
              fieldCount: project.syncState.fieldCount,
              missingFieldCount: project.syncState.missing.length,
              localOnly: Boolean(options.localOnly)
            }
          });
        }
        if (shouldToast) deps.showToast(deps.t("toast.synced"));
        return true;
      } catch (error) {
        if (typeof deps.trackEvent === "function") {
          deps.trackEvent("project_sync_failed", {
            projectId: project.id,
            status: "error",
            props: {
              localOnly: Boolean(options.localOnly)
            }
          });
        }
        throw error;
      }
    }

    function normalizeSyncedFields(input) {
      return deps.projectBriefService.normalizeSyncedFields(input);
    }

    function hasSyncedField(input) {
      return deps.projectBriefService.hasSyncedField(input);
    }

    function buildNarrativeFromStructured(project) {
      return deps.projectBriefService.buildNarrativeFromStructured(project);
    }

    function getExampleBrief() {
      return deps.projectBriefService.getExampleBrief();
    }

    function isDefaultProjectName(name) {
      const value = String(name || "").trim();
      if (!value) return true;
      return deps.supportedLangs.some((lang) => value === deps.i18n[lang]["project.untitled"]);
    }

    function isProjectBriefEmpty(project) {
      return deps.projectBriefService.isProjectBriefEmpty(project);
    }

    function fillExampleBrief(shouldToast = true) {
      const project = deps.getActiveProject();
      const example = getExampleBrief();
      let changed = false;
      const fill = (field, value) => {
        const current = String(project[field] || "").trim();
        const shouldReplaceDefaultTitle = field === "name" && isDefaultProjectName(project[field]);
        if (!current || shouldReplaceDefaultTitle) {
          project[field] = value;
          changed = true;
        }
      };

      fill("name", example.name);
      fill("audience", example.audience);
      fill("problem", example.problem);
      fill("solution", example.solution);
      fill("pricing", example.pricing);
      fill("alternative", example.alternative);
      fill("narrative", example.narrative);

      if (!changed) return false;

      project.syncState = {
        fieldCount: countFilledBriefFields(project),
        missing: getMissingBriefFields(project),
        updatedAt: new Date().toISOString()
      };
      deps.projectStore.touchProject(project);
      setBriefForm(project);
      deps.saveState();
      renderInputMode();
      deps.renderWorkspace();
      deps.renderProjectChrome();
      deps.renderSummary();
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("project_example_filled", {
          projectId: project.id,
          props: {
            fieldCount: project.syncState.fieldCount
          }
        });
      }
      if (shouldToast) deps.showToast(deps.t("toast.exampleFilled"));
      return true;
    }

    function countFilledBriefFields(project) {
      return deps.projectBriefService.countFilledBriefFields(project);
    }

    function getMissingBriefFields(project) {
      return deps.projectBriefService.getMissingBriefFields(project);
    }

    return {
      setBriefForm,
      setInputMode,
      renderInputMode,
      syncNarrativeIntoFields,
      normalizeSyncedFields,
      hasSyncedField,
      buildNarrativeFromStructured,
      getExampleBrief,
      isDefaultProjectName,
      isProjectBriefEmpty,
      fillExampleBrief,
      countFilledBriefFields,
      getMissingBriefFields
    };
  }

  globalObject.createPersoracleProjectWorkflow = createPersoracleProjectWorkflow;
})(window);
