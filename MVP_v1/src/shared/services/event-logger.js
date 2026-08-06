(function registerPersoracleEventLogger(globalObject) {
  const BLOCKED_KEYS = new Set([
    "contactEmail",
    "note",
    "projectNarrative",
    "memoContent",
    "interviewMessage",
    "geminiPrompt",
    "geminiRawResponse",
    "projectName",
    "displayName"
  ]);
  const IDENTIFIER_PATTERN = /^[A-Za-z0-9._:@/-]+$/;

  function createPersoracleEventLogger(deps) {
    const catalog = deps.catalog || globalObject.PersoracleEventCatalog || {};
    const eventDefinitions = catalog.EVENT_DEFINITIONS || {};
    const collectionName = String(deps.collectionName || catalog.COLLECTION_NAME || "eventLogs_v1");
    const eventVersion = Number.isFinite(Number(deps.eventVersion || catalog.EVENT_VERSION))
      ? Number(deps.eventVersion || catalog.EVENT_VERSION)
      : 1;
    const retentionDays = Number.isFinite(Number(deps.retentionDays || catalog.RETENTION_DAYS))
      ? Number(deps.retentionDays || catalog.RETENTION_DAYS)
      : 90;
    const sessionStorageKey = String(deps.sessionStorageKey || catalog.SESSION_STORAGE_KEY || "persoracle.signalLab.mvp.v1.sessionId");
    const source = String(deps.source || catalog.SOURCE || "mvp_v1_web");
    const maxQueueSize = 120;
    let queue = [];
    let flushTimer = null;
    let flushPromise = null;

    attachLifecycleListeners();

    function getWindow() {
      return deps.window || null;
    }

    function getDocument() {
      return deps.document || null;
    }

    function getLocation() {
      return deps.location || (getWindow() ? getWindow().location : null) || null;
    }

    function getSessionStorage() {
      return deps.sessionStorage || null;
    }

    function getSetTimeout() {
      return typeof deps.setTimeout === "function"
        ? deps.setTimeout
        : (getWindow() && typeof getWindow().setTimeout === "function" ? getWindow().setTimeout.bind(getWindow()) : setTimeout);
    }

    function getClearTimeout() {
      return typeof deps.clearTimeout === "function"
        ? deps.clearTimeout
        : (getWindow() && typeof getWindow().clearTimeout === "function" ? getWindow().clearTimeout.bind(getWindow()) : clearTimeout);
    }

    function getCrypto() {
      return deps.crypto || (getWindow() ? getWindow().crypto : null) || null;
    }

    function logWarning(message, error) {
      if (deps.console && typeof deps.console.warn === "function") deps.console.warn(message, error);
    }

    function now() {
      return typeof deps.now === "function" ? Number(deps.now()) : Date.now();
    }

    function resolveValue(value) {
      return typeof value === "function" ? value() : value;
    }

    function sanitizeShortString(value, maxLength = 64) {
      const normalized = String(value || "").trim();
      return normalized ? normalized.slice(0, maxLength) : "";
    }

    function sanitizeIdentifier(value, maxLength = 160) {
      const normalized = String(value || "").trim();
      if (!normalized || normalized.length > maxLength) return "";
      return IDENTIFIER_PATTERN.test(normalized) ? normalized : "";
    }

    function sanitizeProps(input) {
      if (!input || typeof input !== "object" || Array.isArray(input)) return undefined;
      const next = {};
      Object.entries(input).forEach(([key, value]) => {
        const normalizedKey = sanitizeShortString(key, 48);
        if (!normalizedKey || BLOCKED_KEYS.has(normalizedKey)) return;
        const normalizedValue = sanitizePropValue(value);
        if (normalizedValue !== undefined) next[normalizedKey] = normalizedValue;
      });
      return Object.keys(next).length ? next : undefined;
    }

    function sanitizePropValue(value) {
      if (value == null) return undefined;
      if (typeof value === "boolean") return value;
      if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
      if (typeof value === "string") {
        const normalized = value.trim();
        return normalized ? normalized.slice(0, 120) : undefined;
      }
      if (Array.isArray(value)) {
        const normalized = value
          .map((item) => sanitizePropValue(item))
          .filter((item) => item !== undefined)
          .slice(0, 10);
        return normalized.length ? normalized : undefined;
      }
      return undefined;
    }

    function getEnvironment() {
      if (deps.environment) return String(deps.environment);
      const location = getLocation();
      if (!location) return "unknown";
      const hostname = String(location.hostname || "").toLowerCase();
      if (!hostname) return "unknown";
      if (hostname === "127.0.0.1" || hostname === "localhost") return "local";
      if (hostname.endsWith(".vercel.app")) return "preview";
      return "production";
    }

    function createSessionId() {
      const crypto = getCrypto();
      const entropy = crypto && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "")
        : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
      return sanitizeIdentifier(`session-${entropy}`) || `session-${Date.now()}`;
    }

    function getSessionId() {
      const sessionStorage = getSessionStorage();
      if (!sessionStorage || typeof sessionStorage.getItem !== "function") return createSessionId();
      try {
        const stored = sanitizeIdentifier(sessionStorage.getItem(sessionStorageKey));
        if (stored) return stored;
      } catch {
        // Ignore session storage read failures and continue with an in-memory id.
      }
      const created = createSessionId();
      try {
        if (typeof sessionStorage.setItem === "function") sessionStorage.setItem(sessionStorageKey, created);
      } catch {
        // Ignore session storage write failures and keep the logger usable.
      }
      return created;
    }

    function buildEventDocument(eventName, payload = {}) {
      const definition = eventDefinitions[eventName] || {};
      const occurredAtMs = Number.isFinite(now()) ? now() : Date.now();
      const props = sanitizeProps(payload.props);
      const document = {
        eventName: sanitizeShortString(eventName, 64),
        eventVersion,
        category: sanitizeShortString(payload.category || definition.category || "app", 32),
        source,
        occurredAt: new Date(occurredAtMs).toISOString(),
        environment: getEnvironment(),
        appVersion: sanitizeShortString(deps.appVersion, 24),
        language: sanitizeShortString(resolveValue(deps.getLanguage), 8),
        view: sanitizeShortString(resolveValue(deps.getView), 24),
        step: sanitizeShortString(resolveValue(deps.getStep), 24),
        sessionId: getSessionId(),
        bucketId: sanitizeIdentifier(resolveValue(deps.getBucketId)),
        projectId: sanitizeIdentifier(payload.projectId),
        personaId: sanitizeIdentifier(payload.personaId),
        requestId: sanitizeIdentifier(payload.requestId),
        status: sanitizeShortString(payload.status, 24),
        expireAt: new Date(occurredAtMs + (retentionDays * 24 * 60 * 60 * 1000)).toISOString()
      };
      if (props) document.props = props;
      Object.keys(document).forEach((key) => {
        if (BLOCKED_KEYS.has(key)) delete document[key];
        else if (document[key] === "" || document[key] == null) delete document[key];
      });
      return document.eventName ? document : null;
    }

    function clearScheduledFlush() {
      if (!flushTimer) return;
      getClearTimeout()(flushTimer);
      flushTimer = null;
    }

    function scheduleFlush(delayMs = 1200) {
      clearScheduledFlush();
      flushTimer = getSetTimeout()(() => {
        flushTimer = null;
        flush();
      }, delayMs);
    }

    async function flush() {
      clearScheduledFlush();
      if (flushPromise) return flushPromise;
      if (!queue.length) return null;
      const batch = queue.splice(0, 20);
      if (!deps.firebaseClient || typeof deps.firebaseClient.ensureFirestoreContext !== "function") return null;
      flushPromise = (async () => {
        try {
          const firebase = await deps.firebaseClient.ensureFirestoreContext();
          const collectionRef = firebase.collection(firebase.db, collectionName);
          await Promise.all(batch.map((entry) => firebase.addDoc(collectionRef, {
            ...entry,
            receivedAt: firebase.serverTimestamp()
          })));
        } catch (error) {
          logWarning("Failed to write Persoracle event log.", error);
        } finally {
          flushPromise = null;
          if (queue.length) scheduleFlush(120);
        }
      })();
      return flushPromise;
    }

    function attachLifecycleListeners() {
      const document = getDocument();
      const windowObject = getWindow();
      if (document && typeof document.addEventListener === "function") {
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "hidden") flush();
        });
      }
      if (windowObject && typeof windowObject.addEventListener === "function") {
        windowObject.addEventListener("pagehide", flush);
        windowObject.addEventListener("beforeunload", flush);
      }
    }

    function track(eventName, payload = {}) {
      try {
        const entry = buildEventDocument(eventName, payload);
        if (!entry) return null;
        if (queue.length >= maxQueueSize) queue.shift();
        queue.push(entry);
        scheduleFlush();
        return entry;
      } catch (error) {
        logWarning("Failed to queue Persoracle event.", error);
        return null;
      }
    }

    return {
      track,
      flush
    };
  }

  globalObject.createPersoracleEventLogger = createPersoracleEventLogger;
})(window);
