import * as amplitude from '@amplitude/unified';

(function initializeAmplitudeAnalytics(globalObject) {
  // Amplitude ingestion key — public by design; move to an env var when you set up environments.
  const amplitudeApiKey = "6ea4786be9184fb008647baf6d28ccbd";
  const initializedFlag = "__persoracleAmplitudeUnifiedInitialized";

  if (!amplitudeApiKey) {
    console.warn('Amplitude API key missing — analytics disabled');
    return;
  }

  if (globalObject[initializedFlag]) return;
  globalObject[initializedFlag] = true;

  globalObject.PersoracleAmplitude = {
    track(eventName, eventProperties = {}) {
      if (!eventName) return null;
      return amplitude.track(eventName, {
        prompt_version: 'BA400.4',
        ...eventProperties
      });
    }
  };

  amplitude.initAll(amplitudeApiKey, {"analytics":{"autocapture":true},"sessionReplay":{"sampleRate":1}});
  amplitude.track('Viewed Home Page', { prompt_version: 'BA400.4' }); // helps improve this setup flow — safe to remove once you've verified the event lands
})(window);
