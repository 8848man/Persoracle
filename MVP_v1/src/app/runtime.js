const {
  STORAGE_KEY,
  APP_VERSION,
  ASSET_BASE,
  MAX_LOCAL_PROJECTS,
  CREDIT_BUCKET_STORAGE_KEY,
  CREDIT_REQUEST_COOLDOWN_STORAGE_KEY,
  CREDIT_REQUEST_COOLDOWN_MS,
  PRESET_PERSONAS,
  PERSONA_INSTANCE_NAME_POOLS,
  SUPPORTED_LANGS,
  EXAMPLE_BRIEFS
} = window.PersoracleSharedConstants;

const {
  PERSONA_TRANSLATIONS,
  I18N
} = window.PersoracleSharedI18n;
const runtimeUtils = window.createPersoracleRuntimeUtils();
const displayFormatters = window.createPersoracleDisplayFormatters({
  t,
  currentLang
});
const staticTranslations = window.createPersoracleStaticTranslations({
  document,
  t,
  currentLang
});
const avatarRenderer = window.createPersoracleAvatarRenderer({
  assetBase: ASSET_BASE,
  escapeHTML: runtimeUtils.escapeHTML
});
const compactLine = runtimeUtils.compactLine;
const escapeHTML = runtimeUtils.escapeHTML;
const clamp = runtimeUtils.clamp;
const hashString = runtimeUtils.hashString;
const formatIntent = displayFormatters.formatIntent;
const formatEnum = displayFormatters.formatEnum;
const formatDate = displayFormatters.formatDate;
const renderAvatar = avatarRenderer.renderAvatar;

const els = {};
const STEP_ORDER = ["define", "personas", "results", "interview"];
let activeLanguage = detectInitialLang();
const store = window.createPersoracleAppStore({
  storage: localStorage,
  storageKey: STORAGE_KEY,
  supportedLangs: SUPPORTED_LANGS,
  t,
  getActiveLanguage: () => activeLanguage,
  setActiveLanguage: (lang) => {
    activeLanguage = lang;
  },
  buildProjectSummary,
  getLocalRecommendedPersonaIds,
  ensurePersonaInstances
});
const uiStore = window.createPersoracleUiStore({
  supportedLangs: SUPPORTED_LANGS,
  stepOrder: STEP_ORDER,
  defaultView: "landing",
  defaultStep: "define",
  getActiveLanguage: () => activeLanguage,
  setActiveLanguage: (lang) => {
    activeLanguage = lang;
  }
});
const appRouter = window.createPersoracleAppRouter({
  window,
  document,
  uiStore,
  saveState,
  render,
  resizeCanvas,
  ensureRecommendations,
  getActiveProject,
  onViewChanged: handleViewChanged,
  onStepChanged: handleStepChanged
});
const apiClient = window.createPersoracleApiClient({
  fetch: window.fetch.bind(window),
  location: window.location,
  storage: localStorage,
  crypto: window.crypto,
  bucketStorageKey: CREDIT_BUCKET_STORAGE_KEY,
  setTimeout: window.setTimeout.bind(window),
  clearTimeout: window.clearTimeout.bind(window),
  onRequestError: handleAiRequestError,
  onCreditActivity: () => {
    refreshCreditStatus({ force: true });
  }
});
const firebaseClient = typeof window.createPersoracleFirebaseClient === "function"
  ? window.createPersoracleFirebaseClient({})
  : null;
const eventLogger = typeof window.createPersoracleEventLogger === "function"
  ? window.createPersoracleEventLogger({
    window,
    document,
    location: window.location,
    sessionStorage: window.sessionStorage,
    setTimeout: window.setTimeout.bind(window),
    clearTimeout: window.clearTimeout.bind(window),
    crypto: window.crypto,
    firebaseClient,
    catalog: window.PersoracleEventCatalog || {},
    appVersion: APP_VERSION,
    getLanguage: currentLang,
    getView: () => uiStore.getView(state),
    getStep: () => uiStore.getStep(state),
    getBucketId: () => apiClient.getCreditBucketId(),
    console: window.console || console
  })
  : { track() {}, flush() {} };
