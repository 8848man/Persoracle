(function registerPersoracleOverlayUi(globalObject) {
  function createPersoracleOverlayUi(deps) {
    let toastTimer = null;
    let dialogToastTimer = null;

    function showDialog(dialog) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "open");
    }

    function getOpenDialog() {
      return deps.getDialogs().find((dialog) => dialog && dialog.open);
    }

    function showDialogToast(message, progress = false) {
      const dialog = getOpenDialog();
      if (!dialog) return;
      const body = dialog.querySelector(".dialog-body");
      if (!body) return;
      let node = body.querySelector(".dialog-toast");
      if (!node) {
        node = deps.document.createElement("div");
        node.className = "dialog-toast";
        node.setAttribute("role", "status");
        node.setAttribute("aria-live", "polite");
        const closeButton = body.querySelector(".dialog-close");
        if (closeButton) closeButton.insertAdjacentElement("afterend", node);
        else body.prepend(node);
      }
      node.classList.toggle("is-progress", progress);
      node.classList.add("is-visible");
      node.innerHTML = progress
        ? `<span>${deps.escapeHTML(message)}</span><span class="toast-progress" aria-hidden="true"><span></span></span>`
        : deps.escapeHTML(message);
      deps.window.clearTimeout(dialogToastTimer);
      if (!progress) {
        dialogToastTimer = deps.window.setTimeout(() => node.remove(), 2600);
      }
    }

    function hideDialogToast(progressOnly = false) {
      deps.document.querySelectorAll(".dialog-toast").forEach((node) => {
        if (!progressOnly || node.classList.contains("is-progress")) node.remove();
      });
    }

    function showToast(message) {
      const toast = deps.getToastElement();
      toast.classList.remove("is-progress");
      toast.textContent = message;
      toast.classList.add("is-visible");
      deps.window.clearTimeout(toastTimer);
      showDialogToast(message);
      toastTimer = deps.window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
    }

    function showProgressToast(message) {
      const toast = deps.getToastElement();
      deps.window.clearTimeout(toastTimer);
      toast.classList.add("is-visible", "is-progress");
      toast.innerHTML = `
        <span>${deps.escapeHTML(message)}</span>
        <span class="toast-progress" aria-hidden="true"><span></span></span>
      `;
      showDialogToast(message, true);
    }

    function hideProgressToast() {
      const toast = deps.getToastElement();
      if (!toast.classList.contains("is-progress")) return;
      toast.classList.remove("is-progress", "is-visible");
      toast.textContent = "";
      hideDialogToast(true);
    }

    return {
      showDialog,
      getOpenDialog,
      showDialogToast,
      hideDialogToast,
      showToast,
      showProgressToast,
      hideProgressToast
    };
  }

  globalObject.createPersoracleOverlayUi = createPersoracleOverlayUi;
})(window);
