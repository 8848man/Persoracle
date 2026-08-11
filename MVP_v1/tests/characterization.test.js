const assert = require("assert");
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFileSync, spawn } = require("child_process");
const vm = require("vm");

const MVP_ROOT = path.resolve(__dirname, "..");
const APP_PATH = path.join(MVP_ROOT, "app.js");
const RUNTIME_PATH = path.join(MVP_ROOT, "src", "app", "runtime.js");
const SHARED_CONSTANTS_PATH = path.join(MVP_ROOT, "src", "shared", "constants", "app-constants.js");
const EVENT_CATALOG_PATH = path.join(MVP_ROOT, "src", "shared", "constants", "event-catalog.js");
const SHARED_I18N_PATH = path.join(MVP_ROOT, "src", "shared", "i18n", "messages.js");
const STATIC_TRANSLATIONS_PATH = path.join(MVP_ROOT, "src", "shared", "i18n", "static-translations.js");
const RUNTIME_UTILS_PATH = path.join(MVP_ROOT, "src", "shared", "utils", "runtime-utils.js");
const FIREBASE_CLIENT_PATH = path.join(MVP_ROOT, "src", "shared", "services", "firebase-client.js");
const EVENT_LOGGER_PATH = path.join(MVP_ROOT, "src", "shared", "services", "event-logger.js");
const CREDIT_REQUEST_SERVICE_PATH = path.join(MVP_ROOT, "src", "shared", "services", "credit-request-service.js");
const API_CLIENT_PATH = path.join(MVP_ROOT, "src", "shared", "services", "api-client.js");
const SHARED_STATE_PATH = path.join(MVP_ROOT, "src", "shared", "state", "app-store.js");
const UI_STATE_PATH = path.join(MVP_ROOT, "src", "shared", "state", "ui-store.js");
const AVATAR_COMPONENT_PATH = path.join(MVP_ROOT, "src", "shared", "components", "avatar.js");
const OVERLAY_UI_PATH = path.join(MVP_ROOT, "src", "shared", "components", "overlay-ui.js");
const PROJECT_STATE_PATH = path.join(MVP_ROOT, "src", "features", "project", "state", "project-store.js");
const PROJECT_CARD_COMPONENT_PATH = path.join(MVP_ROOT, "src", "features", "project", "components", "project-card.js");
const WORKSPACE_PAGE_PATH = path.join(MVP_ROOT, "src", "features", "project", "pages", "workspace-page.js");
const PROJECT_BRIEF_SERVICE_PATH = path.join(MVP_ROOT, "src", "features", "project", "services", "project-brief-service.js");
const PROJECT_WORKFLOW_PATH = path.join(MVP_ROOT, "src", "features", "project", "services", "project-workflow.js");
const PERSONA_STATE_PATH = path.join(MVP_ROOT, "src", "features", "personas", "state", "persona-state.js");
const PERSONAS_PAGE_PATH = path.join(MVP_ROOT, "src", "features", "personas", "pages", "personas-page.js");
const PERSONA_CARD_COMPONENT_PATH = path.join(MVP_ROOT, "src", "features", "personas", "components", "persona-card.js");
const PERSONA_DETAIL_MODAL_COMPONENT_PATH = path.join(MVP_ROOT, "src", "features", "personas", "components", "persona-detail-modal.js");
const PERSONA_RECOMMENDATION_SERVICE_PATH = path.join(MVP_ROOT, "src", "features", "personas", "services", "persona-recommendation-service.js");
const PERSONA_DETAIL_SERVICE_PATH = path.join(MVP_ROOT, "src", "features", "personas", "services", "persona-detail-service.js");
const PERSONA_WORKFLOW_PATH = path.join(MVP_ROOT, "src", "features", "personas", "services", "persona-workflow.js");
const RESULTS_PAGE_PATH = path.join(MVP_ROOT, "src", "features", "results", "pages", "results-page.js");
const PROGRESS_PANEL_COMPONENT_PATH = path.join(MVP_ROOT, "src", "features", "results", "components", "progress-panel.js");
const FEEDBACK_CARD_COMPONENT_PATH = path.join(MVP_ROOT, "src", "features", "results", "components", "feedback-card.js");
const FEEDBACK_SERVICE_PATH = path.join(MVP_ROOT, "src", "features", "results", "services", "feedback-service.js");
const RESULT_INSIGHT_SERVICE_PATH = path.join(MVP_ROOT, "src", "features", "results", "services", "result-insight-service.js");
const RESULTS_WORKFLOW_PATH = path.join(MVP_ROOT, "src", "features", "results", "services", "results-workflow.js");
const INTERVIEW_PAGE_PATH = path.join(MVP_ROOT, "src", "features", "interview", "pages", "interview-page.js");
const INTERVIEW_SERVICE_PATH = path.join(MVP_ROOT, "src", "features", "interview", "services", "interview-service.js");
const INTERVIEW_WORKFLOW_PATH = path.join(MVP_ROOT, "src", "features", "interview", "services", "interview-workflow.js");
const SUMMARY_PAGE_PATH = path.join(MVP_ROOT, "src", "features", "summary", "pages", "summary-page.js");
const SUMMARY_CARD_COMPONENT_PATH = path.join(MVP_ROOT, "src", "features", "summary", "components", "summary-card.js");
const SUMMARY_SERVICE_PATH = path.join(MVP_ROOT, "src", "features", "summary", "services", "summary-service.js");
const SUMMARY_WORKFLOW_PATH = path.join(MVP_ROOT, "src", "features", "summary", "services", "summary-workflow.js");
const APP_ROUTER_PATH = path.join(MVP_ROOT, "src", "app", "router.js");
const PUBLIC_BUILD_SCRIPT_PATH = path.join(MVP_ROOT, "scripts", "build-public.js");
const PACKAGE_JSON_PATH = path.join(MVP_ROOT, "package.json");
const SERVER_PATH = path.join(MVP_ROOT, "server.js");
const SERVER_CONTEXT_PATH = path.join(MVP_ROOT, "server", "app", "create-server-context.js");
const REQUEST_HANDLER_PATH = path.join(MVP_ROOT, "server", "app", "create-request-handler.js");
const VERCEL_HANDLER_PATH = path.join(MVP_ROOT, "server", "app", "create-vercel-handler.js");
const CREDIT_CONTROLLER_PATH = path.join(MVP_ROOT, "server", "controllers", "credit-controller.js");
const CREDIT_BUCKET_RESOLVER_PATH = path.join(MVP_ROOT, "server", "services", "credit-bucket-resolver.js");
const CREDIT_COOKIE_STORE_PATH = path.join(MVP_ROOT, "server", "services", "credit-cookie-store.js");
const CREDIT_SESSION_SERVICE_PATH = path.join(MVP_ROOT, "server", "services", "credit-session-service.js");
const CREDIT_SERVICE_PATH = path.join(MVP_ROOT, "server", "services", "credit-service.js");
const COOKIE_UTILS_PATH = path.join(MVP_ROOT, "server", "utils", "cookies.js");
const VERCEL_API_INDEX_PATH = path.join(MVP_ROOT, "api", "index.js");
const VERCEL_CONFIG_PATH = path.join(MVP_ROOT, "vercel.json");
const VERCEL_IGNORE_PATH = path.join(MVP_ROOT, ".vercelignore");

class ClassList {
  constructor() {
    this.values = new Set();
  }

  add(...items) {
    items.forEach((item) => this.values.add(item));
  }

  remove(...items) {
    items.forEach((item) => this.values.delete(item));
  }

  toggle(item, force) {
    if (force) this.values.add(item);
    else this.values.delete(item);
  }

  contains(item) {
    return this.values.has(item);
  }
}

class FakeNode {
  constructor() {
    this.classList = new ClassList();
    this.innerHTML = "";
    this.textContent = "";
    this.disabled = false;
    this.attrs = {};
    this.value = "";
    this.style = {};
    this.closestNode = null;
  }

  setAttribute(key, value) {
    this.attrs[key] = value;
  }

  addEventListener() {}

  querySelector() {
    return null;
  }

  closest() {
    return this.closestNode;
  }
}

function syntaxCheck(filePath) {
  execFileSync(process.execPath, ["--check", filePath], { stdio: "pipe" });
}

function loadFreshModule(modulePath) {
  delete require.cache[require.resolve(modulePath)];
  return require(modulePath);
}