const creditRequestService = window.createPersoracleCreditRequestService({
  storage: localStorage,
  cooldownStorageKey: CREDIT_REQUEST_COOLDOWN_STORAGE_KEY,
  cooldownMs: CREDIT_REQUEST_COOLDOWN_MS,
  firebaseClient
});
const overlayUi = window.createPersoracleOverlayUi({
  window,
  document,
  escapeHTML,
  getToastElement: () => els.toast,
  getDialogs: () => [els.personaDialog, els.creditDialog, els.deleteProjectDialog, els.libraryDialog, els.customDialog, els.interviewDialog]
});
const projectStore = window.createPersoracleProjectStore({
  createProject: store.createProject,
  projectLimit: MAX_LOCAL_PROJECTS
});
const projectCardComponent = window.createPersoracleProjectCardComponent({
  t,
  escapeHTML,
  compactLine,
  getSummaryView,
  getLatestRun,
  averageSignal,
  estimateProjectCompleteness
});
const projectWorkspacePage = window.createPersoracleProjectWorkspacePage({
  t,
  escapeHTML,
  renderProjectCard,
  getProjectSignal
});
const projectBriefService = window.createPersoracleProjectBriefService({
  t,
  currentLang,
  exampleBriefs: EXAMPLE_BRIEFS,
  isDefaultProjectName,
  compactLine,
  requestAi: apiClient.requestAi
});
const projectWorkflow = window.createPersoracleProjectWorkflow({
  document,
  els,
  t,
  supportedLangs: SUPPORTED_LANGS,
  i18n: I18N,
  projectBriefService,
  projectStore,
  showToast,
  saveState,
  renderSummary,
  renderWorkspace,
  renderProjectChrome,
  getActiveProject,
  trackEvent
});
const personaState = window.createPersoraclePersonaState({
  currentLang,
  hashString,
  getPersonaById,
  personaTranslations: PERSONA_TRANSLATIONS,
  personaInstanceNamePools: PERSONA_INSTANCE_NAME_POOLS
});
const personaRecommendationService = window.createPersoraclePersonaRecommendationService({
  getLibrary,
  ensurePersonaInstances,
  touchProject: (project) => {
    projectStore.touchProject(project);
  },
  currentLang,
  requestAi: apiClient.requestAi,
  getProjectAiPayload,
  getPersonaAiPayload,
  getPersonaById,
  hashString,
  estimateProjectCompleteness
});
const personaDetailService = window.createPersoraclePersonaDetailService({
  getLibrary,
  getPersonaById,
  buildPersonaInstanceSpaceRentalDetail,
  buildPersonaInstanceGeneralDetail
});
const feedbackService = window.createPersoracleFeedbackService({
  t,
  currentLang,
  requestAi: apiClient.requestAi,
  clamp,
  hashString,
  compactLine,
  estimateProjectCompleteness,
  getProjectAiPayload,
  getPersonaAiPayload,
  getSummaryView,
  getPersonaInstance,
  getPersonaById,
  getPersonaDisplayName,
  getPersonaLocalizedView,
  getPersonaLocalizedField,
  getActiveProject
});
const resultInsightService = window.createPersoracleResultInsightService({
  t,
  clamp,
  getPersonaById,
  getPersonaDisplayName,
  buildImprovement
});
const resultsPage = window.createPersoracleResultsPage({
  t,
  escapeHTML,
  formatEnum,
  formatDate,
  getLatestRun,
  averageSignal,
  getInsightView,
  getPersonaById,
  renderValidationCard
});
const progressPanelComponent = window.createPersoracleProgressPanelComponent();
const resultsWorkflow = window.createPersoracleResultsWorkflow({
  document,
  els,
  t,
  feedbackService,
  resultInsightService,
  progressPanelComponent,
  projectStore,
  showToast,
  setStep,
  setButtonBusy,
  saveState,
  render,
  delay,
  getActiveProject,
  getPersonaById,
  trackEvent
});
const personaCardComponent = window.createPersoraclePersonaCardComponent({
  t,
  escapeHTML,
  renderAvatar,
  formatEnum,
  getPersonaDisplayName,
  getPersonaLocalizedView
});
const personaDetailModalComponent = window.createPersoraclePersonaDetailModalComponent({
  t,
  escapeHTML,
  renderAvatar,
  getPersonaDisplayName,
  getPersonaLocalizedView
});
const personasPage = window.createPersoraclePersonasPage({
  t,
  escapeHTML,
  getPersonaById,
  getPersonaDisplayName,
  renderPersonaCard
});
const personaWorkflow = window.createPersoraclePersonaWorkflow({
  window,
  els,
  t,
  personasPage,
  personaRecommendationService,
  personaDetailService,
  personaDetailModalComponent,
  projectStore,
  showToast,
  renderProjectChrome,
  renderWorkspace,
  renderValidation,
  renderInsightsAndMemos,
  showDialog,
  getActiveProject,
  getPersonaById,
  getPersonaDisplayName,
  getPersonaLocalizedView,
  getLibrary,
  ensurePersonaInstances,
  saveState,
  trackEvent,
  isLibraryReady: () => personaLibraryReady,
  setLibraryReady: (ready) => {
    personaLibraryReady = ready;
  }
});
const feedbackCardComponent = window.createPersoracleFeedbackCardComponent({
  t,
  escapeHTML,
  renderAvatar,
  formatIntent,
  formatEnum,
  getFeedbackView,
  getPersonaDisplayName
});
const interviewService = window.createPersoracleInterviewService({
  t,
  currentLang,
  requestAi: apiClient.requestAi,
  getProjectAiPayload,
  getPersonaAiPayload,
  getFeedbackAiPayload,
  compactLine,
  getSummaryView,
  getPersonaDisplayName,
  getPersonaLocalizedView,
  getFeedbackView,
  normalizeEnum
});
const interviewPage = window.createPersoracleInterviewPage({
  t,
  escapeHTML,
  getFeedbackView,
  getPersonaDisplayName
});
const interviewWorkflow = window.createPersoracleInterviewWorkflow({
  els,
  t,
  interviewPage,
  interviewService,
  projectStore,
  showToast,
  showDialog,
  showProgressToast,
  hideProgressToast,
  setButtonBusy,
  setStep,
  saveState,
  renderInsightsAndMemos,
  getActiveProject,
  getPersonaById,
  getPersonaDisplayName,
  getFeedbackView,
  getLatestRun,
  trackEvent,
  getCurrentInterview: () => currentInterview,
  setCurrentInterview: (interview) => {
    currentInterview = interview;
  }
});
const summaryCardComponent = window.createPersoracleSummaryCardComponent({
  t,
  escapeHTML,
  getSummaryView,
  getEmptySummaryPreview
});
const summaryPage = window.createPersoracleSummaryPage({
  renderSummaryCard: summaryCardComponent.renderSummaryCard
});
const summaryService = window.createPersoracleSummaryService({
  t,
  currentLang,
  isDefaultProjectName,
  compactLine,
  requestAi: apiClient.requestAi
});
const summaryWorkflow = window.createPersoracleSummaryWorkflow({
  els,
  t,
  summaryService,
  projectStore,
  showToast,
  setButtonBusy,
  renderSummary,
  render,
  saveState,
  refreshRecommendationsWithAi,
  syncNarrativeIntoFields,
  countFilledBriefFields,
  buildNarrativeFromStructured,
  setBriefForm,
  getActiveProject,
  delay,
  trackEvent,
  isSummaryGenerationActive: () => summaryGenerationActive,
  setSummaryGenerationActive: (active) => {
    summaryGenerationActive = active;
  }
});
let personaLibraryReady = false;
let state = store.loadState();
let currentInterview = null;
let summaryGenerationActive = false;
let creditStatus = null;
let creditStatusRequest = null;
let pendingProjectDeletionId = "";
let signalAnimation = {
  enabled: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  frame: null,
  particles: []
};
const amplitudeBriefEntryProjectIds = new Set();
const AMPLITUDE_FUNNEL_EVENTS = Object.freeze({
  project_created: "Created Project",
  project_summary_completed: "Generated Project Summary",
  persona_selected: "Selected Persona",
  validation_requested: "Ran Validation",
  validation_completed: "Viewed Validation Results",
  interview_question_sent: "Asked Follow Up Question",
  memo_saved: "Saved Memo"
});

function start() {
  window.PersoracleBootstrap({
    cacheElements,
    bindEvents,
    render,
    hydratePersonaLibrary,
    setupCanvas
  });
  renderCreditStatus();
  refreshCreditStatus();
  trackEvent("app_opened", {
    props: {
      projectCount: state.projects.length,
      view: uiStore.getView(state),
      step: uiStore.getStep(state)
    }
  });
}

