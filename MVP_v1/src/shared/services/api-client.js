(function registerPersoracleApiClient(globalObject) {
  const DEFAULT_BUCKET_HEADER = "x-persoracle-user-id";
  const DEFAULT_BUCKET_STORAGE_KEY = "persoracle.signalLab.mvp.v1.creditBucketId";

  function createPersoracleApiClient(deps) {
    let activeCreditBucketHeader = normalizeHeaderName(deps.creditBucketHeader) || DEFAULT_BUCKET_HEADER;

    function canUseLocalAiServer() {
      return ["http:", "https:"].includes(String(deps.location.protocol || "")) && Boolean(String(deps.location.hostname || "").trim());
    }

    function getStorage() {
      return deps.storage || null;
    }

    function getCrypto() {
      return deps.crypto || null;
    }

    function getBucketStorageKey() {
      return String(deps.bucketStorageKey || DEFAULT_BUCKET_STORAGE_KEY);
    }

    function getCreditBucketHeaderName() {
      return activeCreditBucketHeader;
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

    function updateDiscoveredHeaderName(value) {
      const normalized = normalizeHeaderName(value);
      if (normalized) activeCreditBucketHeader = normalized;
    }

    function readStoredBucketId() {
      const storage = getStorage();
      if (!storage || typeof storage.getItem !== "function") return "";
      try {
        return normalizeBucketId(storage.getItem(getBucketStorageKey()));
      } catch {
        return "";
      }
    }

    function persistBucketId(value) {
      const storage = getStorage();
      if (!storage || typeof storage.setItem !== "function") return;
      try {
        storage.setItem(getBucketStorageKey(), value);
      } catch {
        // Ignore storage write failures and keep the request flow usable.
      }
    }

    function createBucketId() {
      const crypto = getCrypto();
      const entropy = crypto && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "")
        : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
      return normalizeBucketId(`browser-${entropy}`) || "browser-local-default";
    }

    function getCreditBucketId() {
      const existing = readStoredBucketId();
      if (existing) return existing;
      const created = createBucketId();
      persistBucketId(created);
      return created;
    }

    function createApiHeaders(headers = {}) {
      return {
        ...headers,
        [getCreditBucketHeaderName()]: getCreditBucketId()
      };
    }

    async function readJsonSafely(response) {
      if (!response || typeof response.json !== "function") return null;
      try {
        return await response.json();
      } catch {
        return null;
      }
    }

    async function requestJson(path, { method = "GET", headers = {}, body, timeoutMs = 45000, trackCreditActivity = false } = {}) {
      if (!canUseLocalAiServer()) return null;
      const controller = new AbortController();
      const timeout = deps.setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await deps.fetch(path, {
          method,
          headers: createApiHeaders(headers),
          body,
          signal: controller.signal
        });
        const data = await readJsonSafely(response);
        if (data && data.result && data.result.headerName) updateDiscoveredHeaderName(data.result.headerName);
        if (!response.ok) {
          if (trackCreditActivity && data && data.error && typeof deps.onRequestError === "function") deps.onRequestError(data.error);
          if (trackCreditActivity && typeof deps.onCreditActivity === "function") deps.onCreditActivity();
          return null;
        }
        if (trackCreditActivity && typeof deps.onCreditActivity === "function") deps.onCreditActivity();
        return data;
      } catch {
        return null;
      } finally {
        deps.clearTimeout(timeout);
      }
    }

    async function requestAi(path, payload) {
      const data = await requestJson(`/api/ai/${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        trackCreditActivity: true
      });
      return data && data.result ? data.result : null;
    }

    async function getCreditStatus() {
      const data = await requestJson("/api/credits", { timeoutMs: 10000 });
      return data && data.result ? data.result : null;
    }

    return {
      canUseLocalAiServer,
      getCreditBucketId,
      getCreditBucketHeaderName,
      requestAi,
      getCreditStatus
    };
  }

  globalObject.createPersoracleApiClient = createPersoracleApiClient;
})(window);