async function exerciseAppCharacterization() {
  const runtimeCode = fs.readFileSync(RUNTIME_PATH, "utf8");
  const sharedConstantsCode = fs.readFileSync(SHARED_CONSTANTS_PATH, "utf8");
  const sharedI18nCode = fs.readFileSync(SHARED_I18N_PATH, "utf8");
  const staticTranslationsCode = fs.readFileSync(STATIC_TRANSLATIONS_PATH, "utf8");
  const runtimeUtilsCode = fs.readFileSync(RUNTIME_UTILS_PATH, "utf8");
  const creditRequestServiceCode = fs.readFileSync(CREDIT_REQUEST_SERVICE_PATH, "utf8");
  const apiClientCode = fs.readFileSync(API_CLIENT_PATH, "utf8");
  const sharedStateCode = fs.readFileSync(SHARED_STATE_PATH, "utf8");
  const uiStateCode = fs.readFileSync(UI_STATE_PATH, "utf8");
  const avatarComponentCode = fs.readFileSync(AVATAR_COMPONENT_PATH, "utf8");
  const overlayUiCode = fs.readFileSync(OVERLAY_UI_PATH, "utf8");
  const projectStateCode = fs.readFileSync(PROJECT_STATE_PATH, "utf8");
  const projectCardComponentCode = fs.readFileSync(PROJECT_CARD_COMPONENT_PATH, "utf8");
  const workspacePageCode = fs.readFileSync(WORKSPACE_PAGE_PATH, "utf8");
  const projectBriefServiceCode = fs.readFileSync(PROJECT_BRIEF_SERVICE_PATH, "utf8");
  const projectWorkflowCode = fs.readFileSync(PROJECT_WORKFLOW_PATH, "utf8");
  const personaStateCode = fs.readFileSync(PERSONA_STATE_PATH, "utf8");
  const personasPageCode = fs.readFileSync(PERSONAS_PAGE_PATH, "utf8");
  const personaCardComponentCode = fs.readFileSync(PERSONA_CARD_COMPONENT_PATH, "utf8");
  const personaDetailModalComponentCode = fs.readFileSync(PERSONA_DETAIL_MODAL_COMPONENT_PATH, "utf8");
  const personaRecommendationServiceCode = fs.readFileSync(PERSONA_RECOMMENDATION_SERVICE_PATH, "utf8");
  const personaDetailServiceCode = fs.readFileSync(PERSONA_DETAIL_SERVICE_PATH, "utf8");
  const personaWorkflowCode = fs.readFileSync(PERSONA_WORKFLOW_PATH, "utf8");
  const resultsPageCode = fs.readFileSync(RESULTS_PAGE_PATH, "utf8");
  const progressPanelComponentCode = fs.readFileSync(PROGRESS_PANEL_COMPONENT_PATH, "utf8");
  const feedbackCardComponentCode = fs.readFileSync(FEEDBACK_CARD_COMPONENT_PATH, "utf8");
  const feedbackServiceCode = fs.readFileSync(FEEDBACK_SERVICE_PATH, "utf8");
  const resultInsightServiceCode = fs.readFileSync(RESULT_INSIGHT_SERVICE_PATH, "utf8");
  const resultsWorkflowCode = fs.readFileSync(RESULTS_WORKFLOW_PATH, "utf8");
  const interviewPageCode = fs.readFileSync(INTERVIEW_PAGE_PATH, "utf8");
  const interviewServiceCode = fs.readFileSync(INTERVIEW_SERVICE_PATH, "utf8");
  const interviewWorkflowCode = fs.readFileSync(INTERVIEW_WORKFLOW_PATH, "utf8");
  const summaryPageCode = fs.readFileSync(SUMMARY_PAGE_PATH, "utf8");
  const summaryCardComponentCode = fs.readFileSync(SUMMARY_CARD_COMPONENT_PATH, "utf8");
  const summaryServiceCode = fs.readFileSync(SUMMARY_SERVICE_PATH, "utf8");
  const summaryWorkflowCode = fs.readFileSync(SUMMARY_WORKFLOW_PATH, "utf8");
  const appRouterCode = fs.readFileSync(APP_ROUTER_PATH, "utf8");
  const storage = new Map();
  const context = {
    console,
    AbortController,
    navigator: { language: "ko-KR" },
    localStorage: {
      getItem: (key) => (storage.has(key) ? storage.get(key) : null),
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: (key) => storage.delete(key)
    },
    document: {
      addEventListener: () => {},
      getElementById: () => null,
      createElement: () => new FakeNode(),
      querySelectorAll: () => [],
      body: { classList: new ClassList() }
    },
    window: {
      matchMedia: () => ({ matches: false }),
      setTimeout,
      clearTimeout,
      crypto: { randomUUID: () => "test-credit-bucket-id" },
      location: {
        protocol: "http:",
        hostname: "127.0.0.1",
        origin: "http://127.0.0.1"
      }
    },
    setTimeout,
    clearTimeout,
    fetch: async () => ({ ok: false }),
    assert,
    FakeNode
  };
  context.window.window = context.window;
  context.window.document = context.document;
  context.window.navigator = context.navigator;
  context.window.fetch = context.fetch;
  context.window.AbortController = AbortController;

  vm.createContext(context);
const testScript = `
${sharedConstantsCode}
${sharedI18nCode}
${staticTranslationsCode}
${runtimeUtilsCode}
${creditRequestServiceCode}
${apiClientCode}
${sharedStateCode}
${uiStateCode}
${avatarComponentCode}
${overlayUiCode}
${projectStateCode}
${projectCardComponentCode}
${workspacePageCode}
${projectBriefServiceCode}
${projectWorkflowCode}
${personaStateCode}
${personasPageCode}
${personaCardComponentCode}
${personaDetailModalComponentCode}
${personaRecommendationServiceCode}
${personaDetailServiceCode}
${personaWorkflowCode}
${resultsPageCode}
${progressPanelComponentCode}
${feedbackCardComponentCode}
${feedbackServiceCode}
${resultInsightServiceCode}
${resultsWorkflowCode}
${interviewPageCode}
${interviewServiceCode}
${interviewWorkflowCode}
${summaryPageCode}
${summaryCardComponentCode}
${summaryServiceCode}
${summaryWorkflowCode}
${appRouterCode}
${runtimeCode}
(async () => {
  activeLanguage = "ko";
  state.preferences.lang = "ko";

  els.summaryCard = new FakeNode();
  els.toast = new FakeNode();
  els.personaDialog = { open: false };
  els.libraryDialog = { open: false };
  els.customDialog = { open: false };
  els.interviewDialog = { open: false };
  els.projectList = new FakeNode();
  els.activeProjectName = new FakeNode();
  els.workspaceSelected = new FakeNode();
  els.workspaceSignal = new FakeNode();
  els.projectShellTitle = new FakeNode();
  els.projectSignal = new FakeNode();
  els.projectSelected = new FakeNode();
  els.projectInsightCount = new FakeNode();
  els.selectionStrip = new FakeNode();
  els.recommendedPersonaGrid = new FakeNode();
  els.libraryGrid = new FakeNode();
  els.librarySearch = new FakeNode();
  els.resultGrid = new FakeNode();
  els.metricStack = new FakeNode();
  els.insightList = new FakeNode();
  els.memoList = new FakeNode();
  els.interviewHeader = new FakeNode();
  els.messageList = new FakeNode();

  renderInputMode = () => {};

  const blank = createProject();
  assert.strictEqual(blank.inputMode, "narrative", "new projects default to narrative input mode");
  blank.name = t("project.untitled");
  blank.audience = "";
  blank.problem = "";
  blank.solution = "";
  blank.pricing = "";
  blank.alternative = "";
  blank.narrative = "";
  blank.summary = null;
  state.projects = [blank];
  state.activeProjectId = blank.id;

  renderSummary();
  assert.strictEqual(els.summaryCard.classList.contains("is-empty"), true, "empty summary keeps an explicit empty state");
  assert.strictEqual(els.summaryCard.innerHTML.includes(t("summary.generateCta")), true, "empty summary shows a generate CTA");
  assert.strictEqual(els.summaryCard.innerHTML.includes("skeleton-block"), false, "empty summary is not rendered as a skeleton");
  assert.strictEqual(Boolean(canGenerateSummary(blank)), false, "blank project cannot generate a summary");
  const emptySummaryPage = summaryPage.renderSummaryPage(blank, false);
  assert.strictEqual(emptySummaryPage.state, "empty", "summary page rendering preserves the empty state");
  assert.strictEqual(emptySummaryPage.html.includes(t("summary.generateCta")), true, "summary page rendering preserves the generate CTA");

  await runSummaryGeneration();
  assert.strictEqual(blank.summary, null, "blocked summary generation does not mutate summary");
  assert.strictEqual(els.toast.textContent, t("toast.summaryUnavailable"), "blank summary generation explains missing input");

  blank.problem = "Users cannot find suitable spaces.";
  blank.solution = "A marketplace for short-term space rental.";
  assert.strictEqual(canGenerateSummary(blank), true, "problem and solution are enough for summary generation");
  const workspaceProject = createProject();
  workspaceProject.name = "Signal Lab";
  workspaceProject.problem = "Slow validation";
  workspaceProject.selectedPersonaIds = ["PP-001", "PP-002"];
  workspaceProject.insights = [{ id: "ins-1" }];
  const projectCardHtml = renderProjectCard(workspaceProject, workspaceProject.id);
  assert.strictEqual(projectCardHtml.includes("project-card"), true, "project card rendering keeps the project card class");
  assert.strictEqual(projectCardHtml.includes('data-open-project="'), true, "project card rendering keeps the open-project action");
  assert.strictEqual(projectCardHtml.includes('data-delete-project="'), true, "project card rendering exposes the delete-project action");
  const workspaceView = projectWorkspacePage.renderWorkspacePage([workspaceProject], workspaceProject.id, workspaceProject);
  assert.strictEqual(workspaceView.projectListHtml.includes("project-card"), true, "workspace page rendering keeps project cards");
  assert.strictEqual(workspaceView.activeProjectName, "Signal Lab", "workspace page rendering preserves the active project title");
  const emptyWorkspaceView = projectWorkspacePage.renderWorkspacePage([], "", createProject());
  assert.strictEqual(emptyWorkspaceView.projectListHtml.includes("empty-project-state"), true, "workspace page rendering exposes the empty workspace state");
  assert.strictEqual(emptyWorkspaceView.workspaceSignal, "0", "workspace empty state resets the workspace signal metric");
  const projectChrome = projectWorkspacePage.renderProjectChrome(workspaceProject);
  assert.strictEqual(projectChrome.title, "Signal Lab", "project chrome rendering preserves the project title");
  assert.strictEqual(projectChrome.selected, "2", "project chrome rendering preserves selected persona counts");
  state.projects = [workspaceProject];
  state.activeProjectId = workspaceProject.id;
  renderWorkspace();
  renderProjectChrome();
  assert.strictEqual(els.projectList.innerHTML.includes("project-card"), true, "workspace DOM rendering still mounts project cards");
  assert.strictEqual(els.activeProjectName.textContent, "Signal Lab", "workspace DOM rendering still exposes the active project title");
  assert.strictEqual(els.projectSelected.textContent, "2", "project chrome DOM rendering still exposes selected persona counts");
  const limitedState = {
    activeProjectId: "",
    projects: [createProject({ name: "One" }), createProject({ name: "Two" }), createProject({ name: "Three" })],
    ui: { view: "workspace", step: "define" }
  };
  assert.strictEqual(projectStore.getProjectLimit(), 3, "project creation limit stays capped at three local projects");
  assert.strictEqual(projectStore.canCreateProject(limitedState), false, "project creation is blocked once the local cap is reached");
  assert.strictEqual(projectStore.createAndOpenProject(limitedState), null, "project store blocks creating a fourth local project");
  assert.strictEqual(limitedState.projects.length, 3, "project creation limit does not mutate the stored project list");
  const deletableState = {
    activeProjectId: limitedState.projects[1].id,
    projects: limitedState.projects.map((project) => ({ ...project })),
    ui: { view: "project", step: "results" }
  };
  const deletedInactiveProject = projectStore.deleteProject(deletableState, deletableState.projects[0].id);
  assert.strictEqual(Boolean(deletedInactiveProject), true, "project deletion returns the removed project");
  assert.strictEqual(deletableState.projects.length, 2, "project deletion removes the project from the local workspace list");
  assert.strictEqual(deletableState.activeProjectId, limitedState.projects[1].id, "project deletion preserves the active project when removing a different card");
  assert.strictEqual(deletableState.ui.view, "workspace", "project deletion returns the user to the workspace view");
  const singleProjectState = {
    activeProjectId: workspaceProject.id,
    projects: [{ ...workspaceProject }],
    ui: { view: "project", step: "define" }
  };
  projectStore.deleteProject(singleProjectState, workspaceProject.id);
  assert.strictEqual(singleProjectState.projects.length, 0, "project deletion can remove the final local project");
  assert.strictEqual(singleProjectState.activeProjectId, "", "project deletion clears the active project id when the final project is removed");
  handleAiRequestError({ code: "insufficient_credits", credits: { remaining: 0, dailyRefillTarget: 50 } });
  assert.strictEqual(
    els.toast.textContent,
    t("toast.creditLimitReached", { remaining: 0, refill: 50 }),
    "credit exhaustion surfaces through the localized toast contract"
  );
  let capturedCreditHeaders = null;
  const verifyingClient = window.createPersoracleApiClient({
    fetch: async (_path, options = {}) => {
      capturedCreditHeaders = options.headers;
      return {
        ok: true,
        json: async () => ({
          result: {
            bucketId: "browser-abc123def456",
            remaining: 88,
            dailyRefillTarget: 50,
            headerName: "x-persoracle-user-id",
            costs: { projectSync: 1 }
          }
        })
      };
    },
    location: { protocol: "https:", hostname: "persoracle-mvp-v1.vercel.app" },
    storage: localStorage,
    crypto: { randomUUID: () => "abc123def456" },
    bucketStorageKey: "test.credit.bucket",
    setTimeout,
    clearTimeout
  });
  assert.strictEqual(verifyingClient.canUseLocalAiServer(), true, "API client keeps hosted same-origin API access enabled");
  assert.strictEqual(verifyingClient.getCreditBucketId(), "browser-abc123def456", "API client creates a stable browser bucket id");
  assert.strictEqual(verifyingClient.getCreditBucketId(), "browser-abc123def456", "API client reuses the stored browser bucket id");
  const creditSnapshot = await verifyingClient.getCreditStatus();
  assert.strictEqual(capturedCreditHeaders["x-persoracle-user-id"], "browser-abc123def456", "credit status requests carry the resolved bucket header");
  assert.strictEqual(creditSnapshot.remaining, 88, "credit status requests preserve the response payload");
  const fileClient = window.createPersoracleApiClient({
    fetch: async () => ({ ok: true, json: async () => ({ result: { remaining: 1 } }) }),
    location: { protocol: "file:", hostname: "" },
    storage: localStorage,
    crypto: { randomUUID: () => "unused" },
    setTimeout,
    clearTimeout
  });
  assert.strictEqual(fileClient.canUseLocalAiServer(), false, "API client keeps browser-file execution disconnected from server APIs");
  state.projects = [blank];
  state.activeProjectId = blank.id;
  assert.strictEqual(countFilledBriefFields(blank), 2, "filled brief fields are counted consistently");
  assert.deepStrictEqual(
    getMissingBriefFields(blank),
    [t("define.targetAudience"), t("define.pricing"), t("define.alternative")],
    "missing brief field labels stay localized"
  );
  assert.strictEqual(
    buildNarrativeFromStructured(blank),
    t("define.problem") + ": " + blank.problem + "\\n" + t("define.solution") + ": " + blank.solution,
    "structured brief still serializes into the same narrative form"
  );
  assert.deepStrictEqual(
    normalizeSyncedFields({
      audience: " Teams ",
      solution: " Shared booking board "
    }),
    {
      audience: "Teams",
      problem: "",
      solution: "Shared booking board",
      pricing: "",
      alternative: ""
    },
    "project brief normalization keeps the same trimmed field contract"
  );
  assert.strictEqual(hasSyncedField({ audience: "", problem: "", solution: "x" }), true, "project brief field detection still reports populated sync results");
  assert.deepStrictEqual(
    await projectBriefService.requestProjectSync("Target: teams\\nProblem: scattered booking\\nSolution: shared board", { localOnly: true }),
    {
      audience: "teams",
      problem: "scattered booking",
      solution: "shared board",
      pricing: "",
      alternative: ""
    },
    "project brief sync service keeps the same local narrative extraction fallback"
  );
  assert.deepStrictEqual(
    await projectBriefService.requestProjectSync("\\uB300\\uC0C1\\uFF1A \\uD300 \\uB9AC\\uB4DC\\n\\uBB38\\uC81C\\uFF1A \\uC608\\uC57D\\uC774 \\uD769\\uC5B4\\uC9D0\\n\\uC194\\uB8E8\\uC158\\uFF1A \\uACF5\\uC720 \\uBCF4\\uB4DC", { localOnly: true }),
    {
      audience: "\\uD300 \\uB9AC\\uB4DC",
      problem: "\\uC608\\uC57D\\uC774 \\uD769\\uC5B4\\uC9D0",
      solution: "\\uACF5\\uC720 \\uBCF4\\uB4DC",
      pricing: "",
      alternative: ""
    },
    "project brief sync service keeps the same CJK label extraction fallback"
  );
  assert.deepStrictEqual(
    getProjectSummaryPayload(blank),
    {
      name: blank.name,
      audience: blank.audience,
      problem: blank.problem,
      solution: blank.solution,
      pricing: blank.pricing,
      alternative: blank.alternative
    },
    "summary payload keeps the same transport shape"
  );

  const normalizedSummary = normalizeGeneratedSummary({
    oneLine: "One-line summary",
    unknowns: ["First gap"]
  }, blank);
  assert.strictEqual(normalizedSummary.oneLine, "One-line summary", "generated summary keeps provider content");
  assert.strictEqual(normalizedSummary.unknowns.length, 3, "generated summary pads unknowns to three items");
  assert.strictEqual(normalizedSummary.lang, "ko", "generated summary keeps the active language");

  blank.summary = {
    lang: "en",
    oneLine: "English summary",
    audience: "Busy teams",
    problem: "Scheduling chaos",
    solution: "Shared booking board",
    pricing: "Subscription",
    alternative: "Manual coordination",
    valueProof: "Fast setup",
    unknowns: ["Why now?", "Who pays?", "What churns?"],
    generatedAt: new Date().toISOString()
  };
  const localizedFallback = getSummaryView(blank);
  assert.notStrictEqual(localizedFallback.oneLine, "English summary", "summary view rebuilds when language differs");
  blank.summary = null;
  const requestedSummary = await summaryService.requestProjectSummary(blank);
  const fallbackSummary = buildProjectSummary(blank);
  assert.strictEqual(requestedSummary.oneLine, fallbackSummary.oneLine, "summary service request fallback keeps the same one-line summary when AI is unavailable");
  assert.strictEqual(requestedSummary.solution, fallbackSummary.solution, "summary service request fallback keeps the same solution summary when AI is unavailable");

  const recommendationProject = createProject();
  recommendationProject.selectedPersonaIds = ["PP-001", "PP-001", "PP-002", "missing-id"];
  recommendationProject.recommendedPersonaIds = ["PP-003", "PP-002", "PP-004", "PP-005", "PP-006", "missing-id"];
  syncRecommendedWithSelection(recommendationProject, "PP-002");
  assert.deepStrictEqual(
    recommendationProject.selectedPersonaIds,
    ["PP-001", "PP-002"],
    "persona selection normalization keeps only unique valid ids"
  );
  assert.strictEqual(recommendationProject.recommendedPersonaIds[0], "PP-002", "focused persona stays first in the recommended strip");
  assert.strictEqual(recommendationProject.recommendedPersonaIds.length, 5, "recommended persona strip stays capped at five");
  const normalizedRecommendationIds = normalizeRecommendedPersonaIds(
    { personaIds: ["PP-001", "PP-001", "invalid", "PP-003"] },
    ["PP-002", "PP-004", "PP-005"],
    recommendationProject,
    0
  );
  assert.strictEqual(normalizedRecommendationIds.includes("PP-001"), true, "AI persona recommendations keep valid unique IDs");
  assert.strictEqual(normalizedRecommendationIds.includes("PP-002"), true, "AI persona recommendations backfill missing slots from fallback IDs");
  const requestedRecommendation = await personaRecommendationService.requestPersonaRecommendations(recommendationProject, 0);
  const expectedRequestedRecommendationIds = normalizeRecommendedPersonaIds(
    null,
    getLocalRecommendedPersonaIds(recommendationProject, 0),
    recommendationProject,
    0
  );
  assert.deepStrictEqual(
    requestedRecommendation.ids,
    expectedRequestedRecommendationIds,
    "persona recommendation service request fallback keeps the same normalized fallback recommendation contract when AI is unavailable"
  );
  assert.strictEqual(requestedRecommendation.aiResult, null, "persona recommendation service request keeps a null AI result when the local API is unavailable");
  const detailProject = createProject({ id: "detail-project" });
  detailProject.selectedPersonaIds = ["PP-020"];
  applyRecommendedPersonaDetails(detailProject, ["PP-020"], null);
  assert.strictEqual(typeof detailProject.personaPatches["PP-020"], "string", "persona detail service still generates a deterministic local detail patch");
  assert.strictEqual(detailProject.personaPatchMeta["PP-020"].source, "local_auto", "persona detail service still records local auto patch metadata");
  const personaCardHtml = renderPersonaCard(getPersonaById("PP-020", blank), "recommended");
  assert.strictEqual(personaCardHtml.includes("persona-card"), true, "persona card rendering keeps the persona card class");
  assert.strictEqual(personaCardHtml.includes('data-action="toggle"'), true, "persona card rendering keeps the toggle action button");
  const statePersona = getPersonaById("PP-020", blank);
  const stateProject = createProject();
  stateProject.selectedPersonaIds = [statePersona.id];
  const personaStateChanged = personaState.ensurePersonaInstances(stateProject, stateProject.selectedPersonaIds);
  assert.strictEqual(personaStateChanged, true, "persona state still creates missing persona instances");
  assert.strictEqual(Boolean(personaState.getPersonaInstance(stateProject, statePersona.id)), true, "persona state still exposes stored persona instances");
  assert.strictEqual(typeof personaState.getPersonaDisplayName(statePersona, stateProject), "string", "persona state still resolves display names");
  assert.strictEqual(typeof personaState.getPersonaLocalizedView(statePersona).summary, "string", "persona state still resolves localized views");
  const personasPageSelection = personasPage.renderSelectionStrip(recommendationProject);
  assert.strictEqual(personasPageSelection.includes('data-remove-persona="PP-001"'), true, "personas page rendering preserves selected persona chips");
  const personasPageRecommended = personasPage.renderRecommendedGrid(
    recommendationProject.recommendedPersonaIds.map((id) => getPersonaById(id, recommendationProject)).filter(Boolean).slice(0, 3)
  );
  assert.strictEqual(personasPageRecommended.includes("persona-card"), true, "personas page rendering preserves recommended persona cards");
  assert.strictEqual(personasPageRecommended.includes(t("persona.recommendedBadge")), true, "personas page rendering preserves recommended badges");
  const personasPageLibrary = personasPage.renderLibraryGrid([getPersonaById("PP-020", recommendationProject)]);
  assert.strictEqual(personasPageLibrary.includes("persona-card"), true, "personas page rendering preserves library persona cards");
  els.librarySearch.value = "creator";
  personaLibraryReady = true;
  state.projects = [recommendationProject];
  state.activeProjectId = recommendationProject.id;
  renderPersonas();
  assert.strictEqual(els.selectionStrip.innerHTML.includes('data-remove-persona="PP-001"'), true, "persona DOM rendering still mounts selected persona chips");
  assert.strictEqual(els.recommendedPersonaGrid.innerHTML.includes("persona-card"), true, "persona DOM rendering still mounts recommended persona cards");
  assert.strictEqual(els.libraryGrid.innerHTML.includes("persona-card"), true, "persona DOM rendering still mounts filtered library persona cards");
  state.projects = [blank];
  state.activeProjectId = blank.id;
  els.librarySearch.value = "";
  personaLibraryReady = false;

  const persona = getPersonaById("PP-020", blank);
  const personaDetailModalHtml = personaDetailModalComponent.renderPersonaDetailModal(persona, blank, "");
  assert.strictEqual(personaDetailModalHtml.includes("persona-detail"), true, "persona detail modal component keeps the persona detail container");
  assert.strictEqual(personaDetailModalHtml.includes('id="savePersonaPatch"'), true, "persona detail modal component keeps the save patch action");
  assert.notStrictEqual(getPersonaLocalizedField(persona, "name"), persona.name, "preset persona display name is localized");
  const generatedFeedback = generateFeedback(persona, blank, 0);
  assert.strictEqual(generatedFeedback.personaId, persona.id, "generated feedback keeps the persona identity");
  assert.strictEqual(generatedFeedback.lang, "ko", "generated feedback keeps the active language");
  const normalizedFeedback = normalizeValidationFeedback({
    feedback: [{
      personaId: persona.id,
      score: 88,
      intent: "strong_yes",
      urgency: "high",
      confidence: "medium",
      verdict: "High conviction",
      adoptReason: "Adopt reason",
      rejectReason: "Reject reason",
      unansweredQuestion: "Open question",
      improvement: "Next step"
    }]
  }, {
    ...blank,
    selectedPersonaIds: [persona.id]
  });
  assert.strictEqual(normalizedFeedback[0].score, 88, "AI feedback normalization preserves provided score");
  assert.strictEqual(normalizedFeedback[0].verdict, "High conviction", "AI feedback normalization preserves provided verdict");
  const requestedFeedback = await feedbackService.requestPersonaValidation({ ...blank, selectedPersonaIds: [persona.id] }, [persona]);
  assert.strictEqual(requestedFeedback[0].personaId, persona.id, "feedback service request fallback keeps the same persona identity when AI is unavailable");
  assert.strictEqual(requestedFeedback[0].score, generateFeedback(persona, blank, 0).score, "feedback service request fallback keeps the same deterministic score when AI is unavailable");
  assert.strictEqual(
    getFeedbackView(normalizedFeedback[0], persona, blank).verdict,
    "High conviction",
    "feedback view preserves provider-authored feedback text"
  );
  const feedbackCardHtml = renderValidationCard(normalizedFeedback[0], persona, blank);
  assert.strictEqual(feedbackCardHtml.includes("feedback-card"), true, "feedback card rendering keeps the feedback card class");
  assert.strictEqual(feedbackCardHtml.includes('data-interview-persona="PP-020"'), true, "feedback card rendering keeps the interview CTA");
  const progressTrack = new FakeNode();
  const progressBar = new FakeNode();
  progressBar.closestNode = progressTrack;
  progressPanelComponent.applyProgress({ label: "Validating", value: 62 }, {
    progressStage: els.progressStage = new FakeNode(),
    progressValue: els.progressValue = new FakeNode(),
    progressBar
  });
  assert.strictEqual(els.progressStage.textContent, "Validating", "progress panel component keeps the progress label update");
  assert.strictEqual(els.progressValue.textContent, "62%", "progress panel component keeps the progress value update");
  assert.strictEqual(progressBar.style.width, "62%", "progress panel component keeps the progress bar width update");
  assert.strictEqual(progressTrack.attrs["aria-valuenow"], "62", "progress panel component keeps the progressbar aria value update");
  assert.strictEqual(
    normalizeInterviewReply({ reply: "  Thanks for clarifying.  " }),
    "Thanks for clarifying.",
    "interview reply normalization still trims provider replies"
  );
  const requestedInterviewReply = await interviewService.requestInterviewReply("Why reject?", persona, normalizedFeedback[0], blank, [{ role: "user", content: "Why reject?" }]);
  assert.strictEqual(
    requestedInterviewReply,
    buildInterviewReply("Why reject?", persona, normalizedFeedback[0], blank),
    "interview service request fallback keeps the same local reply when AI is unavailable"
  );
  const normalizedInterviewSummary = normalizeInterviewSummary({
    summary: "Conversation summary",
    strongestRemainingObjection: "Needs legal clarity",
    recommendedNextEdit: "Clarify policy",
    evidence: ["Quote one"],
    impact: "high",
    confidence: "medium"
  }, {
    personaId: persona.id,
    messages: [{ role: "user", content: "What would block adoption?" }]
  }, persona, normalizedFeedback[0], blank);
  assert.strictEqual(normalizedInterviewSummary.summary, "Conversation summary", "interview summary normalization preserves provider summary");
  assert.deepStrictEqual(normalizedInterviewSummary.evidence, ["Quote one"], "interview summary normalization preserves provider evidence");
  currentInterview = {
    personaId: persona.id,
    messages: [
      { role: "user", content: "Would you try it?" },
      { role: "persona", content: "Only with clearer proof." }
    ]
  };
  const requestedInterviewSummary = await interviewService.requestInterviewSummary(
    currentInterview,
    persona,
    normalizedFeedback[0],
    blank,
    currentInterview.messages
  );
  const fallbackInterviewSummary = buildLocalInterviewSummary(currentInterview, persona, normalizedFeedback[0], blank);
  assert.strictEqual(requestedInterviewSummary.summary, fallbackInterviewSummary.summary, "interview summary request fallback keeps the same summary when AI is unavailable");
  assert.strictEqual(requestedInterviewSummary.recommendedNextEdit, fallbackInterviewSummary.recommendedNextEdit, "interview summary request fallback keeps the same recommendation when AI is unavailable");
  const interviewView = interviewPage.renderInterviewPage(normalizedFeedback[0], persona, blank, currentInterview.messages);
  assert.strictEqual(interviewView.headerHtml.includes(t("interview.followUp")), true, "interview page rendering preserves the follow-up header");
  assert.strictEqual(interviewView.messageListHtml.includes("message user"), true, "interview page rendering preserves user messages");
  assert.strictEqual(interviewView.isCompact, false, "interview page rendering preserves compact-mode threshold");
  renderInterview(normalizedFeedback[0], persona);
  assert.strictEqual(els.interviewHeader.innerHTML.includes(t("interview.followUp")), true, "interview DOM rendering still mounts the header");
  assert.strictEqual(els.messageList.innerHTML.includes("message persona"), true, "interview DOM rendering still mounts persona messages");
  const run = {
    feedback: [normalizedFeedback[0], { ...normalizedFeedback[0], personaId: "PP-021", personaDisplayName: "Security Lead", score: 41, rejectReason: "Needs proof", unansweredQuestion: "What risk is reduced?", improvement: "Show stronger proof", confidence: "high" }]
  };
  const insights = extractInsights({ ...blank, id: "project-1" }, run);
  assert.strictEqual(insights.length, 2, "insight extraction still produces a risk and pull pair");
  assert.strictEqual(averageSignal(run), Math.round((88 + 41) / 2), "signal averaging still uses mean score");
  assert.strictEqual(estimateProjectCompleteness(blank) > 0, true, "project completeness remains positive for partially filled briefs");
  assert.strictEqual(getProjectSignal({ ...blank, validationRuns: [run] }), averageSignal(run), "project signal still prefers the latest validation run");
  const insightView = getInsightView({ kind: "pull", personaIds: [persona.id], recommendedAction: "Keep shipping" });
  assert.strictEqual(typeof insightView.claim, "string", "insight view still resolves a localized claim");
  blank.validationRuns = [run];
  blank.insights = [{ kind: "pull", claim: "Speed matters", recommendedAction: "Keep shipping", impact: "high", personaIds: [persona.id] }];
  blank.memos = [{ id: "memo-1", createdAt: new Date(0).toISOString(), content: "Follow up with pricing proof." }];
  const resultsView = resultsPage.renderResultsPage(blank);
  assert.strictEqual(resultsView.resultGridHtml.includes("feedback-card"), true, "results page rendering preserves validation cards");
  assert.strictEqual(resultsView.metricStackHtml.includes(t("metric.avgSignal")), true, "results page rendering preserves metric labels");
  assert.strictEqual(resultsView.insightListHtml.includes("insight-item"), true, "results page rendering preserves insight items");
  assert.strictEqual(resultsView.memoListHtml.includes("memo-item"), true, "results page rendering preserves memo items");
  state.projects = [blank];
  state.activeProjectId = blank.id;
  renderValidation();
  renderInsightsAndMemos();
  assert.strictEqual(els.resultGrid.innerHTML.includes("feedback-card"), true, "results DOM rendering still mounts validation cards");
  assert.strictEqual(els.metricStack.innerHTML.includes(t("metric.avgSignal")), true, "results DOM rendering still mounts metrics");
  assert.strictEqual(els.insightList.innerHTML.includes("insight-item"), true, "results DOM rendering still mounts insight items");
  assert.strictEqual(els.memoList.innerHTML.includes("memo-item"), true, "results DOM rendering still mounts memo items");

  blank.selectedPersonaIds = ["PP-001", "PP-002", "PP-003", "PP-004", "PP-005"];
  togglePersona("PP-006");
  assert.deepStrictEqual(blank.selectedPersonaIds, ["PP-001", "PP-002", "PP-003", "PP-004", "PP-005"], "persona selection stays capped at five");
  assert.strictEqual(els.toast.textContent, t("toast.limit"), "selection cap shows the existing limit toast");

  summaryGenerationActive = true;
  const loadingSummaryPage = summaryPage.renderSummaryPage(blank, true);
  assert.strictEqual(loadingSummaryPage.state, "loading", "summary page rendering preserves the loading state");
  renderSummary();
  assert.strictEqual(els.summaryCard.classList.contains("is-loading"), true, "active summary generation uses loading state");
  assert.strictEqual(els.summaryCard.innerHTML.includes("skeleton-block"), true, "active summary generation renders skeleton content");
  const runtimeUtils = window.createPersoracleRuntimeUtils();
  assert.strictEqual(runtimeUtils.compactLine("Alpha   Beta"), "Alpha Beta", "shared runtime utils keep compact line normalization");
  assert.strictEqual(runtimeUtils.escapeHTML("<beta>"), "&lt;beta&gt;", "shared runtime utils keep HTML escaping behavior");
  const avatarRenderer = window.createPersoracleAvatarRenderer({ assetBase: "/assets/", escapeHTML: runtimeUtils.escapeHTML });
  assert.strictEqual(avatarRenderer.renderAvatar({ image: "/persona.png" }, "Persona").includes("/assets//persona.png"), true, "shared avatar renderer keeps asset-base image rendering");
})()
`;
  await vm.runInContext(testScript, context, { timeout: 10000 });
}