function cacheElements() {
  [
    "brandHome", "openCreditDialog", "creditBalance", "languageToggle", "motionToggle", "exportData", "resetData", "enterWorkspace", "landingNewProject",
    "landingView", "workspaceView", "projectView", "signalCanvas", "heroSignal", "heroProjects", "heroInsights",
    "newProject", "projectList", "activeProjectName", "workspaceSelected", "workspaceSignal", "backWorkspace",
    "projectShellTitle", "projectSignal", "projectSelected", "projectInsightCount", "briefForm", "projectName",
    "projectAudience", "projectProblem", "projectSolution", "projectPricing", "projectAlternative", "summarizeProject",
    "structuredMode", "narrativeMode", "inputModeCopy", "narrativeBrief", "projectNarrative", "syncTitle", "syncCopy",
    "syncNarrative", "syncStatus", "fillExampleBrief", "summaryCard", "goPersonaStep", "recommendPersonas", "browsePersonaLibrary", "openCustomPersona", "selectionStrip",
    "recommendedPersonaGrid", "goValidationStep", "runValidation", "progressStage", "progressValue", "progressBar",
    "resultGrid", "goInterviewStep", "metricStack", "insightList", "clearInsights", "memoInput", "saveMemo", "memoList",
    "toast", "personaDialog", "personaDialogContent", "creditDialog", "creditRemainingValue", "creditRefillValue", "creditBucketValue", "creditLiveStatus",
    "creditPolicyRefillCopy", "creditPolicyWeightCopy", "creditPolicyIdentityCopy", "creditCostList", "creditRequestEmail", "creditRequestReason",
    "submitCreditRequest", "deleteProjectDialog", "deleteProjectNameValue", "deleteProjectInputLabel", "deleteProjectInput", "confirmDeleteProject", "libraryDialog", "librarySearch", "libraryGrid", "customDialog",
    "customPersonaForm", "customName", "customAge", "customGender", "customOccupation", "customGoal", "customPain",
    "saveCustomPersona", "interviewDialog", "interviewHeader", "messageList", "interviewInput", "sendInterview",
    "closeInterview"
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function bindEvents() {
  els.brandHome.addEventListener("click", () => showView("landing"));
  if (els.openCreditDialog) els.openCreditDialog.addEventListener("click", openCreditDialog);
  els.languageToggle.addEventListener("click", toggleLanguage);
  els.enterWorkspace.addEventListener("click", () => {
    trackEvent("landing_enter_clicked", {
      props: {
        projectCount: state.projects.length
      }
    });
    showView("workspace");
  });
  els.backWorkspace.addEventListener("click", () => showView("workspace"));
  els.landingNewProject.addEventListener("click", createAndOpenProject);
  els.newProject.addEventListener("click", createAndOpenProject);
  if (els.motionToggle) els.motionToggle.addEventListener("click", toggleMotion);
  if (els.exportData) els.exportData.addEventListener("click", exportState);
  if (els.resetData) els.resetData.addEventListener("click", resetState);
  els.structuredMode.addEventListener("click", () => setInputMode("structured"));
  els.narrativeMode.addEventListener("click", () => setInputMode("narrative"));
  els.syncNarrative.addEventListener("click", () => syncNarrativeIntoFields(true));
  els.fillExampleBrief.addEventListener("click", () => fillExampleBrief(true));
  els.projectNarrative.addEventListener("input", () => {
    const project = getActiveProject();
    project.narrative = els.projectNarrative.value;
    trackProjectBriefEntered(project, "narrative");
    projectStore.touchProject(project);
    saveState();
    renderInputMode();
  });

  document.querySelectorAll(".step-button").forEach((button) => {
    button.addEventListener("click", () => setStep(button.dataset.step));
  });

  document.querySelectorAll("[data-go-step]").forEach((button) => {
    button.addEventListener("click", () => setStep(button.dataset.goStep));
  });

  els.goPersonaStep.addEventListener("click", () => {
    const project = getActiveProject();
    ensureRecommendations(project, true);
    saveState();
    setStep("personas");
    render();
  });

  els.goValidationStep.addEventListener("click", () => setStep("results"));
  els.goInterviewStep.addEventListener("click", () => setStep("interview"));

  els.briefForm.addEventListener("input", (event) => {
    const project = getActiveProject();
    const map = {
      projectName: "name",
      projectAudience: "audience",
      projectProblem: "problem",
      projectSolution: "solution",
      projectPricing: "pricing",
      projectAlternative: "alternative"
    };
    const field = map[event.target.id];
    if (!field) return;
    project[field] = event.target.value;
    trackProjectBriefEntered(project, field);
    projectStore.touchProject(project);
    saveState();
    renderProjectChrome();
    renderWorkspace();
    renderInputMode();
    if (!project.summary) renderSummary();
  });

  els.projectList.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-project]");
    if (deleteButton) {
      openDeleteProjectDialog(deleteButton.dataset.deleteProject);
      return;
    }
    const card = event.target.closest("[data-open-project]");
    if (!card) return;
    projectStore.openProject(state, card.dataset.openProject);
    saveState();
    render();
    trackEvent("project_opened", {
      projectId: card.dataset.openProject,
      props: {
        projectCount: state.projects.length
      }
    });
  });

  els.summarizeProject.addEventListener("click", runSummaryGeneration);
  els.summaryCard.addEventListener("click", (event) => {
    const button = event.target.closest("[data-generate-summary]");
    if (!button) return;
    runSummaryGeneration();
  });
  els.recommendPersonas.addEventListener("click", async () => {
    const project = getActiveProject();
    project.recommendationRefreshCount = (Number(project.recommendationRefreshCount) || 0) + 1;
    setButtonBusy(els.recommendPersonas, true);
    showRecommendedPersonaLoading();
    await refreshRecommendationsWithAi(project, true);
    setButtonBusy(els.recommendPersonas, false);
    saveState();
    renderPersonas();
    renderProjectChrome();
    showToast(t("toast.recommendation"));
  });
  els.browsePersonaLibrary.addEventListener("click", () => {
    renderLibraryGrid();
    showDialog(els.libraryDialog);
    els.librarySearch.focus();
    trackEvent("persona_library_opened", {
      projectId: getActiveProject().id,
      props: {
        selectedPersonaCount: getActiveProject().selectedPersonaIds.length
      }
    });
  });
  els.librarySearch.addEventListener("input", renderLibraryGrid);
  els.openCustomPersona.addEventListener("click", () => showDialog(els.customDialog));

  els.selectionStrip.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-persona]");
    if (!button) return;
    togglePersona(button.dataset.removePersona);
  });

  els.recommendedPersonaGrid.addEventListener("click", handlePersonaGridClick);
  els.libraryGrid.addEventListener("click", handlePersonaGridClick);
  els.runValidation.addEventListener("click", runValidation);
  els.resultGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-interview-persona]");
    if (!button) return;
    openInterview(button.dataset.interviewPersona);
  });

  els.clearInsights.addEventListener("click", () => {
    const project = getActiveProject();
    const clearedCount = project.insights.length;
    project.insights = [];
    saveState();
    renderInsightsAndMemos();
    renderProjectChrome();
    trackEvent("insights_cleared", {
      projectId: project.id,
      props: {
        clearedCount
      }
    });
    showToast(t("toast.insightsCleared"));
  });

  els.saveMemo.addEventListener("click", saveMemo);

  els.customPersonaForm.addEventListener("submit", (event) => {
    if (event.submitter && event.submitter.id !== "saveCustomPersona") return;
    event.preventDefault();
    createCustomPersona();
  });

  els.sendInterview.addEventListener("click", sendInterviewMessage);
  els.interviewInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendInterviewMessage();
    }
  });
  if (els.deleteProjectInput) els.deleteProjectInput.addEventListener("input", updateDeleteProjectDialogState);
  if (els.confirmDeleteProject) els.confirmDeleteProject.addEventListener("click", confirmDeleteProject);
  if (els.deleteProjectDialog) els.deleteProjectDialog.addEventListener("close", resetDeleteProjectDialogState);
  els.closeInterview.addEventListener("click", closeInterviewWithSummary);
  if (els.submitCreditRequest) els.submitCreditRequest.addEventListener("click", submitCreditRequest);
}

function handlePersonaGridClick(event) {
  const button = event.target.closest("[data-action][data-persona-id]");
  if (!button) return;
  const { action, personaId } = button.dataset;
  if (action === "toggle") togglePersona(personaId);
  if (action === "detail") openPersonaDetail(personaId);
}

function detectInitialLang() {
  const browserLang = (navigator.language || "").toLowerCase();
  return browserLang.startsWith("ko") ? "ko" : "en";
}

function currentLang() {
  return uiStore.currentLang();
}

function trackEvent(eventName, payload = {}) {
  if (!eventName || !eventLogger || typeof eventLogger.track !== "function") return null;
  const entry = eventLogger.track(eventName, payload);
  trackAmplitudeFunnelEvent(eventName, payload);
  return entry;
}

function trackAmplitudeEvent(eventName, properties = {}) {
  const amplitudeClient = window.PersoracleAmplitude;
  if (!amplitudeClient || typeof amplitudeClient.track !== "function") return null;
  return amplitudeClient.track(eventName, properties);
}

function trackAmplitudeFunnelEvent(internalEventName, payload = {}) {
  const amplitudeEventName = AMPLITUDE_FUNNEL_EVENTS[internalEventName];
  if (!amplitudeEventName) return null;
  return trackAmplitudeEvent(amplitudeEventName, buildAmplitudeProperties(payload));
}

function buildAmplitudeProperties(payload = {}) {
  const props = payload.props && typeof payload.props === "object" ? payload.props : {};
  return {
    ...(payload.projectId ? { project_id: payload.projectId } : {}),
    ...(payload.personaId ? { persona_id: payload.personaId } : {}),
    ...(payload.status ? { status: payload.status } : {}),
    ...(props.projectCount !== undefined ? { project_count: props.projectCount } : {}),
    ...(props.inputMode ? { input_mode: props.inputMode } : {}),
    ...(props.selectedPersonaCount !== undefined ? { selected_persona_count: props.selectedPersonaCount } : {}),
    ...(props.unknownCount !== undefined ? { unknown_count: props.unknownCount } : {}),
    ...(props.feedbackCount !== undefined ? { feedback_count: props.feedbackCount } : {}),
    ...(props.messageCount !== undefined ? { message_count: props.messageCount } : {}),
    ...(props.questionLength !== undefined ? { question_length: props.questionLength } : {}),
    ...(props.memoLength !== undefined ? { memo_length: props.memoLength } : {}),
    ...(props.memoCount !== undefined ? { memo_count: props.memoCount } : {}),
    ...(props.source ? { source: props.source } : {})
  };
}

