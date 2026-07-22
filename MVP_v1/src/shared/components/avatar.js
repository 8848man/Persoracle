(function registerPersoracleAvatarRenderer(globalObject) {
  function createPersoracleAvatarRenderer({ assetBase, escapeHTML }) {
    function renderAvatar(persona, alt) {
      if (persona && persona.image) {
        return `<img src="${assetBase}${escapeHTML(persona.image)}" alt="${escapeHTML(alt)}" />`;
      }
      if (persona && persona.identityLocked === false) {
        return renderAnonymousAvatar(alt);
      }
      return `<span class="initials" aria-label="${escapeHTML(alt)}">${escapeHTML(getInitials(alt))}</span>`;
    }

    function renderAnonymousAvatar(alt) {
      return `
    <span class="anonymous-avatar" aria-label="${escapeHTML(alt)}">
      <span class="anonymous-head" aria-hidden="true"></span>
      <span class="anonymous-shoulders" aria-hidden="true"></span>
    </span>
  `;
    }

    function getInitials(name) {
      return String(name || "P")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();
    }

    return {
      renderAvatar
    };
  }

  globalObject.createPersoracleAvatarRenderer = createPersoracleAvatarRenderer;
})(window);