function requestJson(port, pathname) {
  return requestJsonRequest(port, pathname, {});
}

function requestJsonRequest(port, pathname, options) {
  return new Promise((resolve, reject) => {
    const request = http.request({
      hostname: "127.0.0.1",
      port,
      path: pathname,
      method: options && options.method ? options.method : "GET",
      headers: options && options.headers ? options.headers : undefined,
      timeout: 2000
    }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => {
        body += chunk;
      });
      response.on("end", () => {
        try {
          resolve({ statusCode: response.statusCode, body: JSON.parse(body), headers: response.headers });
        } catch (error) {
          reject(error);
        }
      });
    });
    if (options && typeof options.body === "string") {
      request.write(options.body);
    }
    request.end();
    request.on("error", reject);
    request.on("timeout", () => {
      request.destroy(new Error("request timed out"));
    });
  });
}

function requestText(port, pathname) {
  return new Promise((resolve, reject) => {
    const request = http.get({ hostname: "127.0.0.1", port, path: pathname, timeout: 2000 }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => {
        body += chunk;
      });
      response.on("end", () => {
        resolve({ statusCode: response.statusCode, body, headers: response.headers });
      });
    });
    request.on("error", reject);
    request.on("timeout", () => {
      request.destroy(new Error("request timed out"));
    });
  });
}