function trackProjectBriefEntered(project, source) {
  if (!project || !project.id || amplitudeBriefEntryProjectIds.has(project.id)) return;
  const hasBriefEntry = [
    project.name,
    project.audience,
    project.problem,
    project.solution,
    project.pricing,
    project.alternative,
    project.narrative
  ].some((value) => String(value || "").trim());
  if (!hasBriefEntry) return;
  amplitudeBriefEntryProjectIds.add(project.id);
  trackAmplitudeEvent("Entered Project Brief", {
    project_id: project.id,
    input_mode: project.inputMode,
    source
  });
}

function handleViewChanged(view) {
  if (view !== "workspace") return;
  trackEvent("workspace_opened", {
    props: {
      projectCount: state.projects.length
    }
  });
}

function handleStepChanged() {}

function t(key, params = {}) {
  const lang = currentLang();
  const template = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  return Object.entries(params).reduce((text, [param, value]) => {
    return text.replaceAll(`{${param}}`, String(value));
  }, template);
}

function toggleLanguage() {
  uiStore.toggleLanguage(state);
  saveState();
  render();
  trackEvent("language_changed", {
    props: {
      language: currentLang()
    }
  });
  showToast(t("toast.language"));
}

function applyStaticTranslations() {
  staticTranslations.applyStaticTranslations();
}

function loadState() {
  return store.loadState();
}

function normalizeState(input) {
  return store.normalizeState(input);
}

function normalizeProject(project) {
  return store.normalizeProject(project);
}

function saveState() {
  store.saveState(state);
}

function createProject(seed = {}) {
  return projectStore.createProject(seed);
}

function createAndOpenProject() {
  const project = projectStore.createAndOpenProject(state);
  if (!project) {
    showToast(t("toast.projectLimitReached", { count: projectStore.getProjectLimit() }));
    return null;
  }
  saveState();
  render();
  trackEvent("project_created", {
    projectId: project.id,
    props: {
      projectCount: state.projects.length,
      inputMode: project.inputMode
    }
  });
  showToast(t("toast.projectCreated"));
  return project;
}

function getStoredActiveProject() {
  return projectStore.getActiveProject(state);
}

function createEmptyProjectView() {
  return {
    id: "",
    name: "",
    audience: "",
    problem: "",
    solution: "",
    pricing: "",
    alternative: "",
    inputMode: "narrative",
    narrative: "",
    syncState: { fieldCount: 0, missing: [], updatedAt: null },
    summary: null,
    selectedPersonaIds: [],
    recommendedPersonaIds: [],
    recommendationRefreshCount: 0,
    personaInstances: {},
    personaPatches: {},
    personaPatchMeta: {},
    customPersonas: [],
    validationRuns: [],
    insights: [],
    interviewSummaries: [],
    memos: [],
    createdAt: "",
    updatedAt: ""
  };
}

function getActiveProject() {
  return getStoredActiveProject() || createEmptyProjectView();
}

function findProjectById(projectId) {
  if (!projectId) return null;
  return state.projects.find((project) => project.id === projectId) || null;
}

function getProjectDisplayName(project) {
  return project && project.name ? project.name : t("project.untitled");
}

function renderDeleteProjectDialog(project) {
  const projectName = project && project.id ? getProjectDisplayName(project) : t("project.untitled");
  if (els.deleteProjectNameValue) els.deleteProjectNameValue.textContent = projectName;
  if (els.deleteProjectInputLabel) {
    els.deleteProjectInputLabel.textContent = project && project.id
      ? t("project.deleteTypeName", { name: projectName })
      : t("project.deleteTypeNameBase");
  }
  updateDeleteProjectDialogState();
}

function openDeleteProjectDialog(projectId) {
  const project = findProjectById(projectId);
  if (!project || !els.deleteProjectDialog) return;
  pendingProjectDeletionId = project.id;
  if (els.deleteProjectInput) els.deleteProjectInput.value = "";
  renderDeleteProjectDialog(project);
  showDialog(els.deleteProjectDialog);
  if (els.deleteProjectInput) els.deleteProjectInput.focus();
}

function updateDeleteProjectDialogState() {
  if (!els.confirmDeleteProject) return;
  const project = findProjectById(pendingProjectDeletionId);
  const expectedName = project ? getProjectDisplayName(project) : "";
  const typedName = els.deleteProjectInput ? els.deleteProjectInput.value.trim() : "";
  els.confirmDeleteProject.disabled = !project || !expectedName || typedName !== expectedName;
}

function resetDeleteProjectDialogState() {
  pendingProjectDeletionId = "";
  if (els.deleteProjectInput) els.deleteProjectInput.value = "";
  if (els.deleteProjectNameValue) els.deleteProjectNameValue.textContent = t("project.untitled");
  if (els.deleteProjectInputLabel) els.deleteProjectInputLabel.textContent = t("project.deleteTypeNameBase");
  if (els.confirmDeleteProject) els.confirmDeleteProject.disabled = true;
}

function confirmDeleteProject() {
  const project = findProjectById(pendingProjectDeletionId);
  if (!project) return;
  const projectName = getProjectDisplayName(project);
  const typedName = els.deleteProjectInput ? els.deleteProjectInput.value.trim() : "";
  if (typedName !== projectName) {
    updateDeleteProjectDialogState();
    return;
  }
  const deletedProject = projectStore.deleteProject(state, project.id);
  if (!deletedProject) return;
  saveState();
  if (els.deleteProjectDialog && els.deleteProjectDialog.open) els.deleteProjectDialog.close("confirm");
  render();
  trackEvent("project_deleted", {
    projectId: deletedProject.id,
    props: {
      projectCount: state.projects.length,
      hadSummary: Boolean(deletedProject.summary)
    }
  });
  showToast(t("toast.projectDeleted", { name: projectName }));
}

function handleAiRequestError(error) {
  if (!error || error.code !== "insufficient_credits") return;
  const remaining = error.credits && Number.isFinite(Number(error.credits.remaining))
    ? Number(error.credits.remaining)
    : 0;
  const refill = error.credits && Number.isFinite(Number(error.credits.dailyRefillTarget))
    ? Number(error.credits.dailyRefillTarget)
    : 50;
  trackEvent("credit_limit_hit", {
    status: "blocked",
    props: {
      remainingCredits: remaining,
      dailyRefillTarget: refill,
      action: error.credits && error.credits.action ? String(error.credits.action) : "",
      required: error.credits && Number.isFinite(Number(error.credits.required)) ? Number(error.credits.required) : null
    }
  });
  showToast(t("toast.creditLimitReached", { remaining, refill }));
}

function getCreditStatusView() {
  return creditStatus || {
    bucketId: apiClient.getCreditBucketId(),
    remaining: null,
    dailyRefillTarget: null,
    costs: null,
    headerName: ""
  };
}

function getCreditCostEntries(costs) {
  const orderedKeys = [
    "projectSync",
    "projectSummary",
    "personaRecommendation",
    "personaValidation",
    "personaInterview",
    "interviewSummary"
  ];
  return orderedKeys
    .filter((key) => costs && Number.isFinite(Number(costs[key])))
    .map((key) => [key, Number(costs[key])]);
}

function renderCreditCostList(costs) {
  if (!els.creditCostList) return;
  const entries = getCreditCostEntries(costs);
  if (!entries.length) {
    els.creditCostList.innerHTML = `
      <div class="storage-note">
        <strong>${escapeHTML(t("credit.liveTitle"))}</strong>
        <span>${escapeHTML(t("credit.liveUnavailable"))}</span>
      </div>
    `;
    return;
  }
  els.creditCostList.innerHTML = entries.map(([key, value]) => `
    <div class="credit-cost-item">
      <span>${escapeHTML(t(`credit.action.${key}`))}</span>
      <strong>${escapeHTML(String(value))}</strong>
    </div>
  `).join("");
}

