/* Cross-language study tools layered onto PolyglotApp. Hub answers are static
 * answer-key grading only; this module never evaluates or submits learner code. */
(() => {
  "use strict";
  if (typeof PolyglotApp === "undefined") return;

  const proto = PolyglotApp.prototype;
  const STORAGE_KEY = "cc_learning_hub_v1";
  const VIEWS = [
    ["atlas", "Skill Atlas"], ["roadmaps", "Roadmaps"], ["bridge", "Language Bridge"],
    ["dojo", "Technique Dojo"], ["daily", "Daily Plan"], ["passport", "Skill Passport"], ["tech-stacks", "Tech Stacks"]
  ];
  const LEVELS = ["Beginner", "Intermediate", "Advanced", "Professional"];
  const ISSUE_CATEGORIES = ["correctness", "security", "performance", "readability", "concurrency"];
  const DAILY_STEPS = ["review", "exam", "challenge", "dojo", "reflection"];
  const DAY_MS = 86400000;

  function plainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
  }

  function localDateKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      goals: { dailyMinutes: 20 },
      streak: { current: 0, best: 0, lastCompletedDate: null },
      planHistory: [],
      dojo: {},
      atlasNotes: {},
      updatedAt: new Date().toISOString()
    };
  }

  function el(tag, className = "", text = undefined) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function add(parent, child) {
    if (child) parent.appendChild(child);
    return child;
  }

  function setData(node, values) {
    Object.entries(values || {}).forEach(([key, value]) => {
      if (value !== undefined && value !== null) node.dataset[key] = String(value);
    });
    return node;
  }

  function button(text, action, values = {}, className = "btn-cc") {
    const node = el("button", className, text);
    node.type = "button";
    if (action) node.dataset.hubAction = action;
    setData(node, values);
    return node;
  }

  function makeSelect(labelText, options, value, dataKey, className = "hub-select") {
    const wrap = el("label", "hub-field");
    add(wrap, el("span", "hub-field-label", labelText));
    const select = el("select", className);
    select.dataset.hubFilter = dataKey;
    options.forEach((item) => {
      const option = el("option", "", item.label);
      option.value = item.value;
      select.appendChild(option);
    });
    select.value = value;
    add(wrap, select);
    return wrap;
  }

  function makeTextArea(labelText, value, maxLength, dataKey, placeholder = "") {
    const wrap = el("label", "hub-field hub-field-wide");
    add(wrap, el("span", "hub-field-label", labelText));
    const input = el("textarea", "hub-textarea");
    input.maxLength = maxLength;
    input.rows = 3;
    input.placeholder = placeholder;
    input.value = value || "";
    input.dataset.hubInput = dataKey;
    add(wrap, input);
    const count = el("small", "hub-char-count", `${input.value.length} / ${maxLength}`);
    input.addEventListener("input", () => { count.textContent = `${input.value.length} / ${maxLength}`; });
    add(wrap, count);
    return wrap;
  }

  function normalize(value) {
    return String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function truncate(value, length = 240) {
    const text = String(value ?? "");
    return text.length > length ? `${text.slice(0, length - 1)}…` : text;
  }

  function roundPercent(value) {
    return Math.max(0, Math.min(100, Math.round(value)));
  }

  function courseLessons(course) {
    return (course?.units || []).flatMap((unit) => unit.lessons || []);
  }

  function sortedCourses(app) {
    return Object.values(app.courses || {}).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }

  function sourceList(parent, title, entries) {
    const section = el("section", "hub-evidence-source");
    add(section, el("h4", "", title));
    const list = el("ul");
    entries.forEach((entry) => add(list, el("li", "", entry)));
    add(section, list);
    add(parent, section);
  }

  const bindDOM = proto.bindDOM;
  proto.bindDOM = function bindDOMWithLearningHub() {
    bindDOM.call(this);
    this.domLearningHubModal = document.getElementById("modal-learning-hub");
    this.domLearningHubDialog = this.domLearningHubModal?.querySelector('[role="dialog"]');
    this.domLearningHubLauncher = document.getElementById("btn-open-learning-hub");
    this.domLearningHubClose = document.getElementById("btn-close-learning-hub");
    this.domLearningHubTabs = this.domLearningHubModal?.querySelector('[role="tablist"]');
    this.domLearningHubView = document.getElementById("learning-hub-view");
    this.domLearningHubStatus = document.getElementById("learning-hub-status");
    this.learningHubCurrentView = "atlas";
    this.learningHubCompareCourses = [];
    this.learningHubAtlasFilterLevel = "all";
    this.learningHubAtlasFilterCategory = "all";
    this.learningHubAtlasSelection = null;
    this.learningHubBridgeFrom = this.currentCourseId;
    this.learningHubBridgeTo = sortedCourses(this).find((course) => course.id !== this.currentCourseId)?.id || "";
    this.learningHubDojoCourse = this.currentCourseId;
    this.learningHubDojoTechnique = "all";
    this.learningHubDojoLevel = "all";
    this.learningHubDojoSelectedId = null;
    this.learningHubStackDomain = "all";
    this.learningHubStackSearch = "";
    this.learningHubSelectedStackId = null;
    this.learningHubDojoOrder = Object.create(null);
    this.learningHubDojoResult = Object.create(null);
    this.learningHubState = this.readLocalJSON(STORAGE_KEY, null);
    if (!this.isValidLearningHubRecord(this.learningHubState)) this.learningHubState = defaultState();
  };

  proto.saveLearningHubState = function saveLearningHubState() {
    this.learningHubState.updatedAt = new Date().toISOString();
    const raw = JSON.stringify(this.learningHubState);
    if (!this.isValidLearningHubRecord(this.learningHubState)) {
      this.setLearningHubStatus("This Learning Hub change did not match the saved-data limits and was not stored.", true);
      return false;
    }
    const saved = this.progressStorage.setItem(STORAGE_KEY, raw);
    if (!saved) this.setLearningHubStatus("Browser storage could not save this Learning Hub change.", true);
    return Boolean(saved);
  };

  proto.setLearningHubStatus = function setLearningHubStatus(message, isError = false) {
    if (!this.domLearningHubStatus) return;
    this.domLearningHubStatus.textContent = String(message || "");
    this.domLearningHubStatus.classList.toggle("is-error", Boolean(isError));
  };

  proto.bindLearningHubEvents = function bindLearningHubEvents() {
    this.domLearningHubLauncher?.addEventListener("click", () => this.openLearningHub("atlas", this.domLearningHubLauncher));
    this.domLearningHubClose?.addEventListener("click", () => this.closeModals());
    this.domLearningHubModal?.addEventListener("click", (event) => {
      if (event.target === this.domLearningHubModal) this.closeModals();
      const tab = event.target.closest("[data-hub-view]");
      if (tab) this.setLearningHubView(tab.dataset.hubView, false);
      const action = event.target.closest("[data-hub-action]");
      if (action) this.handleLearningHubAction(action);
    });
    this.domLearningHubModal?.addEventListener("keydown", (event) => this.handleLearningHubKeydown(event));
    this.domLearningHubModal?.addEventListener("change", (event) => this.handleLearningHubInput(event));
    this.domLearningHubModal?.addEventListener("input", (event) => this.handleLearningHubInput(event));
  };

  const bindEvents = proto.bindEvents;
  proto.bindEvents = function bindEventsWithLearningHub() {
    bindEvents.call(this);
    this.bindLearningHubEvents();
  };

  proto.openLearningHub = function openLearningHub(view = "atlas", returnTarget = document.activeElement) {
    if (!this.domLearningHubModal || !this.domLearningHubDialog) return;
    this.closeModals();
    this.modalReturnFocus = returnTarget?.isConnected ? returnTarget : this.domLearningHubLauncher;
    this.domLearningHubModal.classList.add("active");
    this.domLearningHubModal.setAttribute("aria-hidden", "false");
    this.setLearningHubView(view, false);
    this.domLearningHubDialog.focus();
  };

  proto.setLearningHubView = function setLearningHubView(view, focus = false) {
    if (!VIEWS.some(([id]) => id === view)) view = "atlas";
    this.learningHubCurrentView = view;
    this.domLearningHubTabs?.querySelectorAll("[data-hub-view]").forEach((tab) => {
      const selected = tab.dataset.hubView === view;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    const activeTab = this.domLearningHubTabs?.querySelector(`[data-hub-view="${view}"]`);
    this.domLearningHubView?.setAttribute("aria-labelledby", activeTab?.id || "hub-tab-atlas");
    this.domLearningHubView?.replaceChildren();
    const renderer = {
      atlas: this.renderLearningHubAtlas,
      roadmaps: this.renderLearningHubRoadmaps,
      bridge: this.renderLearningHubBridge,
      dojo: this.renderLearningHubDojo,
      daily: this.renderLearningHubDailyPlan,
      passport: this.renderLearningHubPassport,
      "tech-stacks": this.renderLearningHubTechStacks
    }[view];
    renderer?.call(this);
    if (focus) activeTab?.focus();
  };

  proto.handleLearningHubKeydown = function handleLearningHubKeydown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      this.closeModals();
      return;
    }
    const tab = event.target.closest?.("[data-hub-view]");
    if (tab && ["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const tabs = [...(this.domLearningHubTabs?.querySelectorAll("[data-hub-view]") || [])];
      const index = tabs.indexOf(tab);
      const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      this.setLearningHubView(tabs[nextIndex]?.dataset.hubView, true);
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...(this.domLearningHubDialog?.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])') || [])]
      .filter((node) => !node.hidden && node.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      this.domLearningHubDialog?.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (document.activeElement === this.domLearningHubDialog) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }
    if (event.shiftKey && (document.activeElement === first || !this.domLearningHubDialog.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !this.domLearningHubDialog.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  };

  proto.handleLearningHubInput = function handleLearningHubInput(event) {
    const target = event.target;
    if (target.matches("[data-hub-filter]")) {
      const filter = target.dataset.hubFilter;
      const value = target.value;
      if (filter === "atlas-level") this.learningHubAtlasFilterLevel = value;
      else if (filter === "atlas-category") this.learningHubAtlasFilterCategory = value;
      else if (filter.startsWith("atlas-compare-")) {
        const index = Number(filter.slice("atlas-compare-".length));
        this.learningHubCompareCourses[index] = value || "";
        const seen = new Set();
        this.learningHubCompareCourses = this.learningHubCompareCourses.map((id, itemIndex) => {
          if (itemIndex === index || !id || seen.has(id)) return id;
          seen.add(id);
          return id;
        }).filter((id, itemIndex, all) => id && all.indexOf(id) === itemIndex).slice(0, 3);
      } else if (filter === "bridge-from") {
        this.learningHubBridgeFrom = value;
        if (this.learningHubBridgeTo === value) this.learningHubBridgeTo = sortedCourses(this).find((course) => course.id !== value)?.id || "";
      }
      else if (filter === "bridge-to") this.learningHubBridgeTo = value;
      else if (filter === "dojo-course") this.learningHubDojoCourse = value;
      else if (filter === "dojo-technique") this.learningHubDojoTechnique = value;
      else if (filter === "dojo-level") this.learningHubDojoLevel = value;
      else if (filter === "passport-course") this.learningHubPassportCourse = value;
      else if (filter === "stack-domain") this.learningHubStackDomain = value;
      else return;
      const focusKey = filter;
      this.setLearningHubView(this.learningHubCurrentView, false);
      this.domLearningHubView?.querySelector(`[data-hub-filter="${focusKey}"]`)?.focus();
      return;
    }
    if (target.matches('[data-hub-input="stack-search"]')) {
      const selectionStart = target.selectionStart;
      this.learningHubStackSearch = target.value.slice(0, 160);
      this.setLearningHubView("tech-stacks", false);
      const search = this.domLearningHubView?.querySelector('[data-hub-input="stack-search"]');
      search?.focus();
      if (Number.isInteger(selectionStart)) search?.setSelectionRange(selectionStart, selectionStart);
      return;
    }
    if (target.matches('[data-hub-input="daily-goal"]')) {
      this.learningHubState.goals.dailyMinutes = Math.max(5, Math.min(240, Number(target.value) || 20));
      this.saveLearningHubState();
      return;
    }
    if (target.matches('[data-hub-input="daily-reflection"]')) {
      const plan = this.getLearningHubTodayPlan();
      plan.reflection = target.value.slice(0, 1000);
      this.saveLearningHubState();
      return;
    }
    if (target.matches('[data-hub-input="atlas-note"]')) {
      const selection = this.learningHubAtlasSelection;
      if (!selection) return;
      const noteKey = `${selection.courseId}:${selection.skillId}`;
      const note = target.value.slice(0, 500);
      if (note) this.learningHubState.atlasNotes[noteKey] = note;
      else delete this.learningHubState.atlasNotes[noteKey];
      this.saveLearningHubState();
      return;
    }
  };

  proto.handleLearningHubAction = function handleLearningHubAction(target) {
    const action = target.dataset.hubAction;
    if (action === "select-atlas-cell") {
      this.learningHubAtlasSelection = { courseId: target.dataset.courseId, skillId: target.dataset.skillId };
      this.setLearningHubView("atlas", false);
      this.domLearningHubView?.querySelector("#hub-atlas-detail-heading")?.focus();
    } else if (action === "open-lesson") {
      this.openHubLesson(target.dataset.courseId, target.dataset.lessonId);
    } else if (action === "open-challenge") {
      this.openHubChallenge(target.dataset.challengeId);
    } else if (action === "open-exam") {
      this.openHubExam(target.dataset.courseId, false, target.dataset.skillId);
    } else if (action === "roadmap-next") {
      this.openHubRoadmapStep(target.dataset.roadmapId, Number(target.dataset.stepIndex));
    } else if (action === "set-bridge") {
      this.learningHubBridgeFrom = target.dataset.fromCourseId;
      this.learningHubBridgeTo = target.dataset.toCourseId;
      this.setLearningHubView("bridge", false);
    } else if (action === "select-kata") {
      this.learningHubDojoSelectedId = target.dataset.kataId;
      this.setLearningHubView("dojo", false);
      this.domLearningHubView?.querySelector("#hub-dojo-question-heading")?.focus();
    } else if (action === "grade-dojo") {
      this.gradeLearningHubKata();
    } else if (action === "move-dojo-step") {
      this.moveLearningHubDojoStep(target.dataset.kataId, target.dataset.stepId, Number(target.dataset.direction));
    } else if (action === "daily-open-review") {
      this.closeModals();
      this.openReviewModal();
      this.modalReturnFocus = this.domLearningHubLauncher;
      if (this.domReviewLanguageFilter) {
        this.domReviewLanguageFilter.value = this.currentCourseId;
        this.renderReviewDashboard();
      }
    } else if (action === "daily-open-exam") {
      this.openHubExam(this.currentCourseId, true);
    } else if (action === "daily-open-challenge") {
      const challenge = this.getDailyChallenge();
      if (challenge) this.openHubChallenge(challenge.id);
      else this.setLearningHubStatus("There is no challenge registered for the current track yet.");
    } else if (action === "daily-open-dojo") {
      this.learningHubDojoCourse = this.currentCourseId;
      this.setLearningHubView("dojo", false);
      this.domLearningHubView?.querySelector("#hub-dojo-title")?.focus();
    } else if (action === "daily-mark-step") {
      this.completeLearningHubStep(target.dataset.stepId);
    } else if (action === "export-passport") {
      this.exportLearningHubPassport();
    } else if (action === "grade-again") {
      this.learningHubDojoResult[target.dataset.kataId] = null;
      this.setLearningHubView("dojo", false);
      this.domLearningHubView?.querySelector("#hub-dojo-question-heading")?.focus();
    } else if (action === "select-stack") {
      this.learningHubSelectedStackId = target.dataset.stackId;
      this.setLearningHubView("tech-stacks", false);
      this.domLearningHubView?.querySelector("#hub-stack-detail-heading")?.focus();
    } else if (action === "select-stack-domain") {
      this.learningHubStackDomain = target.dataset.domain || "all";
      this.setLearningHubView("tech-stacks", false);
      [...(this.domLearningHubView?.querySelectorAll("[data-domain]") || [])].find((item) => item.dataset.domain === this.learningHubStackDomain)?.focus();
    } else if (action === "back-to-stacks") {
      this.learningHubSelectedStackId = null;
      this.setLearningHubView("tech-stacks", false);
      this.domLearningHubView?.querySelector("#hub-stack-list-heading")?.focus();
    } else if (action === "open-stack-track") {
      this.openHubCourse(target.dataset.courseId);
    } else if (action === "start-stack-exam") {
      this.launchTechStackExam(target.dataset.stackId, target);
    }
  };

  const closeModals = proto.closeModals;
  proto.closeModals = function closeModalsWithLearningHub() {
    this.domLearningHubModal?.classList.remove("active");
    this.domLearningHubModal?.setAttribute("aria-hidden", "true");
    return closeModals.call(this);
  };

  const buildQuickJumpItems = proto.buildQuickJumpItems;
  proto.buildQuickJumpItems = function buildQuickJumpItemsWithLearningHub() {
    const items = buildQuickJumpItems.call(this);
    VIEWS.forEach(([id, label]) => items.push({
      label: `Learning Hub · ${label}`,
      labelLower: `learning hub ${label}`.toLocaleLowerCase(),
      detail: "Cross-language study view",
      searchText: `learning hub ${label} atlas roadmaps bridge dojo daily passport`.toLocaleLowerCase(),
      action: () => this.openLearningHub(id, this.domBtnOpenQuickJump)
    }));
    const stackCatalog = this.getLearningHubTechStacks();
    (stackCatalog.stacks || []).forEach((stack) => items.push({
      label: `Tech Stack · ${stack.name}`,
      labelLower: `tech stack ${stack.name}`.toLocaleLowerCase(),
      detail: `${(stackCatalog.domains || []).find((domain) => domain.id === stack.domain)?.name || stack.domain} · walkthrough study guide`,
      searchText: `${stack.name} ${stack.tagline || ""} ${stack.summary || ""} ${(stack.layers || []).map((layer) => layer.technology).join(" ")}`.toLocaleLowerCase(),
      action: () => {
        this.learningHubSelectedStackId = stack.id;
        this.openLearningHub("tech-stacks", this.domBtnOpenQuickJump);
      }
    }));
    return items;
  };

  proto.getLearningHubTechStacks = function getLearningHubTechStacks() {
    return window.POLYGLOT_TECH_STACKS || { domains: [], stacks: [] };
  };

  proto.getLearningHubAtlas = function getLearningHubAtlas() {
    return window.POLYGLOT_SKILL_ATLAS || { skills: [], entries: [], roadmaps: [], bridges: [] };
  };

  proto.getLearningHubDojo = function getLearningHubDojo() {
    return window.POLYGLOT_TECHNIQUE_DOJO || { techniques: [], katas: [] };
  };

  proto.getLearningHubTodayPlan = function getLearningHubTodayPlan() {
    const date = localDateKey();
    let plan = this.learningHubState.planHistory.find((item) => item.date === date);
    if (!plan) {
      plan = { date, completedSteps: [], reflection: "", completedAt: null };
      this.learningHubState.planHistory.push(plan);
      this.learningHubState.planHistory.sort((a, b) => a.date.localeCompare(b.date));
      this.learningHubState.planHistory = this.learningHubState.planHistory.slice(-90);
      this.saveLearningHubState();
    }
    return plan;
  };

  proto.completeLearningHubStep = function completeLearningHubStep(stepId) {
    if (!DAILY_STEPS.includes(stepId)) return;
    const plan = this.getLearningHubTodayPlan();
    if (stepId === "reflection" && plan.reflection.trim().length < 20) {
      this.setLearningHubStatus("Write at least 20 characters in the reflection before completing this step.", true);
      return;
    }
    if (!plan.completedSteps.includes(stepId)) plan.completedSteps.push(stepId);
    if (plan.completedSteps.length === DAILY_STEPS.length && !plan.completedAt) {
      const today = localDateKey();
      const previous = this.learningHubState.streak.lastCompletedDate;
      const yesterday = localDateKey(new Date(Date.now() - DAY_MS));
      const current = previous === today ? this.learningHubState.streak.current : previous === yesterday ? this.learningHubState.streak.current + 1 : 1;
      this.learningHubState.streak.current = current;
      this.learningHubState.streak.best = Math.max(this.learningHubState.streak.best, current);
      this.learningHubState.streak.lastCompletedDate = today;
      plan.completedAt = new Date().toISOString();
    }
    this.saveLearningHubState();
    this.setLearningHubView("daily", false);
    this.setLearningHubStatus(plan.completedAt ? `Daily plan complete. Current streak: ${this.learningHubState.streak.current} day(s).` : "Step recorded in today's plan.");
    this.domLearningHubView?.querySelector("#hub-daily-title")?.focus();
  };

  proto.getDailyChallenge = function getDailyChallenge() {
    const progress = this.readLocalJSON("cc_challenge_bank_progress_v1", {});
    const list = this.challengeCatalog.filter((challenge) => challenge.courseId === this.currentCourseId);
    return list.find((challenge) => progress[challenge.id]?.status !== "solved") || list[0] || null;
  };

  proto.getDailyKata = function getDailyKata() {
    const dojo = this.getLearningHubDojo();
    const list = (dojo.katas || []).filter((kata) => kata.courseId === this.currentCourseId || kata.fromCourseId === this.currentCourseId || kata.toCourseId === this.currentCourseId);
    return list.find((kata) => (this.learningHubState.dojo[kata.id]?.bestScore || 0) < 80) || list[0] || null;
  };

  proto.getDailyWeakTopic = function getDailyWeakTopic() {
    const records = this.readLocalJSON("cc_adaptive_exam_v1", {});
    const track = records[this.currentCourseId];
    const topics = Object.entries(track?.topics || {}).filter(([, record]) => record.seen > 0);
    topics.sort((left, right) => (left[1].correct / left[1].seen) - (right[1].correct / right[1].seen));
    return topics[0] ? topics[0][0] : null;
  };

  proto.getLearningHubMastery = function getLearningHubMastery(courseId, skill) {
    const atlas = this.getLearningHubAtlas();
    const entry = (atlas.entries || []).find((item) => item.courseId === courseId && item.skillId === skill.id);
    if (!entry) return { score: null, parts: [], entry: null };
    const parts = [];
    const lessons = new Set(courseLessons(this.courses[courseId]).map((lesson) => lesson.id));
    const completed = new Set(this.readLocalJSON("cc_completed_lessons", this.completedLessons || []));
    const linkedLessons = (entry.lessonIds || []).filter((id) => lessons.has(id));
    if (linkedLessons.length) {
      const done = linkedLessons.filter((id) => completed.has(id)).length;
      parts.push({ label: "Completed lessons", value: done / linkedLessons.length, weight: 40, detail: `${done} of ${linkedLessons.length} linked lesson(s)` });
    }
    const challengeProgress = this.readLocalJSON("cc_challenge_bank_progress_v1", {});
    const linkedChallenges = (entry.challengeIds || []).filter((id) => this.challengeCatalog.some((challenge) => challenge.id === id));
    if (linkedChallenges.length) {
      const solved = linkedChallenges.filter((id) => challengeProgress[id]?.status === "solved").length;
      const solvedDates = linkedChallenges.map((id) => challengeProgress[id]?.solvedAt).filter(Boolean).sort();
      const dateText = solvedDates.length ? `; latest recorded solve ${solvedDates[solvedDates.length - 1]}` : "";
      parts.push({ label: "Solved challenges", value: solved / linkedChallenges.length, weight: 25, detail: `${solved} of ${linkedChallenges.length} linked challenge(s)${dateText}` });
    }
    const examRecords = this.readLocalJSON("cc_adaptive_exam_v1", {});
    const exam = examRecords[courseId];
    const matchText = normalize(`${skill.id} ${skill.title}`);
    const words = matchText.split(" ").filter((word) => word.length > 3);
    const topicEntries = Object.entries(exam?.topics || {}).filter(([topic, record]) => {
      const normalized = normalize(topic);
      return record.seen > 0 && (normalized === matchText || normalized.includes(normalize(skill.id).replace(/-/g, " ")) || words.some((word) => normalized.includes(word)));
    });
    if (topicEntries.length) {
      const seen = topicEntries.reduce((sum, [, record]) => sum + record.seen, 0);
      const correct = topicEntries.reduce((sum, [, record]) => sum + record.correct, 0);
      const missDates = topicEntries.map(([, record]) => record.lastMissedAt).filter(Boolean).sort();
      const dateText = missDates.length ? `; latest miss ${missDates[missDates.length - 1]}` : "";
      parts.push({ label: "Teaching Exam topic evidence", value: seen ? correct / seen : 0, weight: 25, detail: `${correct} correct of ${seen} recorded response(s) across ${topicEntries.length} matching topic(s)${dateText}` });
    }
    let questionGroups = [];
    if (typeof this.getReviewSkillGroups === "function") {
      questionGroups = this.getReviewSkillGroups(courseId).filter((group) => {
        const groupText = normalize(`${group.skillId} ${group.skillName} ${(group.questions || []).map((q) => `${q.topic} ${q.title} ${q.skillName}`).join(" ")}`);
        return group.skillId === `${courseId}:${skill.id}` || groupText.includes(normalize(skill.id).replace(/-/g, " ")) || words.some((word) => groupText.includes(word));
      });
    }
    if (questionGroups.length) {
      const reviews = this.readLocalJSON("cc_spaced_reviews", {});
      const records = questionGroups.map((group) => reviews[group.skillId]).filter(Boolean);
      if (records.length) {
        const best = records.reduce((current, item) => (Date.parse(item.lastReviewedAt || "") || 0) > (Date.parse(current.lastReviewedAt || "") || 0) ? item : current);
        const retained = best.lastResult === "correct" && Date.parse(best.dueAt || "") > Date.now();
        const value = best.lastResult === "correct" ? (retained ? 1 : 0.5) : 0;
        parts.push({ label: "Spaced Review evidence", value, weight: 10, detail: best.lastResult === "correct" ? `Last recall was correct on ${best.lastReviewedAt || "an unrecorded date"}; next due ${best.dueAt || "date not recorded"}${retained ? " (not due yet)" : " (now due)"}` : `The most recent recall needs another attempt${best.lastReviewedAt ? ` (recorded ${best.lastReviewedAt})` : ""}.` });
      }
    }
    const totalWeight = parts.reduce((sum, part) => sum + part.weight, 0);
    const score = totalWeight ? roundPercent(parts.reduce((sum, part) => sum + part.value * part.weight, 0) / totalWeight * 100) : null;
    return { score, parts, entry };
  };

  proto.renderLearningHubAtlas = function renderLearningHubAtlas() {
    const root = this.domLearningHubView;
    const atlas = this.getLearningHubAtlas();
    const courses = sortedCourses(this);
    const skills = (atlas.skills || []).filter((skill) => this.learningHubAtlasFilterLevel === "all" || skill.level === this.learningHubAtlasFilterLevel);
    const categories = [...new Set(courses.map((course) => course.catalog?.category || course.catalog?.kind || "Other"))].sort();
    const visibleCourses = courses.filter((course) => this.learningHubAtlasFilterCategory === "all" || (course.catalog?.category || course.catalog?.kind || "Other") === this.learningHubAtlasFilterCategory);
    const intro = el("section", "hub-intro");
    add(intro, el("h3", "", "Skill × language map"));
    add(intro, el("p", "", "Mastery is calculated from your saved lesson completions (40%), solved linked challenges (25%), matching Teaching Exam responses (25%), and matching spaced-review evidence (10%). Sources that do not exist for a cell are excluded and the remaining weights are normalized. No mastery score is stored; this is a personal study signal, not a certification."));
    add(root, intro);
    const filters = el("div", "hub-filter-row");
    add(filters, makeSelect("Skill level", [{ label: "All levels", value: "all" }, ...LEVELS.map((level) => ({ label: level, value: level }))], this.learningHubAtlasFilterLevel, "atlas-level"));
    add(filters, makeSelect("Track category", [{ label: "All categories", value: "all" }, ...categories.map((category) => ({ label: category, value: category }))], this.learningHubAtlasFilterCategory, "atlas-category"));
    add(root, filters);
    const comparison = el("section", "hub-comparison");
    add(comparison, el("h3", "", "Compare up to 3 idioms"));
    add(comparison, el("p", "hub-muted", "Choose tracks to compare how the same skill is expressed and where assumptions differ."));
    const compareControls = el("div", "hub-filter-row");
    const trackOptions = [{ label: "Choose a track", value: "" }, ...courses.map((course) => ({ label: course.name, value: course.id }))];
    for (let index = 0; index < 3; index++) {
      const wrap = makeSelect(`Language ${index + 1}`, trackOptions, this.learningHubCompareCourses[index] || "", `atlas-compare-${index}`);
      add(compareControls, wrap);
    }
    add(comparison, compareControls);
    const comparisonResult = el("div", "hub-comparison-result");
    this.renderLearningHubComparison(comparisonResult);
    add(comparison, comparisonResult);
    add(root, comparison);

    const matrixRegion = el("div", "hub-atlas-scroll");
    matrixRegion.setAttribute("role", "region");
    matrixRegion.setAttribute("aria-label", "Skill Atlas mastery heatmap; scroll horizontally to compare tracks");
    const table = el("table", "hub-atlas-table");
    const head = el("thead");
    const headerRow = el("tr");
    add(headerRow, el("th", "hub-skill-column", "Skill"));
    visibleCourses.forEach((course) => {
      const th = el("th", "hub-course-column");
      th.scope = "col";
      th.title = course.name;
      add(th, el("span", "hub-course-short", course.name));
      add(headerRow, th);
    });
    add(head, headerRow);
    add(table, head);
    const body = el("tbody");
    skills.forEach((skill) => {
      const row = el("tr");
      const th = el("th", "hub-skill-name", skill.title);
      th.scope = "row";
      const level = el("small", "hub-skill-level", skill.level);
      add(th, level);
      add(row, th);
      visibleCourses.forEach((course) => {
        const td = el("td", "hub-mastery-cell-wrap");
        const mastery = this.getLearningHubMastery(course.id, skill);
        const display = mastery.score === null ? "—" : `${mastery.score}%`;
        const cell = button(display, "select-atlas-cell", { courseId: course.id, skillId: skill.id }, `hub-mastery-cell ${mastery.score === null ? "is-empty" : mastery.score >= 75 ? "is-strong" : mastery.score >= 40 ? "is-growing" : "is-starting"}`);
        cell.setAttribute("aria-label", `${skill.title} in ${course.name}: ${mastery.score === null ? "no linked evidence" : `${mastery.score} percent derived mastery`}. Open evidence details.`);
        add(td, cell);
        add(row, td);
      });
      add(body, row);
    });
    add(table, body);
    add(matrixRegion, table);
    add(root, matrixRegion);
    if (this.learningHubAtlasSelection) this.renderLearningHubAtlasDetail(root, this.learningHubAtlasSelection.courseId, this.learningHubAtlasSelection.skillId);
  };

  proto.renderLearningHubComparison = function renderLearningHubComparison(container) {
    const atlas = this.getLearningHubAtlas();
    const ids = this.learningHubCompareCourses.slice(0, 3);
    if (!ids.length) {
      add(container, el("p", "hub-empty", "Select one or more tracks to begin a comparison."));
      return;
    }
    (atlas.skills || []).forEach((skill) => {
      const row = el("section", "hub-compare-skill");
      add(row, el("h4", "", skill.title));
      const columns = el("div", "hub-compare-columns");
      ids.forEach((courseId) => {
        const course = this.courses[courseId];
        const entry = (atlas.entries || []).find((item) => item.courseId === courseId && item.skillId === skill.id);
        if (!entry) return;
        const card = el("article", "hub-compare-card");
        add(card, el("h5", "", course?.name || courseId));
        add(card, el("p", "hub-muted", entry.applicability === "adapted" ? `Adapted mapping: ${entry.adaptedMeaning || ""}` : entry.applicability === "not-applicable" ? `Not applicable: ${entry.adaptedMeaning || ""}` : entry.idiom?.caption || "Native idiom"));
        const code = el("pre", "hub-code");
        add(code, el("code", "", entry.idiom?.code || "No example registered."));
        add(card, code);
        add(card, el("p", "", `Why it works: ${entry.whyItWorks || "No explanation supplied."}`));
        add(card, el("p", "hub-pitfall", `Pitfall: ${entry.pitfall || "No pitfall supplied."}`));
        add(card, el("p", "hub-muted", entry.versionNote || "Version baseline not supplied."));
        add(columns, card);
      });
      add(row, columns);
      add(container, row);
    });
  };

  proto.renderLearningHubAtlasDetail = function renderLearningHubAtlasDetail(root, courseId, skillId) {
    const atlas = this.getLearningHubAtlas();
    const skill = (atlas.skills || []).find((item) => item.id === skillId);
    const course = this.courses[courseId];
    const mastery = skill && this.getLearningHubMastery(courseId, skill);
    if (!skill || !course || !mastery?.entry) return;
    const panel = el("section", "hub-atlas-detail");
    panel.setAttribute("aria-labelledby", "hub-atlas-detail-heading");
    const heading = el("h3", "", `${skill.title} · ${course.name}`);
    heading.id = "hub-atlas-detail-heading";
    heading.tabIndex = -1;
    add(panel, heading);
    add(panel, el("p", "", mastery.score === null ? "No evidence is linked to this cell yet." : `Derived value: ${mastery.score}%. The score combines only available evidence sources; it is not a grade or credential.`));
    const evidence = el("ul", "hub-evidence-list");
    mastery.parts.forEach((part) => add(evidence, el("li", "", `${part.label}: ${part.detail} · ${Math.round(part.value * 100)}% of this source · weight ${part.weight}%`)));
    if (!mastery.parts.length) add(evidence, el("li", "", "No linked evidence source is available for this entry."));
    add(panel, evidence);
    const noteKey = `${courseId}:${skillId}`;
    add(panel, makeTextArea("Personal note for this skill and track", this.learningHubState.atlasNotes[noteKey] || "", 500, "atlas-note", "Write a boundary, question, or reminder for your next session."));
    const actions = el("div", "hub-action-row");
    const firstLesson = mastery.entry.lessonIds?.[0];
    if (firstLesson) add(actions, button("Open lesson", "open-lesson", { courseId, lessonId: firstLesson }, "btn-cc primary"));
    const challengeId = mastery.entry.challengeIds?.[0];
    if (challengeId) add(actions, button("Open challenge", "open-challenge", { challengeId }, "btn-cc"));
    add(actions, button("Open exam on this skill", "open-exam", { courseId, skillId }, "btn-cc"));
    add(panel, actions);
    add(root, panel);
  };

  proto.getLearningHubRoadmapProgress = function getLearningHubRoadmapProgress(step) {
    const completed = new Set(this.readLocalJSON("cc_completed_lessons", this.completedLessons || []));
    const lessons = (step.lessonIds || []).filter((id) => courseLessons(this.courses[step.courseId]).some((lesson) => lesson.id === id));
    const done = lessons.filter((id) => completed.has(id)).length;
    let score = lessons.length ? done / lessons.length : 0;
    let detail = `${done} of ${lessons.length} linked lesson(s) complete`;
    let challengeIds = [];
    if (step.challengePackId) {
      challengeIds = this.challengeCatalog.filter((challenge) => challenge.packId === step.challengePackId && challenge.courseId === step.courseId).map((challenge) => challenge.id);
      if (challengeIds.length) {
        const progress = this.readLocalJSON("cc_challenge_bank_progress_v1", {});
        const solved = challengeIds.filter((id) => progress[id]?.status === "solved").length;
        const lessonRatio = lessons.length ? done / lessons.length : null;
        const challengeRatio = solved / challengeIds.length;
        score = lessonRatio === null ? challengeRatio : (lessonRatio * 0.7 + challengeRatio * 0.3);
        detail += ` · ${solved} of ${challengeIds.length} pack problem(s) solved`;
      }
    }
    return { score, percent: roundPercent(score * 100), detail, lessons, challengeIds };
  };

  proto.renderLearningHubRoadmaps = function renderLearningHubRoadmaps() {
    const root = this.domLearningHubView;
    const atlas = this.getLearningHubAtlas();
    add(root, el("h3", "", "Goal roadmaps"));
    add(root, el("p", "hub-intro-text", "These paths sequence concepts and practice from the registered curricula. Progress is derived from your completed lessons and linked challenge results. A roadmap is a study guide, not a job guarantee."));
    if (!(atlas.roadmaps || []).length) {
      add(root, el("p", "hub-empty", "No roadmaps are registered yet."));
      return;
    }
    (atlas.roadmaps || []).forEach((roadmap) => {
      const card = el("article", "hub-roadmap-card");
      add(card, el("h3", "", roadmap.title || "Learning path"));
      add(card, el("p", "", roadmap.goal || ""));
      add(card, el("p", "hub-muted", roadmap.whyThisOrder || ""));
      add(card, el("p", "hub-note", roadmap.note || "Study guide only; outcomes depend on practice and context."));
      const list = el("ol", "hub-roadmap-steps");
      let nextIndex = -1;
      (roadmap.steps || []).forEach((step, index) => {
        const progress = this.getLearningHubRoadmapProgress(step);
        if (nextIndex < 0 && progress.percent < 100) nextIndex = index;
        const item = el("li", "hub-roadmap-step");
        const course = this.courses[step.courseId];
        add(item, el("strong", "", `${index + 1}. ${course?.name || step.courseId}`));
        add(item, el("p", "", step.rationale || ""));
        add(item, el("p", "hub-muted", `${progress.percent}% · ${progress.detail}`));
        const bar = el("progress", "hub-progress");
        bar.max = 100;
        bar.value = progress.percent;
        bar.setAttribute("aria-label", `${course?.name || step.courseId} roadmap step ${index + 1} progress`);
        add(item, bar);
        if (progress.percent < 100) add(item, button("Open step", "roadmap-next", { roadmapId: roadmap.id, stepIndex: index }, "btn-cc"));
        add(list, item);
      });
      if (nextIndex >= 0) {
        const next = button(`Recommended next: step ${nextIndex + 1}`, "roadmap-next", { roadmapId: roadmap.id, stepIndex: nextIndex }, "btn-cc primary hub-next-step");
        add(card, next);
      } else add(card, el("p", "hub-success", "All registered steps show complete from the available lesson and challenge evidence."));
      add(card, list);
      add(root, card);
    });
  };

  proto.openHubRoadmapStep = function openHubRoadmapStep(roadmapId, stepIndex) {
    const roadmap = (this.getLearningHubAtlas().roadmaps || []).find((item) => item.id === roadmapId);
    const step = roadmap?.steps?.[stepIndex];
    if (!step) return;
    const progress = this.getLearningHubRoadmapProgress(step);
    const completed = new Set(this.readLocalJSON("cc_completed_lessons", this.completedLessons || []));
    const lessonId = progress.lessons.find((id) => !completed.has(id));
    if (lessonId) {
      this.openHubLesson(step.courseId, lessonId);
      return;
    }
    const challengeId = progress.challengeIds.find((id) => this.readLocalJSON("cc_challenge_bank_progress_v1", {})[id]?.status !== "solved");
    if (challengeId) {
      this.openHubChallenge(challengeId);
      return;
    }
    const firstLessonId = progress.lessons[0];
    if (firstLessonId) this.openHubLesson(step.courseId, firstLessonId);
    else this.openHubExam(step.courseId);
  };

  proto.renderLearningHubBridge = function renderLearningHubBridge() {
    const root = this.domLearningHubView;
    const atlas = this.getLearningHubAtlas();
    const courses = sortedCourses(this);
    add(root, el("h3", "", "Language Bridge"));
    add(root, el("p", "hub-intro-text", "Choose a language you know and a language you are learning. Curated bridges explain the main mental-model shifts; otherwise, the Atlas compares the same skill entries side by side."));
    const row = el("div", "hub-filter-row");
    const options = courses.map((course) => ({ label: course.name, value: course.id }));
    add(row, makeSelect("I know", options, this.learningHubBridgeFrom || this.currentCourseId, "bridge-from"));
    add(row, makeSelect("I am learning", options.filter((option) => option.value !== (this.learningHubBridgeFrom || this.currentCourseId)), this.learningHubBridgeTo || options.find((option) => option.value !== this.currentCourseId)?.value || "", "bridge-to"));
    add(root, row);
    const fromId = this.learningHubBridgeFrom || this.currentCourseId;
    const toId = this.learningHubBridgeTo || options.find((option) => option.value !== fromId)?.value;
    if (!toId || fromId === toId) {
      add(root, el("p", "hub-empty", "Choose two different registered tracks."));
      return;
    }
    const bridge = (atlas.bridges || []).find((item) => item.fromCourseId === fromId && item.toCourseId === toId);
    if (bridge) {
      const card = el("article", "hub-bridge-card");
      add(card, el("h4", "", `${this.courses[fromId]?.name || fromId} → ${this.courses[toId]?.name || toId}`));
      (bridge.mentalModelShifts || []).forEach((item) => add(card, el("p", "", item)));
      sourceList(card, "Common gotchas", bridge.topGotchas || []);
      const maps = el("div", "hub-idiom-map");
      (bridge.idiomMap || []).forEach((pair) => {
        const item = el("article", "hub-idiom-pair");
        const fromCode = el("pre", "hub-code");
        add(fromCode, el("code", "", pair.from || pair.fromCode || ""));
        const toCode = el("pre", "hub-code");
        add(toCode, el("code", "", pair.to || pair.toCode || ""));
        add(item, fromCode);
        add(item, toCode);
        add(maps, item);
      });
      add(card, maps);
      if (bridge.firstWeekPlan) {
        const plan = el("ol", "hub-first-week-plan");
        bridge.firstWeekPlan.forEach((item) => add(plan, el("li", "", item)));
        add(card, plan);
        if (bridge.firstWeekSummary) add(card, el("p", "hub-note", bridge.firstWeekSummary));
      }
      add(root, card);
      return;
    }
    add(root, el("p", "hub-note", "No curated bridge is registered for this direction. The following table is generated from matching Skill Atlas entries; compare the examples and version notes instead of assuming the syntax is interchangeable."));
    const generated = el("div", "hub-generated-bridge");
    (atlas.skills || []).forEach((skill) => {
      const from = (atlas.entries || []).find((entry) => entry.courseId === fromId && entry.skillId === skill.id);
      const to = (atlas.entries || []).find((entry) => entry.courseId === toId && entry.skillId === skill.id);
      if (!from || !to) return;
      const card = el("article", "hub-bridge-skill");
      add(card, el("h4", "", skill.title));
      [[this.courses[fromId]?.name || fromId, from], [this.courses[toId]?.name || toId, to]].forEach(([name, entry]) => {
        add(card, el("h5", "", name));
        if (entry.applicability === "adapted") add(card, el("p", "hub-muted", `Adapted meaning: ${entry.adaptedMeaning || ""}`));
        const code = el("pre", "hub-code");
        add(code, el("code", "", entry.idiom?.code || ""));
        add(card, code);
        add(card, el("p", "", entry.whyItWorks || ""));
        add(card, el("p", "hub-pitfall", entry.pitfall || ""));
      });
      add(generated, card);
    });
    add(root, generated);
  };

  proto.getVisibleLearningHubKatas = function getVisibleLearningHubKatas() {
    const katas = this.getLearningHubDojo().katas || [];
    return katas.filter((kata) => {
      const trackMatch = kata.courseId === this.learningHubDojoCourse || kata.fromCourseId === this.learningHubDojoCourse || kata.toCourseId === this.learningHubDojoCourse;
      return trackMatch && (this.learningHubDojoTechnique === "all" || kata.technique === this.learningHubDojoTechnique) && (this.learningHubDojoLevel === "all" || kata.level === this.learningHubDojoLevel);
    });
  };

  proto.renderLearningHubDojo = function renderLearningHubDojo() {
    const root = this.domLearningHubView;
    const courses = sortedCourses(this);
    const dojo = this.getLearningHubDojo();
    const title = el("h3", "", "Technique Dojo");
    title.id = "hub-dojo-title";
    title.tabIndex = -1;
    add(root, title);
    add(root, el("p", "hub-intro-text", "Answer-key grading only: code artifacts are displayed as text and are never executed. A missed kata enters an existing Spaced Review skill queue when a related practice prompt is available."));
    const filters = el("div", "hub-filter-row");
    add(filters, makeSelect("Track", courses.map((course) => ({ label: course.name, value: course.id })), this.learningHubDojoCourse || this.currentCourseId, "dojo-course"));
    add(filters, makeSelect("Technique", [{ label: "All techniques", value: "all" }, ...(dojo.techniques || []).map((item) => ({ label: item.title, value: item.id }))], this.learningHubDojoTechnique, "dojo-technique"));
    add(filters, makeSelect("Level", [{ label: "All levels", value: "all" }, ...LEVELS.map((level) => ({ label: level, value: level }))], this.learningHubDojoLevel, "dojo-level"));
    add(root, filters);
    const layout = el("div", "hub-dojo-layout");
    const list = el("nav", "hub-dojo-list");
    list.setAttribute("aria-label", "Katas");
    const visible = this.getVisibleLearningHubKatas();
    if (!visible.length) add(list, el("p", "hub-empty", "No kata is registered for this track and filter. If a walkthrough pack is added later, it will appear here automatically."));
    visible.forEach((kata) => {
      const record = this.learningHubState.dojo[kata.id];
      const item = button(`${kata.title} · ${record?.bestScore ?? "—"}%`, "select-kata", { kataId: kata.id }, `hub-kata-select ${kata.id === this.learningHubDojoSelectedId ? "is-selected" : ""}`);
      item.setAttribute("aria-current", kata.id === this.learningHubDojoSelectedId ? "true" : "false");
      add(list, item);
    });
    add(layout, list);
    const detail = el("section", "hub-kata-detail");
    const selected = visible.find((kata) => kata.id === this.learningHubDojoSelectedId) || visible[0];
    if (selected) {
      this.learningHubDojoSelectedId = selected.id;
      this.renderLearningHubKata(selected, detail);
    } else add(detail, el("p", "hub-empty", "Choose a kata to review its scenario."));
    add(layout, detail);
    add(root, layout);
  };

  proto.renderLearningHubKata = function renderLearningHubKata(kata, container) {
    const heading = el("h4", "", kata.title);
    heading.id = "hub-dojo-question-heading";
    heading.tabIndex = -1;
    add(container, heading);
    add(container, el("p", "hub-kata-meta", `${kata.technique} · ${kata.level} · ${kata.executionNote || "Static answer-key grading; code is not executed."}`));
    add(container, el("p", "", kata.scenario || ""));
    add(container, el("p", "hub-note", `Mental model: ${kata.mentalModel || ""}`));
    add(container, el("p", "hub-pitfall", `Boundary rule: ${kata.edgeCaseRule || ""}`));
    if (kata.technique === "translate") {
      const fromName = this.courses[kata.fromCourseId]?.name || kata.fromCourseId;
      const toName = this.courses[kata.toCourseId]?.name || kata.toCourseId;
      add(container, el("p", "hub-kata-meta", `Translate from ${fromName} to ${toName}.`));
    }
    const form = el("form", "hub-kata-form");
    form.dataset.kataId = kata.id;
    form.addEventListener("submit", (event) => event.preventDefault());
    this.renderLearningHubKataArtifact(kata, form);
    const hints = el("details", "hub-hints");
    add(hints, el("summary", "", "Progressive hints"));
    (kata.hints || []).forEach((hint, index) => add(hints, el("p", "", `Hint ${index + 1}: ${hint}`)));
    add(form, hints);
    add(form, button("Check my reasoning", "grade-dojo", { kataId: kata.id }, "btn-cc primary"));
    add(container, form);
    const result = this.learningHubDojoResult[kata.id];
    if (result) this.renderLearningHubKataResult(kata, result, container);
    const links = el("div", "hub-action-row");
    for (const lessonId of kata.relatedLessonIds || []) {
      const courseId = kata.courseId || (courseLessons(this.courses[kata.fromCourseId]).some((lesson) => lesson.id === lessonId) ? kata.fromCourseId : kata.toCourseId);
      add(links, button("Open related lesson", "open-lesson", { courseId, lessonId }, "btn-cc"));
    }
    add(container, links);
  };

  proto.renderLearningHubKataArtifact = function renderLearningHubKataArtifact(kata, form) {
    const artifact = kata.artifact || {};
    const codeLines = Array.isArray(artifact.lines) ? artifact.lines : [];
    if (kata.technique === "translate" && artifact.sourceCode) {
      const source = el("pre", "hub-code hub-kata-code");
      add(source, el("code", "", artifact.sourceCode));
      add(form, el("p", "hub-instruction", "Source snippet"));
      add(form, source);
    }
    if (codeLines.length) {
      const pre = el("pre", "hub-code hub-kata-code");
      const code = el("code");
      code.textContent = codeLines.map((line) => `${line.line}. ${line.code}`).join("\n");
      add(pre, code);
      add(form, pre);
    }
    if (kata.technique === "code-review") {
      add(form, el("p", "hub-instruction", artifact.instruction || "Mark each issue line and its category. Avoid false positives."));
      const rows = el("div", "hub-review-lines");
      codeLines.forEach((line) => {
        const row = el("div", "hub-review-line");
        const flag = el("label", "hub-review-flag");
        const check = el("input");
        check.type = "checkbox";
        check.dataset.dojoLine = String(line.line);
        add(flag, check);
        add(flag, el("span", "", `Flag line ${line.line}`));
        add(row, flag);
        const categories = el("fieldset", "hub-review-categories");
        categories.hidden = true;
        add(categories, el("legend", "", `Issue categories for line ${line.line}`));
        ISSUE_CATEGORIES.forEach((category) => {
          const categoryLabel = el("label", "hub-review-category");
          const categoryInput = el("input");
          categoryInput.type = "checkbox";
          categoryInput.value = category;
          categoryInput.dataset.dojoCategory = String(line.line);
          categoryInput.setAttribute("aria-label", `Category ${category} for line ${line.line}`);
          add(categoryLabel, categoryInput);
          add(categoryLabel, el("span", "", category));
          add(categories, categoryLabel);
        });
        check.addEventListener("change", () => {
          categories.hidden = !check.checked;
          if (!check.checked) categories.querySelectorAll("input").forEach((input) => { input.checked = false; });
        });
        add(row, categories);
        add(rows, row);
      });
      add(form, rows);
    } else if (["refactor", "performance", "security-audit", "debug-trace", "translate"].includes(kata.technique)) {
      let options = [];
      let keyName = "option";
      if (kata.technique === "refactor") options = artifact.options || [];
      else if (kata.technique === "performance") options = artifact.options || [];
      else if (kata.technique === "security-audit") {
        add(form, this.learningHubNumberSelect("Untrusted source line", codeLines, "dojo-source-line"));
        add(form, this.learningHubNumberSelect("Sensitive sink line", codeLines, "dojo-sink-line"));
        options = artifact.defenses || [];
      } else if (kata.technique === "debug-trace") {
        add(form, el("p", "hub-debug-observation", `Input: ${artifact.input || ""} · Expected: ${artifact.expectedOutput || ""} · Observed: ${artifact.failingOutput || ""}`));
        add(form, el("h5", "", "Trace"));
        const trace = el("ol", "hub-debug-trace");
        (artifact.trace || []).forEach((step) => add(trace, el("li", "", step)));
        add(form, trace);
        add(form, this.learningHubOptionField("First divergence", artifact.divergenceOptions || [], "dojo-divergence"));
        add(form, this.learningHubOptionField("Smallest reproduction", artifact.minimalRepros || [], "dojo-repro"));
        return;
      } else if (kata.technique === "translate") options = artifact.options || [];
      const field = this.learningHubOptionField(kata.technique === "security-audit" ? "Defense" : "Choose the best answer", options, `dojo-${keyName}`);
      add(form, field);
      if (kata.technique === "refactor") this.renderLearningHubRefactorOrder(kata, form);
      if (kata.technique === "translate") {
        const trap = el("label", "hub-field hub-field-wide");
        add(trap, el("span", "hub-field-label", "Name the semantic trap"));
        const input = el("input", "hub-text-input");
        input.type = "text";
        input.maxLength = 120;
        input.dataset.dojoTrap = "true";
        add(trap, input);
        add(form, trap);
      }
    }
  };

  proto.learningHubNumberSelect = function learningHubNumberSelect(labelText, lines, dataKey) {
    const wrap = el("label", "hub-field");
    add(wrap, el("span", "hub-field-label", labelText));
    const select = el("select", "hub-select");
    select.setAttribute(`data-${dataKey}`, "true");
    const placeholder = el("option", "", "Choose a line");
    placeholder.value = "";
    add(select, placeholder);
    lines.forEach((line) => {
      const option = el("option", "", `Line ${line.line}`);
      option.value = String(line.line);
      add(select, option);
    });
    add(wrap, select);
    return wrap;
  };

  proto.learningHubOptionField = function learningHubOptionField(labelText, options, dataKey) {
    const fieldset = el("fieldset", "hub-choice-field");
    add(fieldset, el("legend", "", labelText));
    const name = `hub-${dataKey.replace(/[^a-z0-9_-]/gi, "-")}`;
    (options || []).forEach((option, index) => {
      const label = el("label", "hub-choice-card");
      const input = el("input");
      input.type = "radio";
      input.name = name;
      input.value = option.id || String(index);
      input.setAttribute(`data-${dataKey}`, "true");
      add(label, input);
      const body = el("span", "hub-choice-body");
      add(body, el("strong", "", option.text || option.code || option.id || `Option ${index + 1}`));
      if (option.code && option.text) {
        const code = el("pre", "hub-code");
        add(code, el("code", "", option.code));
        add(body, code);
      }
      add(label, body);
      add(fieldset, label);
    });
    return fieldset;
  };

  proto.renderLearningHubRefactorOrder = function renderLearningHubRefactorOrder(kata, form) {
    const steps = kata.artifact.safeRefactoringSteps || [];
    if (!steps.length) return;
    const title = el("h5", "", "Order the safe refactoring steps");
    add(form, title);
    const start = this.learningHubDojoOrder[kata.id] || steps.map((step) => step.id);
    const list = el("ol", "hub-order-list");
    start.forEach((stepId, index) => {
      const step = steps.find((item) => item.id === stepId);
      if (!step) return;
      const item = el("li", "hub-order-item");
      add(item, el("span", "", step.text));
      const move = el("div", "hub-order-buttons");
      const up = button("Move up", "move-dojo-step", { kataId: kata.id, stepId, direction: -1 }, "btn-cc hub-move-step");
      up.disabled = index === 0;
      const down = button("Move down", "move-dojo-step", { kataId: kata.id, stepId, direction: 1 }, "btn-cc hub-move-step");
      down.disabled = index === start.length - 1;
      add(move, up);
      add(move, down);
      add(item, move);
      add(list, item);
    });
    add(form, list);
  };

  proto.moveLearningHubDojoStep = function moveLearningHubDojoStep(kataId, stepId, direction) {
    const kata = this.getLearningHubDojo().katas.find((item) => item.id === kataId);
    if (!kata) return;
    const steps = kata.artifact?.safeRefactoringSteps || [];
    const current = this.learningHubDojoOrder[kataId] || steps.map((step) => step.id);
    const index = current.indexOf(stepId);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= current.length) return;
    [current[index], current[next]] = [current[next], current[index]];
    this.learningHubDojoOrder[kataId] = current;
    this.setLearningHubView("dojo", false);
    const restore = [...(this.domLearningHubView?.querySelectorAll('[data-hub-action="move-dojo-step"]') || [])]
      .find((node) => node.dataset.stepId === stepId && Number(node.dataset.direction) === direction);
    const fallback = restore?.disabled
      ? [...(this.domLearningHubView?.querySelectorAll('[data-hub-action="move-dojo-step"]') || [])]
        .find((node) => node.dataset.stepId === stepId && Number(node.dataset.direction) === -direction && !node.disabled)
      : restore;
    fallback?.focus();
  };

  proto.gradeLearningHubKata = function gradeLearningHubKata() {
    const kataId = this.domLearningHubView?.querySelector(".hub-kata-form")?.dataset.kataId;
    const kata = this.getLearningHubDojo().katas.find((item) => item.id === kataId);
    if (!kata) return;
    const form = this.domLearningHubView.querySelector(".hub-kata-form");
    const answers = kata.answerKey || {};
    const feedback = [];
    let score = 0;
    if (kata.technique === "code-review") {
      const issues = answers.issues || [];
      const decoys = answers.decoyLines || [];
      const selected = [...form.querySelectorAll("[data-dojo-line]:checked")].map((input) => Number(input.dataset.dojoLine));
      const categoriesFor = (line) => [...form.querySelectorAll(`[data-dojo-category="${line}"]:checked`)].map((input) => input.value);
      const correct = issues.filter((issue) => selected.includes(issue.line) && categoriesFor(issue.line).includes(issue.category));
      const falsePositives = decoys.filter((decoy) => selected.includes(decoy.line));
      score = roundPercent((correct.length / Math.max(1, issues.length) * 80) + ((decoys.length - falsePositives.length) / Math.max(1, decoys.length) * 20));
      issues.forEach((issue) => feedback.push({ title: `Line ${issue.line} · ${issue.category} · ${issue.severity}`, text: `${selected.includes(issue.line) && categoriesFor(issue.line).includes(issue.category) ? "Correctly identified." : "Review this issue."} ${issue.explanation}` }));
      decoys.forEach((decoy) => feedback.push({ title: `Line ${decoy.line} · explained false positive`, text: `${selected.includes(decoy.line) ? "This selection lost points. " : "Correctly left unflagged. "}${decoy.explanation}` }));
      selected.filter((line) => !issues.some((issue) => issue.line === line) && !decoys.some((decoy) => decoy.line === line)).forEach((line) => feedback.push({ title: `Line ${line} · unsupported flag`, text: "This line is not part of the answer key. False positives reduce review precision." }));
    } else if (kata.technique === "refactor") {
      const selected = form.querySelector("[data-dojo-option]:checked")?.value;
      const right = selected === answers.correctOptionId;
      const options = kata.artifact.options || [];
      const chosen = options.find((option) => option.id === selected);
      const actualOrder = this.learningHubDojoOrder[kata.id] || (kata.artifact.safeRefactoringSteps || []).map((step) => step.id);
      const correctOrder = answers.safeStepOrder || [];
      const exact = actualOrder.filter((id, index) => correctOrder[index] === id).length;
      score = roundPercent((right ? 60 : 0) + exact / Math.max(1, correctOrder.length) * 40);
      feedback.push({ title: right ? "Behavior choice" : "Behavior choice needs another look", text: right ? chosen?.whyWrong || "The selected rewrite preserves the stated contract." : chosen?.whyWrong || "Compare the alternative against the edge cases in the contract." });
      correctOrder.forEach((id, index) => {
        const step = kata.artifact.safeRefactoringSteps.find((item) => item.id === id);
        feedback.push({ title: `Order position ${index + 1}`, text: actualOrder[index] === id ? `Correct: ${step?.text || id}` : `Expected: ${step?.text || id}` });
      });
    } else if (kata.technique === "performance") {
      const selected = form.querySelector("[data-dojo-option]:checked")?.value;
      const option = (kata.artifact.options || []).find((item) => item.id === selected);
      const right = selected === answers.correctOptionId;
      score = right ? 100 : 0;
      feedback.push({ title: right ? "Dominant cost identified" : "The dominant cost remains", text: right ? answers.complexity || answers.highestImpactFix || option?.whyWrong || "Correct." : option?.whyWrong || answers.complexity || answers.highestImpactFix || "Compare the number of operations, allocations, and remote round trips." });
    } else if (kata.technique === "security-audit") {
      const source = Number(form.querySelector("[data-dojo-source-line]")?.value);
      const sink = Number(form.querySelector("[data-dojo-sink-line]")?.value);
      const selected = form.querySelector("[data-dojo-option]:checked")?.value;
      const option = (kata.artifact.defenses || []).find((item) => item.id === selected);
      const sourceOk = source === answers.sourceLine;
      const sinkOk = sink === answers.sinkLine;
      const defenseOk = selected === answers.correctDefenseId;
      score = roundPercent((Number(sourceOk) + Number(sinkOk) + Number(defenseOk)) / 3 * 100);
      feedback.push({ title: sourceOk ? "Source" : "Source needs review", text: sourceOk ? "Correct: this line receives the untrusted value." : `Expected source line ${answers.sourceLine}.` });
      feedback.push({ title: sinkOk ? "Sink" : "Sink needs review", text: sinkOk ? "Correct: this line performs the sensitive operation." : `Expected sink line ${answers.sinkLine}.` });
      feedback.push({ title: defenseOk ? "Defense" : "Defense needs review", text: defenseOk ? answers.explanation || option?.whyWrong || "This defense addresses the stated trust boundary." : option?.whyWrong || answers.whyTemptingFixFails || "Choose a defense that is applied at the actual sink." });
      if (!defenseOk) feedback.push({ title: "Why the tempting fix fails", text: answers.whyTemptingFixFails || "A partial defense can leave the dangerous sink unchanged." });
    } else if (kata.technique === "debug-trace") {
      const divergence = form.querySelector("[data-dojo-divergence]:checked")?.value;
      const repro = form.querySelector("[data-dojo-repro]:checked")?.value;
      const divergenceOk = divergence === answers.firstDivergenceOptionId;
      const reproOk = repro === answers.minimalReproId;
      score = roundPercent((Number(divergenceOk) + Number(reproOk)) / 2 * 100);
      const lineText = (kata.artifact.divergenceOptions || []).find((item) => item.id === divergence)?.text;
      const reproText = (kata.artifact.minimalRepros || []).find((item) => item.id === repro)?.text;
      feedback.push({ title: divergenceOk ? "First divergence" : "Trace point", text: divergenceOk ? `Correct: ${lineText || `line ${answers.firstDivergenceLine}`} is where state first diverges.` : `Expected line ${answers.firstDivergenceLine}; later symptoms occur after this first mismatch.` });
      feedback.push({ title: reproOk ? "Minimal reproduction" : "Reproduction", text: reproOk ? `Correct: ${reproText || "this input isolates the failure."}` : "Choose the smallest input that still triggers the reported failure." });
    } else if (kata.technique === "translate") {
      const selected = form.querySelector("[data-dojo-option]:checked")?.value;
      const trap = normalize(form.querySelector("[data-dojo-trap]")?.value);
      const expectedTrap = normalize(answers.semanticTrap);
      const option = (kata.artifact.options || []).find((item) => item.id === selected);
      const equivalent = selected === answers.correctOptionId;
      const namedTrap = trap === expectedTrap || trap.includes(expectedTrap) || expectedTrap.includes(trap) && trap.length >= 5;
      score = roundPercent((equivalent ? 85 : 0) + (namedTrap ? 15 : 0));
      feedback.push({ title: equivalent ? "Equivalent behavior" : "Translation behavior", text: equivalent ? option?.whyWrong || "The selected target preserves the source behavior." : option?.whyWrong || "Compare the option's behavior at the stated language boundary." });
      feedback.push({ title: namedTrap ? "Semantic trap named" : "Semantic trap", text: namedTrap ? `Correct: ${answers.semanticTrap}.` : `Expected concept: ${answers.semanticTrap}.` });
    }
    score = roundPercent(score);
    if (kata.technique !== "code-review") {
      let answerOptions = [];
      if (["refactor", "performance", "translate"].includes(kata.technique)) answerOptions = kata.artifact.options || [];
      else if (kata.technique === "security-audit") answerOptions = kata.artifact.defenses || [];
      else if (kata.technique === "debug-trace") answerOptions = [...(kata.artifact.divergenceOptions || []), ...(kata.artifact.minimalRepros || [])];
      answerOptions.forEach((option) => feedback.push({ title: `Option review: ${option.text || option.code || option.id}`, text: option.whyWrong || "No option explanation was supplied." }));
    }
    const result = { score, feedback, passed: score >= 80, at: new Date().toISOString() };
    this.learningHubDojoResult[kata.id] = result;
    const prior = this.learningHubState.dojo[kata.id] || { attempts: 0, bestScore: 0, lastAt: result.at };
    this.learningHubState.dojo[kata.id] = { attempts: prior.attempts + 1, bestScore: Math.max(prior.bestScore, score), lastAt: result.at };
    this.saveLearningHubState();
    if (!result.passed) this.queueLearningHubKataReview(kata);
    this.setLearningHubView("dojo", false);
    this.setLearningHubStatus(result.passed ? `Kata complete: ${score}%.` : `Kata score: ${score}%. Review has been queued through Spaced Review when a related prompt is available.`, !result.passed);
    this.domLearningHubView?.querySelector("#hub-dojo-result-heading")?.focus();
  };

  proto.renderLearningHubKataResult = function renderLearningHubKataResult(kata, result, container) {
    const panel = el("section", `hub-grade-result ${result.passed ? "is-pass" : "is-review"}`);
    panel.setAttribute("aria-live", "polite");
    const heading = el("h4", "", `Your result: ${result.score}% · ${result.passed ? "ready" : "review recommended"}`);
    heading.id = "hub-dojo-result-heading";
    heading.tabIndex = -1;
    add(panel, heading);
    const list = el("ul", "hub-feedback-list");
    (result.feedback || []).forEach((item) => {
      const entry = el("li", "");
      add(entry, el("strong", "", item.title));
      add(entry, el("p", "", item.text));
      add(list, entry);
    });
    add(panel, list);
    add(panel, button("Try again", "grade-again", { kataId: kata.id }, "btn-cc"));
    add(container, panel);
  };

  proto.queueLearningHubKataReview = function queueLearningHubKataReview(kata) {
    if (typeof this.getReviewSkillGroups !== "function" || typeof this.recordSpacedReview !== "function") return false;
    const groups = this.getReviewSkillGroups(kata.courseId || kata.fromCourseId || "all");
    if (!groups.length) return false;
    const desired = new Set(kata.skillIds || []);
    const groupsForTrack = groups.filter((group) => group.course === (kata.courseId || kata.fromCourseId));
    const group = groupsForTrack.find((item) => desired.has(item.skillId) || [...desired].some((skillId) => item.skillId.includes(skillId))) || groupsForTrack[0];
    const question = group?.questions?.[0];
    return question ? this.recordSpacedReview(question, false, false) : false;
  };

  proto.renderLearningHubDailyPlan = function renderLearningHubDailyPlan() {
    const root = this.domLearningHubView;
    const plan = this.getLearningHubTodayPlan();
    const due = typeof this.getDueReviewQuestions === "function" ? this.getDueReviewQuestions(undefined, this.currentCourseId) : [];
    const weakTopic = this.getDailyWeakTopic();
    const challenge = this.getDailyChallenge();
    const kata = this.getDailyKata();
    const count = plan.completedSteps.length;
    const title = el("h3", "", "Today's five-step plan");
    title.id = "hub-daily-title";
    title.tabIndex = -1;
    add(root, title);
    add(root, el("p", "hub-intro-text", `Track: ${this.getCurrentCourse()?.name || this.currentCourseId}. Complete the five steps to update your personal streak. A skipped review is labeled honestly if nothing is due today. Streaks are browser-local reminders, not credentials.`));
    const status = el("div", "hub-daily-status");
    add(status, el("strong", "", `${count} / 5 steps complete · ${this.learningHubState.streak.current} day streak · best ${this.learningHubState.streak.best}`));
    const goalLabel = el("label", "hub-field");
    add(goalLabel, el("span", "hub-field-label", "Daily time goal (minutes)"));
    const goal = el("input", "hub-number-input");
    goal.type = "number";
    goal.min = "5";
    goal.max = "240";
    goal.step = "5";
    goal.value = String(this.learningHubState.goals.dailyMinutes);
    goal.dataset.hubInput = "daily-goal";
    add(goalLabel, goal);
    add(status, goalLabel);
    add(status, el("small", "hub-muted", `Your chosen goal is ${this.learningHubState.goals.dailyMinutes} minutes per day.`));
    add(root, status);
    const steps = [
      { id: "review", title: "One due review", detail: due.length ? `${due.length} review prompt(s) are due for this track.` : "No spaced-review prompt is due for this track right now.", action: "daily-open-review", button: due.length ? "Open due review" : "Check spaced review" },
      { id: "exam", title: "One exam weak spot", detail: weakTopic ? `Lowest recorded topic: ${weakTopic}.` : "No exam topic history yet; the exam will begin with a diagnostic mix.", action: "daily-open-exam", button: "Open weak-spot set" },
      { id: "challenge", title: "One coding challenge", detail: challenge ? challenge.title : "No challenge is registered for this track.", action: "daily-open-challenge", button: "Open challenge" },
      { id: "dojo", title: "One technique kata", detail: kata ? kata.title : "No kata is registered for this track yet.", action: "daily-open-dojo", button: "Open Dojo" },
      { id: "reflection", title: "One reflection note", detail: "Write one specific takeaway or edge case you want to remember (at least 20 characters).", action: null, button: null }
    ];
    const list = el("ol", "hub-daily-steps");
    steps.forEach((step) => {
      const done = plan.completedSteps.includes(step.id);
      const item = el("li", `hub-daily-step ${done ? "is-done" : ""}`);
      const header = el("div", "hub-daily-step-heading");
      add(header, el("h4", "", step.title));
      add(header, el("span", "hub-step-state", done ? "Done" : "Next"));
      add(item, header);
      add(item, el("p", "", step.detail));
      if (step.id === "reflection") add(item, makeTextArea("Today's reflection", plan.reflection, 1000, "daily-reflection", "What changed in your mental model? Which boundary case will you test next?"));
      else add(item, button(step.button, step.action, {}, "btn-cc"));
      const complete = button(done ? "Completed" : step.id === "review" && !due.length ? "No review due today" : "Mark step complete", "daily-mark-step", { stepId: step.id }, "btn-cc hub-complete-step");
      complete.disabled = done;
      if (step.id === "review" && !due.length) complete.title = "No item is due, so this plan step is recorded as not applicable today.";
      if (step.id === "reflection") complete.disabled = done || plan.reflection.trim().length < 20;
      add(item, complete);
      add(list, item);
    });
    add(root, list);
    if (plan.completedAt) add(root, el("p", "hub-success", `Completed ${new Date(plan.completedAt).toLocaleString()}.`));
  };

  proto.renderLearningHubPassport = function renderLearningHubPassport() {
    const root = this.domLearningHubView;
    const courses = sortedCourses(this);
    if (!this.learningHubPassportCourse) this.learningHubPassportCourse = this.currentCourseId;
    add(root, el("h3", "", "Skill Passport"));
    add(root, el("p", "hub-note", "This Markdown export is a personal study record generated from this browser's saved progress. It is not a certification, credential, job qualification, or independently verified assessment."));
    add(root, makeSelect("Track to export", [{ label: "All tracks", value: "all" }, ...courses.map((course) => ({ label: course.name, value: course.id }))], this.learningHubPassportCourse, "passport-course"));
    add(root, button("Download Markdown passport", "export-passport", {}, "btn-cc primary"));
    add(root, el("p", "hub-muted", "Evidence includes completion counts, linked challenge results, matching exam response counts, and spaced-review dates. Skill notes are clearly labeled as personal notes."));
  };

  proto.renderLearningHubTechStacks = function renderLearningHubTechStacks() {
    const root = this.domLearningHubView;
    const catalog = this.getLearningHubTechStacks();
    const stacks = Array.isArray(catalog.stacks) ? catalog.stacks : [];
    const domains = Array.isArray(catalog.domains) ? catalog.domains : [];
    const selected = stacks.find((stack) => stack.id === this.learningHubSelectedStackId);
    const pageHeading = el("h3", "", "Tech Stacks");
    if (!selected) pageHeading.id = "hub-stack-list-heading";
    add(root, pageHeading);
    add(root, el("p", "hub-note", "Architectural study guides for understanding how technologies fit together. These walkthrough materials do not execute or deploy stack code and do not promise a job outcome or certification."));
    if (selected) {
      this.renderLearningHubTechStackDetail(root, selected, domains);
      return;
    }
    const searchLabel = el("label", "hub-field hub-stack-search-field");
    add(searchLabel, el("span", "hub-field-label", "Search stacks and technologies"));
    const search = el("input", "hub-text-input");
    search.type = "search";
    search.autocomplete = "off";
    search.maxLength = 160;
    search.placeholder = "Try MERN, Kubernetes, PostgreSQL…";
    search.value = this.learningHubStackSearch;
    search.dataset.hubInput = "stack-search";
    add(searchLabel, search);
    add(root, searchLabel);

    const domainGroup = el("div", "hub-stack-domain-pills");
    domainGroup.setAttribute("role", "group");
    domainGroup.setAttribute("aria-label", "Filter tech stacks by domain");
    const allButton = button("All domains", "select-stack-domain", { domain: "all" }, "btn-cc hub-stack-domain-pill");
    allButton.setAttribute("aria-pressed", String(this.learningHubStackDomain === "all"));
    add(domainGroup, allButton);
    domains.forEach((domain) => {
      const control = button(domain.name, "select-stack-domain", { domain: domain.id }, "btn-cc hub-stack-domain-pill");
      control.setAttribute("aria-pressed", String(this.learningHubStackDomain === domain.id));
      add(domainGroup, control);
    });
    add(root, domainGroup);

    const query = normalize(this.learningHubStackSearch);
    const visible = stacks.filter((stack) => {
      if (this.learningHubStackDomain !== "all" && stack.domain !== this.learningHubStackDomain) return false;
      const searchable = normalize(`${stack.name} ${stack.tagline} ${stack.summary} ${(stack.layers || []).map((layer) => `${layer.technology} ${layer.role}`).join(" ")} ${(stack.relatedCourseIds || []).join(" ")}`);
      return !query || searchable.includes(query);
    });
    add(root, el("p", "hub-muted", `${visible.length} of ${stacks.length} stack guides`));
    const list = el("div", "hub-stack-grid");
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", "Technology stack guides");
    if (!visible.length) add(list, el("p", "hub-empty", "No stack guide matches those filters."));
    visible.forEach((stack) => {
      const card = el("article", "hub-stack-card");
      const domainName = domains.find((domain) => domain.id === stack.domain)?.name || stack.domain;
      add(card, el("span", "hub-stack-domain", domainName));
      const title = button(stack.name, "select-stack", { stackId: stack.id }, "hub-stack-title");
      add(card, title);
      add(card, el("p", "hub-stack-tagline", stack.tagline || stack.summary || "Architecture study guide"));
      const technologies = [...new Set((stack.layers || []).map((layer) => layer.technology).filter(Boolean))];
      const techList = el("ul", "hub-stack-tech-list");
      technologies.forEach((technology) => add(techList, el("li", "hub-stack-tech-pill", technology)));
      add(card, techList);
      const courseNames = (stack.relatedCourseIds || []).map((courseId) => this.courses[courseId]?.name).filter(Boolean);
      add(card, el("p", "hub-stack-course-links", `Related language tracks: ${courseNames.length ? courseNames.join(" · ") : "No registered language track link"}`));
      add(list, card);
    });
    add(root, list);
  };

  proto.renderLearningHubTechStackDetail = function renderLearningHubTechStackDetail(root, stack, domains) {
    const domainName = domains.find((domain) => domain.id === stack.domain)?.name || stack.domain;
    add(root, button("← All Tech Stacks", "back-to-stacks", {}, "btn-cc"));
    const heading = el("h3", "", stack.name);
    heading.id = "hub-stack-detail-heading";
    heading.tabIndex = -1;
    add(root, heading);
    add(root, el("p", "hub-stack-domain", `${domainName} · ${stack.tagline || "Architecture study guide"}`));
    add(root, el("p", "hub-stack-summary", stack.summary || ""));
    const links = el("div", "hub-action-row hub-stack-actions");
    (stack.relatedCourseIds || []).forEach((courseId) => {
      const course = this.courses[courseId];
      if (course) add(links, button(`Open related language track · ${course.name}`, "open-stack-track", { courseId }, "btn-cc"));
    });
    add(links, button("Start Unlimited Stack Exam", "start-stack-exam", { stackId: stack.id }, "btn-cc primary"));
    add(root, links);

    const layers = el("section", "hub-stack-section");
    add(layers, el("h4", "", "Layer-by-layer breakdown"));
    const layerList = el("ol", "hub-stack-layers");
    (stack.layers || []).forEach((layer) => {
      const item = el("li", "hub-stack-layer");
      add(item, el("h5", "", `${layer.layerName || "Layer"} · ${layer.technology || "Technology not specified"}`));
      add(item, el("p", "", layer.role || ""));
      add(item, el("p", "hub-muted", `Why this choice: ${layer.whyChosen || "Trade-offs depend on the system's constraints."}`));
      add(layerList, item);
    });
    add(layers, layerList);
    add(root, layers);

    const flow = stack.architectureFlow || {};
    const flowSection = el("section", "hub-stack-section");
    add(flowSection, el("h4", "", "Architecture flow"));
    const diagram = el("pre", "hub-stack-flow");
    add(diagram, el("code", "", flow.diagram || "No flow diagram supplied."));
    add(flowSection, diagram);
    const flowSteps = el("ol", "hub-stack-flow-steps");
    (flow.steps || []).forEach((step) => add(flowSteps, el("li", "", step)));
    add(flowSection, flowSteps);
    add(flowSection, el("p", "", `Normal request: ${flow.normalRequest || "Review the successful request path and its trust boundaries."}`));
    add(flowSection, el("p", "hub-stack-failure", `Failure path: ${flow.failurePath || "Identify the failure boundary, recovery policy, and observable evidence."}`));
    add(root, flowSection);

    const notes = stack.deepDiveNotes || {};
    const notesSection = el("section", "hub-stack-section");
    add(notesSection, el("h4", "", "Engineering trade-offs"));
    add(notesSection, el("h5", "", "When to use"));
    add(notesSection, el("p", "", notes.whenToUse || "Choose based on measured requirements and team constraints."));
    add(notesSection, el("h5", "", "When to avoid"));
    add(notesSection, el("p", "", notes.whenToAvoid || "Avoid adopting a stack before validating its operating costs."));
    sourceList(notesSection, "Scaling bottlenecks", Array.isArray(notes.scalingBottlenecks) ? notes.scalingBottlenecks : []);
    sourceList(notesSection, "Security boundaries", Array.isArray(notes.securityBoundaries) ? notes.securityBoundaries : []);
    sourceList(notesSection, "Operational trade-offs", Array.isArray(notes.operationalTradeoffs) ? notes.operationalTradeoffs : []);
    add(root, notesSection);

    const guide = stack.studyGuide || {};
    const guideSection = el("section", "hub-stack-section");
    add(guideSection, el("h4", "", "Study guide"));
    sourceList(guideSection, "Core concepts", Array.isArray(guide.coreConcepts) ? guide.coreConcepts : []);
    sourceList(guideSection, "Common mistakes", Array.isArray(guide.commonMistakes) ? guide.commonMistakes : []);
    sourceList(guideSection, "Production checklist", Array.isArray(guide.productionChecklist) ? guide.productionChecklist : []);
    add(root, guideSection);
    add(root, el("p", "hub-note", "Use this guide to reason about architecture and operational trade-offs. It is not an executed deployment, a security certification, or a guarantee of production suitability."));
  };

  proto.exportLearningHubPassport = function exportLearningHubPassport() {
    const atlas = this.getLearningHubAtlas();
    const selectedCourse = this.learningHubPassportCourse || this.currentCourseId;
    const courses = selectedCourse === "all" ? sortedCourses(this) : [this.courses[selectedCourse]].filter(Boolean);
    const lines = ["# Polyglot Learning Passport", "", `Generated: ${new Date().toISOString()}`, "", "> Personal study record from this browser. Not a certification, credential, job qualification, or external verification.", ""];
    courses.forEach((course) => {
      lines.push(`## ${course.name}`, "");
      (atlas.skills || []).forEach((skill) => {
        const mastery = this.getLearningHubMastery(course.id, skill);
        if (!mastery.entry) return;
        const lessonCount = mastery.entry.lessonIds?.length || 0;
        const completeCount = (mastery.entry.lessonIds || []).filter((id) => (this.completedLessons || []).includes(id)).length;
        lines.push(`### ${skill.title}`, "", `- Derived study signal: ${mastery.score === null ? "no linked evidence" : `${mastery.score}%`}`, `- Linked lessons completed: ${completeCount}/${lessonCount}`);
        mastery.parts.forEach((part) => lines.push(`- ${part.label}: ${part.detail}`));
        const note = this.learningHubState.atlasNotes[`${course.id}:${skill.id}`];
        if (note) lines.push(`- Personal study note: ${note.replace(/\r?\n/g, " ").replace(/([\\`*_{}\[\]()#+.!|>])/g, "\\$1")}`);
        lines.push("");
      });
    });
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = el("a");
    link.href = url;
    link.download = `polyglot-skill-passport-${localDateKey()}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    this.setLearningHubStatus("Your personal Markdown study record was generated in this browser; it is not a certification.");
  };

  proto.openHubLesson = function openHubLesson(courseId, lessonId) {
    const lessons = courseLessons(this.courses[courseId]);
    const index = lessons.findIndex((lesson) => lesson.id === lessonId);
    if (index < 0) return;
    this.closeModals();
    this.loadCourse(courseId, index);
    this.domLessonHeadline?.setAttribute("tabindex", "-1");
    this.domLessonHeadline?.focus();
  };

  proto.openHubCourse = function openHubCourse(courseId) {
    if (!this.courses[courseId]) return;
    this.closeModals();
    this.loadCourse(courseId);
    this.domLessonHeadline?.setAttribute("tabindex", "-1");
    this.domLessonHeadline?.focus();
  };

  proto.launchTechStackExam = function launchTechStackExam(stackId, returnTarget = document.activeElement) {
    const stack = this.getLearningHubTechStacks().stacks?.find((item) => item.id === stackId);
    if (!stack || !this.adaptiveExam) {
      this.setLearningHubStatus(stack ? "The Teaching Exam engine did not load." : "That stack is no longer in the catalog.", true);
      return;
    }
    this.openAdaptiveExamModal();
    if (this.domExamModeSelect) this.domExamModeSelect.value = "tech-stacks";
    this.updateExamModeControls();
    if (this.domExamTechStackSelect) {
      [...this.domExamTechStackSelect.options].forEach((option) => { option.selected = option.value === stack.id; });
    }
    this.modalReturnFocus = returnTarget?.isConnected ? returnTarget : this.domLearningHubLauncher;
    this.domExamSessionStatus.textContent = `Starting unlimited architecture questions for ${stack.name}.`;
    this.startAdaptiveExam({ stackIds: [stack.id] });
  };

  proto.openHubChallenge = function openHubChallenge(challengeId) {
    const challenge = this.challengeCatalog.find((item) => item.id === challengeId);
    if (!challenge) return;
    this.closeModals();
    this.openChallengesModal(challengeId);
  };

  proto.openHubExam = function openHubExam(courseId, weakSpots = false, skillId = null) {
    this.openAdaptiveExamModal();
    if (this.domExamTrackSelect && this.courses[courseId]) {
      this.domExamTrackSelect.value = courseId;
      this.renderExamTelemetry(courseId);
    }
    let targetedTopic = null;
    if (skillId) {
      const skill = (this.getLearningHubAtlas().skills || []).find((item) => item.id === skillId);
      const records = this.readLocalJSON("cc_adaptive_exam_v1", {});
      const topics = Object.entries(records[courseId]?.topics || {});
      const wanted = normalize(`${skill?.id || skillId} ${skill?.title || ""}`);
      const words = wanted.split(" ").filter((word) => word.length > 3);
      targetedTopic = topics.find(([topic, stats]) => {
        const normalized = normalize(topic);
        return stats.seen > 0 && (normalized === wanted || normalized.includes(normalize(skillId).replace(/-/g, " ")) || words.some((word) => normalized.includes(word)));
      })?.[0] || null;
    }
    if ((weakSpots || skillId) && this.domExamModeSelect) {
      this.domExamModeSelect.value = targetedTopic || weakSpots || skillId ? (targetedTopic ? "endless" : "weak-spots") : this.domExamModeSelect.value;
      this.updateExamModeControls();
    }
    if (weakSpots && this.adaptiveExam) {
      this.startAdaptiveExam();
    } else if (skillId && this.adaptiveExam) {
      if (targetedTopic) this.startAdaptiveExam({ replayTopics: [{ courseId, topic: targetedTopic }] });
      else {
        this.startAdaptiveExam();
        this.setLearningHubStatus("No saved exam topic matched this skill yet; a track weak-spot session was opened instead.");
      }
    }
  };

})();