async function waitForServer(port) {
  let lastError = null;
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      return await requestJson(port, "/api/health");
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw lastError || new Error("server did not start");
}

async function exerciseCreditServiceCharacterization() {
  const { createCreditService } = require(CREDIT_SERVICE_PATH);
  let nowValue = new Date("2026-07-23T09:00:00+09:00");
  const creditService = createCreditService({
    dailyRefillTarget: 100,
    costs: { projectSync: 5 },
    now: () => nowValue
  });

  const alphaContext = creditService.createContext("user-alpha");
  const firstCharge = creditService.consume(alphaContext, "projectSync");
  assert.strictEqual(firstCharge.bucketId, "user-alpha", "credit service charges the explicitly resolved bucket");
  assert.strictEqual(firstCharge.remaining, 95, "credit service deducts the configured weighted request cost");
  assert.strictEqual(creditService.getSnapshot(alphaContext).remaining, 95, "credit service keeps the mutated bucket balance in the active browser context");

  const bravoContext = creditService.createContext("user-bravo");
  assert.strictEqual(creditService.getSnapshot(bravoContext).remaining, 100, "credit service initializes independent balances for other browser buckets");

  nowValue = new Date("2026-07-24T09:00:00+09:00");
  const nextDayCharge = creditService.consume(alphaContext, "projectSync");
  assert.strictEqual(nextDayCharge.remaining, 95, "daily refill restores the floor before the next day's first charge");
  assert.strictEqual(nextDayCharge.lastRefillDate, "2026-07-24", "daily refill records the new local refill date");

  const restoredContext = creditService.createContext("legacy-user", {
    remainingCredits: 61,
    lastRefillDate: "2026-07-24",
    updatedAt: "2026-07-24T00:00:00.000Z"
  });
  const restoredSnapshot = creditService.getSnapshot(restoredContext);
  assert.strictEqual(restoredSnapshot.remaining, 61, "credit service hydrates a previously signed browser bucket state");
  assert.strictEqual(creditService.createBucketState({ remainingCredits: 7 }).remainingCredits, 7, "credit service normalizes partial bucket state payloads");
}