function renderCreditRequestButton() {
  if (!els.submitCreditRequest) return;
  const requestState = creditRequestService.getRequestState();
  if (requestState.coolingDown) {
    els.submitCreditRequest.disabled = true;
    els.submitCreditRequest.setAttribute("aria-busy", "false");
    els.submitCreditRequest.textContent = t("credit.requestCooldown");
    return;
  }
  els.submitCreditRequest.disabled = false;
  els.submitCreditRequest.setAttribute("aria-busy", "false");
  els.submitCreditRequest.textContent = t("credit.request");
}

function renderCreditStatus() {
  const status = getCreditStatusView();
  const remaining = Number.isFinite(Number(status.remaining)) ? Number(status.remaining) : null;
  const dailyRefillTarget = Number.isFinite(Number(status.dailyRefillTarget)) ? Number(status.dailyRefillTarget) : null;
  if (els.creditBalance) els.creditBalance.textContent = remaining == null ? "--" : String(remaining);
  if (els.creditRemainingValue) els.creditRemainingValue.textContent = remaining == null ? "--" : String(remaining);
  if (els.creditRefillValue) els.creditRefillValue.textContent = dailyRefillTarget == null ? "--" : String(dailyRefillTarget);
  if (els.creditBucketValue) els.creditBucketValue.textContent = status.bucketId || apiClient.getCreditBucketId();
  if (els.creditLiveStatus) {
    els.creditLiveStatus.textContent = status.headerName
      ? t("credit.liveConnected", { header: status.headerName })
      : t("credit.liveUnavailable");
  }
  if (els.creditPolicyRefillCopy) {
    els.creditPolicyRefillCopy.textContent = dailyRefillTarget == null
      ? t("credit.policyRefillPending")
      : t("credit.policyRefillCopy", { refill: dailyRefillTarget });
  }
  if (els.creditPolicyWeightCopy) {
    const entries = getCreditCostEntries(status.costs);
    if (!entries.length) {
      els.creditPolicyWeightCopy.textContent = t("credit.policyWeightCopy");
    } else {
      const values = entries.map(([, value]) => value);
      const min = Math.min(...values);
      const max = Math.max(...values);
      els.creditPolicyWeightCopy.textContent = min === max
        ? t("credit.policyWeightExact", { cost: min })
        : t("credit.policyWeightRange", { min, max });
    }
  }
  if (els.creditPolicyIdentityCopy) els.creditPolicyIdentityCopy.textContent = t("credit.policyIdentityCopy");
  renderCreditCostList(status.costs);
  renderCreditRequestButton();
}

async function refreshCreditStatus(options = {}) {
  if (creditStatusRequest && !options.force) return creditStatusRequest;
  creditStatusRequest = (async () => {
    const nextStatus = await apiClient.getCreditStatus();
    if (nextStatus) creditStatus = nextStatus;
    renderCreditStatus();
    if (nextStatus) {
      trackEvent("credit_status_loaded", {
        status: "success",
        props: {
          remainingCredits: Number.isFinite(Number(nextStatus.remaining)) ? Number(nextStatus.remaining) : null,
          dailyRefillTarget: Number.isFinite(Number(nextStatus.dailyRefillTarget)) ? Number(nextStatus.dailyRefillTarget) : null,
          hasCosts: Boolean(nextStatus.costs)
        }
      });
    }
    return creditStatus;
  })();
  try {
    return await creditStatusRequest;
  } finally {
    creditStatusRequest = null;
  }
}

async function openCreditDialog() {
  renderCreditStatus();
  showDialog(els.creditDialog);
  const status = getCreditStatusView();
  trackEvent("credit_dialog_opened", {
    props: {
      remainingCredits: Number.isFinite(Number(status.remaining)) ? Number(status.remaining) : null,
      dailyRefillTarget: Number.isFinite(Number(status.dailyRefillTarget)) ? Number(status.dailyRefillTarget) : null
    }
  });
  if (els.creditRequestEmail && !els.creditRequestEmail.value.trim()) els.creditRequestEmail.focus();
  else if (els.creditRequestReason) els.creditRequestReason.focus();
  await refreshCreditStatus({ force: true });
}

async function submitCreditRequest() {
  if (!els.submitCreditRequest) return;
  setButtonBusy(els.submitCreditRequest, true);
  showDialogToast(t("credit.requestSubmitting"), true);
  try {
    const status = getCreditStatusView();
    await creditRequestService.submitRequest({
      bucketId: apiClient.getCreditBucketId(),
      contactEmail: els.creditRequestEmail ? els.creditRequestEmail.value : "",
      note: els.creditRequestReason ? els.creditRequestReason.value : "",
      remainingCredits: status.remaining,
      dailyRefillTarget: status.dailyRefillTarget,
      language: currentLang()
    });
    if (els.creditRequestReason) els.creditRequestReason.value = "";
    hideDialogToast(true);
    renderCreditStatus();
    trackEvent("credit_request_submitted", {
      status: "success",
      props: {
        remainingCredits: Number.isFinite(Number(status.remaining)) ? Number(status.remaining) : null,
        dailyRefillTarget: Number.isFinite(Number(status.dailyRefillTarget)) ? Number(status.dailyRefillTarget) : null
      }
    });
    showToast(t("toast.creditRequestSent"));
  } catch (error) {
    hideDialogToast(true);
    renderCreditStatus();
    trackEvent("credit_request_failed", {
      status: error && error.code ? String(error.code) : "error"
    });
    if (error && error.code === "credit_request_cooldown") {
      showDialogToast(t("toast.creditRequestCooldown"));
      return;
    }
    if (error && error.code === "invalid_credit_request_email") {
      showDialogToast(t("toast.creditRequestEmail"));
      return;
    }
    showDialogToast(t("toast.creditRequestFailed"));
  } finally {
    setButtonBusy(els.submitCreditRequest, false);
    renderCreditRequestButton();
  }
}

function getLibrary(project = null) {
  project = project || getActiveProject();
  return [...PRESET_PERSONAS, ...(project.customPersonas || [])];
}

function getPersonaById(id, project = null) {
  return getLibrary(project).find((persona) => persona.id === id) || PRESET_PERSONAS.find((persona) => persona.id === id);
}

function ensurePersonaInstances(project, personaIds) {
  return personaState.ensurePersonaInstances(project, personaIds);
}

function createPersonaInstance(project, persona, index = 0) {
  const seed = `${project.id}|${persona.id}|${persona.age}|${persona.gender}|${index}`;
  const lang = currentLang();
  const isCustom = persona.identityLocked === false;
  return {
    id: `PI-${persona.id}-${hashString(seed).toString(36).slice(0, 5).toUpperCase()}`,
    basePersonaId: persona.id,
    baseName: persona.name,
    displayName: isCustom ? String(persona.name || persona.id).trim() : generatePersonaDisplayName(persona, seed, lang),
    ageBand: persona.age,
    gender: persona.gender,
    locale: lang,
    source: isCustom ? "custom" : "auto",
    generatedAt: new Date().toISOString()
  };
}

function getPersonaInstance(project, personaId) {
  return personaState.getPersonaInstance(project, personaId);
}

function getPersonaDisplayName(persona, project = getActiveProject()) {
  return personaState.getPersonaDisplayName(persona, project);
}

function getPersonaLocalizedField(persona, field, lang = currentLang()) {
  return personaState.getPersonaLocalizedField(persona, field, lang);
}

function getPersonaLocalizedView(persona) {
  return personaState.getPersonaLocalizedView(persona);
}

