(function registerPersoracleInterviewPage(globalObject) {
  function createPersoracleInterviewPage(deps) {
    function renderInterviewPage(feedback, persona, project, messages) {
      const view = deps.getFeedbackView(feedback, persona, project);
      const displayName = deps.getPersonaDisplayName(persona, project);
      return {
        headerHtml: `
    <p class="eyebrow">${deps.escapeHTML(persona.id)} ${deps.escapeHTML(deps.t("interview.followUp"))}</p>
    <h2>${deps.escapeHTML(displayName)}</h2>
    <p>${deps.escapeHTML(view.verdict)}</p>
  `,
        messageListHtml: messages.map((message) => `
    <div class="message ${message.role === "user" ? "user" : "persona"}">${deps.escapeHTML(message.content)}</div>
  `).join(""),
        isCompact: messages.length <= 1
      };
    }

    return {
      renderInterviewPage
    };
  }

  globalObject.createPersoracleInterviewPage = createPersoracleInterviewPage;
})(window);
