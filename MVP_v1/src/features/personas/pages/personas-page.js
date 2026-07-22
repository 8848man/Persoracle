(function registerPersoraclePersonasPage(globalObject) {
  function createPersoraclePersonasPage(deps) {
    function renderSelectionStrip(project) {
      if (!project.selectedPersonaIds.length) {
        return `<span class="chip">${deps.escapeHTML(deps.t("persona.selectRange"))}</span>`;
      }
      return project.selectedPersonaIds.map((id) => {
        const persona = deps.getPersonaById(id);
        const displayName = persona ? deps.getPersonaDisplayName(persona, project) : id;
        return `
      <button class="chip" type="button" data-remove-persona="${deps.escapeHTML(id)}">
        ${deps.escapeHTML(displayName)} x
      </button>
    `;
      }).join("");
    }

    function renderRecommendedGrid(recommended) {
      return recommended.map((persona) => deps.renderPersonaCard(persona, "recommended")).join("");
    }

    function renderRecommendedLoading(count) {
      return Array.from({ length: count }, () => `<div class="persona-skeleton" aria-hidden="true"></div>`).join("");
    }

    function renderLibraryGrid(library) {
      return library.map((persona) => deps.renderPersonaCard(persona, "library")).join("") || `<p>${deps.escapeHTML(deps.t("persona.noMatch"))}</p>`;
    }

    return {
      renderSelectionStrip,
      renderRecommendedGrid,
      renderRecommendedLoading,
      renderLibraryGrid
    };
  }

  globalObject.createPersoraclePersonasPage = createPersoraclePersonasPage;
})(window);
