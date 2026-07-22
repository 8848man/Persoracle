(function registerPersoraclePersonaDetailModalComponent(globalObject) {
  function createPersoraclePersonaDetailModalComponent(deps) {
    function renderPersonaDetailModal(persona, project, patch) {
      const displayName = deps.getPersonaDisplayName(persona, project);
      const view = deps.getPersonaLocalizedView(persona);
      return `
        <div class="persona-detail">
          <div>${deps.renderAvatar(persona, displayName)}</div>
          <div>
            <p class="eyebrow">${deps.escapeHTML(persona.id)} / ${deps.escapeHTML(view.name)} / ${deps.escapeHTML(persona.identityLocked === false ? deps.t("persona.customBadge") : deps.t("persona.lockedPreset"))}</p>
            <h2>${deps.escapeHTML(displayName)}</h2>
            <dl class="detail-list">
              <div><dt>${deps.escapeHTML(deps.t("persona.ageBand"))}</dt><dd>${deps.escapeHTML(view.age)}</dd></div>
              <div><dt>${deps.escapeHTML(deps.t("persona.gender"))}</dt><dd>${deps.escapeHTML(view.gender)}</dd></div>
              <div><dt>${deps.escapeHTML(deps.t("persona.context"))}</dt><dd>${deps.escapeHTML(view.context)}</dd></div>
              <div><dt>${deps.escapeHTML(deps.t("persona.goal"))}</dt><dd>${deps.escapeHTML(view.goal)}</dd></div>
              <div><dt>${deps.escapeHTML(deps.t("persona.pain"))}</dt><dd>${deps.escapeHTML(view.pain)}</dd></div>
              <div><dt>${deps.escapeHTML(deps.t("persona.decision"))}</dt><dd>${deps.escapeHTML(view.summary)}</dd></div>
            </dl>
          </div>
        </div>
        <label>
          <span>${deps.escapeHTML(deps.t("persona.patch"))}</span>
          <textarea id="personaPatchInput" rows="3" placeholder="${deps.escapeHTML(deps.t("persona.patchPlaceholder"))}">${deps.escapeHTML(patch)}</textarea>
        </label>
        <div class="dialog-actions">
          <button class="btn secondary" type="button" id="clonePersona" data-persona-id="${deps.escapeHTML(persona.id)}">${deps.escapeHTML(deps.t("persona.clone"))}</button>
          <button class="btn primary" type="button" id="savePersonaPatch" data-persona-id="${deps.escapeHTML(persona.id)}">${deps.escapeHTML(deps.t("persona.savePatch"))}</button>
        </div>
      `;
    }

    return {
      renderPersonaDetailModal
    };
  }

  globalObject.createPersoraclePersonaDetailModalComponent = createPersoraclePersonaDetailModalComponent;
})(window);
