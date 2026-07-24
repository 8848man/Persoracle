function createCreditController({ creditService, creditSessionService, sendJson }) {
  return {
    show(req, res) {
      const creditContext = creditSessionService.resolveRequest(req);
      const snapshot = creditService.getSnapshot(creditContext);
      creditSessionService.commit(req, res, creditContext);
      return sendJson(res, 200, {
        result: {
          ...snapshot,
          source: creditContext.source,
          headerName: creditContext.headerName
        }
      });
    }
  };
}

module.exports = {
  createCreditController
};
