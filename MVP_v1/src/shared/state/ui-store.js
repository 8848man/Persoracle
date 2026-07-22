(function registerPersoracleUiStore(globalObject) {
  function createPersoracleUiStore(deps) {
    function ensurePreferences(state) {
      state.preferences = state.preferences || {};
      return state.preferences;
    }

    function ensureUi(state) {
      state.ui = state.ui || {};
      return state.ui;
    }

    function currentLang() {
      const activeLanguage = deps.getActiveLanguage();
      return deps.supportedLangs.includes(activeLanguage) ? activeLanguage : deps.supportedLangs[0];
    }

    function toggleLanguage(state) {
      const nextLanguage = currentLang() === "ko" ? "en" : "ko";
      deps.setActiveLanguage(nextLanguage);
      ensurePreferences(state).lang = nextLanguage;
      return nextLanguage;
    }

    function getView(state) {
      return state.ui && state.ui.view ? state.ui.view : deps.defaultView;
    }

    function setView(state, view) {
      ensureUi(state).view = view;
      return view;
    }

    function getStep(state) {
      return state.ui && state.ui.step ? state.ui.step : deps.defaultStep;
    }

    function setStep(state, step) {
      if (!deps.stepOrder.includes(step)) return false;
      ensureUi(state).step = step;
      return true;
    }

    function setMotionEnabled(state, enabled) {
      ensurePreferences(state).motion = enabled;
      return enabled;
    }

    function isMotionEnabled(state) {
      return !(state.preferences && state.preferences.motion === false);
    }

    return {
      currentLang,
      toggleLanguage,
      getView,
      setView,
      getStep,
      setStep,
      setMotionEnabled,
      isMotionEnabled
    };
  }

  globalObject.createPersoracleUiStore = createPersoracleUiStore;
})(window);
