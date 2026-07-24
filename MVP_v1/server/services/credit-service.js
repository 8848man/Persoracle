function createCreditService({ dailyRefillTarget, costs, now = () => new Date() }) {
  const refillFloor = normalizeNonNegativeInteger(dailyRefillTarget, 100);

  function createBucketState(input = {}) {
    return {
      remainingCredits: normalizeNonNegativeInteger(input.remainingCredits, refillFloor),
      lastRefillDate: isDateStamp(input.lastRefillDate) ? input.lastRefillDate : getLocalDateStamp(now()),
      updatedAt: typeof input.updatedAt === "string" && input.updatedAt ? input.updatedAt : now().toISOString()
    };
  }

  function createContext(bucketId, bucketState) {
    const normalizedBucketId = normalizeBucketId(bucketId);
    if (!normalizedBucketId) {
      const error = new Error("Invalid credit bucket id.");
      error.statusCode = 400;
      error.code = "invalid_credit_bucket";
      error.safeMessage = "Credit bucket id is invalid.";
      throw error;
    }
    return {
      bucketId: normalizedBucketId,
      bucketState: createBucketState(bucketState)
    };
  }

  function getSnapshot(context) {
    const activeContext = ensureContext(context);
    applyDailyRefill(activeContext.bucketState);
    return createSnapshot(activeContext);
  }

  function consume(context, actionKey) {
    const activeContext = ensureContext(context);
    applyDailyRefill(activeContext.bucketState);
    const cost = getActionCost(actionKey);
    if (activeContext.bucketState.remainingCredits < cost) {
      throw createInsufficientCreditsError(
        activeContext.bucketId,
        actionKey,
        cost,
        activeContext.bucketState.remainingCredits,
        activeContext.bucketState.lastRefillDate
      );
    }
    activeContext.bucketState.remainingCredits -= cost;
    activeContext.bucketState.updatedAt = now().toISOString();
    return createSnapshot(activeContext, { action: actionKey, cost });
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

  function ensureContext(context) {
    if (!context || typeof context !== "object") {
      const error = new Error("Missing credit context.");
      error.statusCode = 500;
      error.code = "invalid_credit_context";
      error.safeMessage = "Credit context is unavailable.";
      throw error;
    }
    context.bucketId = normalizeBucketId(context.bucketId);
    if (!context.bucketId) {
      const error = new Error("Invalid credit bucket id.");
      error.statusCode = 400;
      error.code = "invalid_credit_bucket";
      error.safeMessage = "Credit bucket id is invalid.";
      throw error;
    }
    context.bucketState = createBucketState(context.bucketState);
    return context;
  }

  function createSnapshot(context, extra = {}) {
    return {
      bucketId: context.bucketId,
      remaining: context.bucketState.remainingCredits,
      dailyRefillTarget: refillFloor,
      lastRefillDate: context.bucketState.lastRefillDate,
      costs: { ...costs },
      ...extra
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
    normalizeBucketId,
    createBucketState,
    createContext,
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