function formatPersonaAge(age) {
  const value = String(age || "").trim();
  if (currentLang() !== "ko") return value;
  if (value.toLowerCase() === "teens") return "10대";
  const match = value.match(/^(\d+)s$/i);
  return match ? `${match[1]}대` : value;
}

function formatPersonaGender(gender) {
  const value = String(gender || "").trim();
  if (currentLang() !== "ko") return value;
  const normalized = value.toLowerCase();
  if (normalized === "woman") return "여성 표현";
  if (normalized === "man") return "남성 표현";
  if (normalized === "nonbinary") return "논바이너리";
  return value;
}

function generatePersonaDisplayName(persona, seed, lang) {
  const pools = PERSONA_INSTANCE_NAME_POOLS[lang] || PERSONA_INSTANCE_NAME_POOLS.en;
  const genderGroup = getPersonaGenderGroup(persona.gender);
  const ageBand = getPersonaAgeBandKey(persona.age);
  const givenNames = (pools[genderGroup] && (pools[genderGroup][ageBand] || pools[genderGroup].fallback)) || pools.neutral.fallback;
  const givenName = pickBySeed(givenNames, `${seed}|given`);
  const surname = pickBySeed(pools.surnames, `${seed}|surname`);
  return lang === "ko" ? `${surname}${givenName}` : `${givenName} ${surname}`;
}

function getPersonaGenderGroup(gender) {
  const value = String(gender || "").toLowerCase();
  if (value.includes("woman") || value.includes("female")) return "woman";
  if (value.includes("man") || value.includes("male")) return "man";
  return "neutral";
}

function getPersonaAgeBandKey(age) {
  const value = String(age || "").toLowerCase();
  if (value.includes("teen")) return "teens";
  if (value.includes("20")) return "20s";
  if (value.includes("30")) return "30s";
  if (value.includes("40")) return "40s";
  if (value.includes("50")) return "50s";
  if (value.includes("60")) return "60s";
  return "fallback";
}

function pickBySeed(items, seed) {
  if (!items || !items.length) return "";
  return items[hashString(seed) % items.length];
}

function render() {
  const storedProject = getStoredActiveProject();
  const project = storedProject || createEmptyProjectView();
  setBriefForm(project);
  if (storedProject) {
    ensureRecommendations(project, false);
    if (ensurePersonaInstances(project, [...project.recommendedPersonaIds, ...project.selectedPersonaIds])) saveState();
  }
  applyStaticTranslations();
  if (pendingProjectDeletionId) renderDeleteProjectDialog(findProjectById(pendingProjectDeletionId));
  renderCreditStatus();
  renderViews();
  renderInputMode();
  renderWorkspace();
  renderProjectChrome();
  renderSummary();
  renderPersonas();
  renderValidation();
  renderInsightsAndMemos();
  renderGlobalMetrics();
}

function renderViews() {
  appRouter.renderViews(state, els);
}

function showView(view) {
  appRouter.showView(view, state);
}

function setStep(step, shouldSave = true) {
  appRouter.setStep(step, state, shouldSave);
}

function setBriefForm(project) {
  projectWorkflow.setBriefForm(project);
}

function setInputMode(mode) {
  projectWorkflow.setInputMode(mode);
}

function renderInputMode() {
  projectWorkflow.renderInputMode();
}

async function syncNarrativeIntoFields(shouldToast, options = {}) {
  return projectWorkflow.syncNarrativeIntoFields(shouldToast, options);
}

function normalizeSyncedFields(input) {
  return projectWorkflow.normalizeSyncedFields(input);
}

function hasSyncedField(input) {
  return projectWorkflow.hasSyncedField(input);
}

function buildNarrativeFromStructured(project) {
  return projectWorkflow.buildNarrativeFromStructured(project);
}

function getExampleBrief() {
  return projectWorkflow.getExampleBrief();
}

function isDefaultProjectName(name) {
  return projectWorkflow.isDefaultProjectName(name);
}

function isProjectBriefEmpty(project) {
  return projectWorkflow.isProjectBriefEmpty(project);
}

function fillExampleBrief(shouldToast = true) {
  return projectWorkflow.fillExampleBrief(shouldToast);
}

function countFilledBriefFields(project) {
  return projectWorkflow.countFilledBriefFields(project);
}

function getMissingBriefFields(project) {
  return projectWorkflow.getMissingBriefFields(project);
}

function renderWorkspace() {
  const activeProject = getStoredActiveProject() || createEmptyProjectView();
  const rendered = projectWorkspacePage.renderWorkspacePage(state.projects, state.activeProjectId, activeProject);
  els.projectList.innerHTML = rendered.projectListHtml;
  els.activeProjectName.textContent = rendered.activeProjectName;
  els.workspaceSelected.textContent = rendered.workspaceSelected;
  els.workspaceSignal.textContent = rendered.workspaceSignal;
}

function renderProjectCard(project, activeProjectId) {
  return projectCardComponent.renderProjectCard(project, activeProjectId);
}

function renderProjectChrome() {
  const project = getStoredActiveProject() || createEmptyProjectView();
  const rendered = projectWorkspacePage.renderProjectChrome(project);
  els.projectShellTitle.textContent = rendered.title;
  els.projectSignal.textContent = rendered.signal;
  els.projectSelected.textContent = rendered.selected;
  els.projectInsightCount.textContent = rendered.insightCount;
}

function renderSummary() {
  const project = getActiveProject();
  const rendered = summaryPage.renderSummaryPage(project, summaryGenerationActive);
  els.summaryCard.classList.toggle("is-loading", rendered.state === "loading");
  els.summaryCard.classList.toggle("is-ready", rendered.state === "ready");
  els.summaryCard.classList.toggle("is-empty", rendered.state === "empty");
  els.summaryCard.innerHTML = rendered.html;
}

function getEmptySummaryPreview(project) {
  return summaryWorkflow.getEmptySummaryPreview(project);
}

function renderPersonas() {
  personaWorkflow.renderPersonas();
}

function renderSelectionStrip() {
  personaWorkflow.renderSelectionStrip();
}

function renderRecommendedPersonas() {
  personaWorkflow.renderRecommendedPersonas();
}

function showRecommendedPersonaLoading() {
  personaWorkflow.showRecommendedPersonaLoading();
}

function renderLibraryGrid() {
  personaWorkflow.renderLibraryGrid();
}

function renderPersonaCard(persona, source) {
  return personaCardComponent.renderPersonaCard(persona, getActiveProject(), source);
}

function renderValidation() {
  const project = getActiveProject();
  const rendered = resultsPage.renderResultsPage(project);
  els.resultGrid.innerHTML = rendered.resultGridHtml;
}

function renderValidationCard(feedback, persona, project) {
  return feedbackCardComponent.renderFeedbackCard(feedback, persona, project);
}

function renderInsightsAndMemos() {
  const project = getActiveProject();
  const rendered = resultsPage.renderResultsPage(project);
  els.metricStack.innerHTML = rendered.metricStackHtml;
  els.insightList.innerHTML = rendered.insightListHtml;
  els.memoList.innerHTML = rendered.memoListHtml;
}

function renderGlobalMetrics() {
  const project = getStoredActiveProject();
  const totalInsights = state.projects.reduce((sum, item) => sum + item.insights.length, 0);
  els.heroSignal.textContent = String(project ? getProjectSignal(project) : 0);
  els.heroProjects.textContent = String(state.projects.length);
  els.heroInsights.textContent = String(totalInsights);
}

async function runSummaryGeneration() {
  await summaryWorkflow.runSummaryGeneration();
}

function canGenerateSummary(project) {
  return summaryWorkflow.canGenerateSummary(project);
}

function getProjectSummaryPayload(project) {
  return summaryWorkflow.getProjectSummaryPayload(project);
}

function getProjectAiPayload(project) {
  return summaryWorkflow.getProjectAiPayload(project);
}

