(function registerPersoracleApiClient(globalObject) {
  function createPersoracleApiClient(deps) {
    function canUseLocalAiServer() {
      return deps.location.protocol.startsWith("http") && ["127.0.0.1", "localhost"].includes(deps.location.hostname);
    }

    async function requestAi(path, payload) {
      if (!canUseLocalAiServer()) return null;
      const controller = new AbortController();
      const timeout = deps.setTimeout(() => controller.abort(), 45000);
      try {
        const response = await deps.fetch(`/api/ai/${path}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        if (!response.ok) return null;
        const data = await response.json();
        return data.result || null;
      } catch {
        return null;
      } finally {
        deps.clearTimeout(timeout);
      }
    }

    return {
      canUseLocalAiServer,
      requestAi
    };
  }

  globalObject.createPersoracleApiClient = createPersoracleApiClient;
})(window);
