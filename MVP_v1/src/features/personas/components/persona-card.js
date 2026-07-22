(function registerPersoraclePersonaCardComponent(globalObject) {
  function createPersoraclePersonaCardComponent(deps) {
    function renderPersonaCard(persona, project, source) {
      const isSelected = project.selectedPersonaIds.includes(persona.id);
      const badge = isSelected ? deps.t("persona.selectedBadge") : source === "recommended" ? deps.t("persona.recommendedBadge") : "";
      const displayName = deps.getPersonaDisplayName(persona, project);
      const view = deps.getPersonaLocalizedView(persona);
      return `
    <article class="persona-card ${isSelected ? "is-selected" : ""}">
      <div class="persona-image">
        ${deps.renderAvatar(persona, displayName)}
        ${badge ? `<span class="selected-badge">${deps.escapeHTML(badge)}</span>` : ""}
      </div>
      <div class="persona-body">
        <div>
          <h3>${deps.escapeHTML(displayName)}</h3>
          <p>${deps.escapeHTML(view.name)} / ${deps.escapeHTML(view.context)}</p>
        </div>
        <div class="persona-meta">
          <span>${deps.escapeHTML(view.age)}</span>
          <span>${deps.escapeHTML(view.gender)}</span>
          <span>${deps.escapeHTML(deps.formatEnum(persona.adoption))}</span>
        </div>
        <p>${deps.escapeHTML(view.summary)}</p>
        <div class="card-actions">
          <button class="mini-btn" type="button" data-action="detail" data-persona-id="${deps.escapeHTML(persona.id)}">${deps.escapeHTML(deps.t("persona.detail"))}</button>
          <button class="mini-btn primary" type="button" data-action="toggle" data-persona-id="${deps.escapeHTML(persona.id)}">${deps.escapeHTML(isSelected ? deps.t("persona.remove") : deps.t("persona.select"))}</button>
        </div>
      </div>
    </article>
  `;
    }

    return {
      renderPersonaCard
    };
  }

  globalObject.createPersoraclePersonaCardComponent = createPersoraclePersonaCardComponent;
})(window);