function exercisePublicBuildCharacterization() {
  const publicRoot = path.join(MVP_ROOT, "public");
  const packageJson = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, "utf8"));
  execFileSync(process.execPath, [PUBLIC_BUILD_SCRIPT_PATH], {
    cwd: MVP_ROOT,
    stdio: "pipe"
  });

  const builtIndexPath = path.join(publicRoot, "index.html");
  const builtRuntimePath = path.join(publicRoot, "src", "app", "runtime.js");
  const builtFaviconPath = path.join(publicRoot, "assets", "favicons", "favicon-signal-p.svg");
  const builtAvatarPath = path.join(publicRoot, "assets", "persona-presets", "avatars", "pp-001-startup-cto.png");
  const builtVersionManifestPath = path.join(publicRoot, "version.json");

  assert.strictEqual(fs.existsSync(builtIndexPath), true, "public build emits index.html");
  assert.strictEqual(fs.existsSync(builtRuntimePath), true, "public build emits runtime assets");
  assert.strictEqual(fs.existsSync(builtFaviconPath), true, "public build emits the selected favicon asset");
  assert.strictEqual(fs.existsSync(builtAvatarPath), true, "public build emits persona avatar assets inside the deployable root");
  assert.strictEqual(fs.existsSync(builtVersionManifestPath), true, "public build emits the deployment version manifest");
  assert.strictEqual(
    fs.readFileSync(builtIndexPath, "utf8").includes("./assets/favicons/favicon-signal-p.svg"),
    true,
    "public build preserves the selected favicon reference"
  );
  assert.strictEqual(
    JSON.parse(fs.readFileSync(builtVersionManifestPath, "utf8")).version,
    packageJson.version,
    "public build version manifest preserves the package release version"
  );
}

