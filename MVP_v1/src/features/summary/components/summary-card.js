(function registerPersoracleSummaryCardComponent(globalObject) {
  function createPersoracleSummaryCardComponent(deps) {
    function renderSummaryCard(project, isLoading) {
      if (isLoading) {
        return {
          state: "loading",
          html: `
      <div class="skeleton-block wide"></div>
      <div class="skeleton-row"><span></span><span></span></div>
      <div class="skeleton-list"><span></span><span></span><span></span></div>
    `
        };
      }

      if (!project.summary) {
        const preview = deps.getEmptySummaryPreview(project);
        return {
          state: "empty",
          html: `
      <div class="summary-preview-content">
        <p class="eyebrow">${deps.escapeHTML(deps.t("summary.title"))}</p>
        <h3>${deps.escapeHTML(preview.oneLine)}</h3>
        <div class="summary-grid">
          <article class="summary-point">
            <span>${deps.escapeHTML(deps.t("summary.audience"))}</span>
            <p>${deps.escapeHTML(preview.audience)}</p>
          </article>
          <article class="summary-point">
            <span>${deps.escapeHTML(deps.t("summary.valueProof"))}</span>
            <p>${deps.escapeHTML(preview.valueProof)}</p>
          </article>
          <article class="summary-point">
            <span>${deps.escapeHTML(deps.t("summary.unknown"))}</span>
            <p>${deps.escapeHTML(preview.unknown)}</p>
          </article>
        </div>
      </div>
      <div class="summary-empty-cta">
        <button class="btn primary" type="button" data-generate-summary>${deps.escapeHTML(deps.t("summary.generateCta"))}</button>
      </div>
    `
        };
      }

      const summary = deps.getSummaryView(project);
      return {
        state: "ready",
        html: `
    <p class="eyebrow">${deps.escapeHTML(deps.t("summary.title"))}</p>
    <h3>${deps.escapeHTML(summary.oneLine)}</h3>
    <div class="summary-grid">
      <article class="summary-point">
        <span>${deps.escapeHTML(deps.t("summary.audience"))}</span>
        <p>${deps.escapeHTML(summary.audience)}</p>
      </article>
      <article class="summary-point">
        <span>${deps.escapeHTML(deps.t("summary.valueProof"))}</span>
        <p>${deps.escapeHTML(summary.valueProof)}</p>
      </article>
      <article class="summary-point">
        <span>${deps.escapeHTML(deps.t("summary.unknown"))}</span>
        <p>${deps.escapeHTML(summary.unknowns[0])}</p>
      </article>
    </div>
  `
      };
    }

    return {
      renderSummaryCard
    };
  }

  globalObject.createPersoracleSummaryCardComponent = createPersoracleSummaryCardComponent;
})(window);
