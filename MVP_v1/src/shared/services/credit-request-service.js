(function registerPersoracleCreditRequestService(globalObject) {
  const FIREBASE_APP_URL = "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
  const FIREBASE_AUTH_URL = "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
  const FIREBASE_FIRESTORE_URL = "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
  const DEFAULT_COLLECTION_NAME = "creditRequests";
  const DEFAULT_SOURCE = "mvp_v1_credit_dialog";
  const firebaseDefaults = globalObject.PersoracleFirebaseDefaults || {};
  const DEFAULT_APP_NAME = firebaseDefaults.appName || "persoracle-credit-request";
  const DEFAULT_CONFIG = Object.freeze(firebaseDefaults.config || {
    apiKey: "AIzaSyBUfF-0s20O9xcTLHNOOvxGgmZECWugUYM",
    authDomain: "persoracle-credit-request.firebaseapp.com",
    projectId: "persoracle-credit-request",
    storageBucket: "persoracle-credit-request.firebasestorage.app",
    messagingSenderId: "1066370198096",
    appId: "1:1066370198096:web:166396afe35e75e3653f55",
    measurementId: "G-GG0VCHERHJ"
  });

  function createPersoracleCreditRequestService(deps) {
    let firebaseContextPromise = null;

    function getStorage() {
      return deps.storage || null;
    }

    function getCooldownStorageKey() {
      return String(deps.cooldownStorageKey || "persoracle.signalLab.mvp.v1.creditRequestCooldownAt");
    }

    function getCooldownMs() {
      const value = Number(deps.cooldownMs);
      return Number.isFinite(value) && value > 0 ? value : 0;
    }

    function now() {
      return typeof deps.now === "function" ? Number(deps.now()) : Date.now();
    }

    function readLastRequestedAt() {
      const storage = getStorage();
      if (!storage || typeof storage.getItem !== "function") return 0;
      try {
        const value = Number(storage.getItem(getCooldownStorageKey()));
        return Number.isFinite(value) && value > 0 ? value : 0;
      } catch {
        return 0;
      }
    }

    function writeLastRequestedAt(value) {
      const storage = getStorage();
      if (!storage || typeof storage.setItem !== "function") return;
      try {
        storage.setItem(getCooldownStorageKey(), String(value));
      } catch {
        // Ignore storage write failures and keep the request flow usable.
      }
    }

    function getRequestState() {
      const startedAt = readLastRequestedAt();
      const cooldownMs = getCooldownMs();
      if (!startedAt || !cooldownMs) {
        return {
          coolingDown: false,
          remainingMs: 0,
          retryAt: null
        };
      }
      const remainingMs = Math.max(0, cooldownMs - Math.max(0, now() - startedAt));
      return {
        coolingDown: remainingMs > 0,
        remainingMs,
        retryAt: remainingMs > 0 ? new Date(now() + remainingMs).toISOString() : null
      };
    }

    function normalizeBucketId(value) {
      const normalized = String(value || "").trim();
      if (!normalized || normalized.length > 160) return "";
      return /^[A-Za-z0-9._:@-]+$/.test(normalized) ? normalized : "";
    }

    function normalizeEmail(value) {
      return String(value || "").trim().toLowerCase().slice(0, 160);
    }

    function normalizeNote(value) {
      return String(value || "").trim().replace(/\s+/g, " ").slice(0, 600);
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function normalizeInteger(value) {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? Math.max(0, Math.round(parsed)) : null;
    }

    function buildRequestPayload(input) {
      const bucketId = normalizeBucketId(input && input.bucketId);
      if (!bucketId) {
        const error = new Error("Invalid credit request bucket.");
        error.code = "invalid_credit_request_bucket";
        throw error;
      }
      const contactEmail = normalizeEmail(input && input.contactEmail);
      if (!isValidEmail(contactEmail)) {
        const error = new Error("A valid credit request email is required.");
        error.code = "invalid_credit_request_email";
        throw error;
      }
      return {
        bucketId,
        contactEmail,
        note: normalizeNote(input && input.note),
        remainingCredits: normalizeInteger(input && input.remainingCredits),
        dailyRefillTarget: normalizeInteger(input && input.dailyRefillTarget),
        language: String((input && input.language) || "en").slice(0, 8)
      };
    }

    async function ensureFirebaseContext() {
      if (deps.firebaseClient && typeof deps.firebaseClient.ensureFirestoreContext === "function") {
        return deps.firebaseClient.ensureFirestoreContext();
      }
      if (firebaseContextPromise) return firebaseContextPromise;
      firebaseContextPromise = (async () => {
        const [{ initializeApp, getApps }, { getAuth, signInAnonymously }, { getFirestore, collection, addDoc, serverTimestamp }] = await Promise.all([
          import(FIREBASE_APP_URL),
          import(FIREBASE_AUTH_URL),
          import(FIREBASE_FIRESTORE_URL)
        ]);
        const appName = String(deps.appName || DEFAULT_APP_NAME);
        const existingApp = getApps().find((candidate) => candidate && candidate.name === appName);
        const app = existingApp || initializeApp(deps.firebaseConfig || DEFAULT_CONFIG, appName);
        const auth = getAuth(app);
        if (!auth.currentUser) await signInAnonymously(auth);
        return {
          auth,
          db: getFirestore(app),
          collection,
          addDoc,
          serverTimestamp
        };
      })();
      try {
        return await firebaseContextPromise;
      } catch (error) {
        firebaseContextPromise = null;
        throw error;
      }
    }

    async function submitRequest(input) {
      const requestState = getRequestState();
      if (requestState.coolingDown) {
        const error = new Error("Credit request cooldown is active.");
        error.code = "credit_request_cooldown";
        error.retryAt = requestState.retryAt;
        throw error;
      }
      const payload = buildRequestPayload(input);
      const firebase = await ensureFirebaseContext();
      const docRef = await firebase.addDoc(firebase.collection(firebase.db, deps.collectionName || DEFAULT_COLLECTION_NAME), {
        bucketId: payload.bucketId,
        contactEmail: payload.contactEmail,
        note: payload.note,
        remainingCredits: payload.remainingCredits,
        dailyRefillTarget: payload.dailyRefillTarget,
        language: payload.language,
        status: "requested",
        source: DEFAULT_SOURCE,
        clientRequestedAt: new Date(now()).toISOString(),
        createdAt: firebase.serverTimestamp(),
        firebaseUid: firebase.auth.currentUser ? firebase.auth.currentUser.uid : ""
      });
      writeLastRequestedAt(now());
      return {
        id: docRef.id,
        state: getRequestState()
      };
    }

    return {
      getRequestState,
      submitRequest
    };
  }

  globalObject.createPersoracleCreditRequestService = createPersoracleCreditRequestService;
})(window);