async function exerciseServerCharacterization() {
  const port = 41000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath, [SERVER_PATH], {
    cwd: MVP_ROOT,
    env: {
      ...process.env,
      PERSORACLE_LOCAL_PORT: String(port),
      GEMINI_API_KEY: "local-test-key",
      GEMINI_MODEL: "gemini-2.5-flash",
      PERSORACLE_CREDIT_BUCKET_HEADER: "x-persoracle-user-id",
      PERSORACLE_CREDIT_COOKIE_NAME: "persoracle-credit-state",
      PERSORACLE_DAILY_CREDIT_FLOOR: "2",
      PERSORACLE_PROJECT_SYNC_REQUEST_CREDIT: "5"
    },
    stdio: ["ignore", "pipe", "pipe"]
  });

  try {
    const health = await waitForServer(port);
    assert.strictEqual(health.statusCode, 200, "health endpoint returns 200");
    assert.strictEqual(health.body.ok, true, "health endpoint reports ok");
    assert.strictEqual(health.body.model, "gemini-2.5-flash", "health endpoint preserves default Gemini model");
    assert.strictEqual(typeof health.body.hasKey, "boolean", "health endpoint reports Gemini key availability as a boolean");

    const defaultCreditStatus = await requestJsonRequest(port, "/api/credits", {
      headers: {}
    });
    assert.strictEqual(defaultCreditStatus.statusCode, 200, "credit status endpoint returns 200");
    assert.strictEqual(defaultCreditStatus.body.result.bucketId.startsWith("browser-"), true, "credit status endpoint creates a browser bucket when no signed cookie exists");
    assert.strictEqual(defaultCreditStatus.body.result.remaining, 2, "credit status endpoint exposes the current remaining balance");
    assert.strictEqual(defaultCreditStatus.body.result.source, "generated", "credit status endpoint reports when a browser bucket is generated");
    assert.strictEqual(defaultCreditStatus.body.result.headerName, "x-persoracle-user-id", "credit status endpoint exposes the configured bucket header");
    assert.strictEqual(readCookieHeader(defaultCreditStatus.headers).includes("persoracle-credit-state="), true, "credit status endpoint persists the signed browser credit cookie");

    const cookieCreditStatus = await requestJsonRequest(port, "/api/credits", {
      headers: { Cookie: readCookieHeader(defaultCreditStatus.headers) }
    });
    assert.strictEqual(cookieCreditStatus.body.result.bucketId, defaultCreditStatus.body.result.bucketId, "signed cookie requests keep the same browser bucket id");
    assert.strictEqual(cookieCreditStatus.body.result.source, "cookie", "signed cookie requests report the cookie-backed identity source");

    const headerCreditStatus = await requestJsonRequest(port, "/api/credits", {
      headers: { "x-persoracle-user-id": "user-123" }
    });
    assert.strictEqual(headerCreditStatus.statusCode, 200, "credit status endpoint accepts an explicit bucket header");
    assert.strictEqual(headerCreditStatus.body.result.bucketId, "user-123", "credit status endpoint resolves the bucket from the configured header");
    assert.strictEqual(headerCreditStatus.body.result.remaining, 2, "explicit buckets start with their own balance");
    assert.strictEqual(headerCreditStatus.body.result.source, "header", "credit status endpoint reports when a header bucket is used");

    const migratedHeaderCookieStatus = await requestJsonRequest(port, "/api/credits", {
      headers: { Cookie: readCookieHeader(headerCreditStatus.headers) }
    });
    assert.strictEqual(migratedHeaderCookieStatus.body.result.bucketId, "user-123", "header-seeded browser buckets persist through the signed cookie");
    assert.strictEqual(migratedHeaderCookieStatus.body.result.source, "cookie", "header-seeded browser buckets switch to the cookie-backed source on the next request");

    const hostedSameOriginHealth = await requestJsonRequest(port, "/api/health", {
      headers: {
        Origin: "https://persoracle.example.com",
        Host: "persoracle.example.com"
      }
    });
    assert.strictEqual(hostedSameOriginHealth.statusCode, 200, "same-host deployed origins are accepted");
    assert.strictEqual(hostedSameOriginHealth.headers["access-control-allow-origin"], "https://persoracle.example.com", "same-host deployed origins receive the CORS allow-origin header");

    const foreignOriginHealth = await requestJsonRequest(port, "/api/health", {
      headers: {
        Origin: "https://foreign.example.com",
        Host: "persoracle.example.com"
      }
    });
    assert.strictEqual(foreignOriginHealth.statusCode, 403, "different hosted origins remain blocked by default");
    assert.strictEqual(foreignOriginHealth.body.error.code, "origin_not_allowed", "cross-origin denial keeps the stable error code");

    const legacyProjectSyncRoute = await requestJsonRequest(port, "/api/ai/project-sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    const restfulProjectSyncRoute = await requestJsonRequest(port, "/api/projects/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    assert.strictEqual(legacyProjectSyncRoute.statusCode, 400, "legacy project-sync route preserves invalid JSON status");
    assert.strictEqual(restfulProjectSyncRoute.statusCode, 400, "REST project-sync alias preserves invalid JSON status");
    assert.deepStrictEqual(restfulProjectSyncRoute.body, legacyProjectSyncRoute.body, "REST project-sync alias preserves the legacy error payload");

    const legacyInterviewMessageRoute = await requestJsonRequest(port, "/api/ai/persona-interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    const restfulInterviewMessageRoute = await requestJsonRequest(port, "/api/interviews/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    assert.strictEqual(legacyInterviewMessageRoute.statusCode, 400, "legacy persona-interview route preserves invalid JSON status");
    assert.strictEqual(restfulInterviewMessageRoute.statusCode, 400, "REST interview messages alias preserves invalid JSON status");
    assert.deepStrictEqual(restfulInterviewMessageRoute.body, legacyInterviewMessageRoute.body, "REST interview messages alias preserves the legacy error payload");

    const legacyInterviewSummaryRoute = await requestJsonRequest(port, "/api/ai/interview-summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    const restfulInterviewSummaryRoute = await requestJsonRequest(port, "/api/interviews/summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    assert.strictEqual(legacyInterviewSummaryRoute.statusCode, 400, "legacy interview-summary route preserves invalid JSON status");
    assert.strictEqual(restfulInterviewSummaryRoute.statusCode, 400, "REST interview summary alias preserves invalid JSON status");
    assert.deepStrictEqual(restfulInterviewSummaryRoute.body, legacyInterviewSummaryRoute.body, "REST interview summary alias preserves the legacy error payload");

    const insufficientCreditsRoute = await requestJsonRequest(port, "/api/ai/project-sync", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-persoracle-user-id": "tampered-user",
        Cookie: readCookieHeader(headerCreditStatus.headers)
      },
      body: JSON.stringify({ narrative: "Target: teams\nProblem: scheduling", lang: "en" })
    });
    assert.strictEqual(insufficientCreditsRoute.statusCode, 429, "AI routes block requests when weighted credits are insufficient");
    assert.strictEqual(insufficientCreditsRoute.body.error.code, "insufficient_credits", "credit exhaustion preserves a stable error code");
    assert.strictEqual(insufficientCreditsRoute.body.error.credits.bucketId, "user-123", "credit exhaustion stays scoped to the resolved request bucket");
    assert.strictEqual(insufficientCreditsRoute.body.error.credits.required, 5, "credit exhaustion reports the required weighted request cost");
    assert.strictEqual(insufficientCreditsRoute.body.error.credits.remaining, 2, "credit exhaustion reports the remaining daily balance");

    const home = await requestText(port, "/");
    assert.strictEqual(home.statusCode, 200, "home page is served");
    assert.strictEqual(home.body.includes('./assets/favicons/favicon-signal-p.svg'), true, "home page exposes the selected SVG favicon");
    assert.strictEqual(home.body.includes('id="openCreditDialog"'), true, "home page exposes the credit status trigger in the header");
    assert.strictEqual(home.body.includes('id="goWorkspace"'), false, "home page no longer exposes the workspace shortcut button in the header");
    assert.strictEqual(home.body.includes('id="creditDialog"'), true, "home page exposes the credit dialog");
    assert.strictEqual(home.body.includes('id="deleteProjectDialog"'), true, "home page exposes the guarded delete project dialog");
    assert.strictEqual(home.body.includes("./src/shared/constants/app-constants.js"), true, "home page loads the shared constants script");
    assert.strictEqual(home.body.includes("./src/shared/i18n/messages.js"), true, "home page loads the shared i18n script");
    assert.strictEqual(home.body.includes("./src/shared/i18n/static-translations.js"), true, "home page loads the static translations script");
    assert.strictEqual(home.body.includes("./src/shared/constants/event-catalog.js"), true, "home page loads the event catalog script");
    assert.strictEqual(home.body.includes("./src/shared/utils/runtime-utils.js"), true, "home page loads the shared runtime utils script");
    assert.strictEqual(home.body.includes("./src/shared/services/firebase-client.js"), true, "home page loads the shared Firebase client script");
    assert.strictEqual(home.body.includes("./src/shared/services/event-logger.js"), true, "home page loads the event logger script");
    assert.strictEqual(home.body.includes("./src/shared/services/credit-request-service.js"), true, "home page loads the credit request service script");
    assert.strictEqual(home.body.includes("./src/shared/services/api-client.js"), true, "home page loads the shared API client script");
    assert.strictEqual(home.body.includes("./src/shared/state/app-store.js"), true, "home page loads the shared state script");
    assert.strictEqual(home.body.includes("./src/shared/state/ui-store.js"), true, "home page loads the UI state script");
    assert.strictEqual(home.body.includes("./src/shared/components/avatar.js"), true, "home page loads the shared avatar script");
    assert.strictEqual(home.body.includes("./src/shared/components/overlay-ui.js"), true, "home page loads the shared overlay UI script");
    assert.strictEqual(home.body.includes("./src/features/project/state/project-store.js"), true, "home page loads the project state script");
    assert.strictEqual(home.body.includes("./src/features/project/components/project-card.js"), true, "home page loads the project card component script");
    assert.strictEqual(home.body.includes("./src/features/project/pages/workspace-page.js"), true, "home page loads the workspace page script");
    assert.strictEqual(home.body.includes("./src/features/project/services/project-brief-service.js"), true, "home page loads the project brief service script");
    assert.strictEqual(home.body.includes("./src/features/project/services/project-workflow.js"), true, "home page loads the project workflow script");
    assert.strictEqual(home.body.includes("./src/features/personas/state/persona-state.js"), true, "home page loads the persona state script");
    assert.strictEqual(home.body.includes("./src/features/personas/pages/personas-page.js"), true, "home page loads the personas page script");
    assert.strictEqual(home.body.includes("./src/features/personas/components/persona-card.js"), true, "home page loads the persona card component script");
    assert.strictEqual(home.body.includes("./src/features/personas/components/persona-detail-modal.js"), true, "home page loads the persona detail modal component script");
    assert.strictEqual(home.body.includes("./src/features/personas/services/persona-recommendation-service.js"), true, "home page loads the persona recommendation service script");
    assert.strictEqual(home.body.includes("./src/features/personas/services/persona-detail-service.js"), true, "home page loads the persona detail service script");
    assert.strictEqual(home.body.includes("./src/features/personas/services/persona-workflow.js"), true, "home page loads the persona workflow script");
    assert.strictEqual(home.body.includes("./src/features/results/pages/results-page.js"), true, "home page loads the results page script");
    assert.strictEqual(home.body.includes("./src/features/results/components/progress-panel.js"), true, "home page loads the progress panel component script");
    assert.strictEqual(home.body.includes("./src/features/results/components/feedback-card.js"), true, "home page loads the feedback card component script");
    assert.strictEqual(home.body.includes("./src/features/results/services/feedback-service.js"), true, "home page loads the feedback service script");
    assert.strictEqual(home.body.includes("./src/features/results/services/result-insight-service.js"), true, "home page loads the result insight service script");
    assert.strictEqual(home.body.includes("./src/features/results/services/results-workflow.js"), true, "home page loads the results workflow script");
    assert.strictEqual(home.body.includes("./src/features/interview/pages/interview-page.js"), true, "home page loads the interview page script");
    assert.strictEqual(home.body.includes("./src/features/interview/services/interview-service.js"), true, "home page loads the interview service script");
    assert.strictEqual(home.body.includes("./src/features/interview/services/interview-workflow.js"), true, "home page loads the interview workflow script");
    assert.strictEqual(home.body.includes("./src/features/summary/pages/summary-page.js"), true, "home page loads the summary page script");
    assert.strictEqual(home.body.includes("./src/features/summary/components/summary-card.js"), true, "home page loads the summary card component script");
    assert.strictEqual(home.body.includes("./src/features/summary/services/summary-service.js"), true, "home page loads the summary service script");
    assert.strictEqual(home.body.includes("./src/features/summary/services/summary-workflow.js"), true, "home page loads the summary workflow script");
    assert.strictEqual(home.body.includes("./src/app/router.js"), true, "home page loads the app router script");
    assert.strictEqual(home.body.includes("./src/app/runtime.js"), true, "home page loads the app runtime script");

    const appJs = await requestText(port, "/app.js");
    assert.strictEqual(appJs.statusCode, 200, "static app.js is served");
    assert.strictEqual(appJs.body.includes("document.addEventListener"), true, "static app.js remains the DOMContentLoaded entry point");
    assert.strictEqual(appJs.body.includes("start();"), true, "static app.js starts the extracted runtime");

    const runtimeJs = await requestText(port, "/src/app/runtime.js");
    assert.strictEqual(runtimeJs.statusCode, 200, "app runtime script is served");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleRuntimeUtils"), true, "app runtime reads the shared runtime utils boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleStaticTranslations"), true, "app runtime reads the static translations boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleAvatarRenderer"), true, "app runtime reads the shared avatar boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleCreditRequestService"), true, "app runtime reads the credit request service boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleApiClient"), true, "app runtime reads the shared API client boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleProjectCardComponent"), true, "app runtime reads the project card component boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleProjectWorkspacePage"), true, "app runtime reads the workspace page boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleProjectBriefService"), true, "app runtime reads the project brief service boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleProjectWorkflow"), true, "app runtime reads the project workflow boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoraclePersonaState"), true, "app runtime reads the persona state boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoraclePersonasPage"), true, "app runtime reads the personas page boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoraclePersonaCardComponent"), true, "app runtime reads the persona card component boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoraclePersonaRecommendationService"), true, "app runtime reads the persona recommendation service boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoraclePersonaWorkflow"), true, "app runtime reads the persona workflow boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleResultsPage"), true, "app runtime reads the results page boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleFeedbackCardComponent"), true, "app runtime reads the feedback card component boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleFeedbackService"), true, "app runtime reads the feedback service boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleResultInsightService"), true, "app runtime reads the result insight service boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleResultsWorkflow"), true, "app runtime reads the results workflow boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleInterviewPage"), true, "app runtime reads the interview page boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleInterviewService"), true, "app runtime reads the interview service boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleInterviewWorkflow"), true, "app runtime reads the interview workflow boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleSummaryPage"), true, "app runtime reads the summary page boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleSummaryCardComponent"), true, "app runtime reads the summary card component boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleSummaryService"), true, "app runtime reads the summary service boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleSummaryWorkflow"), true, "app runtime reads the summary workflow boundary");
    assert.strictEqual(runtimeJs.body.includes("window.createPersoracleAppRouter"), true, "app runtime reads the app router boundary");

    const sharedConstantsJs = await requestText(port, "/src/shared/constants/app-constants.js");
    assert.strictEqual(sharedConstantsJs.statusCode, 200, "shared constants script is served");
    assert.strictEqual(sharedConstantsJs.body.includes("persoracle.signalLab.mvp.v1"), true, "shared constants script preserves the localStorage key");

    const sharedI18nJs = await requestText(port, "/src/shared/i18n/messages.js");
    assert.strictEqual(sharedI18nJs.statusCode, 200, "shared i18n script is served");

    const staticTranslationsJs = await requestText(port, "/src/shared/i18n/static-translations.js");
    assert.strictEqual(staticTranslationsJs.statusCode, 200, "static translations script is served");
    assert.strictEqual(staticTranslationsJs.body.includes("createPersoracleStaticTranslations"), true, "static translations script exports the static translations factory");

    const runtimeUtilsJs = await requestText(port, "/src/shared/utils/runtime-utils.js");
    assert.strictEqual(runtimeUtilsJs.statusCode, 200, "shared runtime utils script is served");
    assert.strictEqual(runtimeUtilsJs.body.includes("createPersoracleRuntimeUtils"), true, "shared runtime utils script exports the runtime utils factory");

    const eventCatalogJs = await requestText(port, "/src/shared/constants/event-catalog.js");
    assert.strictEqual(eventCatalogJs.statusCode, 200, "event catalog script is served");
    assert.strictEqual(eventCatalogJs.body.includes("PersoracleEventCatalog"), true, "event catalog script exposes the shared event catalog");

    const firebaseClientJs = await requestText(port, "/src/shared/services/firebase-client.js");
    assert.strictEqual(firebaseClientJs.statusCode, 200, "shared Firebase client script is served");
    assert.strictEqual(firebaseClientJs.body.includes("createPersoracleFirebaseClient"), true, "shared Firebase client script exports the Firebase client factory");

    const eventLoggerJs = await requestText(port, "/src/shared/services/event-logger.js");
    assert.strictEqual(eventLoggerJs.statusCode, 200, "event logger script is served");
    assert.strictEqual(eventLoggerJs.body.includes("createPersoracleEventLogger"), true, "event logger script exports the event logger factory");

    const faviconSvg = await requestText(port, "/assets/favicons/favicon-signal-p.svg");
    assert.strictEqual(faviconSvg.statusCode, 200, "selected SVG favicon is served");
    assert.strictEqual(faviconSvg.headers["content-type"], "image/svg+xml", "selected SVG favicon preserves the SVG content type");

    const creditRequestServiceJs = await requestText(port, "/src/shared/services/credit-request-service.js");
    assert.strictEqual(creditRequestServiceJs.statusCode, 200, "credit request service script is served");
    assert.strictEqual(creditRequestServiceJs.body.includes("createPersoracleCreditRequestService"), true, "credit request service script exports the credit request service factory");

    const apiClientJs = await requestText(port, "/src/shared/services/api-client.js");
    assert.strictEqual(apiClientJs.statusCode, 200, "shared API client script is served");
    assert.strictEqual(apiClientJs.body.includes("createPersoracleApiClient"), true, "shared API client script exports the API client factory");

    const sharedStateJs = await requestText(port, "/src/shared/state/app-store.js");
    assert.strictEqual(sharedStateJs.statusCode, 200, "shared state script is served");
    assert.strictEqual(sharedStateJs.body.includes("createPersoracleAppStore"), true, "shared state script exports the state store factory");

    const uiStateJs = await requestText(port, "/src/shared/state/ui-store.js");
    assert.strictEqual(uiStateJs.statusCode, 200, "UI state script is served");
    assert.strictEqual(uiStateJs.body.includes("createPersoracleUiStore"), true, "UI state script exports the UI store factory");
    const avatarComponentJs = await requestText(port, "/src/shared/components/avatar.js");
    assert.strictEqual(avatarComponentJs.statusCode, 200, "shared avatar script is served");
    assert.strictEqual(avatarComponentJs.body.includes("createPersoracleAvatarRenderer"), true, "shared avatar script exports the avatar renderer factory");
    const overlayUiJs = await requestText(port, "/src/shared/components/overlay-ui.js");
    assert.strictEqual(overlayUiJs.statusCode, 200, "shared overlay UI script is served");
    assert.strictEqual(overlayUiJs.body.includes("createPersoracleOverlayUi"), true, "shared overlay UI script exports the overlay UI factory");

    const projectStateJs = await requestText(port, "/src/features/project/state/project-store.js");
    assert.strictEqual(projectStateJs.statusCode, 200, "project state script is served");
    assert.strictEqual(projectStateJs.body.includes("createPersoracleProjectStore"), true, "project state script exports the project store factory");

    const projectCardComponentJs = await requestText(port, "/src/features/project/components/project-card.js");
    assert.strictEqual(projectCardComponentJs.statusCode, 200, "project card component script is served");
    assert.strictEqual(projectCardComponentJs.body.includes("createPersoracleProjectCardComponent"), true, "project card component script exports the project card component factory");

    const workspacePageJs = await requestText(port, "/src/features/project/pages/workspace-page.js");
    assert.strictEqual(workspacePageJs.statusCode, 200, "workspace page script is served");
    assert.strictEqual(workspacePageJs.body.includes("createPersoracleProjectWorkspacePage"), true, "workspace page script exports the workspace page factory");

    const projectBriefServiceJs = await requestText(port, "/src/features/project/services/project-brief-service.js");
    assert.strictEqual(projectBriefServiceJs.statusCode, 200, "project brief service script is served");
    assert.strictEqual(projectBriefServiceJs.body.includes("createPersoracleProjectBriefService"), true, "project brief service script exports the project brief service factory");

    const projectWorkflowJs = await requestText(port, "/src/features/project/services/project-workflow.js");
    assert.strictEqual(projectWorkflowJs.statusCode, 200, "project workflow script is served");
    assert.strictEqual(projectWorkflowJs.body.includes("createPersoracleProjectWorkflow"), true, "project workflow script exports the project workflow factory");

    const personaStateJs = await requestText(port, "/src/features/personas/state/persona-state.js");
    assert.strictEqual(personaStateJs.statusCode, 200, "persona state script is served");
    assert.strictEqual(personaStateJs.body.includes("createPersoraclePersonaState"), true, "persona state script exports the persona state factory");

    const personasPageJs = await requestText(port, "/src/features/personas/pages/personas-page.js");
    assert.strictEqual(personasPageJs.statusCode, 200, "personas page script is served");
    assert.strictEqual(personasPageJs.body.includes("createPersoraclePersonasPage"), true, "personas page script exports the personas page factory");

    const personaCardComponentJs = await requestText(port, "/src/features/personas/components/persona-card.js");
    assert.strictEqual(personaCardComponentJs.statusCode, 200, "persona card component script is served");
    assert.strictEqual(personaCardComponentJs.body.includes("createPersoraclePersonaCardComponent"), true, "persona card component script exports the persona card component factory");
    const personaDetailModalComponentJs = await requestText(port, "/src/features/personas/components/persona-detail-modal.js");
    assert.strictEqual(personaDetailModalComponentJs.statusCode, 200, "persona detail modal component script is served");
    assert.strictEqual(personaDetailModalComponentJs.body.includes("createPersoraclePersonaDetailModalComponent"), true, "persona detail modal component script exports the persona detail modal component factory");

    const personaRecommendationServiceJs = await requestText(port, "/src/features/personas/services/persona-recommendation-service.js");
    assert.strictEqual(personaRecommendationServiceJs.statusCode, 200, "persona recommendation service script is served");
    assert.strictEqual(personaRecommendationServiceJs.body.includes("createPersoraclePersonaRecommendationService"), true, "persona recommendation service script exports the persona recommendation service factory");
    const personaDetailServiceJs = await requestText(port, "/src/features/personas/services/persona-detail-service.js");
    assert.strictEqual(personaDetailServiceJs.statusCode, 200, "persona detail service script is served");
    assert.strictEqual(personaDetailServiceJs.body.includes("createPersoraclePersonaDetailService"), true, "persona detail service script exports the persona detail service factory");

    const personaWorkflowJs = await requestText(port, "/src/features/personas/services/persona-workflow.js");
    assert.strictEqual(personaWorkflowJs.statusCode, 200, "persona workflow script is served");
    assert.strictEqual(personaWorkflowJs.body.includes("createPersoraclePersonaWorkflow"), true, "persona workflow script exports the persona workflow factory");

    const resultsPageJs = await requestText(port, "/src/features/results/pages/results-page.js");
    assert.strictEqual(resultsPageJs.statusCode, 200, "results page script is served");
    assert.strictEqual(resultsPageJs.body.includes("createPersoracleResultsPage"), true, "results page script exports the results page factory");
    const progressPanelComponentJs = await requestText(port, "/src/features/results/components/progress-panel.js");
    assert.strictEqual(progressPanelComponentJs.statusCode, 200, "progress panel component script is served");
    assert.strictEqual(progressPanelComponentJs.body.includes("createPersoracleProgressPanelComponent"), true, "progress panel component script exports the progress panel component factory");

    const feedbackCardComponentJs = await requestText(port, "/src/features/results/components/feedback-card.js");
    assert.strictEqual(feedbackCardComponentJs.statusCode, 200, "feedback card component script is served");
    assert.strictEqual(feedbackCardComponentJs.body.includes("createPersoracleFeedbackCardComponent"), true, "feedback card component script exports the feedback card component factory");

    const feedbackServiceJs = await requestText(port, "/src/features/results/services/feedback-service.js");
    assert.strictEqual(feedbackServiceJs.statusCode, 200, "feedback service script is served");
    assert.strictEqual(feedbackServiceJs.body.includes("createPersoracleFeedbackService"), true, "feedback service script exports the feedback service factory");

    const resultInsightServiceJs = await requestText(port, "/src/features/results/services/result-insight-service.js");
    assert.strictEqual(resultInsightServiceJs.statusCode, 200, "result insight service script is served");
    assert.strictEqual(resultInsightServiceJs.body.includes("createPersoracleResultInsightService"), true, "result insight service script exports the result insight service factory");

    const resultsWorkflowJs = await requestText(port, "/src/features/results/services/results-workflow.js");
    assert.strictEqual(resultsWorkflowJs.statusCode, 200, "results workflow script is served");
    assert.strictEqual(resultsWorkflowJs.body.includes("createPersoracleResultsWorkflow"), true, "results workflow script exports the results workflow factory");

    const interviewPageJs = await requestText(port, "/src/features/interview/pages/interview-page.js");
    assert.strictEqual(interviewPageJs.statusCode, 200, "interview page script is served");
    assert.strictEqual(interviewPageJs.body.includes("createPersoracleInterviewPage"), true, "interview page script exports the interview page factory");

    const interviewServiceJs = await requestText(port, "/src/features/interview/services/interview-service.js");
    assert.strictEqual(interviewServiceJs.statusCode, 200, "interview service script is served");
    assert.strictEqual(interviewServiceJs.body.includes("createPersoracleInterviewService"), true, "interview service script exports the interview service factory");

    const interviewWorkflowJs = await requestText(port, "/src/features/interview/services/interview-workflow.js");
    assert.strictEqual(interviewWorkflowJs.statusCode, 200, "interview workflow script is served");
    assert.strictEqual(interviewWorkflowJs.body.includes("createPersoracleInterviewWorkflow"), true, "interview workflow script exports the interview workflow factory");

    const summaryPageJs = await requestText(port, "/src/features/summary/pages/summary-page.js");
    assert.strictEqual(summaryPageJs.statusCode, 200, "summary page script is served");
    assert.strictEqual(summaryPageJs.body.includes("createPersoracleSummaryPage"), true, "summary page script exports the summary page factory");

    const summaryCardComponentJs = await requestText(port, "/src/features/summary/components/summary-card.js");
    assert.strictEqual(summaryCardComponentJs.statusCode, 200, "summary card component script is served");
    assert.strictEqual(summaryCardComponentJs.body.includes("createPersoracleSummaryCardComponent"), true, "summary card component script exports the summary card component factory");

    const summaryServiceJs = await requestText(port, "/src/features/summary/services/summary-service.js");
    assert.strictEqual(summaryServiceJs.statusCode, 200, "summary service script is served");
    assert.strictEqual(summaryServiceJs.body.includes("createPersoracleSummaryService"), true, "summary service script exports the summary service factory");

    const summaryWorkflowJs = await requestText(port, "/src/features/summary/services/summary-workflow.js");
    assert.strictEqual(summaryWorkflowJs.statusCode, 200, "summary workflow script is served");
    assert.strictEqual(summaryWorkflowJs.body.includes("createPersoracleSummaryWorkflow"), true, "summary workflow script exports the summary workflow factory");

    const appRouterJs = await requestText(port, "/src/app/router.js");
    assert.strictEqual(appRouterJs.statusCode, 200, "app router script is served");
    assert.strictEqual(appRouterJs.body.includes("createPersoracleAppRouter"), true, "app router script exports the app router factory");
  } finally {
    child.kill();
  }
}

