const crypto = require("crypto");

function createCreditSessionService({ creditService, creditBucketResolver, creditCookieStore }) {
  function resolveRequest(req) {
    const cookieState = creditCookieStore.read(req);
    if (cookieState && creditService.normalizeBucketId(cookieState.bucketId)) {
      return {
        bucketId: creditService.normalizeBucketId(cookieState.bucketId),
        bucketState: creditService.createBucketState(cookieState.bucketState),
        source: "cookie",
        headerName: creditBucketResolver.getHeaderName()
      };
    }

    const bucket = creditBucketResolver.resolveBucket(req);
    const bucketId = creditService.normalizeBucketId(bucket.id) || createBrowserBucketId();
    return {
      bucketId,
      bucketState: creditService.createBucketState(),
      source: creditService.normalizeBucketId(bucket.id) ? bucket.source : "generated",
      headerName: creditBucketResolver.getHeaderName()
    };
  }

  function commit(req, res, context) {
    if (!context || !creditService.normalizeBucketId(context.bucketId)) return;
    context.bucketState = creditService.createBucketState(context.bucketState);
    creditCookieStore.write(req, res, context);
  }

  return {
    resolveRequest,
    commit
  };
}

function createBrowserBucketId() {
  const entropy = typeof crypto.randomUUID === "function"
    ? crypto.randomUUID().replace(/-/g, "")
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  return `browser-${entropy}`;
}

module.exports = {
  createCreditSessionService
};
