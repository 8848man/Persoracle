(function registerPersoracleFeedbackCardComponent(globalObject) {
  function createPersoracleFeedbackCardComponent(deps) {
    function renderFeedbackCard(feedback, persona, project) {
      const view = deps.getFeedbackView(feedback, persona, project);
      const displayName = persona ? deps.getPersonaDisplayName(persona, project) : feedback.personaId;
      return `
      <article class="feedback-card">
        <div class="feedback-head">
          ${deps.renderAvatar(persona, displayName)}
          <div>
            <h3>${deps.escapeHTML(displayName)}</h3>
            <p>${deps.escapeHTML(view.verdict)}</p>
          </div>
          <span class="intent-label ${deps.escapeHTML(feedback.intent)}">${deps.formatIntent(feedback.intent)}</span>
        </div>
        <ul>
          <li><strong>${deps.escapeHTML(deps.t("result.adopt"))}:</strong> ${deps.escapeHTML(view.adoptReason)}</li>
          <li><strong>${deps.escapeHTML(deps.t("result.reject"))}:</strong> ${deps.escapeHTML(view.rejectReason)}</li>
          <li><strong>${deps.escapeHTML(deps.t("result.question"))}:</strong> ${deps.escapeHTML(view.unansweredQuestion)}</li>
          <li><strong>${deps.escapeHTML(deps.t("result.improve"))}:</strong> ${deps.escapeHTML(view.improvement)}</li>
        </ul>
        <div class="feedback-footer">
          <span class="status-label">${deps.escapeHTML(deps.t("result.confidence", { value: deps.formatEnum(feedback.confidence) }))}</span>
          <span class="status-label">${deps.escapeHTML(deps.t("result.signal", { value: feedback.score }))}</span>
          <button class="mini-btn primary" type="button" data-interview-persona="${deps.escapeHTML(feedback.personaId)}">${deps.escapeHTML(deps.t("result.interview"))}</button>
        </div>
      </article>
    `;
    }

    return {
      renderFeedbackCard
    };
  }

  globalObject.createPersoracleFeedbackCardComponent = createPersoracleFeedbackCardComponent;
})(window);