async function exerciseVercelCharacterization() {
  const port = 52000 + Math.floor(Math.random() * 10000);
  const envKeys = [
    "GEMINI_API_KEY",
    "GEMINI_MODEL",
    "PERSORACLE_DEFAULT_CREDIT_BUCKET_ID",
    "PERSORACLE_CREDIT_BUCKET_HEADER",
    "PERSORACLE_CREDIT_COOKIE_NAME",
    "PERSORACLE_DAILY_CREDIT_FLOOR",
    "PERSORACLE_PROJECT_SYNC_REQUEST_CREDIT"
  ];
  const previousEnv = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]));

  Object.assign(process.env, {
    GEMINI_API_KEY: "vercel-test-key",
    GEMINI_MODEL: "gemini-2.5-flash",
    PERSORACLE_CREDIT_BUCKET_HEADER: "x-persoracle-user-id",
    PERSORACLE_CREDIT_COOKIE_NAME: "persoracle-credit-state",
    PERSORACLE_DAILY_CREDIT_FLOOR: "4",
    PERSORACLE_PROJECT_SYNC_REQUEST_CREDIT: "5"
  });

  try {
    const { normalizeVercelRequestUrl } = loadFreshModule(VERCEL_HANDLER_PATH);
    const apiHandler = loadFreshModule(VERCEL_API_INDEX_PATH);

    assert.strictEqual(typeof apiHandler, "function", "Vercel API index exports a request handler");
    assert.strictEqual(
      normalizeVercelRequestUrl("/api/index?__vercel_api_path=projects/summary&draft=1"),
      "/api/projects/summary?draft=1",
      "Vercel rewrite normalization restores the original API pathname"
    );

    const server = http.createServer(apiHandler);
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(port, "127.0.0.1", resolve);
    });

    try {
      const hostedSameOriginHealth = await requestJsonRequest(port, "/api/index?__vercel_api_path=health", {
        headers: {
          Origin: "https://preview.persoracle.app",
          Host: "preview.persoracle.app"
        }
      });
      assert.strictEqual(hostedSameOriginHealth.statusCode, 200, "Vercel adapter accepts same-host preview origins");
      assert.strictEqual(
        hostedSameOriginHealth.headers["access-control-allow-origin"],
        "https://preview.persoracle.app",
        "Vercel adapter preserves same-host CORS headers"
      );

      const creditStatus = await requestJsonRequest(port, "/api/index?__vercel_api_path=credits", {
        headers: {
          Host: "preview.persoracle.app"
        }
      });
      assert.strictEqual(creditStatus.statusCode, 200, "Vercel adapter serves the shared credit status endpoint");
      assert.strictEqual(creditStatus.body.result.bucketId.startsWith("browser-"), true, "Vercel adapter creates a browser bucket when no signed cookie exists");
      assert.strictEqual(creditStatus.body.result.remaining, 4, "Vercel adapter preserves the configured credit balance");
      const cookieBackedStatus = await requestJsonRequest(port, "/api/index?__vercel_api_path=credits", {
        headers: {
          Host: "preview.persoracle.app",
          Cookie: readCookieHeader(creditStatus.headers)
        }
      });
      assert.strictEqual(cookieBackedStatus.body.result.bucketId, creditStatus.body.result.bucketId, "Vercel adapter reuses the signed browser bucket on follow-up requests");
      assert.strictEqual(cookieBackedStatus.body.result.source, "cookie", "Vercel adapter reports cookie-backed identity after the initial request");
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }

    const vercelConfig = JSON.parse(fs.readFileSync(VERCEL_CONFIG_PATH, "utf8"));
    assert.strictEqual(vercelConfig.buildCommand, "npm run build:public", "Vercel config preserves the public build command");
    assert.strictEqual(vercelConfig.outputDirectory, "public", "Vercel config serves the generated public directory");
    assert.strictEqual(vercelConfig.functions["api/index.js"].maxDuration, 60, "Vercel config preserves the API function timeout");
    assert.deepStrictEqual(
      vercelConfig.rewrites,
      [
        {
          source: "/api/:path*",
          destination: "/api/index?__vercel_api_path=:path*"
        }
      ],
      "Vercel config routes every API path through the single deployment adapter"
    );

    const vercelIgnore = fs.readFileSync(VERCEL_IGNORE_PATH, "utf8");
    assert.strictEqual(vercelIgnore.includes("tests/"), true, "Vercel ignore excludes local test artifacts");
    assert.strictEqual(vercelIgnore.includes("server.js"), true, "Vercel ignore excludes the local-only bootstrap entry");
  } finally {
    envKeys.forEach((key) => {
      if (previousEnv[key] === undefined) delete process.env[key];
      else process.env[key] = previousEnv[key];
    });
  }
}

