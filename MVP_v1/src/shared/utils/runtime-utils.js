(function registerPersoracleRuntimeUtils(globalObject) {
  function createPersoracleRuntimeUtils() {
    function compactLine(value) {
      const text = String(value || "").replace(/\s+/g, " ").trim();
      return text.length > 118 ? `${text.slice(0, 115)}...` : text;
    }

    function escapeHTML(value) {
      return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
    }

    function clamp(value, min, max) {
      return Math.max(min, Math.min(max, value));
    }

    function hashString(value) {
      let hash = 0;
      for (let index = 0; index < value.length; index += 1) {
        hash = (hash << 5) - hash + value.charCodeAt(index);
        hash |= 0;
      }
      return Math.abs(hash);
    }

    return {
      compactLine,
      escapeHTML,
      clamp,
      hashString
    };
  }

  function createPersoracleDisplayFormatters({ t, currentLang }) {
    function formatIntent(intent) {
      return t(`intent.${intent}`);
    }

    function formatEnum(value) {
      return t(`enum.${value}`);
    }

    function formatDate(value) {
      const locale = currentLang() === "ko" ? "ko-KR" : "en-US";
      return new Date(value).toLocaleString(locale, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    return {
      formatIntent,
      formatEnum,
      formatDate
    };
  }

  globalObject.createPersoracleRuntimeUtils = createPersoracleRuntimeUtils;
  globalObject.createPersoracleDisplayFormatters = createPersoracleDisplayFormatters;
})(window);
