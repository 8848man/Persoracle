const DEFAULT_BUCKET_ID = "local-default-user";
const DEFAULT_BUCKET_HEADER = "x-persoracle-user-id";

function createCreditBucketResolver({ defaultBucketId = DEFAULT_BUCKET_ID, bucketHeader = DEFAULT_BUCKET_HEADER } = {}) {
  const normalizedHeader = normalizeHeaderName(bucketHeader) || DEFAULT_BUCKET_HEADER;
  const fallbackBucketId = normalizeBucketId(defaultBucketId) || DEFAULT_BUCKET_ID;

  function resolveBucket(req) {
    const headerValue = req && req.headers ? readHeader(req.headers, normalizedHeader) : "";
    if (!headerValue) {
      return {
        id: fallbackBucketId,
        source: "default",
        headerName: normalizedHeader
      };
    }
    const bucketId = normalizeBucketId(headerValue);
    if (!bucketId) {
      const error = new Error("Invalid credit bucket id.");
      error.statusCode = 400;
      error.code = "invalid_credit_bucket";
      error.safeMessage = `Credit bucket id from header "${normalizedHeader}" is invalid.`;
      throw error;
    }
    return {
      id: bucketId,
      source: "header",
      headerName: normalizedHeader
    };
  }

  return {
    resolveBucket,
    getHeaderName: () => normalizedHeader,
    getDefaultBucketId: () => fallbackBucketId
  };
}

function readHeader(headers, name) {
  const exact = headers[name];
  if (typeof exact === "string") return exact;
  const lowered = headers[String(name || "").toLowerCase()];
  if (typeof lowered === "string") return lowered;
  return "";
}

function normalizeHeaderName(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return /^[a-z0-9-]+$/.test(normalized) ? normalized : "";
}

function normalizeBucketId(value) {
  const normalized = String(value || "").trim();
  if (!normalized || normalized.length > 160) return "";
  return /^[A-Za-z0-9._:@-]+$/.test(normalized) ? normalized : "";
}

module.exports = {
  createCreditBucketResolver
};