function readCookieHeader(headers) {
  const setCookie = headers && headers["set-cookie"];
  if (!setCookie) return "";
  const values = Array.isArray(setCookie) ? setCookie : [setCookie];
  return values
    .map((entry) => String(entry || "").split(";")[0].trim())
    .filter(Boolean)
    .join("; ");
}

async function main() {
  syntaxCheck(APP_PATH);
  syntaxCheck(RUNTIME_PATH);
  syntaxCheck(SHARED_CONSTANTS_PATH);
  syntaxCheck(EVENT_CATALOG_PATH);
  syntaxCheck(SHARED_I18N_PATH);
  syntaxCheck(STATIC_TRANSLATIONS_PATH);
  syntaxCheck(RUNTIME_UTILS_PATH);
  syntaxCheck(FIREBASE_CLIENT_PATH);
  syntaxCheck(EVENT_LOGGER_PATH);
  syntaxCheck(CREDIT_REQUEST_SERVICE_PATH);
  syntaxCheck(API_CLIENT_PATH);
  syntaxCheck(SHARED_STATE_PATH);
  syntaxCheck(UI_STATE_PATH);
  syntaxCheck(AVATAR_COMPONENT_PATH);
  syntaxCheck(OVERLAY_UI_PATH);
  syntaxCheck(PROJECT_STATE_PATH);
  syntaxCheck(PROJECT_CARD_COMPONENT_PATH);
  syntaxCheck(WORKSPACE_PAGE_PATH);
  syntaxCheck(PROJECT_BRIEF_SERVICE_PATH);
  syntaxCheck(PROJECT_WORKFLOW_PATH);
  syntaxCheck(PERSONA_STATE_PATH);
  syntaxCheck(PERSONAS_PAGE_PATH);
  syntaxCheck(PERSONA_CARD_COMPONENT_PATH);
  syntaxCheck(PERSONA_DETAIL_MODAL_COMPONENT_PATH);
  syntaxCheck(PERSONA_RECOMMENDATION_SERVICE_PATH);
  syntaxCheck(PERSONA_DETAIL_SERVICE_PATH);
  syntaxCheck(PERSONA_WORKFLOW_PATH);
  syntaxCheck(RESULTS_PAGE_PATH);
  syntaxCheck(PROGRESS_PANEL_COMPONENT_PATH);
  syntaxCheck(FEEDBACK_CARD_COMPONENT_PATH);
  syntaxCheck(FEEDBACK_SERVICE_PATH);
  syntaxCheck(RESULT_INSIGHT_SERVICE_PATH);
  syntaxCheck(RESULTS_WORKFLOW_PATH);
  syntaxCheck(INTERVIEW_PAGE_PATH);
  syntaxCheck(INTERVIEW_SERVICE_PATH);
  syntaxCheck(INTERVIEW_WORKFLOW_PATH);
  syntaxCheck(SUMMARY_PAGE_PATH);
  syntaxCheck(SUMMARY_CARD_COMPONENT_PATH);
  syntaxCheck(SUMMARY_SERVICE_PATH);
  syntaxCheck(SUMMARY_WORKFLOW_PATH);
  syntaxCheck(APP_ROUTER_PATH);
  syntaxCheck(PUBLIC_BUILD_SCRIPT_PATH);
  syntaxCheck(SERVER_PATH);
  syntaxCheck(SERVER_CONTEXT_PATH);
  syntaxCheck(REQUEST_HANDLER_PATH);
  syntaxCheck(VERCEL_HANDLER_PATH);
  syntaxCheck(CREDIT_CONTROLLER_PATH);
  syntaxCheck(CREDIT_BUCKET_RESOLVER_PATH);
  syntaxCheck(CREDIT_COOKIE_STORE_PATH);
  syntaxCheck(CREDIT_SESSION_SERVICE_PATH);
  syntaxCheck(CREDIT_SERVICE_PATH);
  syntaxCheck(COOKIE_UTILS_PATH);
  syntaxCheck(VERCEL_API_INDEX_PATH);
  await exerciseAppCharacterization();
  exercisePublicBuildCharacterization();
  await exerciseCreditServiceCharacterization();
  await exerciseServerCharacterization();
  await exerciseVercelCharacterization();
  console.log("MVP v1 characterization checks passed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
