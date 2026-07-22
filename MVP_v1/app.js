const {
  STORAGE_KEY,
  ASSET_BASE,
  PRESET_PERSONAS,
  PERSONA_INSTANCE_NAME_POOLS,
  SUPPORTED_LANGS,
  EXAMPLE_BRIEFS
} = window.PersoracleSharedConstants;

const {
  PERSONA_TRANSLATIONS,
  I18N
} = window.PersoracleSharedI18n;

const els = {};
const STEP_ORDER = ["define", "personas", "results", "interview"];
let activeLanguage = detectInitialLang();
let state = loadState();
let personaLibraryReady = false;
let currentInterview = null;
let summaryGenerationActive = false;
let signalAnimation = {
  enabled: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  frame: null,
  particles: []
};

document.addEventListener("DOMContentLoaded", () => window.PersoracleBootstrap({
  cacheElements,
  bindEvents,
  render,
  hydratePersonaLibrary,
  setupCanvas
}));

function cacheElements() {
  [
    "brandHome", "goWorkspace", "languageToggle", "motionToggle", "exportData", "resetData", "enterWorkspace", "landingNewProject",
    "landingView", "workspaceView", "projectView", "signalCanvas", "heroSignal", "heroProjects", "heroInsights",
    "newProject", "projectList", "activeProjectName", "workspaceSelected", "workspaceSignal", "backWorkspace",
    "projectShellTitle", "projectSignal", "projectSelected", "projectInsightCount", "briefForm", "projectName",
    "projectAudience", "projectProblem", "projectSolution", "projectPricing", "projectAlternative", "summarizeProject",
    "structuredMode", "narrativeMode", "inputModeCopy", "narrativeBrief", "projectNarrative", "syncTitle", "syncCopy",
    "syncNarrative", "syncStatus", "fillExampleBrief", "summaryCard", "goPersonaStep", "recommendPersonas", "browsePersonaLibrary", "openCustomPersona", "selectionStrip",
    "recommendedPersonaGrid", "goValidationStep", "runValidation", "progressStage", "progressValue", "progressBar",
    "resultGrid", "goInterviewStep", "metricStack", "insightList", "clearInsights", "memoInput", "saveMemo", "memoList",
    "toast", "personaDialog", "personaDialogContent", "libraryDialog", "librarySearch", "libraryGrid", "customDialog",
    "customPersonaForm", "customName", "customAge", "customGender", "customOccupation", "customGoal", "customPain",
    "saveCustomPersona", "interviewDialog", "interviewHeader", "messageList", "interviewInput", "sendInterview",
    "closeInterview"
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function bindEvents() {
  els.brandHome.addEventListener("click", () => showView("landing"));
  els.goWorkspace.addEventListener("click", () => showView("workspace"));
  els.languageToggle.addEventListener("click", toggleLanguage);
  els.enterWorkspace.addEventListener("click", () => showView("workspace"));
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
    project.updatedAt = new Date().toISOString();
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
    project.updatedAt = new Date().toISOString();
    saveState();
    renderProjectChrome();
    renderWorkspace();
    renderInputMode();
    if (!project.summary) renderSummary();
  });

  els.projectList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-open-project]");
    if (!card) return;
    state.activeProjectId = card.dataset.openProject;
    showView("project");
    setStep("define", false);
    saveState();
    render();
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
    project.insights = [];
    saveState();
    renderInsightsAndMemos();
    renderProjectChrome();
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
  els.closeInterview.addEventListener("click", closeInterviewWithSummary);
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
  return SUPPORTED_LANGS.includes(activeLanguage) ? activeLanguage : "en";
}

function t(key, params = {}) {
  const lang = currentLang();
  const template = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  return Object.entries(params).reduce((text, [param, value]) => {
    return text.replaceAll(`{${param}}`, String(value));
  }, template);
}

function toggleLanguage() {
  activeLanguage = currentLang() === "ko" ? "en" : "ko";
  state.preferences = { ...(state.preferences || {}), lang: activeLanguage };
  saveState();
  render();
  showToast(t("toast.language"));
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang();
  document.title = t("app.title");
  setText("#goWorkspace", "nav.workspace");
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
  setAttr("#librarySearch", "placeholder", "library.search");
  setAttr("#projectName", "placeholder", "example.title");
  setAttr("#projectAudience", "placeholder", "example.audience");
  setAttr("#projectProblem", "placeholder", "example.problem");
  setAttr("#projectSolution", "placeholder", "example.solution");
  setAttr("#projectPricing", "placeholder", "example.pricing");
  setAttr("#projectAlternative", "placeholder", "example.alternative");
  setAttr("#projectNarrative", "placeholder", "define.narrativePlaceholder");
  setAttr("#memoInput", "placeholder", "memo.placeholder");
  setAttr("#interviewInput", "placeholder", "interview.placeholder");
}

function setText(selector, key) {
  const node = document.querySelector(selector);
  if (node) node.textContent = t(key);
}

function setAttr(selector, attr, key) {
  const node = document.querySelector(selector);
  if (node) node.setAttribute(attr, t(key));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    }
  } catch (error) {
    console.warn("Could not load MVP state", error);
  }
  const firstProject = createProject({
    name: "AI landing page validation",
    audience: "Startup teams and product builders",
    problem: "Teams write landing pages before they know which Persona objections will block purchase intent.",
    solution: "A local MVP that recommends Personas, runs simulated validation, and extracts action-ready insight signals.",
    pricing: "Free local prototype now, paid team workspace later",
    alternative: "Generic AI chat, manual interviews, or ad-hoc founder feedback"
  });
  firstProject.summary = buildProjectSummary(firstProject);
  firstProject.selectedPersonaIds = getLocalRecommendedPersonaIds(firstProject, 0);
  firstProject.recommendedPersonaIds = [...firstProject.selectedPersonaIds];
  ensurePersonaInstances(firstProject, firstProject.selectedPersonaIds);
  return {
    version: 2,
    activeProjectId: firstProject.id,
    projects: [firstProject],
    preferences: { motion: true, lang: activeLanguage },
    ui: { view: "landing", step: "define" }
  };
}

function normalizeState(input) {
  const projects = Array.isArray(input.projects) && input.projects.length ? input.projects.map(normalizeProject) : [createProject()];
  const preferences = { motion: true, lang: activeLanguage, ...(input.preferences || {}) };
  if (!SUPPORTED_LANGS.includes(preferences.lang)) preferences.lang = activeLanguage;
  activeLanguage = preferences.lang;
  return {
    version: 2,
    activeProjectId: input.activeProjectId || projects[0].id,
    projects,
    preferences,
    ui: {
      view: input.ui && input.ui.view ? input.ui.view : "landing",
      step: input.ui && input.ui.step ? input.ui.step : "define"
    }
  };
}

