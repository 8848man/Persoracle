(function registerPersoracleStaticTranslations(globalObject) {
  function createPersoracleStaticTranslations({ document, t, currentLang }) {
    function setText(selector, key) {
      const node = document.querySelector(selector);
      if (node) node.textContent = t(key);
    }

    function setAttr(selector, attr, key) {
      const node = document.querySelector(selector);
      if (node) node.setAttribute(attr, t(key));
    }

    function applyStaticTranslations() {
      document.documentElement.lang = currentLang();
      document.title = t("app.title");
      setText(".brand-mark small", "brand.subtitle");
      setText("#creditButtonLabel", "nav.credits");
      setText("#languageToggle", "nav.languageToggle");
      setText("#exportData", "nav.export");
      setText("#resetData", "nav.reset");
      setText("#landingView .eyebrow", "landing.eyebrow");
      setText("#heroTitle", "landing.title");
      setText("#landingView .hero-copy p:not(.eyebrow)", "landing.copy");
      setText("#enterWorkspace", "landing.enter");
      setText("#landingNewProject", "landing.newProject");
      setText(".signal-console div:nth-child(1) span", "metric.avgSignal");
      setText(".signal-console div:nth-child(2) span", "metric.projects");
      setText(".signal-console div:nth-child(3) span", "metric.insights");
      setText("#workspaceView .page-header .eyebrow", "workspace.eyebrow");
      setText("#workspaceTitle", "workspace.title");
      setText("#newProject", "workspace.newProject");
      setText(".workspace-summary .summary-metric:nth-child(1) span", "metric.activeProject");
      setText(".workspace-summary .summary-metric:nth-child(2) span", "metric.selectedPersonas");
      setText(".workspace-summary .summary-metric:nth-child(3) span", "metric.latestSignal");
      setText(".storage-note strong", "workspace.browserLocal");
      setText(".storage-note span", "workspace.localNote");
      setText("#backWorkspace", "project.back");
      setText(".project-nav .eyebrow", "project.active");
      setText('.step-button[data-step="define"] strong', "step.define");
      setText('.step-button[data-step="personas"] strong', "step.personas");
      setText('.step-button[data-step="results"] strong', "step.results");
      setText('.step-button[data-step="interview"] strong', "step.interview");
      setText(".project-metrics div:nth-child(1) span", "metric.signal");
      setText(".project-metrics div:nth-child(2) span", "metric.personas");
      setText(".project-metrics div:nth-child(3) span", "metric.insights");
      setText("#defineStep .eyebrow", "step.01");
      setText("#defineTitle", "define.title");
      setText("#summarizeProject span:first-child", "define.generate");
      setText("#structuredMode", "define.modeStructured");
      setText("#narrativeMode", "define.modeNarrative");
      setText('label span[for="projectName"], #projectName + span', "define.projectTitle");
      setText("#briefForm label:nth-child(1) span", "define.projectTitle");
      setText("#briefForm label:nth-child(2) span", "define.targetAudience");
      setText("#briefForm label:nth-child(3) span", "define.problem");
      setText("#briefForm label:nth-child(4) span", "define.solution");
      setText("#briefForm label:nth-child(5) span", "define.pricing");
      setText("#briefForm label:nth-child(6) span", "define.alternative");
      setText("#narrativeBrief label span", "define.narrativeLabel");
      setText("#narrativeBrief .sync-panel .eyebrow", "sync.eyebrow");
      setText("#syncTitle", "sync.title");
      setText("#syncCopy", "sync.copy");
      setText("#syncNarrative", "sync.button");
      setText("#fillExampleBrief", "define.fillExample");
      setText("#goPersonaStep", "define.next");
      setText("#personaStep .eyebrow", "step.02");
      setText("#personaTitle", "persona.title");
      setText("#recommendPersonas", "persona.refresh");
      setText("#browsePersonaLibrary", "persona.browse");
      setText("#openCustomPersona", "persona.custom");
      setText('#personaStep [data-go-step="define"]', "result.back");
      setText("#goValidationStep", "result.next");
      setText("#resultStep .eyebrow", "step.03");
      setText("#validationTitle", "result.title");
      setText("#runValidation span:first-child", "result.run");
      setText("#progressStage", "result.waiting");
      setText('#resultStep [data-go-step="personas"]', "result.back");
      setText("#goInterviewStep", "result.next");
      setText("#interviewStep .eyebrow", "step.04");
      setText("#insightTitle", "interview.title");
      setText("#clearInsights", "interview.clear");
      setText("#interviewStep .memo-panel label span", "memo.label");
      setText("#saveMemo", "memo.save");
      setText('#interviewStep [data-go-step="results"]', "result.back");
      setText("#libraryDialog .eyebrow", "library.eyebrow");
      setText("#libraryDialog h2", "library.title");
      setText("#creditDialogEyebrow", "credit.eyebrow");
      setText("#creditDialogTitle", "credit.title");
      setText("#creditRemainingLabel", "credit.remaining");
      setText("#creditRefillLabel", "credit.refill");
      setText("#creditBucketLabel", "credit.bucket");
      setText("#creditLiveTitle", "credit.liveTitle");
      setText("#creditPolicyRefillLabel", "credit.policyRefill");
      setText("#creditPolicyWeightLabel", "credit.policyWeight");
      setText("#creditPolicyIdentityLabel", "credit.policyIdentity");
      setText("#creditCostEyebrow", "credit.costEyebrow");
      setText("#creditCostTitle", "credit.costTitle");
      setText("#creditRequestEmailLabel", "credit.contact");
      setText("#creditRequestReasonLabel", "credit.reason");
      setText("#creditRequestNoteTitle", "credit.requestNoteTitle");
      setText("#creditRequestNoteCopy", "credit.requestNoteCopy");
      setText("#closeCreditDialog", "credit.close");
      setText("#submitCreditRequest", "credit.request");
      setText("#deleteProjectEyebrow", "project.deleteEyebrow");
      setText("#deleteProjectTitle", "project.deleteTitle");
      setText("#deleteProjectPrompt", "project.deletePrompt");
      setText("#deleteProjectWarning", "project.deleteWarning");
      setText("#deleteProjectNameLabel", "project.deleteNameLabel");
      setText("#deleteProjectInputLabel", "project.deleteTypeNameBase");
      setText("#cancelDeleteProject", "project.deleteCancel");
      setText("#confirmDeleteProject", "project.deleteConfirm");
      setText("#customDialog .eyebrow", "custom.eyebrow");
      setText("#customDialog h2", "custom.title");
      setText("#customDialog .brief-grid label:nth-child(1) span", "custom.name");
      setText("#customDialog .brief-grid label:nth-child(2) span", "custom.age");
      setText("#customDialog .brief-grid label:nth-child(3) span", "custom.gender");
      setText("#customDialog .brief-grid label:nth-child(4) span", "custom.occupation");
      setText("#customDialog .brief-grid label:nth-child(5) span", "custom.goal");
      setText("#customDialog .brief-grid label:nth-child(6) span", "custom.pain");
      setText('#customDialog .dialog-actions button[value="cancel"]', "custom.cancel");
      setText("#saveCustomPersona", "custom.create");
      setText("#sendInterview", "interview.ask");
      setText("#closeInterview", "interview.close");
      setAttr("#motionToggle", "title", "nav.motionTitle");
      setAttr("#motionToggle", "aria-label", "nav.motionTitle");
      setAttr("#projectList", "aria-label", "workspace.projectList");
      setAttr(".workspace-summary", "aria-label", "workspace.summary");
      setAttr(".signal-console", "aria-label", "landing.snapshotLabel");
      setAttr("#librarySearch", "placeholder", "library.search");
      setAttr("#projectName", "placeholder", "example.title");
      setAttr("#projectAudience", "placeholder", "example.audience");
      setAttr("#projectProblem", "placeholder", "example.problem");
      setAttr("#projectSolution", "placeholder", "example.solution");
      setAttr("#projectPricing", "placeholder", "example.pricing");
      setAttr("#projectAlternative", "placeholder", "example.alternative");
      setAttr("#projectNarrative", "placeholder", "define.narrativePlaceholder");
      setAttr("#creditRequestEmail", "placeholder", "credit.emailPlaceholder");
      setAttr("#creditRequestReason", "placeholder", "credit.reasonPlaceholder");
      setAttr("#deleteProjectInput", "placeholder", "project.deleteInputPlaceholder");
      setAttr("#memoInput", "placeholder", "memo.placeholder");
      setAttr("#interviewInput", "placeholder", "interview.placeholder");
    }

    return {
      applyStaticTranslations
    };
  }

  globalObject.createPersoracleStaticTranslations = createPersoracleStaticTranslations;
})(window);