function getPersonaAiPayload(persona, project) {
  const instance = project ? getPersonaInstance(project, persona.id) : null;
  const view = getPersonaLocalizedView(persona);
  return {
    id: persona.id,
    name: getPersonaDisplayName(persona, project),
    displayName: getPersonaDisplayName(persona, project),
    baseName: persona.name,
    localizedBaseName: view.name,
    instanceId: instance ? instance.id : "",
    ageBand: view.age,
    genderPresentation: view.gender,
    context: view.context,
    summary: view.summary,
    goal: view.goal,
    pain: view.pain,
    risk: persona.risk,
    price: persona.price,
    adoption: persona.adoption,
    tags: persona.tags || [],
    detailedInfo: project && project.personaPatches ? project.personaPatches[persona.id] || "" : ""
  };
}

function getFeedbackAiPayload(feedback, persona, project) {
  const view = getFeedbackView(feedback, persona, project);
  const personaView = persona ? getPersonaLocalizedView(persona) : null;
  return {
    personaId: feedback.personaId,
    personaInstanceId: feedback.personaInstanceId || (project && persona && getPersonaInstance(project, persona.id) ? getPersonaInstance(project, persona.id).id : ""),
    personaDisplayName: feedback.personaDisplayName || (persona ? getPersonaDisplayName(persona, project) : feedback.personaId),
    personaBaseName: feedback.personaBaseName || (personaView ? personaView.name : ""),
    personaCanonicalName: persona ? persona.name : "",
    score: feedback.score,
    intent: feedback.intent,
    urgency: feedback.urgency,
    confidence: feedback.confidence,
    verdict: view.verdict,
    adoptReason: view.adoptReason,
    rejectReason: view.rejectReason,
    unansweredQuestion: view.unansweredQuestion,
    improvement: view.improvement,
    competitorComparison: feedback.competitorComparison || "",
    citedFact: feedback.citedFact || ""
  };
}

function normalizeGeneratedSummary(input, project) {
  return summaryWorkflow.normalizeGeneratedSummary(input, project);
}

function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function buildProjectSummary(project) {
  return summaryWorkflow.buildProjectSummary(project);
}

function getSummaryView(project) {
  return summaryWorkflow.getSummaryView(project);
}

function ensureRecommendations(project, selectIfEmpty) {
  personaWorkflow.ensureRecommendations(project, selectIfEmpty);
}

function refreshRecommendations(project, selectIfEmpty) {
  personaWorkflow.refreshRecommendations(project, selectIfEmpty);
}

async function refreshRecommendationsWithAi(project, selectIfEmpty) {
  await personaWorkflow.refreshRecommendationsWithAi(project, selectIfEmpty);
}

function getLocalRecommendedPersonaIds(project, rotation = Number(project.recommendationRefreshCount) || 0) {
  return personaWorkflow.getLocalRecommendedPersonaIds(project, rotation);
}

function applyRecommendedPersonaIds(project, ids, selectIfEmpty) {
  personaWorkflow.applyRecommendedPersonaIds(project, ids, selectIfEmpty);
}

function syncRecommendedWithSelection(project, focusedId = "") {
  personaWorkflow.syncRecommendedWithSelection(project, focusedId);
}

function normalizePersonaIdList(ids, validIds) {
  return personaWorkflow.normalizePersonaIdList(ids, validIds);
}

function normalizeRecommendedPersonaIds(input, fallbackIds, project, rotation = 0) {
  return personaWorkflow.normalizeRecommendedPersonaIds(input, fallbackIds, project, rotation);
}

function applyRecommendedPersonaDetails(project, ids, aiResult) {
  personaWorkflow.applyRecommendedPersonaDetails(project, ids, aiResult);
}

function buildPersonaInstanceSpaceRentalDetail(persona, project) {
  const lang = currentLang();
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  const subjectName = `${displayName} 씨는`;
  const personaText = [
    persona.id,
    persona.name,
    persona.context,
    persona.summary,
    persona.goal,
    persona.pain,
    view.name,
    view.context,
    view.summary,
    view.goal,
    view.pain,
    ...(persona.tags || [])
  ].join(" ").toLowerCase();
  const has = (...keywords) => keywords.some((keyword) => personaText.includes(keyword));
  if (has("legal", "counsel", "compliance", "procurement", "government")) {
    return lang === "ko"
      ? `${subjectName} 회사 워크숍이나 촬영 공간을 대관하기 전에 계약 조건, 책임 범위, 개인정보 처리, 취소 규정을 검토하는 사내 법무/조달 담당자입니다.`
      : `${displayName} is an in-house legal or procurement lead reviewing venue rental contracts, liability, data handling, cancellation terms, and vendor risk before a company event or shoot.`;
  }
  if (has("indie", "founder", "startup", "creator", "streamer", "game", "content")) {
    return lang === "ko"
      ? `${subjectName} 사이드 프로젝트를 운영하면서 주말에는 밴드 리더로 활동합니다. 합주 공간이 자주 필요하지만 가격, 장비, 예약 가능 시간이 한눈에 보이지 않아 예약을 미루곤 합니다.`
      : `${displayName} is a side-project builder who also leads a weekend band and needs affordable rehearsal space with clear equipment, availability, and instant booking.`;
  }
  if (has("student", "teen", "education", "teacher", "learner")) {
    return lang === "ko"
      ? `${subjectName} 동아리 모임이나 발표 연습을 위한 공간을 예산 안에서 찾습니다. 위치, 가격, 이용 규칙이 단순해야 팀원들을 설득할 수 있습니다.`
      : `${displayName} is a budget-conscious user looking for club, study, or presentation-practice space where location, price, and booking rules are easy to understand.`;
  }
  if (has("smb", "owner", "restaurant", "retail", "salon", "local", "hospitality", "fitness", "real estate")) {
    return lang === "ko"
      ? `${subjectName} 비어 있는 매장, 스튜디오, 살롱, 클래스 공간을 유휴 시간대 수익으로 연결하고 싶어 합니다. 다만 공간 파손, 노쇼, 정산 지연이 가장 큰 걱정입니다.`
      : `${displayName} is a local space owner who wants to earn from an unused shop, studio, salon, or class space during off-hours while managing damage, no-show, and payout risk.`;
  }
  if (has("operations", "manager", "warehouse", "support", "admin")) {
    return lang === "ko"
      ? `${subjectName} 워크숍이나 교육 장소를 반복적으로 예약하는 운영 담당자입니다. 접근성, 수용 인원, 이용 규칙, 현장 지원 여부를 빠르게 비교해야 합니다.`
      : `${displayName} is an operations owner repeatedly booking workshop or training venues and comparing accessibility, capacity, rules, and on-site support quickly.`;
  }
  return lang === "ko"
    ? `${subjectName} ${view.context || view.name} 맥락에서 모임, 촬영, 워크숍, 연습에 맞는 검증된 공간을 찾습니다. 가격, 위치, 이용 조건이 명확해야 전환합니다.`
    : `${displayName} is ${view.context || view.name} looking for a vetted space for a meetup, shoot, workshop, or practice session where price, location, and usage rules are clear.`;
}

function buildPersonaInstanceGeneralDetail(persona, project) {
  const summary = getSummaryView(project);
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  const subjectName = `${displayName} 씨는`;
  const projectLabel = compactLine((summary && summary.solution) || project.name || project.problem || t("project.untitled"));
  if (currentLang() === "ko") {
    return `${subjectName} ${view.context || view.name} 맥락에서 ${projectLabel}을 실제 업무나 생활 흐름에 적용해보려는 사용자입니다. ${compactLine(view.pain || view.summary)} 문제가 줄어드는지 구체적인 사례로 확인하려 합니다.`;
  }
  return `${displayName} is ${view.context || view.name} trying to place ${projectLabel} into a real work or life routine, looking for concrete proof that it reduces ${compactLine(view.pain || view.summary)}.`;
}

