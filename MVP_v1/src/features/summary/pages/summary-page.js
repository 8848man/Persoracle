(function registerPersoracleSummaryPage(globalObject) {
  function createPersoracleSummaryPage(deps) {
    function renderSummaryPage(project, isLoading) {
      const renderedCard = deps.renderSummaryCard(project, isLoading);
      return {
        state: renderedCard.state,
        html: renderedCard.html
      };
    }

    return {
      renderSummaryPage
    };
  }

  globalObject.createPersoracleSummaryPage = createPersoracleSummaryPage;
})(window);