function normalizeProject(project) {
  return {
    id: project.id || `proj-${Date.now()}`,
    name: project.name || t("project.untitled"),
    audience: project.audience || "",
    problem: project.problem || "",
    solution: project.solution || "",
    pricing: project.pricing || "",
    alternative: project.alternative || "",
    inputMode: project.inputMode === "narrative" ? "narrative" : "structured",
    narrative: project.narrative || "",
    syncState: project.syncState || { fieldCount: 0, missing: [], updatedAt: null },
    summary: project.summary || null,
    selectedPersonaIds: Array.isArray(project.selectedPersonaIds) ? project.selectedPersonaIds : [],
    recommendedPersonaIds: Array.isArray(project.recommendedPersonaIds) ? project.recommendedPersonaIds : [],
    recommendationRefreshCount: Number.isFinite(Number(project.recommendationRefreshCount)) ? Number(project.recommendationRefreshCount) : 0,
    personaInstances: project.personaInstances || {},
    personaPatches: project.personaPatches || {},
    personaPatchMeta: project.personaPatchMeta || {},
    customPersonas: Array.isArray(project.customPersonas) ? project.customPersonas : [],
    validationRuns: Array.isArray(project.validationRuns) ? project.validationRuns : [],
    insights: Array.isArray(project.insights) ? project.insights : [],
    interviewSummaries: Array.isArray(project.interviewSummaries) ? project.interviewSummaries : [],
    memos: Array.isArray(project.memos) ? project.memos : [],
    createdAt: project.createdAt || new Date().toISOString(),
    updatedAt: project.updatedAt || new Date().toISOString()
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function createProject(seed = {}) {
  const timestamp = Date.now();
  return normalizeProject({
    id: `proj-${timestamp}-${Math.random().toString(16).slice(2, 7)}`,
    name: seed.name || t("project.untitled"),
    audience: seed.audience || "",
    problem: seed.problem || "",
    solution: seed.solution || "",
    pricing: seed.pricing || "",
    alternative: seed.alternative || "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
}

function createAndOpenProject() {
  const project = createProject();
  state.projects.unshift(project);
  state.activeProjectId = project.id;
  state.ui.view = "project";
  state.ui.step = "define";
  saveState();
  render();
  showToast(t("toast.projectCreated"));
}

function getActiveProject() {
  let project = state.projects.find((item) => item.id === state.activeProjectId);
  if (!project) {
    project = state.projects[0] || createProject();
    if (!state.projects.length) state.projects.push(project);
    state.activeProjectId = project.id;
  }
  return project;
}

function getLibrary(project = null) {
  project = project || getActiveProject();
  return [...PRESET_PERSONAS, ...(project.customPersonas || [])];
}

function getPersonaById(id, project = null) {
  return getLibrary(project).find((persona) => persona.id === id) || PRESET_PERSONAS.find((persona) => persona.id === id);
}

function ensurePersonaInstances(project, personaIds) {
  if (!project) return false;
  if (!project.personaInstances || typeof project.personaInstances !== "object") project.personaInstances = {};
  let changed = false;
  const ids = [...new Set((personaIds || []).map((id) => String(id || "").trim()).filter(Boolean))];
  ids.forEach((id, index) => {
    const persona = getPersonaById(id, project);
    if (!persona) return;
    const current = project.personaInstances[id];
    if (!current || current.basePersonaId !== id || !String(current.displayName || "").trim()) {
      project.personaInstances[id] = createPersonaInstance(project, persona, index);
      changed = true;
    }
  });
  return changed;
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
  return project && project.personaInstances ? project.personaInstances[personaId] || null : null;
}

function getPersonaDisplayName(persona, project = getActiveProject()) {
  if (!persona) return "";
  const instance = getPersonaInstance(project, persona.id);
  return String(instance && instance.displayName || persona.name || persona.id).trim();
}

function getPersonaLocalizedField(persona, field, lang = currentLang()) {
  if (!persona) return "";
  if (persona.identityLocked === false) return String(persona[field] || "").trim();
  const localized = PERSONA_TRANSLATIONS[lang] && PERSONA_TRANSLATIONS[lang][persona.id];
  return String(localized && localized[field] || persona[field] || "").trim();
}

function getPersonaLocalizedView(persona) {
  return {
    name: getPersonaLocalizedField(persona, "name"),
    context: getPersonaLocalizedField(persona, "context"),
    summary: getPersonaLocalizedField(persona, "summary"),
    goal: getPersonaLocalizedField(persona, "goal"),
    pain: getPersonaLocalizedField(persona, "pain"),
    age: formatPersonaAge(persona && persona.age),
    gender: formatPersonaGender(persona && persona.gender)
  };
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
  const project = getActiveProject();
  setBriefForm(project);
  ensureRecommendations(project, false);
  if (ensurePersonaInstances(project, [...project.recommendedPersonaIds, ...project.selectedPersonaIds])) saveState();
  applyStaticTranslations();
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
  const view = state.ui.view || "landing";
  document.body.dataset.view = view;
  els.landingView.hidden = view !== "landing";
  els.workspaceView.hidden = view !== "workspace";
  els.projectView.hidden = view !== "project";
  document.querySelectorAll(".step-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.stepPanel === state.ui.step);
  });
  document.querySelectorAll(".step-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.step === state.ui.step);
  });
}

function showView(view) {
  state.ui.view = view;
  saveState();
  render();
  if (view === "landing") window.setTimeout(resizeCanvas, 0);
}

function setStep(step, shouldSave = true) {
  if (!STEP_ORDER.includes(step)) return;
  state.ui.step = step;
  if (step === "personas") ensureRecommendations(getActiveProject(), true);
  if (shouldSave) saveState();
  render();
}

function setBriefForm(project) {
  els.projectName.value = project.name || "";
  els.projectAudience.value = project.audience || "";
  els.projectProblem.value = project.problem || "";
  els.projectSolution.value = project.solution || "";
  els.projectPricing.value = project.pricing || "";
  els.projectAlternative.value = project.alternative || "";
  els.projectNarrative.value = project.narrative || "";
}

function setInputMode(mode) {
  const project = getActiveProject();
  project.inputMode = mode === "narrative" ? "narrative" : "structured";
  if (project.inputMode === "narrative" && !project.narrative.trim()) {
    project.narrative = buildNarrativeFromStructured(project);
  }
  if (project.inputMode === "structured" && project.narrative.trim()) {
    syncNarrativeIntoFields(false, { localOnly: true });
  }
  project.updatedAt = new Date().toISOString();
  saveState();
  setBriefForm(project);
  renderInputMode();
  renderSummary();
  renderWorkspace();
  renderProjectChrome();
}

function renderInputMode() {
  const project = getActiveProject();
  const mode = project.inputMode === "narrative" ? "narrative" : "structured";
  const fieldCount = countFilledBriefFields(project);
  const missing = getMissingBriefFields(project);
  const status = project.syncState && project.syncState.updatedAt
    ? t("sync.quality", { count: fieldCount })
    : t("sync.ready");

  document.getElementById("defineStep").dataset.inputMode = mode;
  els.structuredMode.classList.toggle("is-active", mode === "structured");
  els.narrativeMode.classList.toggle("is-active", mode === "narrative");
  els.structuredMode.setAttribute("aria-pressed", String(mode === "structured"));
  els.narrativeMode.setAttribute("aria-pressed", String(mode === "narrative"));
  els.inputModeCopy.textContent = mode === "narrative" ? t("define.modeCopyNarrative") : t("define.modeCopyStructured");
  els.syncStatus.textContent = status;
  els.syncStatus.title = missing.length ? t("sync.missing", { fields: missing.join(", ") }) : t("sync.updated");
}

async function syncNarrativeIntoFields(shouldToast, options = {}) {
  const project = getActiveProject();
  const narrative = (project.narrative || els.projectNarrative.value || "").trim();
  if (!narrative) {
    if (shouldToast) showToast(t("toast.noNarrative"));
    return false;
  }
  let extracted = null;
  if (!options.localOnly) {
    extracted = normalizeSyncedFields(await requestLocalAi("project-sync", { lang: currentLang(), narrative }));
  }
  if (!hasSyncedField(extracted)) {
    extracted = localProjectSyncFilter(narrative);
  }
  ["audience", "problem", "solution", "pricing", "alternative"].forEach((field) => {
    if (extracted[field]) project[field] = extracted[field];
  });
  project.narrative = narrative;
  project.syncState = {
    fieldCount: countFilledBriefFields(project),
    missing: getMissingBriefFields(project),
    updatedAt: new Date().toISOString()
  };
  project.updatedAt = new Date().toISOString();
  setBriefForm(project);
  saveState();
  renderInputMode();
  renderWorkspace();
  renderProjectChrome();
  if (shouldToast) showToast(t("toast.synced"));
  return true;
}

function canUseLocalAiServer() {
  return window.location.protocol.startsWith("http") && ["127.0.0.1", "localhost"].includes(window.location.hostname);
}

async function requestLocalAi(path, payload) {
  if (!canUseLocalAiServer()) return null;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 45000);
  try {
    const response = await fetch(`/api/ai/${path}`, {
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
    window.clearTimeout(timeout);
  }
}

function normalizeSyncedFields(input) {
  if (!input || typeof input !== "object") return null;
  return {
    audience: String(input.audience || "").trim(),
    problem: String(input.problem || "").trim(),
    solution: String(input.solution || "").trim(),
    pricing: String(input.pricing || "").trim(),
    alternative: String(input.alternative || "").trim()
  };
}

function hasSyncedField(input) {
  return Boolean(input && ["audience", "problem", "solution", "pricing", "alternative"].some((field) => input[field]));
}

function localProjectSyncFilter(narrative) {
  const lines = narrative
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const sentences = narrative
    .split(/(?<=[.!?。！？])\s+|\n+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  return {
    audience: extractByLabel(lines, ["target", "audience", "customer", "user", "타깃", "대상", "고객", "사용자"]) ||
      pickSentence(sentences, ["for ", "target", "audience", "customer", "user", "타깃", "대상", "고객", "사용자"]),
    problem: extractByLabel(lines, ["problem", "pain", "issue", "문제", "불편", "페인"]) ||
      pickSentence(sentences, ["problem", "pain", "hard", "struggle", "문제", "불편", "어려움", "고민"]),
    solution: extractByLabel(lines, ["solution", "mvp", "product", "service", "솔루션", "해결", "서비스", "앱", "제품"]) ||
      pickSentence(sentences, ["solution", "mvp", "product", "service", "app", "solve", "솔루션", "해결", "서비스", "앱", "제품"]),
    pricing: extractByLabel(lines, ["pricing", "price", "business model", "revenue", "가격", "요금", "수익", "비즈니스 모델"]) ||
      pickSentence(sentences, ["price", "pricing", "subscription", "paid", "free", "가격", "요금", "구독", "유료", "무료", "수익"]),
    alternative: extractByLabel(lines, ["alternative", "competitor", "substitute", "대안", "경쟁", "기존", "현재"]) ||
      pickSentence(sentences, ["alternative", "competitor", "instead", "currently", "대안", "경쟁", "기존", "현재", "대체"])
  };
}

function extractByLabel(lines, labels) {
  const normalizedLabels = labels.map((label) => label.toLowerCase());
  for (const line of lines) {
    const normalized = line.toLowerCase();
    const match = normalizedLabels.find((label) => normalized.startsWith(`${label}:`) || normalized.startsWith(`${label}：`) || normalized.startsWith(`${label} -`));
    if (match) {
      return line.replace(/^[^:：-]+[:：-]\s*/, "").trim();
    }
  }
  return "";
}

function pickSentence(sentences, keywords) {
  const normalizedKeywords = keywords.map((keyword) => keyword.toLowerCase());
  const found = sentences.find((sentence) => {
    const normalized = sentence.toLowerCase();
    return normalizedKeywords.some((keyword) => normalized.includes(keyword));
  });
  return found ? compactLine(found) : "";
}

function buildNarrativeFromStructured(project) {
  const parts = [];
  if (project.audience) parts.push(`${t("define.targetAudience")}: ${project.audience}`);
  if (project.problem) parts.push(`${t("define.problem")}: ${project.problem}`);
  if (project.solution) parts.push(`${t("define.solution")}: ${project.solution}`);
  if (project.pricing) parts.push(`${t("define.pricing")}: ${project.pricing}`);
  if (project.alternative) parts.push(`${t("define.alternative")}: ${project.alternative}`);
  return parts.join("\n");
}

function getExampleBrief() {
  return EXAMPLE_BRIEFS[currentLang()] || EXAMPLE_BRIEFS.en;
}

function isDefaultProjectName(name) {
  const value = String(name || "").trim();
  if (!value) return true;
  return SUPPORTED_LANGS.some((lang) => value === I18N[lang]["project.untitled"]);
}

function isProjectBriefEmpty(project) {
  return isDefaultProjectName(project.name) && countFilledBriefFields(project) === 0 && !String(project.narrative || "").trim();
}

function fillExampleBrief(shouldToast = true) {
  const project = getActiveProject();
  const example = getExampleBrief();
  let changed = false;
  const fill = (field, value) => {
    const current = String(project[field] || "").trim();
    const shouldReplaceDefaultTitle = field === "name" && isDefaultProjectName(project[field]);
    if (!current || shouldReplaceDefaultTitle) {
      project[field] = value;
      changed = true;
    }
  };

  fill("name", example.name);
  fill("audience", example.audience);
  fill("problem", example.problem);
  fill("solution", example.solution);
  fill("pricing", example.pricing);
  fill("alternative", example.alternative);
  fill("narrative", example.narrative);

  if (!changed) return false;

  project.syncState = {
    fieldCount: countFilledBriefFields(project),
    missing: getMissingBriefFields(project),
    updatedAt: new Date().toISOString()
  };
  project.updatedAt = new Date().toISOString();
  setBriefForm(project);
  saveState();
  renderInputMode();
  renderWorkspace();
  renderProjectChrome();
  renderSummary();
  if (shouldToast) showToast(t("toast.exampleFilled"));
  return true;
}

function countFilledBriefFields(project) {
  return ["audience", "problem", "solution", "pricing", "alternative"].filter((field) => String(project[field] || "").trim()).length;
}

function getMissingBriefFields(project) {
  const labelMap = {
    audience: t("define.targetAudience"),
    problem: t("define.problem"),
    solution: t("define.solution"),
    pricing: t("define.pricing"),
    alternative: t("define.alternative")
  };
  return Object.keys(labelMap).filter((field) => !String(project[field] || "").trim()).map((field) => labelMap[field]);
}

function renderWorkspace() {
  const activeProject = getActiveProject();
  els.projectList.innerHTML = state.projects.map((project) => {
    const latestRun = getLatestRun(project);
    const signal = latestRun ? averageSignal(latestRun) : estimateProjectCompleteness(project);
    const summary = getSummaryView(project);
    const status = latestRun ? t("project.status.results") : project.summary ? t("project.status.summary") : t("project.status.draft");
    return `
      <button class="project-card ${project.id === state.activeProjectId ? "is-active" : ""}" type="button" data-open-project="${escapeHTML(project.id)}">
        <div>
          <p class="eyebrow">${escapeHTML(status)}</p>
          <h3>${escapeHTML(project.name || t("project.untitled"))}</h3>
          <p>${escapeHTML(compactLine(project.summary ? summary.oneLine : project.problem || t("project.noBrief")))}</p>
        </div>
        <div class="card-meta">
          <span class="status-label">${escapeHTML(t("result.signal", { value: signal }))}</span>
          <span class="status-label">${project.selectedPersonaIds.length} ${escapeHTML(t("metric.personas"))}</span>
          <span class="status-label">${project.insights.length} ${escapeHTML(t("metric.insights"))}</span>
        </div>
      </button>
    `;
  }).join("");
  els.activeProjectName.textContent = activeProject.name || t("project.untitled");
  els.workspaceSelected.textContent = String(activeProject.selectedPersonaIds.length);
  els.workspaceSignal.textContent = String(getProjectSignal(activeProject));
}

function renderProjectChrome() {
  const project = getActiveProject();
  els.projectShellTitle.textContent = project.name || t("project.untitled");
  els.projectSignal.textContent = String(getProjectSignal(project));
  els.projectSelected.textContent = String(project.selectedPersonaIds.length);
  els.projectInsightCount.textContent = String(project.insights.length);
}

function renderSummary() {
  const project = getActiveProject();
  els.summaryCard.classList.toggle("is-loading", summaryGenerationActive);
  els.summaryCard.classList.toggle("is-ready", Boolean(project.summary) && !summaryGenerationActive);
  els.summaryCard.classList.toggle("is-empty", !project.summary && !summaryGenerationActive);

  if (summaryGenerationActive) {
    els.summaryCard.innerHTML = `
      <div class="skeleton-block wide"></div>
      <div class="skeleton-row"><span></span><span></span></div>
      <div class="skeleton-list"><span></span><span></span><span></span></div>
    `;
    return;
  }

  if (!project.summary) {
    const preview = getEmptySummaryPreview(project);
    els.summaryCard.innerHTML = `
      <div class="summary-preview-content">
        <p class="eyebrow">${escapeHTML(t("summary.title"))}</p>
        <h3>${escapeHTML(preview.oneLine)}</h3>
        <div class="summary-grid">
          <article class="summary-point">
            <span>${escapeHTML(t("summary.audience"))}</span>
            <p>${escapeHTML(preview.audience)}</p>
          </article>
          <article class="summary-point">
            <span>${escapeHTML(t("summary.valueProof"))}</span>
            <p>${escapeHTML(preview.valueProof)}</p>
          </article>
          <article class="summary-point">
            <span>${escapeHTML(t("summary.unknown"))}</span>
            <p>${escapeHTML(preview.unknown)}</p>
          </article>
        </div>
      </div>
      <div class="summary-empty-cta">
        <button class="btn primary" type="button" data-generate-summary>${escapeHTML(t("summary.generateCta"))}</button>
      </div>
    `;
    return;
  }
  const summary = getSummaryView(project);
  els.summaryCard.innerHTML = `
    <p class="eyebrow">${escapeHTML(t("summary.title"))}</p>
    <h3>${escapeHTML(summary.oneLine)}</h3>
    <div class="summary-grid">
      <article class="summary-point">
        <span>${escapeHTML(t("summary.audience"))}</span>
        <p>${escapeHTML(summary.audience)}</p>
      </article>
      <article class="summary-point">
        <span>${escapeHTML(t("summary.valueProof"))}</span>
        <p>${escapeHTML(summary.valueProof)}</p>
      </article>
      <article class="summary-point">
        <span>${escapeHTML(t("summary.unknown"))}</span>
        <p>${escapeHTML(summary.unknowns[0])}</p>
      </article>
    </div>
  `;
}

function getEmptySummaryPreview(project) {
  const name = isDefaultProjectName(project.name) ? t("project.untitled") : project.name;
  const audience = project.audience.trim();
  const solution = project.solution.trim();
  return {
    oneLine: audience ? t("summary.oneLine", { name, audience }) : t("summary.emptyOneLine"),
    audience: audience || t("summary.emptyAudience"),
    valueProof: solution ? compactLine(solution) : t("summary.emptyValueProof"),
    unknown: project.pricing ? t("summary.unknownWithPricing") : t("summary.emptyUnknown")
  };
}

function renderPersonas() {
  renderSelectionStrip();
  renderRecommendedPersonas();
  renderLibraryGrid();
}

function renderSelectionStrip() {
  const project = getActiveProject();
  if (!project.selectedPersonaIds.length) {
    els.selectionStrip.innerHTML = `<span class="chip">${escapeHTML(t("persona.selectRange"))}</span>`;
    return;
  }
  els.selectionStrip.innerHTML = project.selectedPersonaIds.map((id) => {
    const persona = getPersonaById(id);
    const displayName = persona ? getPersonaDisplayName(persona, project) : id;
    return `
      <button class="chip" type="button" data-remove-persona="${escapeHTML(id)}">
        ${escapeHTML(displayName)} x
      </button>
    `;
  }).join("");
}

function renderRecommendedPersonas() {
  if (!personaLibraryReady) return;
  const project = getActiveProject();
  ensureRecommendations(project, false);
  syncRecommendedWithSelection(project);
  const recommended = project.recommendedPersonaIds.map(getPersonaById).filter(Boolean).slice(0, 5);
  els.recommendedPersonaGrid.classList.remove("is-loading");
  els.recommendedPersonaGrid.setAttribute("aria-busy", "false");
  els.recommendedPersonaGrid.innerHTML = recommended.map((persona) => renderPersonaCard(persona, "recommended")).join("");
}

function showRecommendedPersonaLoading() {
  const count = Math.max(3, Math.min(5, getActiveProject().recommendedPersonaIds.length || 5));
  els.recommendedPersonaGrid.classList.add("is-loading");
  els.recommendedPersonaGrid.setAttribute("aria-busy", "true");
  els.recommendedPersonaGrid.innerHTML = Array.from({ length: count }, () => `<div class="persona-skeleton" aria-hidden="true"></div>`).join("");
}

function renderLibraryGrid() {
  if (!els.libraryGrid) return;
  const project = getActiveProject();
  const query = (els.librarySearch.value || "").trim().toLowerCase();
  const library = getLibrary().filter((persona) => {
    if (!query) return true;
    const view = getPersonaLocalizedView(persona);
    return [persona.id, persona.name, view.name, getPersonaDisplayName(persona, project), view.context, view.summary, view.age, view.gender, ...(persona.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });
  els.libraryGrid.innerHTML = library.map((persona) => renderPersonaCard(persona, "library")).join("") || `<p>${escapeHTML(t("persona.noMatch"))}</p>`;
}

function renderPersonaCard(persona, source) {
  const project = getActiveProject();
  const isSelected = project.selectedPersonaIds.includes(persona.id);
  const badge = isSelected ? t("persona.selectedBadge") : source === "recommended" ? t("persona.recommendedBadge") : "";
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  return `
    <article class="persona-card ${isSelected ? "is-selected" : ""}">
      <div class="persona-image">
        ${renderAvatar(persona, displayName)}
        ${badge ? `<span class="selected-badge">${escapeHTML(badge)}</span>` : ""}
      </div>
      <div class="persona-body">
        <div>
          <h3>${escapeHTML(displayName)}</h3>
          <p>${escapeHTML(view.name)} / ${escapeHTML(view.context)}</p>
        </div>
        <div class="persona-meta">
          <span>${escapeHTML(view.age)}</span>
          <span>${escapeHTML(view.gender)}</span>
          <span>${escapeHTML(formatEnum(persona.adoption))}</span>
        </div>
        <p>${escapeHTML(view.summary)}</p>
        <div class="card-actions">
          <button class="mini-btn" type="button" data-action="detail" data-persona-id="${escapeHTML(persona.id)}">${escapeHTML(t("persona.detail"))}</button>
          <button class="mini-btn primary" type="button" data-action="toggle" data-persona-id="${escapeHTML(persona.id)}">${escapeHTML(isSelected ? t("persona.remove") : t("persona.select"))}</button>
        </div>
      </div>
    </article>
  `;
}

function renderValidation() {
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  if (!latestRun) {
    els.resultGrid.innerHTML = "";
    return;
  }
  els.resultGrid.innerHTML = latestRun.feedback.map((feedback) => {
    const persona = getPersonaById(feedback.personaId);
    const view = getFeedbackView(feedback, persona, project);
    const displayName = persona ? getPersonaDisplayName(persona, project) : feedback.personaId;
    return `
      <article class="feedback-card">
        <div class="feedback-head">
          ${renderAvatar(persona, displayName)}
          <div>
            <h3>${escapeHTML(displayName)}</h3>
            <p>${escapeHTML(view.verdict)}</p>
          </div>
          <span class="intent-label ${escapeHTML(feedback.intent)}">${formatIntent(feedback.intent)}</span>
        </div>
        <ul>
          <li><strong>${escapeHTML(t("result.adopt"))}:</strong> ${escapeHTML(view.adoptReason)}</li>
          <li><strong>${escapeHTML(t("result.reject"))}:</strong> ${escapeHTML(view.rejectReason)}</li>
          <li><strong>${escapeHTML(t("result.question"))}:</strong> ${escapeHTML(view.unansweredQuestion)}</li>
          <li><strong>${escapeHTML(t("result.improve"))}:</strong> ${escapeHTML(view.improvement)}</li>
        </ul>
        <div class="feedback-footer">
          <span class="status-label">${escapeHTML(t("result.confidence", { value: formatEnum(feedback.confidence) }))}</span>
          <span class="status-label">${escapeHTML(t("result.signal", { value: feedback.score }))}</span>
          <button class="mini-btn primary" type="button" data-interview-persona="${escapeHTML(feedback.personaId)}">${escapeHTML(t("result.interview"))}</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderInsightsAndMemos() {
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  const avgSignal = latestRun ? averageSignal(latestRun) : 0;
  const blockers = latestRun ? latestRun.feedback.filter((item) => item.intent.includes("no") || item.intent === "unsure").length : 0;
  els.metricStack.innerHTML = `
    <div><span>${escapeHTML(t("metric.avgSignal"))}</span><strong>${avgSignal}</strong></div>
    <div><span>${escapeHTML(t("metric.blockers"))}</span><strong>${blockers}</strong></div>
    <div><span>${escapeHTML(t("metric.insights"))}</span><strong>${project.insights.length}</strong></div>
  `;
  els.insightList.innerHTML = project.insights.length ? project.insights.map((insight) => {
    const view = getInsightView(insight);
    return `
      <article class="insight-item">
        <h3>${escapeHTML(view.claim)}</h3>
        <p>${escapeHTML(view.recommendedAction)}</p>
        <span class="status-label">${escapeHTML(t("insight.impact", { value: formatEnum(insight.impact) }))}</span>
      </article>
    `;
  }).join("") : `<article class="insight-item"><h3>${escapeHTML(t("insight.noneTitle"))}</h3><p>${escapeHTML(t("insight.noneCopy"))}</p></article>`;
  els.memoList.innerHTML = project.memos.length ? project.memos.map((memo) => `
    <article class="memo-item">
      <time>${escapeHTML(formatDate(memo.createdAt))}</time>
      <p>${escapeHTML(memo.content)}</p>
    </article>
  `).join("") : "";
}

function renderGlobalMetrics() {
  const project = getActiveProject();
  const totalInsights = state.projects.reduce((sum, item) => sum + item.insights.length, 0);
  els.heroSignal.textContent = String(getProjectSignal(project));
  els.heroProjects.textContent = String(state.projects.length);
  els.heroInsights.textContent = String(totalInsights);
}

async function runSummaryGeneration() {
  if (summaryGenerationActive) return;
  const project = getActiveProject();
  if (!canGenerateSummary(project)) {
    showToast(t("toast.summaryUnavailable"));
    return;
  }
  if (project.inputMode === "narrative") {
    if (!project.narrative.trim() && countFilledBriefFields(project)) {
      project.narrative = buildNarrativeFromStructured(project);
      setBriefForm(project);
    }
    const synced = await syncNarrativeIntoFields(false);
    if (!synced) {
      showToast(t("toast.noNarrative"));
      return;
    }
  }
  setButtonBusy(els.summarizeProject, true);
  summaryGenerationActive = true;
  renderSummary();
  try {
    const [aiSummary] = await Promise.all([
      requestLocalAi("project-summary", { lang: currentLang(), project: getProjectSummaryPayload(project) }),
      delay(720)
    ]);
    project.summary = normalizeGeneratedSummary(aiSummary, project) || buildProjectSummary(project);
    project.updatedAt = new Date().toISOString();
    await refreshRecommendationsWithAi(project, true);
    saveState();
    summaryGenerationActive = false;
    setButtonBusy(els.summarizeProject, false);
    render();
    showToast(t("toast.summaryGenerated"));
  } finally {
    if (summaryGenerationActive) {
      summaryGenerationActive = false;
      setButtonBusy(els.summarizeProject, false);
      renderSummary();
    }
  }
}

function canGenerateSummary(project) {
  if (!project) return false;
  const narrative = String(project.narrative || "").trim();
  const title = isDefaultProjectName(project.name) ? "" : String(project.name || "").trim();
  const audience = String(project.audience || "").trim();
  const problem = String(project.problem || "").trim();
  const solution = String(project.solution || "").trim();
  const pricing = String(project.pricing || "").trim();
  const alternative = String(project.alternative || "").trim();
  const totalLength = [title, audience, problem, solution, pricing, alternative, narrative].join(" ").trim().length;
  return narrative.length >= 18 || ((problem || solution) && totalLength >= 18);
}

function getProjectSummaryPayload(project) {
  return {
    name: project.name,
    audience: project.audience,
    problem: project.problem,
    solution: project.solution,
    pricing: project.pricing,
    alternative: project.alternative
  };
}

function getProjectAiPayload(project) {
  return {
    id: project.id,
    ...getProjectSummaryPayload(project),
    summary: getSummaryView(project)
  };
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
  if (!input || typeof input !== "object") return null;
  const fallback = buildProjectSummary(project);
  const unknowns = Array.isArray(input.unknowns)
    ? input.unknowns.map((item) => String(item || "").trim()).filter(Boolean).slice(0, 3)
    : [];
  while (unknowns.length < 3) {
    unknowns.push(fallback.unknowns[unknowns.length] || fallback.unknowns[0]);
  }
  return {
    lang: currentLang(),
    oneLine: String(input.oneLine || fallback.oneLine).trim(),
    audience: String(input.audience || fallback.audience).trim(),
    problem: String(input.problem || fallback.problem).trim(),
    solution: String(input.solution || fallback.solution).trim(),
    pricing: String(input.pricing || fallback.pricing).trim(),
    alternative: String(input.alternative || fallback.alternative).trim(),
    valueProof: String(input.valueProof || fallback.valueProof).trim(),
    unknowns,
    generatedAt: new Date().toISOString()
  };
}

function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function buildProjectSummary(project) {
  const audience = project.audience.trim() || t("summary.defaultAudience");
  const problem = project.problem.trim() || t("summary.defaultProblem");
  const solution = project.solution.trim() || t("summary.defaultSolution");
  const pricing = project.pricing.trim() || t("summary.defaultPricing");
  const alternative = project.alternative.trim() || t("summary.defaultAlternative");
  const name = project.name || t("project.untitled");
  return {
    lang: currentLang(),
    oneLine: t("summary.oneLine", { name, audience }),
    audience,
    problem,
    solution,
    pricing,
    alternative,
    valueProof: solution.length > 90 ? compactLine(solution) : solution,
    unknowns: [
      project.pricing ? t("summary.unknownWithPricing") : t("summary.unknownNoPricing"),
      t("summary.unknownObjection"),
      t("summary.unknownSignal")
    ],
    generatedAt: new Date().toISOString()
  };
}

function getSummaryView(project) {
  if (!project.summary) return null;
  return project.summary.lang === currentLang() ? project.summary : buildProjectSummary(project);
}

function ensureRecommendations(project, selectIfEmpty) {
  if (!project.recommendedPersonaIds.length) refreshRecommendations(project, selectIfEmpty);
}

function refreshRecommendations(project, selectIfEmpty) {
  const ids = getLocalRecommendedPersonaIds(project);
  applyRecommendedPersonaIds(project, ids, selectIfEmpty);
  applyRecommendedPersonaDetails(project, ids, null);
}

async function refreshRecommendationsWithAi(project, selectIfEmpty) {
  const rotation = Number(project.recommendationRefreshCount) || 0;
  const fallbackIds = getLocalRecommendedPersonaIds(project, rotation);
  const aiResult = await requestLocalAi("persona-recommend", {
    lang: currentLang(),
    count: 5,
    rotation,
    project: getProjectAiPayload(project),
    personas: getLibrary().map((persona) => getPersonaAiPayload(persona, project))
  });
  const ids = normalizeRecommendedPersonaIds(aiResult, fallbackIds, project, rotation);
  applyRecommendedPersonaIds(project, ids, selectIfEmpty);
  applyRecommendedPersonaDetails(project, ids, aiResult);
}

function getLocalRecommendedPersonaIds(project, rotation = Number(project.recommendationRefreshCount) || 0) {
  return recommendForProject(project, rotation).slice(0, 5).map((persona) => persona.id);
}

function applyRecommendedPersonaIds(project, ids, selectIfEmpty) {
  project.recommendedPersonaIds = ids;
  ensurePersonaInstances(project, ids);
  if (selectIfEmpty || project.selectedPersonaIds.length === 0) {
    project.selectedPersonaIds = [...ids];
  }
  syncRecommendedWithSelection(project);
  project.updatedAt = new Date().toISOString();
}

function syncRecommendedWithSelection(project, focusedId = "") {
  if (!project) return;
  const validIds = new Set(getLibrary(project).map((persona) => persona.id));
  const selectedIds = normalizePersonaIdList(project.selectedPersonaIds, validIds);
  const recommendedIds = normalizePersonaIdList(project.recommendedPersonaIds, validIds);
  const nextIds = [];
  const add = (id) => {
    if (validIds.has(id) && !nextIds.includes(id) && nextIds.length < 5) nextIds.push(id);
  };
  if (selectedIds.includes(focusedId)) add(focusedId);
  selectedIds.forEach(add);
  recommendedIds.forEach(add);
  project.selectedPersonaIds = selectedIds.slice(0, 5);
  project.recommendedPersonaIds = nextIds;
  ensurePersonaInstances(project, nextIds);
}

function normalizePersonaIdList(ids, validIds) {
  return (Array.isArray(ids) ? ids : [])
    .map((id) => String(id || "").trim())
    .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
}

function normalizeRecommendedPersonaIds(input, fallbackIds, project, rotation = 0) {
  const validIds = new Set(getLibrary(project).map((persona) => persona.id));
  const rawIds = Array.isArray(input && input.personaIds) ? input.personaIds : [];
  const ids = rawIds
    .map((id) => String(id || "").trim())
    .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
  fallbackIds.forEach((id) => {
    if (ids.length < 5 && validIds.has(id) && !ids.includes(id)) ids.push(id);
  });
  return diversifyPersonaIds(ids, fallbackIds, project, rotation).slice(0, 5);
}

function applyRecommendedPersonaDetails(project, ids, aiResult) {
  if (!project.personaPatches) project.personaPatches = {};
  if (!project.personaPatchMeta) project.personaPatchMeta = {};
  const suggestions = normalizeDetailedInfoSuggestions(aiResult);
  ids.forEach((id) => {
    const current = String(project.personaPatches[id] || "").trim();
    if (current && !shouldReplacePersonaDetail(project, id, current)) return;
    const persona = getPersonaById(id);
    const suggested = suggestions.get(id) || buildLocalDetailedInfoSuggestion(persona, project);
    if (suggested) {
      project.personaPatches[id] = suggested;
      project.personaPatchMeta[id] = {
        source: suggestions.has(id) ? "gemini_auto" : "local_auto",
        generatedAt: new Date().toISOString()
      };
    }
  });
}

function shouldReplacePersonaDetail(project, id, current) {
  const meta = project.personaPatchMeta && project.personaPatchMeta[id];
  if (meta && String(meta.source || "").includes("auto")) return true;
  return isLegacyAutoPersonaDetail(current);
}

function isLegacyAutoPersonaDetail(value) {
  const text = String(value || "").trim();
  if (!text) return false;
  return (text.includes(" evaluating ") && text.includes("Needs proof")) ||
    (text.includes(" 입장에서 ") && text.includes("검토합니다") && text.includes("근거가 필요합니다"));
}

function normalizeDetailedInfoSuggestions(input) {
  const validIds = new Set(getLibrary().map((persona) => persona.id));
  const map = new Map();
  const rows = Array.isArray(input && input.detailedInfoSuggestions) ? input.detailedInfoSuggestions : [];
  rows.forEach((row) => {
    const personaId = String(row && row.personaId || "").trim();
    const detailedInfo = String(row && row.detailedInfo || "").trim();
    if (validIds.has(personaId) && detailedInfo && !isLowQualityAutoDetail(detailedInfo)) map.set(personaId, detailedInfo);
  });
  return map;
}

function isLowQualityAutoDetail(value) {
  const text = String(value || "").trim();
  return isLegacyAutoPersonaDetail(text) ||
    text.includes("검토합니다") ||
    text.includes("근거가 필요합니다") ||
    text.includes(" evaluating ") ||
    text.includes("Needs proof");
}

function buildLocalDetailedInfoSuggestion(persona, project) {
  if (!persona) return "";
  const projectKind = inferProjectKind(project);
  if (projectKind === "space_rental") return buildPersonaInstanceSpaceRentalDetail(persona, project);
  return buildPersonaInstanceGeneralDetail(persona, project);
}

function inferProjectKind(project) {
  const text = [
    project.name,
    project.audience,
    project.problem,
    project.solution,
    project.alternative,
    project.narrative,
    project.summary && project.summary.oneLine,
    project.summary && project.summary.solution
  ].join(" ").toLowerCase();
  const readableSpaceKeywords = ["space", "venue", "room", "rental", "rent", "booking", "reservation", "studio", "practice room", "공간", "대여", "대관", "예약", "연습실", "합주실", "스튜디오", "파티룸", "공유공간"];
  if (readableSpaceKeywords.some((keyword) => text.includes(keyword))) return "space_rental";
  const spaceKeywords = ["space", "venue", "room", "rental", "rent", "booking", "공간", "대여", "대관", "예약", "연습실", "합주실", "스튜디오", "파티룸"];
  if (spaceKeywords.some((keyword) => text.includes(keyword))) return "space_rental";
  return "general";
}

function buildSpaceRentalDetail(persona) {
  const lang = currentLang();
  const personaText = [
    persona.id,
    persona.name,
    persona.context,
    persona.summary,
    persona.goal,
    persona.pain,
    ...(persona.tags || [])
  ].join(" ").toLowerCase();

  const has = (...keywords) => keywords.some((keyword) => personaText.includes(keyword));
  if (has("legal", "counsel", "privacy", "compliance", "procurement", "enterprise")) {
    return lang === "ko"
      ? "기업 행사나 촬영 공간을 대관하기 전에 계약 조건, 책임 범위, 개인정보 처리, 취소 규정을 검토하는 사내 법무/조달 담당자."
      : "In-house legal or procurement lead reviewing venue rental contracts, liability, data handling, cancellation terms, and vendor risk before a company event or shoot.";
  }
  if (has("indie", "founder", "startup", "creator", "streamer", "game", "content")) {
    return lang === "ko"
      ? "사이드 프로젝트를 운영하면서 주말에는 밴드 리더로 합주 공간을 찾는 사용자. 저렴하고 바로 예약 가능한 연습실과 장비 정보를 중요하게 봅니다."
      : "Side-project builder who also leads a weekend band and needs affordable rehearsal space with clear equipment, availability, and instant booking.";
  }
  if (has("student", "teen", "education", "teacher", "learner")) {
    return lang === "ko"
      ? "동아리 모임, 스터디, 발표 연습을 위한 공간을 예산 안에서 찾는 사용자. 위치, 가격, 예약 규칙이 단순해야 안심합니다."
      : "Budget-conscious user looking for club, study, or presentation-practice space where location, price, and booking rules are easy to understand.";
  }
  if (has("smb", "owner", "restaurant", "retail", "salon", "local", "hospitality", "fitness", "real estate")) {
    return lang === "ko"
      ? "영업 외 시간의 매장, 스튜디오, 살롱, 운동 공간을 단기 대여 수익으로 연결하고 싶은 공간 소유자. 파손, 노쇼, 정산 리스크를 걱정합니다."
      : "Local space owner who wants to earn from an unused shop, studio, salon, or class space during off-hours while managing damage, no-show, and payout risk.";
  }
  if (has("operations", "manager", "warehouse", "support", "admin")) {
    return lang === "ko"
      ? "팀 워크숍이나 교육 장소를 반복적으로 예약해야 하는 운영 담당자. 접근성, 수용 인원, 이용 규칙, 현장 지원 여부를 빠르게 비교해야 합니다."
      : "Operations owner repeatedly booking workshop or training venues and comparing accessibility, capacity, rules, and on-site support quickly.";
  }
  return lang === "ko"
    ? `${persona.context || persona.name}로서 모임, 촬영, 워크숍, 연습에 맞는 검증된 공간을 찾는 사용자. 가격, 위치, 이용 조건이 명확해야 전환합니다.`
    : `${persona.context || persona.name} looking for a vetted space for a meetup, shoot, workshop, or practice session where price, location, and usage rules are clear.`;
}

function buildGeneralPersonaDetail(persona, project) {
  const summary = getSummaryView(project);
  const projectLabel = compactLine((summary && summary.solution) || project.name || project.problem || t("project.untitled"));
  if (currentLang() === "ko") {
    return `${persona.context || persona.name}로서 ${projectLabel}을 실제 업무나 생활 흐름에 적용해보려는 사용자. ${compactLine(persona.pain || persona.summary)} 문제가 줄어드는지 구체적 사례로 확인하려 합니다.`;
  }
  return `${persona.context || persona.name} trying to place ${projectLabel} into a real work or life routine, looking for concrete proof that it reduces ${compactLine(persona.pain || persona.summary)}.`;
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

function diversifyPersonaIds(candidateIds, fallbackIds, project, rotation = 0) {
  const validIds = new Set(getLibrary(project).map((persona) => persona.id));
  const orderedIds = [...candidateIds, ...fallbackIds]
    .map((id) => String(id || "").trim())
    .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
  const scored = orderedIds.map((id, index) => {
    const persona = getPersonaById(id, project);
    return {
      persona,
      score: 100 - index * 3 + (hashString(`${project.id}|${rotation}|${id}|normalize`) % 7)
    };
  }).filter((item) => item.persona);
  return selectDiversePersonas(scored, 5, rotation).map((persona) => persona.id);
}

function recommendForProject(project, rotation = 0) {
  const text = [
    project.name,
    project.audience,
    project.problem,
    project.solution,
    project.pricing,
    project.alternative,
    project.narrative,
    project.summary && project.summary.oneLine,
    project.summary && project.summary.solution
  ].join(" ").toLowerCase();
  const completed = estimateProjectCompleteness(project);
  const scored = getLibrary(project)
    .map((persona, index) => {
      let score = 0;
      (persona.tags || []).forEach((tag) => {
        if (text.includes(tag)) score += 14;
      });
      if (text.includes("ai") && ["PP-001", "PP-004", "PP-023", "PP-037", "PP-047"].includes(persona.id)) score += 9;
      if (text.includes("landing") && ["PP-003", "PP-005", "PP-009", "PP-038"].includes(persona.id)) score += 9;
      if ((text.includes("local") || text.includes("공간") || text.includes("대여") || text.includes("대관")) && ["PP-007", "PP-029", "PP-030", "PP-031", "PP-033", "PP-049"].includes(persona.id)) score += 9;
      if (text.includes("privacy") && ["PP-020", "PP-021", "PP-032", "PP-038"].includes(persona.id)) score += 9;
      if ((text.includes("space") || text.includes("venue") || text.includes("rental") || text.includes("booking") || text.includes("연습실") || text.includes("합주실")) && ["PP-007", "PP-020", "PP-024", "PP-029", "PP-030", "PP-031", "PP-033", "PP-036", "PP-038", "PP-049"].includes(persona.id)) score += 12;
      score += completed / 10;
      score += (hashString(`${project.id}-${persona.id}`) % 7) - index / 100;
      score += (hashString(`${project.id}-${rotation}-${persona.id}`) % 13) - 6;
      return { persona, score };
    });
  return selectDiversePersonas(scored, 5, rotation);
}

function selectDiversePersonas(scored, count, rotation = 0) {
  const pool = [...scored].sort((a, b) => b.score - a.score);
  const selected = [];
  while (selected.length < count && pool.length) {
    let bestIndex = 0;
    let bestValue = -Infinity;
    pool.forEach((item, index) => {
      const category = getPersonaCategory(item.persona);
      const categoryCount = selected.filter((persona) => getPersonaCategory(persona) === category).length;
      const riskCount = selected.filter((persona) => persona.risk === item.persona.risk).length;
      const adoptionCount = selected.filter((persona) => persona.adoption === item.persona.adoption).length;
      const priceCount = selected.filter((persona) => persona.price === item.persona.price).length;
      const rotationJitter = hashString(`${rotation}|${item.persona.id}|${index}`) % 5;
      const adjustedScore = item.score - categoryCount * 18 - riskCount * 4 - adoptionCount * 3 - priceCount * 2 + rotationJitter;
      if (adjustedScore > bestValue) {
        bestValue = adjustedScore;
        bestIndex = index;
      }
    });
    const [picked] = pool.splice(bestIndex, 1);
    selected.push(picked.persona);
  }
  return selected;
}

function getPersonaCategory(persona) {
  const text = [
    persona.name,
    persona.context,
    persona.summary,
    persona.goal,
    persona.pain,
    ...(persona.tags || [])
  ].join(" ").toLowerCase();
  const has = (...keywords) => keywords.some((keyword) => text.includes(keyword));
  if (has("devops", "developer", "api", "technical", "infra", "data", "ml")) return "technical";
  if (has("legal", "privacy", "compliance", "procurement", "government", "security")) return "governance";
  if (has("growth", "marketing", "sales", "conversion", "ecommerce", "ads")) return "growth-sales";
  if (has("product", "research", "ux", "accessibility", "evidence", "roadmap")) return "product-research";
  if (has("smb", "local", "restaurant", "retail", "salon", "real estate", "fitness", "hospitality")) return "local-operator";
  if (has("creator", "content", "community", "game", "streaming")) return "creator-community";
  if (has("student", "education", "teacher", "learner", "career", "teen", "senior", "consumer", "family", "travel")) return "consumer-life";
  if (has("operations", "warehouse", "support", "hr", "finance", "executive", "consulting")) return "business-ops";
  if (has("investor", "mentor", "startup", "founder", "indie")) return "startup-strategy";
  return "general";
}

function togglePersona(id) {
  const project = getActiveProject();
  const selected = new Set(project.selectedPersonaIds);
  if (selected.has(id)) {
    selected.delete(id);
  } else {
    if (selected.size >= 5) {
      showToast(t("toast.limit"));
      return;
    }
    selected.add(id);
    ensurePersonaInstances(project, [id]);
  }
  project.selectedPersonaIds = Array.from(selected);
  syncRecommendedWithSelection(project, id);
  project.updatedAt = new Date().toISOString();
  saveState();
  renderPersonas();
  renderProjectChrome();
  renderWorkspace();
}

async function runValidation() {
  const project = getActiveProject();
  if (!project.summary) {
    showToast(t("toast.summaryFirst"));
    setStep("define");
    return;
  }
  if (project.selectedPersonaIds.length < 3) {
    showToast(t("toast.selectThree"));
    setStep("personas");
    return;
  }
  setButtonBusy(els.runValidation, true);
  document.body.classList.add("is-busy");
  const stages = [
    { label: t("progress.queue"), value: 12 },
    { label: t("progress.context"), value: 32 },
    { label: t("progress.validation"), value: 62 },
    { label: t("progress.insight"), value: 86 },
    { label: t("progress.completed"), value: 100 }
  ];
  const selectedPersonas = project.selectedPersonaIds.map(getPersonaById).filter(Boolean);
  const aiValidation = requestLocalAi("persona-validation", {
    lang: currentLang(),
    project: getProjectAiPayload(project),
    personas: selectedPersonas.map((persona) => getPersonaAiPayload(persona, project))
  });

  updateProgress(stages[0]);
  await delay(420);
  updateProgress(stages[1]);
  await delay(420);
  updateProgress(stages[2]);
  await delay(420);
  updateProgress(stages[3]);

  const feedback = normalizeValidationFeedback(await aiValidation, project) ||
    project.selectedPersonaIds.map((id, index) => generateFeedback(getPersonaById(id), project, index));
  const run = {
    id: `run-${Date.now()}`,
    status: "completed",
    createdAt: new Date().toISOString(),
    feedback
  };
  updateProgress(stages[4]);
  project.validationRuns.unshift(run);
  project.insights.unshift(...extractInsights(project, run));
  project.updatedAt = new Date().toISOString();
  saveState();
  setButtonBusy(els.runValidation, false);
  document.body.classList.remove("is-busy");
  render();
  showToast(t("toast.validationSaved"));
}

function updateProgress(stage) {
  if (!stage) return;
  els.progressStage.textContent = stage.label;
  els.progressValue.textContent = `${stage.value}%`;
  els.progressBar.style.width = `${stage.value}%`;
  const track = els.progressBar.closest(".progress-track");
  track.setAttribute("aria-valuenow", String(stage.value));
}

function generateFeedback(persona, project, index) {
  const completeness = estimateProjectCompleteness(project);
  const personaBias = hashString(`${persona.id}-${project.id}`) % 19;
  const riskDrag = persona.risk === "low" ? -9 : persona.risk === "medium" ? -2 : 5;
  const priceDrag = project.pricing && persona.price === "high" ? -7 : 0;
  const proofBonus = project.alternative ? 6 : -4;
  const personaDetails = getPersonaDetailsForProject(persona, project);
  const detailBonus = personaDetails ? 6 : 0;
  const score = clamp(43 + Math.round(completeness / 5) + personaBias + riskDrag + priceDrag + proofBonus + detailBonus - index, 18, 94);
  const intent = score >= 78 ? "strong_yes" : score >= 64 ? "weak_yes" : score >= 48 ? "unsure" : score >= 34 ? "weak_no" : "strong_no";
  const summary = getSummaryView(project);
  const fact = summary ? summary.solution : project.solution || t("feedback.defaultFact");
  const audience = summary ? summary.audience : project.audience || t("feedback.defaultAudience");
  const alternative = summary ? summary.alternative : project.alternative || t("feedback.defaultAlternative");
  const instance = getPersonaInstance(project, persona.id);
  const displayName = getPersonaDisplayName(persona, project);
  const personaView = getPersonaLocalizedView(persona);
  return {
    id: `fb-${persona.id}-${Date.now()}-${index}`,
    personaId: persona.id,
    personaInstanceId: instance ? instance.id : "",
    personaDisplayName: displayName,
    personaBaseName: personaView.name,
    personaCanonicalName: persona.name,
    lang: currentLang(),
    score,
    intent,
    urgency: score > 70 ? "high" : score > 48 ? "medium" : "low",
    confidence: completeness > 78 ? "high" : completeness > 48 ? "medium" : "low",
    verdict: buildVerdict(persona, intent, project),
    adoptReason: buildAdoptReason(persona, fact, personaDetails),
    rejectReason: buildRejectReason(persona, alternative, personaDetails),
    unansweredQuestion: buildQuestion(persona, audience, personaDetails),
    improvement: buildImprovement(persona, personaDetails),
    competitorComparison: alternative,
    citedFact: fact
  };
}

function normalizeValidationFeedback(input, project) {
  if (!input || typeof input !== "object" || !Array.isArray(input.feedback)) return null;
  const byPersona = new Map(input.feedback.map((item) => [String(item.personaId || "").trim(), item]));
  const feedback = project.selectedPersonaIds.map((id, index) => {
    const persona = getPersonaById(id);
    if (!persona) return null;
    const fallback = generateFeedback(persona, project, index);
    const item = byPersona.get(id);
    if (!item || typeof item !== "object") return fallback;
    const score = clamp(Math.round(Number(item.score) || fallback.score), 0, 100);
    const intent = normalizeEnum(item.intent, ["strong_yes", "weak_yes", "unsure", "weak_no", "strong_no"], intentFromScore(score));
    const urgency = normalizeEnum(item.urgency, ["low", "medium", "high"], fallback.urgency);
    const confidence = normalizeEnum(item.confidence, ["low", "medium", "high"], fallback.confidence);
    return {
      ...fallback,
      source: "gemini",
      score,
      intent,
      urgency,
      confidence,
      verdict: String(item.verdict || fallback.verdict).trim(),
      adoptReason: String(item.adoptReason || fallback.adoptReason).trim(),
      rejectReason: String(item.rejectReason || fallback.rejectReason).trim(),
      unansweredQuestion: String(item.unansweredQuestion || fallback.unansweredQuestion).trim(),
      improvement: String(item.improvement || fallback.improvement).trim(),
      competitorComparison: String(item.competitorComparison || fallback.competitorComparison).trim(),
      citedFact: String(item.citedFact || fallback.citedFact).trim()
    };
  }).filter(Boolean);
  return feedback.length ? feedback : null;
}

function normalizeEnum(value, allowed, fallback) {
  const normalized = String(value || "").trim();
  return allowed.includes(normalized) ? normalized : fallback;
}

function intentFromScore(score) {
  if (score >= 78) return "strong_yes";
  if (score >= 64) return "weak_yes";
  if (score >= 48) return "unsure";
  if (score >= 34) return "weak_no";
  return "strong_no";
}

function buildVerdict(persona, intent, project = getActiveProject()) {
  return `${getPersonaDisplayName(persona, project)}: ${t(`feedback.verdict.${intent}`)}`;
}

function getPersonaDetailsForProject(persona, project) {
  if (!persona || !project || !project.personaPatches) return "";
  return String(project.personaPatches[persona.id] || "").trim();
}

function buildAdoptReason(persona, fact, personaDetails) {
  const base = t("feedback.adopt", { goal: getPersonaLocalizedField(persona, "goal"), fact: compactLine(fact) });
  if (!personaDetails) return base;
  return `${base} ${t("feedback.detailAdopt", { detail: compactLine(personaDetails) })}`;
}

function buildRejectReason(persona, alternative, personaDetails) {
  const base = t("feedback.reject", { pain: getPersonaLocalizedField(persona, "pain"), alternative: compactLine(alternative) });
  if (!personaDetails) return base;
  return `${base} ${t("feedback.detailReject", { detail: compactLine(personaDetails) })}`;
}

function buildQuestion(persona, audience, personaDetails = "") {
  if (personaDetails) return t("feedback.questionDetail", { detail: compactLine(personaDetails) });
  if (persona.risk === "low") return t("feedback.questionRisk", { audience });
  if (persona.price === "high") return t("feedback.questionPrice");
  if (persona.adoption === "early") return t("feedback.questionEarly");
  return t("feedback.questionDefault");
}

function buildImprovement(persona, personaDetails = "") {
  if (personaDetails) return t("feedback.improveDetail", { detail: compactLine(personaDetails) });
  if ((persona.tags || []).includes("privacy")) return t("feedback.improvePrivacy");
  if ((persona.tags || []).includes("conversion")) return t("feedback.improveConversion");
  if ((persona.tags || []).includes("developer")) return t("feedback.improveDeveloper");
  if ((persona.tags || []).includes("local")) return t("feedback.improveLocal");
  if ((persona.tags || []).includes("accessibility")) return t("feedback.improveAccessibility");
  return t("feedback.improveDefault");
}

function getFeedbackView(feedback, persona, project) {
  if (!persona || feedback.source === "gemini") {
    return {
      verdict: feedback.verdict || (persona ? buildVerdict(persona, feedback.intent, project) : feedback.personaId),
      adoptReason: feedback.adoptReason || "",
      rejectReason: feedback.rejectReason || "",
      unansweredQuestion: feedback.unansweredQuestion || "",
      improvement: feedback.improvement || ""
    };
  }
  const summary = getSummaryView(project);
  const fact = summary ? summary.solution : feedback.citedFact || project.solution || t("feedback.defaultFact");
  const audience = summary ? summary.audience : project.audience || t("feedback.defaultAudience");
  const alternative = summary ? summary.alternative : feedback.competitorComparison || project.alternative || t("feedback.defaultAlternative");
  const personaDetails = getPersonaDetailsForProject(persona, project);
  return {
    verdict: buildVerdict(persona, feedback.intent, project),
    adoptReason: buildAdoptReason(persona, fact, personaDetails),
    rejectReason: buildRejectReason(persona, alternative, personaDetails),
    unansweredQuestion: buildQuestion(persona, audience, personaDetails),
    improvement: buildImprovement(persona, personaDetails)
  };
}

function extractInsights(project, run) {
  const sorted = [...run.feedback].sort((a, b) => a.score - b.score);
  const lowest = sorted[0];
  const highest = sorted[sorted.length - 1];
  const lowPersona = getPersonaById(lowest.personaId);
  const highPersona = getPersonaById(highest.personaId);
  const lowName = lowPersona ? getPersonaDisplayName(lowPersona, project) : lowest.personaDisplayName || lowest.personaId;
  const highName = highPersona ? getPersonaDisplayName(highPersona, project) : highest.personaDisplayName || highest.personaId;
  return [
    {
      id: `ins-${Date.now()}-risk`,
      kind: "risk",
      projectId: project.id,
      sourceType: "validation",
      personaIds: [lowest.personaId],
      claim: t("insight.riskClaim", { name: lowName }),
      evidence: [lowest.rejectReason, lowest.unansweredQuestion],
      impact: lowest.score < 45 ? "high" : "medium",
      confidence: lowest.confidence,
      recommendedAction: lowest.improvement,
      status: "new"
    },
    {
      id: `ins-${Date.now()}-pull`,
      kind: "pull",
      projectId: project.id,
      sourceType: "validation",
      personaIds: [highest.personaId],
      claim: t("insight.pullClaim", { name: highName }),
      evidence: [highest.adoptReason],
      impact: highest.score > 72 ? "high" : "medium",
      confidence: highest.confidence,
      recommendedAction: t("insight.pullAction"),
      status: "new"
    }
  ];
}

function getInsightView(insight) {
  const project = getActiveProject();
  const persona = getPersonaById((insight.personaIds || [])[0]);
  if (insight.kind === "risk" && persona) {
    return {
      claim: t("insight.riskClaim", { name: getPersonaDisplayName(persona, project) }),
      recommendedAction: buildImprovement(persona)
    };
  }
  if (insight.kind === "pull" && persona) {
    return {
      claim: t("insight.pullClaim", { name: getPersonaDisplayName(persona, project) }),
      recommendedAction: t("insight.pullAction")
    };
  }
  if (insight.kind === "interview" && persona) {
    return {
      claim: t("insight.interviewClaim", { name: getPersonaDisplayName(persona, project) }),
      recommendedAction: insight.recommendedAction || ""
    };
  }
  return {
    claim: insight.claim || "",
    recommendedAction: insight.recommendedAction || ""
  };
}

function openPersonaDetail(id) {
  const persona = getPersonaById(id);
  if (!persona) return;
  const project = getActiveProject();
  if (ensurePersonaInstances(project, [id])) saveState();
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  const patch = project.personaPatches[id] || "";
  els.personaDialogContent.innerHTML = `
    <div class="persona-detail">
      <div>${renderAvatar(persona, displayName)}</div>
      <div>
        <p class="eyebrow">${escapeHTML(persona.id)} / ${escapeHTML(view.name)} / ${escapeHTML(persona.identityLocked === false ? t("persona.customBadge") : t("persona.lockedPreset"))}</p>
        <h2>${escapeHTML(displayName)}</h2>
        <dl class="detail-list">
          <div><dt>${escapeHTML(t("persona.ageBand"))}</dt><dd>${escapeHTML(view.age)}</dd></div>
          <div><dt>${escapeHTML(t("persona.gender"))}</dt><dd>${escapeHTML(view.gender)}</dd></div>
          <div><dt>${escapeHTML(t("persona.context"))}</dt><dd>${escapeHTML(view.context)}</dd></div>
          <div><dt>${escapeHTML(t("persona.goal"))}</dt><dd>${escapeHTML(view.goal)}</dd></div>
          <div><dt>${escapeHTML(t("persona.pain"))}</dt><dd>${escapeHTML(view.pain)}</dd></div>
          <div><dt>${escapeHTML(t("persona.decision"))}</dt><dd>${escapeHTML(view.summary)}</dd></div>
        </dl>
      </div>
    </div>
    <label>
      <span>${escapeHTML(t("persona.patch"))}</span>
      <textarea id="personaPatchInput" rows="3" placeholder="${escapeHTML(t("persona.patchPlaceholder"))}">${escapeHTML(patch)}</textarea>
    </label>
    <div class="dialog-actions">
      <button class="btn secondary" type="button" id="clonePersona" data-persona-id="${escapeHTML(id)}">${escapeHTML(t("persona.clone"))}</button>
      <button class="btn primary" type="button" id="savePersonaPatch" data-persona-id="${escapeHTML(id)}">${escapeHTML(t("persona.savePatch"))}</button>
    </div>
  `;
  els.personaDialogContent.querySelector("#savePersonaPatch").addEventListener("click", (event) => {
    const personaId = event.currentTarget.dataset.personaId;
    project.personaPatches[personaId] = els.personaDialogContent.querySelector("#personaPatchInput").value.trim();
    if (!project.personaPatchMeta) project.personaPatchMeta = {};
    project.personaPatchMeta[personaId] = {
      source: "user",
      updatedAt: new Date().toISOString()
    };
    project.updatedAt = new Date().toISOString();
    saveState();
    els.personaDialog.close();
    renderPersonas();
    renderValidation();
    renderInsightsAndMemos();
    showToast(t("toast.patchSaved"));
  });
  els.personaDialogContent.querySelector("#clonePersona").addEventListener("click", (event) => {
    const source = getPersonaById(event.currentTarget.dataset.personaId);
    if (createCustomPersonaFrom(source)) els.personaDialog.close();
  });
  showDialog(els.personaDialog);
}

function createCustomPersona() {
  const project = getActiveProject();
  if (project.selectedPersonaIds.length >= 5) {
    showToast(t("toast.limit"));
    return;
  }
  const persona = {
    id: `CP-${Date.now().toString().slice(-6)}`,
    name: els.customName.value.trim(),
    age: els.customAge.value.trim(),
    gender: els.customGender.value.trim(),
    context: els.customOccupation.value.trim(),
    summary: t("custom.summary"),
    image: "",
    goal: els.customGoal.value.trim(),
    pain: els.customPain.value.trim(),
    risk: "medium",
    price: "medium",
    adoption: "pragmatic",
    tags: ["custom"],
    identityLocked: false,
    sourcePresetId: null
  };
  project.customPersonas.push(persona);
  project.selectedPersonaIds = appendSelectedPersona(project.selectedPersonaIds, persona.id);
  ensurePersonaInstances(project, [persona.id]);
  syncRecommendedWithSelection(project, persona.id);
  saveState();
  els.customPersonaForm.reset();
  els.customDialog.close();
  renderPersonas();
  renderProjectChrome();
  showToast(t("toast.customCreated"));
}

function createCustomPersonaFrom(source) {
  if (!source) return false;
  const project = getActiveProject();
  if (project.selectedPersonaIds.length >= 5) {
    showToast(t("toast.limit"));
    return false;
  }
  const sourceView = getPersonaLocalizedView(source);
  const persona = {
    ...source,
    id: `CP-${Date.now().toString().slice(-6)}`,
    name: `${sourceView.name || source.name} ${t("custom.copySuffix")}`,
    image: "",
    identityLocked: false,
    sourcePresetId: source.id
  };
  project.customPersonas.push(persona);
  project.selectedPersonaIds = appendSelectedPersona(project.selectedPersonaIds, persona.id);
  ensurePersonaInstances(project, [persona.id]);
  syncRecommendedWithSelection(project, persona.id);
  saveState();
  renderPersonas();
  renderProjectChrome();
  showToast(t("toast.customCopy"));
  return true;
}

function openInterview(personaId) {
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  const feedback = latestRun && latestRun.feedback.find((item) => item.personaId === personaId);
  const persona = getPersonaById(personaId);
  if (!feedback || !persona) return;
  const displayName = getPersonaDisplayName(persona, project);
  currentInterview = {
    projectId: project.id,
    personaId,
    feedbackId: feedback.id,
    messages: [
      { role: "persona", content: t("interview.start", { name: displayName, question: getFeedbackView(feedback, persona, project).unansweredQuestion }) }
    ]
  };
  renderInterview(feedback, persona);
  showDialog(els.interviewDialog);
  els.interviewInput.focus();
}

function renderInterview(feedback, persona) {
  const project = getActiveProject();
  const view = getFeedbackView(feedback, persona, project);
  const displayName = getPersonaDisplayName(persona, project);
  els.interviewHeader.innerHTML = `
    <p class="eyebrow">${escapeHTML(persona.id)} ${escapeHTML(t("interview.followUp"))}</p>
    <h2>${escapeHTML(displayName)}</h2>
    <p>${escapeHTML(view.verdict)}</p>
  `;
  els.messageList.innerHTML = currentInterview.messages.map((message) => `
    <div class="message ${message.role === "user" ? "user" : "persona"}">${escapeHTML(message.content)}</div>
  `).join("");
  els.messageList.classList.toggle("is-compact", currentInterview.messages.length <= 1);
  els.messageList.scrollTop = els.messageList.scrollHeight;
}

async function sendInterviewMessage() {
  if (!currentInterview) return;
  const question = els.interviewInput.value.trim();
  if (!question) return;
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  const feedback = latestRun.feedback.find((item) => item.personaId === currentInterview.personaId);
  const persona = getPersonaById(currentInterview.personaId);
  currentInterview.messages.push({ role: "user", content: question });
  const displayName = getPersonaDisplayName(persona, project);
  const pendingMessage = { role: "persona", content: t("interview.thinking", { name: displayName }), pending: true };
  currentInterview.messages.push(pendingMessage);
  els.interviewInput.value = "";
  renderInterview(feedback, persona);
  setButtonBusy(els.sendInterview, true);
  els.interviewInput.disabled = true;
  const messages = currentInterview.messages
    .filter((message) => !message.pending)
    .map((message) => ({ role: message.role, content: message.content }));
  const aiReply = await requestLocalAi("persona-interview", {
    lang: currentLang(),
    project: getProjectAiPayload(project),
    persona: getPersonaAiPayload(persona, project),
    feedback: getFeedbackAiPayload(feedback, persona, project),
    messages
  });
  pendingMessage.content = normalizeInterviewReply(aiReply) || buildInterviewReply(question, persona, feedback, project);
  delete pendingMessage.pending;
  setButtonBusy(els.sendInterview, false);
  els.interviewInput.disabled = false;
  renderInterview(feedback, persona);
  els.interviewInput.focus();
}

function normalizeInterviewReply(input) {
  if (typeof input === "string") return input.trim();
  if (!input || typeof input !== "object") return "";
  return String(input.reply || "").trim();
}

function buildInterviewReply(question, persona, feedback, project) {
  const displayName = getPersonaDisplayName(persona, project);
  const lower = question.toLowerCase();
  const view = getFeedbackView(feedback, persona, project);
  const personaView = getPersonaLocalizedView(persona);
  const summary = getSummaryView(project);
  const fact = summary ? summary.solution : project.solution || t("feedback.defaultFact");
  if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost") || lower.includes("가격") || lower.includes("비용")) {
    return t("interview.replyPrice", { name: displayName, question: view.unansweredQuestion });
  }
  if (lower.includes("why") || lower.includes("reject") || lower.includes("왜") || lower.includes("거절")) {
    return t("interview.replyWhy", { name: displayName, goal: personaView.goal, pain: personaView.pain.toLowerCase() });
  }
  if (lower.includes("improve") || lower.includes("change") || lower.includes("개선") || lower.includes("변경")) {
    return t("interview.replyImprove", { name: displayName, improvement: view.improvement, fact: compactLine(fact) });
  }
  return t("interview.replyDefault", { name: displayName, adoptReason: view.adoptReason, rejectReason: view.rejectReason });
}

async function closeInterviewWithSummary() {
  if (!currentInterview) return;
  const project = getActiveProject();
  const persona = getPersonaById(currentInterview.personaId);
  const latestRun = getLatestRun(project);
  const feedback = latestRun.feedback.find((item) => item.personaId === currentInterview.personaId);
  const messages = currentInterview.messages.map((message) => ({ role: message.role, content: message.content }));
  setButtonBusy(els.closeInterview, true);
  setButtonBusy(els.sendInterview, true);
  els.interviewInput.disabled = true;
  showProgressToast(t("toast.interviewSummarizing"));
  try {
    const aiSummary = await requestLocalAi("interview-summary", {
      lang: currentLang(),
      project: getProjectAiPayload(project),
      persona: getPersonaAiPayload(persona, project),
      feedback: getFeedbackAiPayload(feedback, persona, project),
      messages
    });
    const summary = normalizeInterviewSummary(aiSummary, currentInterview, persona, feedback, project) ||
      buildLocalInterviewSummary(currentInterview, persona, feedback, project);
    project.interviewSummaries.unshift(summary);
    project.insights.unshift({
      id: `ins-${Date.now()}-interview`,
      kind: "interview",
      projectId: project.id,
      sourceType: "interview",
      personaIds: [persona.id],
      claim: summary.insightClaim || t("insight.interviewClaim", { name: getPersonaDisplayName(persona, project) }),
      evidence: summary.evidence || [summary.summary, summary.strongestRemainingObjection],
      impact: summary.impact || "medium",
      confidence: summary.confidence || feedback.confidence,
      recommendedAction: summary.recommendedAction || summary.recommendedNextEdit,
      status: "new"
    });
    currentInterview = null;
    saveState();
    els.interviewDialog.close();
    setStep("interview");
    showToast(t("toast.interviewSummary"));
  } finally {
    hideProgressToast();
    setButtonBusy(els.closeInterview, false);
    setButtonBusy(els.sendInterview, false);
    els.interviewInput.disabled = false;
  }
}

function buildLocalInterviewSummary(interview, persona, feedback, project) {
  const userQuestions = interview.messages.filter((message) => message.role === "user").map((message) => message.content);
  const feedbackView = getFeedbackView(feedback, persona, project);
  return {
    id: `iv-${Date.now()}`,
    personaId: interview.personaId,
    createdAt: new Date().toISOString(),
    summary: t("interview.summary", { name: getPersonaDisplayName(persona, project), topic: userQuestions[0] || feedbackView.unansweredQuestion }),
    strongestRemainingObjection: feedbackView.rejectReason,
    recommendedNextEdit: feedbackView.improvement
  };
}

function normalizeInterviewSummary(input, interview, persona, feedback, project) {
  if (!input || typeof input !== "object") return null;
  const fallback = buildLocalInterviewSummary(interview, persona, feedback, project);
  const evidence = Array.isArray(input.evidence)
    ? input.evidence.map((item) => String(item || "").trim()).filter(Boolean).slice(0, 2)
    : [];
  return {
    ...fallback,
    source: "gemini",
    summary: String(input.summary || fallback.summary).trim(),
    strongestRemainingObjection: String(input.strongestRemainingObjection || fallback.strongestRemainingObjection).trim(),
    recommendedNextEdit: String(input.recommendedNextEdit || fallback.recommendedNextEdit).trim(),
    insightClaim: String(input.insightClaim || "").trim(),
    evidence: evidence.length ? evidence : [fallback.summary, fallback.strongestRemainingObjection],
    impact: normalizeEnum(input.impact, ["low", "medium", "high"], "medium"),
    confidence: normalizeEnum(input.confidence, ["low", "medium", "high"], feedback.confidence || "medium"),
    recommendedAction: String(input.recommendedAction || input.recommendedNextEdit || fallback.recommendedNextEdit).trim()
  };
}

function saveMemo() {
  const content = els.memoInput.value.trim();
  if (!content) return;
  const project = getActiveProject();
  project.memos.unshift({
    id: `memo-${Date.now()}`,
    content,
    createdAt: new Date().toISOString()
  });
  els.memoInput.value = "";
  project.updatedAt = new Date().toISOString();
  saveState();
  renderInsightsAndMemos();
  showToast(t("toast.memoSaved"));
}

function hydratePersonaLibrary() {
  window.setTimeout(() => {
    personaLibraryReady = true;
    renderPersonas();
  }, 620);
}

function appendSelectedPersona(selectedIds, personaId) {
  const next = selectedIds.filter((id) => id !== personaId);
  if (next.length >= 5) return [...selectedIds];
  next.push(personaId);
  return next;
}

function setButtonBusy(button, busy) {
  button.disabled = busy;
  button.setAttribute("aria-busy", String(busy));
}

function showDialog(dialog) {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "open");
}

function getOpenDialog() {
  return [els.personaDialog, els.libraryDialog, els.customDialog, els.interviewDialog]
    .find((dialog) => dialog && dialog.open);
}

function showDialogToast(message, progress = false) {
  const dialog = getOpenDialog();
  if (!dialog) return;
  const body = dialog.querySelector(".dialog-body");
  if (!body) return;
  let node = body.querySelector(".dialog-toast");
  if (!node) {
    node = document.createElement("div");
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
    ? `<span>${escapeHTML(message)}</span><span class="toast-progress" aria-hidden="true"><span></span></span>`
    : escapeHTML(message);
  window.clearTimeout(showDialogToast.timer);
  if (!progress) {
    showDialogToast.timer = window.setTimeout(() => node.remove(), 2600);
  }
}

function hideDialogToast(progressOnly = false) {
  document.querySelectorAll(".dialog-toast").forEach((node) => {
    if (!progressOnly || node.classList.contains("is-progress")) node.remove();
  });
}

function showToast(message) {
  els.toast.classList.remove("is-progress");
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showDialogToast(message);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 2600);
}

function showProgressToast(message) {
  window.clearTimeout(showToast.timer);
  els.toast.classList.add("is-visible", "is-progress");
  els.toast.innerHTML = `
    <span>${escapeHTML(message)}</span>
    <span class="toast-progress" aria-hidden="true"><span></span></span>
  `;
  showDialogToast(message, true);
}

function hideProgressToast() {
  if (!els.toast.classList.contains("is-progress")) return;
  els.toast.classList.remove("is-progress", "is-visible");
  els.toast.textContent = "";
  hideDialogToast(true);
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
  showToast(t("toast.exported"));
}

function resetState() {
  const confirmed = window.confirm(t("confirm.reset"));
  if (!confirmed) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  saveState();
  render();
  showToast(t("toast.reset"));
}

function estimateProjectCompleteness(project) {
  const fields = [project.name, project.audience, project.problem, project.solution, project.pricing, project.alternative];
  const filled = fields.filter((value) => value && value.trim().length > 0).length;
  const lengthScore = Math.min(30, Math.round(((project.problem || "").length + (project.solution || "").length) / 18));
  return clamp(10 + filled * 10 + lengthScore, 0, 92);
}

function getProjectSignal(project) {
  const latestRun = getLatestRun(project);
  return latestRun ? averageSignal(latestRun) : estimateProjectCompleteness(project);
}

function averageSignal(run) {
  if (!run || !run.feedback || !run.feedback.length) return 0;
  return Math.round(run.feedback.reduce((sum, item) => sum + item.score, 0) / run.feedback.length);
}

function getLatestRun(project) {
  return project.validationRuns && project.validationRuns[0];
}

function renderAvatar(persona, alt) {
  if (persona && persona.image) {
    return `<img src="${ASSET_BASE}${escapeHTML(persona.image)}" alt="${escapeHTML(alt)}" />`;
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

function toggleMotion() {
  signalAnimation.enabled = !signalAnimation.enabled;
  document.body.classList.toggle("motion-off", !signalAnimation.enabled);
  state.preferences = state.preferences || {};
  state.preferences.motion = signalAnimation.enabled;
  saveState();
  if (signalAnimation.enabled) animateCanvas();
  showToast(signalAnimation.enabled ? t("toast.motionOn") : t("toast.motionOff"));
}

function setupCanvas() {
  if (state.preferences && state.preferences.motion === false) {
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
