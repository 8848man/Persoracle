(function registerPersoracleBootstrap(globalObject) {
  function bootstrapPersoracleApp(deps) {
    deps.cacheElements();
    deps.bindEvents();
    deps.render();
    deps.hydratePersonaLibrary();
    deps.setupCanvas();
  }

  globalObject.PersoracleBootstrap = bootstrapPersoracleApp;
})(window);
