(function registerPersoraclePersonaWorkflow(globalObject) {
  function createPersoraclePersonaWorkflow(deps) {
    function renderPersonas() {
      renderSelectionStrip();
      renderRecommendedPersonas();
      renderLibraryGrid();
    }

    function renderSelectionStrip() {
      const project = deps.getActiveProject();
      deps.els.selectionStrip.innerHTML = deps.personasPage.renderSelectionStrip(project);
    }

    function renderRecommendedPersonas() {
      if (!deps.isLibraryReady()) return;
      const project = deps.getActiveProject();
      ensureRecommendations(project, false);
      syncRecommendedWithSelection(project);
      const recommended = project.recommendedPersonaIds.map(deps.getPersonaById).filter(Boolean).slice(0, 5);
      deps.els.recommendedPersonaGrid.classList.remove("is-loading");
      deps.els.recommendedPersonaGrid.setAttribute("aria-busy", "false");
      deps.els.recommendedPersonaGrid.innerHTML = deps.personasPage.renderRecommendedGrid(recommended);
    }

    function showRecommendedPersonaLoading() {
      const count = Math.max(3, Math.min(5, deps.getActiveProject().recommendedPersonaIds.length || 5));
      deps.els.recommendedPersonaGrid.classList.add("is-loading");
      deps.els.recommendedPersonaGrid.setAttribute("aria-busy", "true");
      deps.els.recommendedPersonaGrid.innerHTML = deps.personasPage.renderRecommendedLoading(count);
    }

    function renderLibraryGrid() {
      if (!deps.els.libraryGrid) return;
      const project = deps.getActiveProject();
      const query = (deps.els.librarySearch.value || "").trim().toLowerCase();
      const library = deps.getLibrary().filter((persona) => {
        if (!query) return true;
        const view = deps.getPersonaLocalizedView(persona);
        return [persona.id, persona.name, view.name, deps.getPersonaDisplayName(persona, project), view.context, view.summary, view.age, view.gender, ...(persona.tags || [])]
          .join(" ")
          .toLowerCase()
          .includes(query);
      });
      deps.els.libraryGrid.innerHTML = deps.personasPage.renderLibraryGrid(library);
    }

    function ensureRecommendations(project, selectIfEmpty) {
      if (!project.recommendedPersonaIds.length) refreshRecommendations(project, selectIfEmpty);
    }

    function refreshRecommendations(project, selectIfEmpty) {
      const ids = getLocalRecommendedPersonaIds(project);
      applyRecommendedPersonaIds(project, ids, selectIfEmpty);
      applyRecommendedPersonaDetails(project, ids, null);
    }

    async function refreshRecommendationsWithAi(project, selectIfEmpty) {
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("persona_recommend_requested", {
          projectId: project.id,
          props: {
            selectedPersonaCount: project.selectedPersonaIds.length,
            refreshCount: Number(project.recommendationRefreshCount) || 0
          }
        });
      }
      const recommendation = await deps.personaRecommendationService.requestPersonaRecommendations(project);
      const ids = recommendation.ids;
      applyRecommendedPersonaIds(project, ids, selectIfEmpty);
      applyRecommendedPersonaDetails(project, ids, recommendation.aiResult);
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("persona_recommend_completed", {
          projectId: project.id,
          status: "success",
          props: {
            selectedPersonaCount: project.selectedPersonaIds.length,
            recommendationCount: ids.length
          }
        });
      }
    }

    function getLocalRecommendedPersonaIds(project, rotation = Number(project.recommendationRefreshCount) || 0) {
      return deps.personaRecommendationService.getLocalRecommendedPersonaIds(project, rotation);
    }

    function applyRecommendedPersonaIds(project, ids, selectIfEmpty) {
      deps.personaRecommendationService.applyRecommendedPersonaIds(project, ids, selectIfEmpty);
    }

    function syncRecommendedWithSelection(project, focusedId = "") {
      deps.personaRecommendationService.syncRecommendedWithSelection(project, focusedId);
    }

    function normalizePersonaIdList(ids, validIds) {
      return deps.personaRecommendationService.normalizePersonaIdList(ids, validIds);
    }

    function normalizeRecommendedPersonaIds(input, fallbackIds, project, rotation = 0) {
      return deps.personaRecommendationService.normalizeRecommendedPersonaIds(input, fallbackIds, project, rotation);
    }

    function applyRecommendedPersonaDetails(project, ids, aiResult) {
      deps.personaDetailService.applyRecommendedPersonaDetails(project, ids, aiResult);
    }

    function togglePersona(id) {
      const project = deps.getActiveProject();
      const selected = new Set(project.selectedPersonaIds);
      const removed = selected.has(id);
      if (selected.has(id)) {
        selected.delete(id);
      } else {
        if (selected.size >= 5) {
          deps.showToast(deps.t("toast.limit"));
          return;
        }
        selected.add(id);
        deps.ensurePersonaInstances(project, [id]);
      }
      project.selectedPersonaIds = Array.from(selected);
      syncRecommendedWithSelection(project, id);
      deps.projectStore.touchProject(project);
      deps.saveState();
      renderPersonas();
      deps.renderProjectChrome();
      deps.renderWorkspace();
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent(removed ? "persona_removed" : "persona_selected", {
          projectId: project.id,
          personaId: id,
          props: {
            selectedPersonaCount: project.selectedPersonaIds.length
          }
        });
      }
    }

    function openPersonaDetail(id) {
      const persona = deps.getPersonaById(id);
      if (!persona) return;
      const project = deps.getActiveProject();
      if (deps.ensurePersonaInstances(project, [id])) deps.saveState();
      const patch = project.personaPatches[id] || "";
      deps.els.personaDialogContent.innerHTML = deps.personaDetailModalComponent.renderPersonaDetailModal(persona, project, patch);
      deps.els.personaDialogContent.querySelector("#savePersonaPatch").addEventListener("click", (event) => {
        const personaId = event.currentTarget.dataset.personaId;
        project.personaPatches[personaId] = deps.els.personaDialogContent.querySelector("#personaPatchInput").value.trim();
        if (!project.personaPatchMeta) project.personaPatchMeta = {};
        project.personaPatchMeta[personaId] = {
          source: "user",
          updatedAt: new Date().toISOString()
        };
        deps.projectStore.touchProject(project);
        deps.saveState();
        deps.els.personaDialog.close();
        renderPersonas();
        deps.renderValidation();
        deps.renderInsightsAndMemos();
        if (typeof deps.trackEvent === "function") {
          deps.trackEvent("persona_patch_saved", {
            projectId: project.id,
            personaId,
            props: {
              patchLength: project.personaPatches[personaId].length
            }
          });
        }
        deps.showToast(deps.t("toast.patchSaved"));
      });
      deps.els.personaDialogContent.querySelector("#clonePersona").addEventListener("click", (event) => {
        const source = deps.getPersonaById(event.currentTarget.dataset.personaId);
        if (createCustomPersonaFrom(source)) deps.els.personaDialog.close();
      });
      deps.showDialog(deps.els.personaDialog);
    }

    function createCustomPersona() {
      const project = deps.getActiveProject();
      if (project.selectedPersonaIds.length >= 5) {
        deps.showToast(deps.t("toast.limit"));
        return;
      }
      const persona = {
        id: `CP-${Date.now().toString().slice(-6)}`,
        name: deps.els.customName.value.trim(),
        age: deps.els.customAge.value.trim(),
        gender: deps.els.customGender.value.trim(),
        context: deps.els.customOccupation.value.trim(),
        summary: deps.t("custom.summary"),
        image: "",
        goal: deps.els.customGoal.value.trim(),
        pain: deps.els.customPain.value.trim(),
        risk: "medium",
        price: "medium",
        adoption: "pragmatic",
        tags: ["custom"],
        identityLocked: false,
        sourcePresetId: null
      };
      project.customPersonas.push(persona);
      project.selectedPersonaIds = appendSelectedPersona(project.selectedPersonaIds, persona.id);
      deps.ensurePersonaInstances(project, [persona.id]);
      syncRecommendedWithSelection(project, persona.id);
      deps.saveState();
      deps.els.customPersonaForm.reset();
      deps.els.customDialog.close();
      renderPersonas();
      deps.renderProjectChrome();
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("persona_custom_created", {
          projectId: project.id,
          personaId: persona.id,
          props: {
            selectedPersonaCount: project.selectedPersonaIds.length,
            sourcePresetId: ""
          }
        });
      }
      deps.showToast(deps.t("toast.customCreated"));
    }

    function createCustomPersonaFrom(source) {
      if (!source) return false;
      const project = deps.getActiveProject();
      if (project.selectedPersonaIds.length >= 5) {
        deps.showToast(deps.t("toast.limit"));
        return false;
      }
      const sourceView = deps.getPersonaLocalizedView(source);
      const persona = {
        ...source,
        id: `CP-${Date.now().toString().slice(-6)}`,
        name: `${sourceView.name || source.name} ${deps.t("custom.copySuffix")}`,
        image: "",
        identityLocked: false,
        sourcePresetId: source.id
      };
      project.customPersonas.push(persona);
      project.selectedPersonaIds = appendSelectedPersona(project.selectedPersonaIds, persona.id);
      deps.ensurePersonaInstances(project, [persona.id]);
      syncRecommendedWithSelection(project, persona.id);
      deps.saveState();
      renderPersonas();
      deps.renderProjectChrome();
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("persona_custom_created", {
          projectId: project.id,
          personaId: persona.id,
          props: {
            selectedPersonaCount: project.selectedPersonaIds.length,
            sourcePresetId: source.id
          }
        });
      }
      deps.showToast(deps.t("toast.customCopy"));
      return true;
    }

    function hydratePersonaLibrary() {
      deps.window.setTimeout(() => {
        deps.setLibraryReady(true);
        renderPersonas();
      }, 620);
    }

    function appendSelectedPersona(selectedIds, personaId) {
      const next = selectedIds.filter((id) => id !== personaId);
      if (next.length >= 5) return [...selectedIds];
      next.push(personaId);
      return next;
    }

    return {
      renderPersonas,
      renderSelectionStrip,
      renderRecommendedPersonas,
      showRecommendedPersonaLoading,
      renderLibraryGrid,
      ensureRecommendations,
      refreshRecommendations,
      refreshRecommendationsWithAi,
      getLocalRecommendedPersonaIds,
      applyRecommendedPersonaIds,
      syncRecommendedWithSelection,
      normalizePersonaIdList,
      normalizeRecommendedPersonaIds,
      applyRecommendedPersonaDetails,
      togglePersona,
      openPersonaDetail,
      createCustomPersona,
      createCustomPersonaFrom,
      hydratePersonaLibrary,
      appendSelectedPersona
    };
  }

  globalObject.createPersoraclePersonaWorkflow = createPersoraclePersonaWorkflow;
})(window);