function togglePersona(id) {
  personaWorkflow.togglePersona(id);
}

async function runValidation() {
  await resultsWorkflow.runValidation();
}

function updateProgress(stage) {
  resultsWorkflow.updateProgress(stage);
}

function generateFeedback(persona, project, index) {
  return resultsWorkflow.generateFeedback(persona, project, index);
}

function normalizeValidationFeedback(input, project) {
  return resultsWorkflow.normalizeValidationFeedback(input, project);
}

function normalizeEnum(value, allowed, fallback) {
  return resultsWorkflow.normalizeEnum(value, allowed, fallback);
}

function intentFromScore(score) {
  return resultsWorkflow.intentFromScore(score);
}

function buildVerdict(persona, intent, project = getActiveProject()) {
  return resultsWorkflow.buildVerdict(persona, intent, project);
}

function getPersonaDetailsForProject(persona, project) {
  return resultsWorkflow.getPersonaDetailsForProject(persona, project);
}

function buildAdoptReason(persona, fact, personaDetails) {
  return resultsWorkflow.buildAdoptReason(persona, fact, personaDetails);
}

function buildRejectReason(persona, alternative, personaDetails) {
  return resultsWorkflow.buildRejectReason(persona, alternative, personaDetails);
}

function buildQuestion(persona, audience, personaDetails = "") {
  return resultsWorkflow.buildQuestion(persona, audience, personaDetails);
}

function buildImprovement(persona, personaDetails = "") {
  return resultsWorkflow.buildImprovement(persona, personaDetails);
}

function getFeedbackView(feedback, persona, project) {
  return resultsWorkflow.getFeedbackView(feedback, persona, project);
}

function extractInsights(project, run) {
  return resultsWorkflow.extractInsights(project, run);
}

function getInsightView(insight) {
  return resultsWorkflow.getInsightView(insight);
}

function openPersonaDetail(id) {
  personaWorkflow.openPersonaDetail(id);
}

function createCustomPersona() {
  personaWorkflow.createCustomPersona();
}

function createCustomPersonaFrom(source) {
  return personaWorkflow.createCustomPersonaFrom(source);
}

function openInterview(personaId) {
  interviewWorkflow.openInterview(personaId);
}

function renderInterview(feedback, persona) {
  interviewWorkflow.renderInterview(feedback, persona);
}

async function sendInterviewMessage() {
  await interviewWorkflow.sendInterviewMessage();
}

function normalizeInterviewReply(input) {
  return interviewService.normalizeInterviewReply(input);
}

function buildInterviewReply(question, persona, feedback, project) {
  return interviewService.buildInterviewReply(question, persona, feedback, project);
}

async function closeInterviewWithSummary() {
  await interviewWorkflow.closeInterviewWithSummary();
}

function buildLocalInterviewSummary(interview, persona, feedback, project) {
  return interviewWorkflow.buildLocalInterviewSummary(interview, persona, feedback, project);
}

function normalizeInterviewSummary(input, interview, persona, feedback, project) {
  return interviewWorkflow.normalizeInterviewSummary(input, interview, persona, feedback, project);
}

function saveMemo() {
  interviewWorkflow.saveMemo();
}

function hydratePersonaLibrary() {
  personaWorkflow.hydratePersonaLibrary();
}

function appendSelectedPersona(selectedIds, personaId) {
  return personaWorkflow.appendSelectedPersona(selectedIds, personaId);
}

function setButtonBusy(button, busy) {
  button.disabled = busy;
  button.setAttribute("aria-busy", String(busy));
}

function showDialog(dialog) {
  overlayUi.showDialog(dialog);
}

function getOpenDialog() {
  return overlayUi.getOpenDialog();
}

function showDialogToast(message, progress = false) {
  overlayUi.showDialogToast(message, progress);
}

function hideDialogToast(progressOnly = false) {
  overlayUi.hideDialogToast(progressOnly);
}

function showToast(message) {
  overlayUi.showToast(message);
}

function showProgressToast(message) {
  overlayUi.showProgressToast(message);
}

function hideProgressToast() {
  overlayUi.hideProgressToast();
}

function exportState() {
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `persoracle-signal-lab-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  trackEvent("export_clicked", {
    props: {
      projectCount: state.projects.length
    }
  });
  showToast(t("toast.exported"));
}

function resetState() {
  const confirmed = window.confirm(t("confirm.reset"));
  if (!confirmed) return;
  const projectCountBeforeReset = state.projects.length;
  store.clearState();
  state = loadState();
  saveState();
  render();
  trackEvent("reset_confirmed", {
    props: {
      projectCountBeforeReset
    }
  });
  showToast(t("toast.reset"));
}

function estimateProjectCompleteness(project) {
  return resultInsightService.estimateProjectCompleteness(project);
}

function getProjectSignal(project) {
  return resultInsightService.getProjectSignal(project);
}

function averageSignal(run) {
  return resultInsightService.averageSignal(run);
}

function getLatestRun(project) {
  return resultInsightService.getLatestRun(project);
}

function toggleMotion() {
  signalAnimation.enabled = !signalAnimation.enabled;
  document.body.classList.toggle("motion-off", !signalAnimation.enabled);
  uiStore.setMotionEnabled(state, signalAnimation.enabled);
  saveState();
  if (signalAnimation.enabled) animateCanvas();
  trackEvent("motion_toggled", {
    props: {
      enabled: signalAnimation.enabled
    }
  });
  showToast(signalAnimation.enabled ? t("toast.motionOn") : t("toast.motionOff"));
}

function setupCanvas() {
  if (!uiStore.isMotionEnabled(state)) {
    signalAnimation.enabled = false;
    document.body.classList.add("motion-off");
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  if (signalAnimation.enabled) animateCanvas();
}

function resizeCanvas() {
  const canvas = els.signalCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * ratio));
  canvas.height = Math.max(1, Math.floor(rect.height * ratio));
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  buildParticles(rect.width || window.innerWidth, rect.height || 520);
  drawCanvas(ctx, rect.width || window.innerWidth, rect.height || 520, 0);
}

function buildParticles(width, height) {
  const count = width < 700 ? 30 : 52;
  signalAnimation.particles = Array.from({ length: count }, (_, index) => ({
    x: hashString(`x-${index}`) % Math.max(1, Math.floor(width)),
    y: hashString(`y-${index}`) % Math.max(1, Math.floor(height)),
    speed: 0.25 + (hashString(`s-${index}`) % 14) / 50,
    phase: hashString(`p-${index}`) % 360
  }));
}

function animateCanvas(time = 0) {
  const canvas = els.signalCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  drawCanvas(ctx, rect.width || window.innerWidth, rect.height || 520, time);
  if (signalAnimation.enabled) {
    signalAnimation.frame = window.requestAnimationFrame(animateCanvas);
  }
}

function drawCanvas(ctx, width, height, time) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#111512";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(244, 197, 66, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 52) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 52) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  signalAnimation.particles.forEach((particle, index) => {
    const offset = signalAnimation.enabled ? Math.sin((time / 900) + particle.phase) * 10 : 0;
    const x = (particle.x + offset + time * 0.006 * particle.speed) % width;
    const y = particle.y + Math.cos((time / 1200) + particle.phase) * 12;
    ctx.fillStyle = index % 5 === 0 ? "rgba(244, 197, 66, 0.9)" : "rgba(8, 127, 111, 0.76)";
    ctx.beginPath();
    ctx.arc(x, y, index % 5 === 0 ? 2.4 : 1.8, 0, Math.PI * 2);
    ctx.fill();

    if (index > 0 && index % 3 === 0) {
      const prev = signalAnimation.particles[index - 1];
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(prev.x, prev.y);
      ctx.stroke();
    }
  });

  ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
  ctx.fillRect(0, Math.max(0, height - 92), width, 92);
}
