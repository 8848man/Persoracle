function createCreditController({ creditService, creditBucketResolver, sendJson }) {
  return {
    show(req, res) {
      const bucket = creditBucketResolver.resolveBucket(req);
      return sendJson(res, 200, {
        result: {
          ...creditService.getSnapshot(bucket.id),
          source: bucket.source,
          headerName: bucket.headerName
        }
      });
    }
  };
}

module.exports = {
  createCreditController
};
