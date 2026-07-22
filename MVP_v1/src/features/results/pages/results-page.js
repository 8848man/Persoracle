(function registerPersoracleResultsPage(globalObject) {
  function createPersoracleResultsPage(deps) {
    function renderResultsPage(project) {
      const latestRun = deps.getLatestRun(project);
      const resultGridHtml = !latestRun
        ? ""
        : latestRun.feedback.map((feedback) => {
          const persona = deps.getPersonaById(feedback.personaId);
          return deps.renderValidationCard(feedback, persona, project);
        }).join("");

      const avgSignal = latestRun ? deps.averageSignal(latestRun) : 0;
      const blockers = latestRun ? latestRun.feedback.filter((item) => item.intent.includes("no") || item.intent === "unsure").length : 0;
      const metricStackHtml = `
    <div><span>${deps.escapeHTML(deps.t("metric.avgSignal"))}</span><strong>${avgSignal}</strong></div>
    <div><span>${deps.escapeHTML(deps.t("metric.blockers"))}</span><strong>${blockers}</strong></div>
    <div><span>${deps.escapeHTML(deps.t("metric.insights"))}</span><strong>${project.insights.length}</strong></div>
  `;
      const insightListHtml = project.insights.length ? project.insights.map((insight) => {
        const view = deps.getInsightView(insight);
        return `
      <article class="insight-item">
        <h3>${deps.escapeHTML(view.claim)}</h3>
        <p>${deps.escapeHTML(view.recommendedAction)}</p>
        <span class="status-label">${deps.escapeHTML(deps.t("insight.impact", { value: deps.formatEnum(insight.impact) }))}</span>
      </article>
    `;
      }).join("") : `<article class="insight-item"><h3>${deps.escapeHTML(deps.t("insight.noneTitle"))}</h3><p>${deps.escapeHTML(deps.t("insight.noneCopy"))}</p></article>`;
      const memoListHtml = project.memos.length ? project.memos.map((memo) => `
    <article class="memo-item">
      <time>${deps.escapeHTML(deps.formatDate(memo.createdAt))}</time>
      <p>${deps.escapeHTML(memo.content)}</p>
    </article>
  `).join("") : "";

      return {
        resultGridHtml,
        metricStackHtml,
        insightListHtml,
        memoListHtml
      };
    }

    return {
      renderResultsPage
    };
  }

  globalObject.createPersoracleResultsPage = createPersoracleResultsPage;
})(window);
