const fs = require("fs");
const path = require("path");

const DEFAULT_BUCKET_ID = "local-default-user";

function createCreditService({ storagePath, statePath, defaultBucketId, dailyRefillTarget, costs, now = () => new Date() }) {
  const ledgerPath = storagePath || statePath;
  const fallbackBucketId = normalizeBucketId(defaultBucketId) || DEFAULT_BUCKET_ID;
  const refillFloor = normalizeNonNegativeInteger(dailyRefillTarget, 100);

  function createBucketState(input = {}) {
    return {
      remainingCredits: normalizeNonNegativeInteger(input.remainingCredits, refillFloor),
      lastRefillDate: isDateStamp(input.lastRefillDate) ? input.lastRefillDate : getLocalDateStamp(now()),
      updatedAt: typeof input.updatedAt === "string" && input.updatedAt ? input.updatedAt : now().toISOString()
    };
  }

  function createInitialState() {
    return {
      version: 2,
      buckets: {
        [fallbackBucketId]: createBucketState()
      },
      updatedAt: now().toISOString()
    };
  }

  function normalizeState(input) {
    if (input && typeof input === "object" && !Array.isArray(input) && input.buckets && typeof input.buckets === "object") {
      const buckets = Object.entries(input.buckets).reduce((accumulator, [bucketId, bucketState]) => {
        const normalizedBucketId = normalizeBucketId(bucketId);
        if (!normalizedBucketId) return accumulator;
        accumulator[normalizedBucketId] = createBucketState(bucketState);
        return accumulator;
      }, {});
      if (!Object.keys(buckets).length) buckets[fallbackBucketId] = createBucketState();
      return {
        version: 2,
        buckets,
        updatedAt: typeof input.updatedAt === "string" && input.updatedAt ? input.updatedAt : now().toISOString()
      };
    }
    return {
      version: 2,
      buckets: {
        [normalizeBucketId(input && input.bucketId) || fallbackBucketId]: createBucketState(input)
      },
      updatedAt: input && typeof input.updatedAt === "string" && input.updatedAt ? input.updatedAt : now().toISOString()
    };
  }

  function loadState() {
    try {
      if (!fs.existsSync(ledgerPath)) {
        const initial = createInitialState();
        persistState(initial);
        return initial;
      }
      const raw = fs.readFileSync(ledgerPath, "utf8");
      return normalizeState(raw ? JSON.parse(raw) : {});
    } catch (error) {
      console.warn(`[credits] Failed to load credit state from ${ledgerPath}: ${error.message}`);
      const fallback = createInitialState();
      persistState(fallback);
      return fallback;
    }
  }

  function persistState(state) {
    fs.mkdirSync(path.dirname(ledgerPath), { recursive: true });
    fs.writeFileSync(ledgerPath, JSON.stringify(state, null, 2));
    return state;
  }

  function getBucketState(state, bucketId) {
    const normalizedBucketId = normalizeBucketId(bucketId) || fallbackBucketId;
    if (!state.buckets[normalizedBucketId]) {
      state.buckets[normalizedBucketId] = createBucketState();
    }
    return state.buckets[normalizedBucketId];
  }

  function applyDailyRefill(bucketState) {
    const today = getLocalDateStamp(now());
    if (bucketState.lastRefillDate === today) return false;
    if (bucketState.remainingCredits < refillFloor) {
      bucketState.remainingCredits = refillFloor;
    }
    bucketState.lastRefillDate = today;
    bucketState.updatedAt = now().toISOString();
    return true;
  }

  function getSnapshot(bucketId = fallbackBucketId) {
    const state = loadState();
    const normalizedBucketId = normalizeBucketId(bucketId) || fallbackBucketId;
    const bucketState = getBucketState(state, normalizedBucketId);
    if (applyDailyRefill(bucketState)) {
      state.updatedAt = now().toISOString();
      persistState(state);
    }
    return {
      bucketId: normalizedBucketId,
      remaining: bucketState.remainingCredits,
      dailyRefillTarget: refillFloor,
      lastRefillDate: bucketState.lastRefillDate,
      costs: { ...costs }
    };
  }

  function consume(bucketIdOrActionKey, maybeActionKey) {
    const hasExplicitBucket = typeof maybeActionKey === "string";
    const bucketId = hasExplicitBucket ? bucketIdOrActionKey : fallbackBucketId;
    const actionKey = hasExplicitBucket ? maybeActionKey : bucketIdOrActionKey;

    const state = loadState();
    const normalizedBucketId = normalizeBucketId(bucketId) || fallbackBucketId;
    const bucketState = getBucketState(state, normalizedBucketId);
    if (applyDailyRefill(bucketState)) {
      state.updatedAt = now().toISOString();
    }

    const cost = getActionCost(actionKey);
    if (bucketState.remainingCredits < cost) {
      throw createInsufficientCreditsError(normalizedBucketId, actionKey, cost, bucketState.remainingCredits, bucketState.lastRefillDate);
    }

    bucketState.remainingCredits -= cost;
    bucketState.updatedAt = now().toISOString();
    state.updatedAt = now().toISOString();
    persistState(state);
    return {
      bucketId: normalizedBucketId,
      action: actionKey,
      cost,
      remaining: bucketState.remainingCredits,
      dailyRefillTarget: refillFloor,
      lastRefillDate: bucketState.lastRefillDate
    };
  }

  function getActionCost(actionKey) {
    return clampInteger(costs && costs[actionKey], 1, 5, 1);
  }

  function createInsufficientCreditsError(bucketId, actionKey, required, remaining, lastRefillDate) {
    const error = new Error("Insufficient AI credits.");
    error.statusCode = 429;
    error.code = "insufficient_credits";
    error.safeMessage = `AI credits are exhausted for action "${actionKey}".`;
    error.credits = {
      bucketId,
      action: actionKey,
      required,
      remaining,
      dailyRefillTarget: refillFloor,
      lastRefillDate
    };
    return error;
  }

  return {
    getSnapshot,
    consume
  };
}

function clampInteger(value, min, max, fallback) {
  if (!Number.isFinite(Number(value))) return fallback;
  const normalized = Math.round(Number(value));
  return Math.max(min, Math.min(max, normalized));
}

function normalizeNonNegativeInteger(value, fallback) {
  if (!Number.isFinite(Number(value))) return fallback;
  return Math.max(0, Math.round(Number(value)));
}

function normalizeBucketId(value) {
  const normalized = String(value || "").trim();
  if (!normalized || normalized.length > 160) return "";
  return /^[A-Za-z0-9._:@-]+$/.test(normalized) ? normalized : "";
}

function getLocalDateStamp(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isDateStamp(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

module.exports = {
  createCreditService
};
