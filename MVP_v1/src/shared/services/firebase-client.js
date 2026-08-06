(function registerPersoracleFirebaseClient(globalObject) {
  const FIREBASE_APP_URL = "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
  const FIREBASE_AUTH_URL = "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
  const FIREBASE_FIRESTORE_URL = "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
  const DEFAULT_APP_NAME = "persoracle-credit-request";
  const DEFAULT_CONFIG = Object.freeze({
    apiKey: "AIzaSyBUfF-0s20O9xcTLHNOOvxGgmZECWugUYM",
    authDomain: "persoracle-credit-request.firebaseapp.com",
    projectId: "persoracle-credit-request",
    storageBucket: "persoracle-credit-request.firebasestorage.app",
    messagingSenderId: "1066370198096",
    appId: "1:1066370198096:web:166396afe35e75e3653f55",
    measurementId: "G-GG0VCHERHJ"
  });

  function createPersoracleFirebaseClient(deps = {}) {
    let firestoreContextPromise = null;

    function getConfig() {
      return deps.firebaseConfig || DEFAULT_CONFIG;
    }

    function getAppName() {
      return String(deps.appName || DEFAULT_APP_NAME);
    }

    async function ensureFirestoreContext() {
      if (firestoreContextPromise) return firestoreContextPromise;
      firestoreContextPromise = (async () => {
        const [{ initializeApp, getApps }, { getAuth, signInAnonymously }, { getFirestore, collection, addDoc, serverTimestamp }] = await Promise.all([
          import(FIREBASE_APP_URL),
          import(FIREBASE_AUTH_URL),
          import(FIREBASE_FIRESTORE_URL)
        ]);
        const appName = getAppName();
        const existingApp = getApps().find((candidate) => candidate && candidate.name === appName);
        const app = existingApp || initializeApp(getConfig(), appName);
        const auth = getAuth(app);
        if (!auth.currentUser) await signInAnonymously(auth);
        return {
          app,
          auth,
          db: getFirestore(app),
          collection,
          addDoc,
          serverTimestamp
        };
      })();
      try {
        return await firestoreContextPromise;
      } catch (error) {
        firestoreContextPromise = null;
        throw error;
      }
    }

    return {
      getConfig,
      getAppName,
      ensureFirestoreContext
    };
  }

  globalObject.PersoracleFirebaseDefaults = {
    appName: DEFAULT_APP_NAME,
    config: DEFAULT_CONFIG
  };
  globalObject.createPersoracleFirebaseClient = createPersoracleFirebaseClient;
})(window);
