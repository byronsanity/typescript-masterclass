/**
 * Polyglot Programming School - Application Controller
 * Guided learning workspace: 3-pane split workspace, synchronized line-number gutter,
 * live terminal test-runner, interactive task validation, and course switcher.
 */

window.POLYGLOT_PROGRESS_STORAGE = window.POLYGLOT_PROGRESS_STORAGE || (() => {
  const problems = new Map();
  let lastSavedAt = null;
  let lastError = "";

  function updateStatus(message = "", isError = false) {
    const status = document.getElementById("device-save-status");
    if (!status) return;
    if (message) {
      status.textContent = message;
      status.classList.toggle("is-error", isError);
      status.setAttribute("aria-live", isError ? "assertive" : "polite");
      return;
    }
    if (lastError) {
      status.textContent = lastError;
      status.classList.add("is-error");
      status.setAttribute("aria-live", "assertive");
    } else if (problems.size) {
      const names = [...problems.keys()].slice(0, 2).join(", ");
      const more = problems.size > 2 ? ` and ${problems.size - 2} more` : "";
      status.textContent = `Some saved data needs recovery (${names}${more}). Existing values were kept.`;
      status.classList.add("is-error");
      status.setAttribute("aria-live", "polite");
    } else {
      const time = lastSavedAt
        ? ` · ${new Date(lastSavedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`
        : "";
      status.textContent = `Saved on this device${time}`;
      status.classList.remove("is-error");
      status.setAttribute("aria-live", "polite");
    }
  }

  function reportStorageFailure(action, error) {
    lastError = `Could not ${action} progress on this device. Your current session is still available; check browser storage or export a backup if possible.`;
    console.warn(`Polyglot progress storage ${action} failed.`, error);
    updateStatus(lastError, true);
  }

  return {
    getItem(key) {
      try { return localStorage.getItem(key); }
      catch (error) {
        reportStorageFailure("read", error);
        return null;
      }
    },
    setItem(key, value, options = {}) {
      if (problems.has(key) && !options.allowCorruptReplacement) {
        updateStatus(`Could not save ${key}: unreadable saved data was preserved. Restore a valid backup to replace it.`, true);
        return false;
      }
      try {
        localStorage.setItem(key, String(value));
        if (options.allowCorruptReplacement) problems.delete(key);
        lastError = "";
        lastSavedAt = Date.now();
        updateStatus();
        return true;
      } catch (error) {
        reportStorageFailure("save", error);
        return false;
      }
    },
    removeItem(key, options = {}) {
      if (problems.has(key) && !options.allowCorruptReplacement) {
        updateStatus(`Could not clear ${key}: unreadable saved data was preserved. Restore a valid backup to replace it.`, true);
        return false;
      }
      try {
        localStorage.removeItem(key);
        if (options.allowCorruptReplacement) problems.delete(key);
        lastError = "";
        lastSavedAt = Date.now();
        updateStatus();
        return true;
      } catch (error) {
        reportStorageFailure("clear", error);
        return false;
      }
    },
    getEntries(prefixes = ["cc_"]) {
      try {
        const result = {};
        for (let index = 0; index < localStorage.length; index += 1) {
          const key = localStorage.key(index);
          if (key && prefixes.some((prefix) => key.startsWith(prefix))) {
            const value = localStorage.getItem(key);
            if (value !== null) result[key] = value;
          }
        }
        return result;
      } catch (error) {
        reportStorageFailure("read", error);
        throw new Error("Browser storage could not be read completely.");
      }
    },
    markProblem(key, reason) {
      problems.set(key, reason);
      lastError = "";
      updateStatus();
    },
    clearProblem(key) {
      problems.delete(key);
      updateStatus();
    },
    clearProblems(keys) {
      keys.forEach((key) => problems.delete(key));
      updateStatus();
    },
    hasProblem(key) { return problems.has(key); },
    setStatus(message, isError = false) { updateStatus(message, isError); }
  };
})();

class PolyglotApp {
  constructor() {
    this.courses = CODECADEMY_COURSES;
    this.glossary = UNIVERSAL_GLOSSARY;
    this.progressStorage = window.POLYGLOT_PROGRESS_STORAGE;

    // Load persisted settings
    const savedCourseId = this.progressStorage.getItem("cc_course");
    this.currentCourseId = savedCourseId || "typescript";
    if (savedCourseId !== null && !this.courses[savedCourseId]) {
      this.progressStorage.markProblem("cc_course", "selected language is not in this catalog");
      this.currentCourseId = "typescript";
    }

    // Remap the learner's saved position by stable lesson ID after project
    // checkpoints are inserted. Completion, code, notebook, and evidence keys
    // remain unchanged, so their saved data does not need a data migration.
    const lessonOrderVersion = "progressive-project-path-v1";
    const storedLessonOrderVersion = this.progressStorage.getItem("cc_lesson_order_version");
    if (storedLessonOrderVersion !== lessonOrderVersion) {
      const sourceVersion = storedLessonOrderVersion === null ? "legacy-default" : storedLessonOrderVersion;
      const knownSource = sourceVersion === "legacy-default" || sourceVersion === "language-first-v1";
      if (knownSource) {
        Object.values(this.courses).forEach((course) => {
          const storageKey = `cc_lesson_idx_${course.id}`;
          const savedValue = this.progressStorage.getItem(storageKey);
          if (savedValue === null) return;
          const savedIndex = Number(savedValue);
          if (!/^\d+$/.test(savedValue) || !Number.isSafeInteger(savedIndex)) {
            this.progressStorage.markProblem(storageKey, "lesson position must be a nonnegative integer");
            return;
          }
          const oldIds = window.POLYGLOT_LEGACY_LESSON_ORDERS?.[course.id]?.[sourceVersion];
          const savedLessonId = oldIds?.[savedIndex];
          if (!savedLessonId) {
            this.progressStorage.markProblem(storageKey, "saved position does not map to a lesson in the prior course order; it was preserved");
            return;
          }
          const newIndex = course.units.flatMap((unit) => unit.lessons).findIndex((lesson) => lesson.id === savedLessonId);
          if (newIndex >= 0) this.progressStorage.setItem(storageKey, String(newIndex));
        });
        this.progressStorage.setItem("cc_lesson_order_version", lessonOrderVersion);
      } else {
        this.progressStorage.markProblem("cc_lesson_order_version", "saved lesson ordering version is not recognized; it was preserved");
      }
    }

    const savedLessonIndex = this.progressStorage.getItem(`cc_lesson_idx_${this.currentCourseId}`);
    const parsedLessonIndex = savedLessonIndex === null ? 0 : Number(savedLessonIndex);
    if (savedLessonIndex !== null && (!/^\d+$/.test(savedLessonIndex) || !Number.isSafeInteger(parsedLessonIndex))) {
      this.progressStorage.markProblem(`cc_lesson_idx_${this.currentCourseId}`, "lesson position must be a nonnegative integer");
    }
    this.currentLessonIndex = Number.isInteger(parsedLessonIndex) && parsedLessonIndex >= 0 ? parsedLessonIndex : 0;
    this.completedLessons = this.readLocalJSON("cc_completed_lessons", []);
    this.soundEnabled = this.progressStorage.getItem("cc_sound") !== "false";
    const savedSound = this.progressStorage.getItem("cc_sound");
    if (savedSound !== null && savedSound !== "true" && savedSound !== "false") {
      this.progressStorage.markProblem("cc_sound", "sound setting must be true or false");
    }
    const savedTheme = this.progressStorage.getItem("cc_theme");
    if (savedTheme !== null && savedTheme !== "dark" && savedTheme !== "light") {
      this.progressStorage.markProblem("cc_theme", "theme must be dark or light");
    }
    this.theme = savedTheme === "light" ? "light" : "dark";
    this.runtimeInventory = null;
    this.socraticCurrentId = null;
    this.socraticSelectedIndex = null;
    this.socraticHintLevel = 0;
    this.socraticReviewMode = false;
    this.socraticFreeResponseState = null;
    this.lessonRetentionSession = null;
    this.portfolioSelectedProjectId = null;
    this.independentChallenge = null;
    this.challengeCatalog = Array.isArray(window.POLYGLOT_CODING_CHALLENGES) ? window.POLYGLOT_CODING_CHALLENGES : [];
    this.challengePacks = Array.isArray(window.POLYGLOT_CODING_CHALLENGE_PACKS) ? window.POLYGLOT_CODING_CHALLENGE_PACKS : [];
    this.challengeSelectedId = null;
    this.challengeHintLevels = Object.create(null);
    this.challengeEditorialRevealed = new Set();
    this.challengeExternalConfirmations = new Map();
    this.challengeLastResults = Object.create(null);
    this.challengeRunning = false;
    this.challengeReturnFocus = null;
    this.modalReturnFocus = null;

    // Adaptive exam state is persisted separately from lesson/challenge state.
    // Session questions and timers remain transient in memory.
    this.adaptiveExam = window.POLYGLOT_ADAPTIVE_EXAM || null;
    this.examSession = null;
    this.examCurrentQuestion = null;
    this.examVariantSourceQuestion = null;
    this.examAnswer = null;
    this.examOrder = [];
    this.examConfidence = null;
    this.examAnswered = false;
    this.examPaused = false;
    this.examEnded = false;
    this.examTimerId = null;
    this.examTimerEndsAt = null;
    this.examTimerRemainingMs = 0;
    this.examStrikes = 0;
    this.examStreakByTrack = Object.create(null);
    this.examSessionStats = { answered: 0, correct: 0, confidence: Object.create(null) };
    this.examHintsUsed = 0;
    this.examTraceSteps = [];
    this.examTraceStepIndex = 0;
    this.examTraceShowAll = false;
    this.examReplayActive = false;
    this.quickJumpItems = [];
    this.quickJumpSelectedIndex = 0;

    // Audio setup
    this.audioCtx = null;
    this.initAudio();

    // Confetti setup
    this.confettiCanvas = document.getElementById("confetti-canvas");
    this.confettiCtx = this.confettiCanvas ? this.confettiCanvas.getContext("2d") : null;
    this.particles = [];
    this.animatingConfetti = false;
    this.initConfetti();

    // PLC simulator data is intentionally in-memory only. It never reads or
    // writes course progress, editor drafts, or challenge storage.
    this.plcSimulatorState = null;
    this.plcSimulatorLessonId = null;
    this.plcScanIntervalId = null;

    // DOM References
    this.bindDOM();
    this.bindEvents();

    // Apply theme
    document.documentElement.setAttribute("data-theme", this.theme);
    this.updateThemeButton();

    // Initial render
    this.loadCourse(this.currentCourseId, this.currentLessonIndex);
    this.updateAcademicHUD();
    this.updateReviewReminder();
    this.refreshRuntimeStatus();
    this.progressStorage.setStatus();
  }

  /* ---------------- AUDIO ENGINE (Web Audio API) ---------------- */
  initAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.audioCtx = new AudioContext();
    } catch (e) {
      console.warn("Web Audio not supported", e);
    }
  }

  playSound(type) {
    if (!this.soundEnabled || !this.audioCtx) return;
    if (this.audioCtx.state === "suspended") this.audioCtx.resume();

    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    if (type === "task_pass") {
      // Pleasant high chime
      [587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    } else if (type === "lesson_complete") {
      // Major chord fanfare
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.38);
      });
    } else if (type === "task_fail") {
      // Soft low error buzz
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(120, now + 0.2);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  }

  /* ---------------- CONFETTI ENGINE ---------------- */
  initConfetti() {
    if (!this.confettiCanvas) return;
    const resize = () => {
      this.confettiCanvas.width = window.innerWidth;
      this.confettiCanvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();
  }

  triggerConfetti() {
    if (!this.confettiCtx) return;
    const colors = ["#22c55e", "#38bdf8", "#818cf8", "#f59e0b", "#ec4899", "#a855f7"];
    this.particles = [];

    for (let i = 0; i < 90; i++) {
      this.particles.push({
        x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 200,
        y: window.innerHeight * 0.4 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.8) * 16,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.35,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.008
      });
    }

    if (!this.animatingConfetti) {
      this.animatingConfetti = true;
      this.renderConfetti();
    }
  }

  renderConfetti() {
    if (!this.confettiCtx || this.particles.length === 0) {
      this.animatingConfetti = false;
      this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
      return;
    }

    this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > window.innerHeight) {
        this.particles.splice(i, 1);
        continue;
      }

      this.confettiCtx.save();
      this.confettiCtx.translate(p.x, p.y);
      this.confettiCtx.rotate((p.rotation * Math.PI) / 180);
      this.confettiCtx.globalAlpha = p.alpha;
      this.confettiCtx.fillStyle = p.color;
      this.confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      this.confettiCtx.restore();
    }

    requestAnimationFrame(() => this.renderConfetti());
  }

  /* ---------------- DOM REFERENCES & EVENT BINDINGS ---------------- */
  bindDOM() {
    // Header
    this.domHeaderLangTitle = document.getElementById("header-lang-title");
    this.domHeaderLangIcon = document.getElementById("header-lang-icon");
    this.domProgressBarFill = document.getElementById("progress-bar-fill");
    this.domProgressPercentLabel = document.getElementById("progress-percent-label");
    this.domTrackRequirementsSummary = document.getElementById("track-requirements-summary");
    this.domCourseSelectorBtn = document.getElementById("course-selector-btn");
    this.domLogoHomeBtn = document.getElementById("logo-home-btn");
    this.domBtnOpenSyllabus = document.getElementById("btn-open-syllabus");
    this.domBtnOpenExam = document.getElementById("btn-open-exam");
    this.domExamRatingBadge = document.getElementById("exam-rating-badge");
    this.domBtnOpenQuickJump = document.getElementById("btn-open-quick-jump");
    this.domBtnOpenCheatsheet = document.getElementById("btn-open-cheatsheet");
    this.domBtnOpenSocratic = document.getElementById("btn-open-socratic");
    this.domBtnOpenReview = document.getElementById("btn-open-review");
    this.domReviewDueCount = document.getElementById("review-due-count");
    this.domSoundToggleBtn = document.getElementById("sound-toggle-btn");
    this.domSoundIcon = document.getElementById("sound-icon");
    this.domThemeToggleBtn = document.getElementById("theme-toggle-btn");
    this.domThemeIcon = document.getElementById("theme-icon");

    // Left Pane
    this.domBreadcrumbUnit = document.getElementById("breadcrumb-unit-title");
    this.domBreadcrumbStep = document.getElementById("breadcrumb-step-badge");
    this.domLessonTypeBadge = document.getElementById("lesson-type-badge");
    this.domLessonHeadline = document.getElementById("lesson-headline");
    this.domLessonStageTabs = document.querySelector(".lesson-stage-tabs");
    this.domLessonStagePanels = [...document.querySelectorAll(".lesson-stage-panel")];
    this.domPlcSimulator = document.getElementById("plc-scan-simulator");
    this.domPlcScenarioSelect = document.getElementById("plc-sim-scenario");
    this.domPlcInputControls = document.getElementById("plc-sim-input-controls");
    this.domPlcStepButton = document.getElementById("plc-sim-step");
    this.domPlcAutoButton = document.getElementById("plc-sim-auto");
    this.domPlcResetButton = document.getElementById("plc-sim-reset");
    this.domPlcStatus = document.getElementById("plc-sim-status");
    this.domPlcScanNumber = document.getElementById("plc-sim-scan-number");
    this.domPlcPhaseIndicators = [...document.querySelectorAll("[data-plc-phase]")];
    this.domPlcInputImage = document.getElementById("plc-sim-input-image");
    this.domPlcInternalState = document.getElementById("plc-sim-internal-state");
    this.domPlcOutputImage = document.getElementById("plc-sim-output-image");
    this.domPlcLogicDisplay = document.getElementById("plc-sim-logic-display");
    this.domPlcTraceRows = document.getElementById("plc-sim-trace-rows");
    this.domStudyToolsMenu = document.querySelector(".study-tools-menu");
    this.domLessonOutcomePanel = document.getElementById("lesson-outcome-panel");
    this.domLessonOutcomeList = document.getElementById("lesson-outcome-list");
    this.domLessonChallengeBridge = document.getElementById("lesson-challenge-bridge");
    this.domLessonChallengeBridgeList = document.getElementById("lesson-challenge-bridge-list");
    this.domIndependentChallenge = document.getElementById("independent-challenge-session");
    this.domPracticeEmptyNote = document.getElementById("practice-empty-note");
    this.domLessonRetention = document.getElementById("lesson-retention");
    this.domLessonExplanationDisclosure = document.getElementById("lesson-explanation-disclosure");
    this.domLessonExplanationSummary = document.getElementById("lesson-explanation-summary");
    this.domLessonExplanationStatus = document.getElementById("lesson-explanation-status");
    this.domLessonNarrative = document.getElementById("lesson-narrative-content");
    this.domLessonAssessment = document.getElementById("lesson-assessment");
    this.domInstructions = document.getElementById("instructions-container");
    this.domWorkspace = document.querySelector(".cc-workspace");
    this.domTaskChecklist = document.getElementById("task-checklist");
    this.domLessonNotebook = document.getElementById("lesson-notebook");
    this.domHintToggleBtn = document.getElementById("hint-toggle-btn");
    this.domHintContentBox = document.getElementById("hint-content-box");
    this.domHintContainer = document.querySelector(".hint-container");
    this.domLessonSuccessBanner = document.getElementById("lesson-success-banner");
    this.domBtnBannerNext = document.getElementById("btn-banner-next");
    this.domFooterStepCounter = document.getElementById("footer-step-counter");
    this.domBtnNavPrev = document.getElementById("btn-nav-prev");
    this.domBtnNavNext = document.getElementById("btn-nav-next");

    // Center Pane (Editor)
    this.domEditorFilename = document.getElementById("editor-filename");
    this.domEditorFileIcon = document.getElementById("editor-file-icon");
    this.domEditorGutter = document.getElementById("editor-gutter");
    this.domCodeEditor = document.getElementById("code-editor");
    this.domProgramStdin = document.getElementById("program-stdin");
    this.domBtnRunCode = document.getElementById("btn-run-code");
    this.domBtnResetCode = document.getElementById("btn-reset-code");
    this.domBtnCopyCode = document.getElementById("btn-copy-code");

    // Right Pane (Terminal)
    this.domTerminalPrompt = document.getElementById("terminal-initial-prompt");
    this.domTerminalOutputArea = document.getElementById("terminal-output-area");
    this.domBtnClearTerm = document.getElementById("btn-clear-term");
    this.domTerminalBody = document.getElementById("terminal-body");
    this.domRunnerMethodNote = document.getElementById("runner-method-note");
    this.domTerminalStatus = document.getElementById("terminal-state-badge");

    // Modals
    this.domModalCourses = document.getElementById("modal-courses");
    this.domModalSyllabus = document.getElementById("modal-syllabus");
    this.domModalCheatsheet = document.getElementById("modal-cheatsheet");
    this.domModalTranscript = document.getElementById("modal-transcript");
    this.domBtnCloseCourses = document.getElementById("btn-close-courses");
    this.domBtnCloseSyllabus = document.getElementById("btn-close-syllabus");
    this.domBtnCloseCheatsheet = document.getElementById("btn-close-cheatsheet");
    this.domBtnCloseTranscript = document.getElementById("btn-close-transcript");
    this.domCourseListGrid = document.getElementById("course-list-grid");
    this.domCourseBrowserSearch = document.getElementById("course-browser-search");
    this.domCourseBrowserStatus = document.getElementById("course-browser-status");
    this.courseBrowserCategory = "all";
    this.domSyllabusUnitsContainer = document.getElementById("syllabus-units-container");
    this.domCheatsheetCardsContainer = document.getElementById("cheatsheet-cards-container");
    this.domCheatsheetSearchInput = document.getElementById("cheatsheet-search-input");

    // Collegiate HUD
    this.domGpaHudPill = document.getElementById("gpa-hud-pill");
    this.domHudCreditsCount = document.getElementById("hud-credits-count");
    this.domHudGpaVal = document.getElementById("hud-gpa-val");
    this.domHudHonorsBadge = document.getElementById("hud-honors-badge");
    this.domTranscriptCreditsVal = document.getElementById("transcript-credits-val");
    this.domTranscriptLabsVal = document.getElementById("transcript-labs-val");
    this.domTranscriptStandingVal = document.getElementById("transcript-standing-val");
    this.domTranscriptGpaDisplay = document.getElementById("transcript-gpa-display");
    this.domTranscriptHonorsDisplay = document.getElementById("transcript-honors-display");
    this.domTranscriptCoursesBody = document.getElementById("transcript-courses-body");

    // Socratic practice
    this.domModalSocratic = document.getElementById("modal-socratic");
    this.domBtnCloseSocratic = document.getElementById("btn-close-socratic");
    this.domSocraticLanguageFilter = document.getElementById("socratic-language-filter");
    this.domSocraticLevelFilter = document.getElementById("socratic-level-filter");
    this.domSocraticTypeFilter = document.getElementById("socratic-type-filter");
    this.domSocraticQuestionCard = document.getElementById("socratic-question-card");
    this.domSocraticProgressLabel = document.getElementById("socratic-progress-label");
    this.domSocraticFilterCount = document.getElementById("socratic-filter-count");

    // Spaced review dashboard
    this.domModalReview = document.getElementById("modal-review");
    this.domBtnCloseReview = document.getElementById("btn-close-review");
    this.domReviewLanguageFilter = document.getElementById("review-language-filter");
    this.domReviewStats = document.getElementById("review-stats");
    this.domReviewDueSummary = document.getElementById("review-due-summary");
    this.domReviewDueList = document.getElementById("review-due-list");
    this.domReviewUpcomingSummary = document.getElementById("review-upcoming-summary");
    this.domReviewLanguageMastery = document.getElementById("review-language-mastery");
    this.domReviewSkillMapSummary = document.getElementById("review-skill-map-summary");
    this.domReviewSkillMap = document.getElementById("review-skill-map");
    this.domReviewCoverageSummary = document.getElementById("review-coverage-summary");
    this.domReviewCoverageMap = document.getElementById("review-coverage-map");
    this.domReviewCourseMapSearch = document.getElementById("review-course-map-search");
    this.domReviewCourseMapStatus = document.getElementById("review-course-map-status");
    this.domReviewCourseMapSummary = document.getElementById("review-course-map-summary");
    this.domReviewCourseMap = document.getElementById("review-course-map");
    this.domReviewLearningPath = document.getElementById("review-learning-path");
    this.domBtnExportLearningBackup = document.getElementById("btn-export-learning-backup");
    this.domBtnImportLearningBackup = document.getElementById("btn-import-learning-backup");
    this.domLearningBackupFile = document.getElementById("learning-backup-file");
    this.domLearningBackupStatus = document.getElementById("learning-backup-status");
    this.domLearningBackupMode = document.getElementById("learning-backup-mode");
    this.domPortfolioProjectList = document.getElementById("portfolio-project-list");
    this.domPortfolioBuilderSummary = document.getElementById("portfolio-builder-summary");
    this.domPortfolioEntryEditor = document.getElementById("portfolio-entry-editor");
    this.domPortfolioEntryTitle = document.getElementById("portfolio-entry-title");
    this.domPortfolioEntryLanguage = document.getElementById("portfolio-entry-language");
    this.domPortfolioEntryAuthor = document.getElementById("portfolio-entry-author");
    this.domPortfolioEntryOverview = document.getElementById("portfolio-entry-overview");
    this.domPortfolioEntryEvidence = document.getElementById("portfolio-entry-evidence");
    this.domPortfolioEntryStatus = document.getElementById("portfolio-entry-status");
    this.domBtnExportPortfolioMarkdown = document.getElementById("btn-export-portfolio-markdown");
    this.domBtnExportPortfolioBundle = document.getElementById("btn-export-portfolio-bundle");

    // Course diagnostic and personalized next-step recommendations
    this.domBtnOpenDiagnostic = document.getElementById("btn-open-diagnostic");
    this.domModalDiagnostic = document.getElementById("modal-diagnostic");
    this.domBtnCloseDiagnostic = document.getElementById("btn-close-diagnostic");
    this.domDiagnosticLanguageFilter = document.getElementById("diagnostic-language-filter");
    this.domDiagnosticContent = document.getElementById("diagnostic-content");

    // Coding challenge catalog and solve workspace
    this.domBtnOpenChallenges = document.getElementById("btn-open-challenges");
    this.domChallengeSolvedCount = document.getElementById("challenge-solved-count");
    this.domModalChallenges = document.getElementById("modal-challenges");
    this.domBtnCloseChallenges = document.getElementById("btn-close-challenges");
    this.domBtnChallengeBackToLesson = document.getElementById("btn-challenge-back-to-lesson");
    this.domChallengeTrackFilter = document.getElementById("challenge-track-filter");
    this.domChallengeDifficultyFilter = document.getElementById("challenge-difficulty-filter");
    this.domChallengeTopicFilter = document.getElementById("challenge-topic-filter");
    this.domChallengeStatusFilter = document.getElementById("challenge-status-filter");
    this.domChallengePackFilter = document.getElementById("challenge-pack-filter");
    this.domChallengeSearch = document.getElementById("challenge-search");
    this.domChallengeTrackStats = document.getElementById("challenge-track-stats");
    this.domChallengePackCards = document.getElementById("challenge-pack-cards");
    this.domChallengeRecommendedNext = document.getElementById("challenge-recommended-next");
    this.domChallengeRuntimeNote = document.getElementById("challenge-runtime-note");
    this.domChallengeFilterCount = document.getElementById("challenge-filter-count");
    this.domChallengeProblemList = document.getElementById("challenge-problem-list");
    this.domChallengeModeTrack = document.getElementById("challenge-mode-track");
    this.domChallengeProblemTitle = document.getElementById("challenge-problem-title");
    this.domChallengeProblemBadges = document.getElementById("challenge-problem-badges");
    this.domChallengeTopicTags = document.getElementById("challenge-topic-tags");
    this.domChallengeStatement = document.getElementById("challenge-statement");
    this.domChallengeConstraints = document.getElementById("challenge-constraints");
    this.domChallengeInputFormat = document.getElementById("challenge-input-format");
    this.domChallengeOutputFormat = document.getElementById("challenge-output-format");
    this.domChallengeSamples = document.getElementById("challenge-samples");
    this.domChallengeRelatedLessons = document.getElementById("challenge-related-lessons");
    this.domChallengeExternalPanel = document.getElementById("challenge-external-panel");
    this.domChallengeExternalInstructions = document.getElementById("challenge-external-instructions");
    this.domChallengeExternalCommand = document.getElementById("challenge-external-command");
    this.domChallengeExternalDocs = document.getElementById("challenge-external-docs");
    this.domChallengeExternalAcceptance = document.getElementById("challenge-external-acceptance");
    this.domChallengeExternalCheckbox = document.getElementById("challenge-external-checkbox");
    this.domBtnChallengeExternalVerify = document.getElementById("btn-challenge-external-verify");
    this.domChallengeExternalStatus = document.getElementById("challenge-external-status");
    this.domChallengeHintsDisclosure = document.getElementById("challenge-hints-disclosure");
    this.domChallengeHintsSummary = document.getElementById("challenge-hints-summary");
    this.domChallengeHintsList = document.getElementById("challenge-hints-list");
    this.domBtnChallengeNextHint = document.getElementById("btn-challenge-next-hint");
    this.domChallengeEditorial = document.getElementById("challenge-editorial-section");
    this.domChallengeSubmissionHistory = document.getElementById("challenge-submission-history");
    this.domChallengeEditorLanguage = document.getElementById("challenge-editor-language");
    this.domChallengeCodeEditor = document.getElementById("challenge-code-editor");
    this.domChallengeTakeaway = document.getElementById("challenge-takeaway");
    this.domChallengeTakeawayStatus = document.getElementById("challenge-takeaway-status");
    this.domChallengeCustomInputLabel = document.getElementById("challenge-custom-input-label");
    this.domChallengeCustomInputCaption = document.getElementById("challenge-custom-input-caption");
    this.domChallengeCustomInput = document.getElementById("challenge-custom-input");
    this.domChallengeCustomInputHelp = document.getElementById("challenge-custom-input-help");
    this.domChallengeRunnerState = document.getElementById("challenge-runner-state");
    this.domChallengeRunnerGuidance = document.getElementById("challenge-runner-guidance");
    this.domBtnChallengeReset = document.getElementById("btn-challenge-reset");
    this.domBtnChallengeRunSamples = document.getElementById("btn-challenge-run-samples");
    this.domBtnChallengeRunCustom = document.getElementById("btn-challenge-run-custom");
    this.domBtnChallengeSubmit = document.getElementById("btn-challenge-submit");
    this.domChallengeTestResults = document.getElementById("challenge-test-results");

    // Adaptive Teaching Exam and Quick Jump
    this.domModalExam = document.getElementById("modal-exam");
    this.domExamDialog = this.domModalExam?.querySelector('[role="dialog"]');
    this.domBtnCloseExam = document.getElementById("btn-close-exam");
    this.domExamTrackSelect = document.getElementById("exam-track-select");
    this.domExamModeSelect = document.getElementById("exam-mode-select");
    this.domExamGauntletOptions = document.getElementById("exam-gauntlet-options");
    this.domExamTimerMinutes = document.getElementById("exam-timer-minutes");
    this.domExamStrikeMode = document.getElementById("exam-strike-mode");
    this.domExamMixTracks = document.getElementById("exam-mix-tracks");
    this.domExamMixTrackList = document.getElementById("exam-mix-track-list");
    this.domExamTechStackOptions = document.getElementById("exam-tech-stack-options");
    this.domExamTechStackSelect = document.getElementById("exam-tech-stack-select");
    this.domExamStartButton = document.getElementById("btn-exam-start");
    this.domExamPauseButton = document.getElementById("btn-exam-pause");
    this.domExamSessionStatus = document.getElementById("exam-session-status");
    this.domExamSessionNote = document.getElementById("exam-session-note");
    this.domExamTimerRow = document.getElementById("exam-timer-row");
    this.domExamTimerDisplay = document.getElementById("exam-timer-display");
    this.domExamStrikeDisplay = document.getElementById("exam-strike-display");
    this.domExamQuestionMeta = document.getElementById("exam-question-meta");
    this.domExamQuestionStage = document.getElementById("exam-question-stage");
    this.domExamConfidence = document.getElementById("exam-confidence");
    this.domExamSubmitButton = document.getElementById("btn-exam-submit");
    this.domExamNextButton = document.getElementById("btn-exam-next");
    this.domExamSimilarButton = document.getElementById("btn-exam-similar");
    this.domExamFeedback = document.getElementById("exam-feedback");
    this.domExamVerdict = document.getElementById("exam-verdict");
    this.domExamConfidenceNote = document.getElementById("exam-confidence-note");
    this.domExamChosenExplanation = document.getElementById("exam-chosen-explanation");
    this.domExamRatingChange = document.getElementById("exam-rating-change");
    this.domExamMentalModel = document.getElementById("exam-mental-model");
    this.domExamWorkedTrace = document.getElementById("exam-worked-trace");
    this.domExamEdgeRule = document.getElementById("exam-edge-rule");
    this.domExamRelatedLesson = document.getElementById("btn-exam-related-lesson");
    this.domExamRelatedChallenge = document.getElementById("btn-exam-related-challenge");
    this.domExamRunSnippet = document.getElementById("btn-exam-run-snippet");
    this.domExamRunnerResult = document.getElementById("exam-runner-result");
    this.domExamTelemetryTrack = document.getElementById("exam-telemetry-track");
    this.domExamTelemetryTier = document.getElementById("exam-telemetry-tier");
    this.domExamTelemetryRating = document.getElementById("exam-telemetry-rating");
    this.domExamCurrentStreak = document.getElementById("exam-current-streak");
    this.domExamAccuracy = document.getElementById("exam-accuracy");
    this.domExamConfidentMisses = document.getElementById("exam-confident-misses");
    this.domExamTopicMastery = document.getElementById("exam-topic-mastery");
    this.domExamPinnedConcepts = document.getElementById("exam-pinned-concepts");
    this.domExamConfidenceSummary = document.getElementById("exam-confidence-summary");
    this.domExamDownloadDebrief = document.getElementById("btn-exam-download-debrief");
    this.domExamHintButton = document.getElementById("btn-exam-hint");
    this.domExamHintOutput = document.getElementById("exam-hint-output");
    this.domExamPinQuestion = document.getElementById("btn-exam-pin-question");
    this.domExamPinMicroLesson = document.getElementById("btn-exam-pin-micro-lesson");
    this.domExamTracePosition = document.getElementById("exam-trace-position");
    this.domExamTracePrev = document.getElementById("btn-exam-trace-prev");
    this.domExamTraceNext = document.getElementById("btn-exam-trace-next");
    this.domExamTraceAll = document.getElementById("btn-exam-trace-all");
    this.domExamReplayMissed = document.getElementById("btn-exam-replay-missed");
    this.domExamReplayNote = document.getElementById("exam-replay-note");

    this.domModalQuickJump = document.getElementById("modal-quick-jump");
    this.domQuickJumpDialog = this.domModalQuickJump?.querySelector('[role="dialog"]');
    this.domBtnCloseQuickJump = document.getElementById("btn-close-quick-jump");
    this.domQuickJumpSearch = document.getElementById("quick-jump-search");
    this.domQuickJumpResults = document.getElementById("quick-jump-results");
    this.domQuickJumpMatchStatus = document.getElementById("quick-jump-match-status");
  }

  bindEvents() {
    // Header actions
    this.domBtnOpenExam?.addEventListener("click", () => this.openAdaptiveExamModal());
    this.domBtnCloseExam?.addEventListener("click", () => this.closeModals());
    this.domBtnOpenQuickJump?.addEventListener("click", () => this.openQuickJumpModal());
    this.domBtnCloseQuickJump?.addEventListener("click", () => this.closeModals());
    this.domExamModeSelect?.addEventListener("change", () => this.updateExamModeControls());
    this.domExamTrackSelect?.addEventListener("change", () => this.renderExamTelemetry(this.domExamTrackSelect.value));
    this.domExamStartButton?.addEventListener("click", () => this.startAdaptiveExam());
    this.domExamPauseButton?.addEventListener("click", () => this.toggleAdaptiveExamPause());
    this.domExamSubmitButton?.addEventListener("click", () => this.submitAdaptiveExamAnswer());
    this.domExamNextButton?.addEventListener("click", () => this.nextAdaptiveExamQuestion());
    this.domExamSimilarButton?.addEventListener("click", () => this.showSimilarAdaptiveExamQuestion());
    this.domExamDownloadDebrief?.addEventListener("click", () => this.downloadAdaptiveExamDebrief());
    this.domExamHintButton?.addEventListener("click", () => this.revealAdaptiveExamHint());
    this.domExamPinQuestion?.addEventListener("click", () => this.toggleAdaptiveExamPin());
    this.domExamPinMicroLesson?.addEventListener("click", () => this.toggleAdaptiveExamPin());
    this.domExamTracePrev?.addEventListener("click", () => this.stepAdaptiveExamTrace(-1));
    this.domExamTraceNext?.addEventListener("click", () => this.stepAdaptiveExamTrace(1));
    this.domExamTraceAll?.addEventListener("click", () => this.showAllAdaptiveExamTrace());
    this.domExamReplayMissed?.addEventListener("click", () => this.replayAdaptiveExamMisses());
    this.domExamRelatedLesson?.addEventListener("click", () => this.openAdaptiveExamRelatedLesson());
    this.domExamRelatedChallenge?.addEventListener("click", () => this.openAdaptiveExamRelatedChallenge());
    this.domExamRunSnippet?.addEventListener("click", () => this.runAdaptiveExamSnippet());
    this.domExamQuestionStage?.addEventListener("change", (event) => this.handleAdaptiveExamAnswerChange(event));
    this.domExamQuestionStage?.addEventListener("input", (event) => this.handleAdaptiveExamAnswerChange(event));
    this.domExamQuestionStage?.addEventListener("click", (event) => this.handleAdaptiveExamQuestionClick(event));
    this.domExamQuestionStage?.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey && ["trace-input", "coding-bridge"].includes(this.examCurrentQuestion?.format)) {
        event.preventDefault();
        this.submitAdaptiveExamAnswer();
      }
    });
    this.domExamConfidence?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-exam-confidence]");
      if (!button || this.examAnswered) return;
      this.examConfidence = button.dataset.examConfidence;
      this.domExamConfidence.querySelectorAll("[data-exam-confidence]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      this.updateAdaptiveExamSubmitState();
    });
    this.domModalExam?.addEventListener("click", (event) => {
      if (event.target === this.domModalExam) this.closeModals();
    });
    this.domModalExam?.addEventListener("keydown", (event) => this.handleAdaptiveExamKeydown(event));
    this.domQuickJumpSearch?.addEventListener("input", () => this.renderQuickJumpResults());
    this.domQuickJumpResults?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-quick-jump-index]");
      if (button) this.activateQuickJumpItem(Number(button.dataset.quickJumpIndex));
    });
    this.domModalQuickJump?.addEventListener("click", (event) => {
      if (event.target === this.domModalQuickJump) this.closeQuickJumpModal();
    });
    this.domModalQuickJump?.addEventListener("keydown", (event) => this.handleQuickJumpKeydown(event));
    this.domCourseBrowserSearch?.addEventListener("input", () => this.renderCourseBrowser());
    this.domModalCourses?.addEventListener("click", (event) => {
      const filter = event.target.closest("[data-course-category]");
      if (!filter) return;
      this.courseBrowserCategory = filter.dataset.courseCategory || "all";
      this.domModalCourses.querySelectorAll("[data-course-category]").forEach((button) => {
        const active = button === filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      this.renderCourseBrowser();
    });
    document.addEventListener("keydown", (event) => this.handleGlobalKeyboardShortcuts(event));
    this.domLessonStageTabs?.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-lesson-tab]");
      if (tab) this.setLessonStage(tab.dataset.lessonTab);
    });
    this.domLessonStageTabs?.addEventListener("keydown", (event) => this.handleLessonStageKeydown(event));
    this.domPlcScenarioSelect?.addEventListener("change", () => {
      this.resetPlcSimulator(this.domPlcScenarioSelect.value);
    });
    this.domPlcStepButton?.addEventListener("click", () => this.stepPlcSimulatorScan(true));
    this.domPlcAutoButton?.addEventListener("click", () => {
      if (this.plcScanIntervalId !== null) this.pausePlcSimulatorAutoRun();
      else this.startPlcSimulatorAutoRun();
    });
    this.domPlcResetButton?.addEventListener("click", () => this.resetPlcSimulator());
    this.domPlcSimulator?.addEventListener("toggle", () => {
      if (!this.domPlcSimulator.open) this.pausePlcSimulatorAutoRun();
    });
    this.domStudyToolsMenu?.addEventListener("click", (event) => {
      if (event.target.closest("button")) this.domStudyToolsMenu.open = false;
    });
    this.domBtnOpenChallenges?.addEventListener("click", () => this.openChallengesModal());
    this.domBtnCloseChallenges?.addEventListener("click", () => this.closeModals());
    this.domBtnChallengeBackToLesson?.addEventListener("click", () => {
      this.closeModals();
      this.domCodeEditor.focus();
    });
    this.domModalChallenges?.addEventListener("click", (event) => {
      if (event.target === this.domModalChallenges) this.closeModals();
    });
    this.domModalChallenges?.addEventListener("keydown", (event) => this.handleChallengesKeydown(event));
    [this.domChallengeTrackFilter, this.domChallengeDifficultyFilter, this.domChallengeTopicFilter, this.domChallengeStatusFilter, this.domChallengePackFilter]
      .filter(Boolean).forEach((control) => control.addEventListener("change", () => this.renderChallengeBrowser()));
    this.domChallengeSearch?.addEventListener("input", () => this.renderChallengeBrowser());
    this.domChallengeProblemList?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-challenge-select]");
      if (button) this.selectCodingChallenge(button.dataset.challengeSelect);
    });
    this.domChallengePackCards?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-challenge-pack]");
      if (!button) return;
      this.domChallengePackFilter.value = button.dataset.challengePack;
      this.renderChallengeBrowser();
    });
    this.domChallengeRecommendedNext?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-challenge-recommendation-id]");
      if (!button) return;
      const problem = this.challengeCatalog.find((item) => item.id === button.dataset.challengeRecommendationId);
      if (!problem) return;
      this.domChallengeTrackFilter.value = problem.courseId;
      this.domChallengePackFilter.value = problem.packId || "all";
      this.challengeSelectedId = problem.id;
      this.renderChallengeBrowser();
      this.domChallengeProblemTitle.focus();
    });
    this.domLessonChallengeBridgeList?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lesson-challenge-id]");
      if (button) this.openChallengesModal(button.dataset.lessonChallengeId);
    });
    this.domChallengeRelatedLessons?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-challenge-lesson]");
      if (!button) return;
      const courseId = button.dataset.courseId;
      const lessonIndex = Number(button.dataset.lessonIndex);
      if (this.courses[courseId] && Number.isInteger(lessonIndex) && lessonIndex >= 0) {
        this.challengeReturnFocus = null;
        this.closeModals();
        this.loadCourse(courseId, lessonIndex);
        this.domLessonHeadline.setAttribute("tabindex", "-1");
        this.domLessonHeadline.focus();
      }
    });
    this.domChallengeCodeEditor?.addEventListener("input", () => {
      this.saveChallengeDraft();
      this.updateChallengeExternalVerification();
    });
    this.domChallengeCodeEditor?.addEventListener("keydown", (event) => {
      if (!(event.ctrlKey || event.metaKey) || event.key !== "Enter") return;
      event.preventDefault();
      if (event.shiftKey) {
        if (!this.domBtnChallengeSubmit?.disabled) this.runChallenge("submit");
      } else if (!this.domBtnChallengeRunSamples?.disabled) this.runChallenge("samples");
    });
    this.domChallengeTakeaway?.addEventListener("input", () => this.saveChallengeTakeaway());
    this.domChallengeCustomInput?.addEventListener("input", () => this.saveChallengeCustomInput());
    this.domChallengeExternalCheckbox?.addEventListener("change", () => this.updateChallengeExternalConfirmation());
    this.domBtnChallengeExternalVerify?.addEventListener("click", () => this.recordChallengeExternalVerification());
    this.domBtnChallengeNextHint?.addEventListener("click", () => this.revealNextChallengeHint());
    this.domChallengeEditorial?.addEventListener("click", (event) => {
      if (event.target.closest("[data-challenge-reveal-editorial]")) this.revealChallengeEditorial();
    });
    this.domBtnChallengeReset?.addEventListener("click", () => this.resetChallengeDraft());
    this.domBtnChallengeRunSamples?.addEventListener("click", () => this.runChallenge("samples"));
    this.domBtnChallengeRunCustom?.addEventListener("click", () => this.runChallenge("custom"));
    this.domBtnChallengeSubmit?.addEventListener("click", () => this.runChallenge("submit"));
    this.domCourseSelectorBtn.addEventListener("click", (event) => {
      this.modalReturnFocus = event.currentTarget;
      this.openCoursesModal();
    });
    this.domLogoHomeBtn.addEventListener("click", (event) => {
      this.modalReturnFocus = event.currentTarget;
      this.openCoursesModal();
    });
    this.domBtnOpenSyllabus.addEventListener("click", (event) => {
      this.modalReturnFocus = event.currentTarget;
      this.openSyllabusModal();
    });
    this.domBtnOpenCheatsheet.addEventListener("click", (event) => {
      this.modalReturnFocus = event.currentTarget;
      this.openCheatsheetModal();
    });
    this.domBtnOpenSocratic.addEventListener("click", (event) => {
      this.modalReturnFocus = event.currentTarget;
      this.openSocraticModal();
    });
    this.domBtnOpenReview.addEventListener("click", () => this.openReviewModal());
    this.domBtnCloseReview.addEventListener("click", () => this.closeModals());
    this.domReviewLanguageFilter.addEventListener("change", () => this.renderReviewDashboard());
    this.domReviewDueList.addEventListener("click", (event) => this.handleReviewDashboardClick(event));
    this.domReviewSkillMap.addEventListener("click", (event) => this.handleReviewDashboardClick(event));
    this.domReviewCoverageMap?.addEventListener("click", (event) => this.handleReviewDashboardClick(event));
    this.domReviewCourseMap?.addEventListener("click", (event) => this.handleReviewDashboardClick(event));
    this.domReviewLearningPath?.addEventListener("click", (event) => this.handleReviewDashboardClick(event));
    this.domReviewCourseMapSearch?.addEventListener("input", () => this.renderCourseMap());
    this.domReviewCourseMapStatus?.addEventListener("change", () => this.renderCourseMap());
    this.domBtnExportLearningBackup?.addEventListener("click", () => this.exportLearningBackup());
    this.domBtnImportLearningBackup?.addEventListener("click", () => this.domLearningBackupFile?.click());
    this.domLearningBackupFile?.addEventListener("change", (event) => this.importLearningBackup(event.target.files?.[0]));
    this.domPortfolioProjectList?.addEventListener("click", (event) => this.handlePortfolioProjectClick(event));
    this.domPortfolioEntryEditor?.addEventListener("input", (event) => this.handlePortfolioEntryInput(event));
    this.domPortfolioEntryEditor?.addEventListener("change", (event) => this.handlePortfolioEntryInput(event));
    this.domWorkspace?.addEventListener("click", (event) => this.handleIndependentChallengeClick(event));
    this.domWorkspace?.addEventListener("input", (event) => this.handleIndependentChallengeInput(event));
    this.domBtnExportPortfolioMarkdown?.addEventListener("click", () => this.exportPortfolioEntry("markdown"));
    this.domBtnExportPortfolioBundle?.addEventListener("click", () => this.exportPortfolioEntry("zip"));
    this.domModalReview.addEventListener("click", (event) => {
      if (event.target === this.domModalReview) this.closeModals();
    });
    this.domBtnOpenDiagnostic.addEventListener("click", () => this.openDiagnosticModal());
    this.domBtnCloseDiagnostic.addEventListener("click", () => this.closeModals());
    this.domModalDiagnostic.addEventListener("click", (event) => {
      if (event.target === this.domModalDiagnostic) this.closeModals();
    });
    this.domDiagnosticLanguageFilter.addEventListener("change", () => this.renderDiagnosticWelcome());
    this.domDiagnosticContent.addEventListener("click", (event) => this.handleDiagnosticClick(event));
    this.domDiagnosticContent.addEventListener("change", (event) => this.handleDiagnosticAnswerChange(event));
    this.domBtnCloseSocratic.addEventListener("click", () => this.closeModals());
    this.domSocraticLanguageFilter.addEventListener("change", () => this.resetSocraticQuestion());
    this.domSocraticLevelFilter.addEventListener("change", () => this.resetSocraticQuestion());
    this.domSocraticTypeFilter.addEventListener("change", () => this.resetSocraticQuestion());
    this.domModalSocratic.addEventListener("click", (event) => {
      if (event.target === this.domModalSocratic) this.closeModals();
    });
    this.domModalSocratic.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        this.closeModals();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(this.domModalSocratic.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )).filter((element) => !element.hidden && element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !this.domModalSocratic.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !this.domModalSocratic.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    });
    this.domSocraticQuestionCard.addEventListener("click", (event) => this.handleSocraticClick(event));
    this.domSocraticQuestionCard.addEventListener("input", (event) => this.handleSocraticInput(event));
    this.domLessonRetention?.addEventListener("click", (event) => this.handleLessonRetentionClick(event));
    this.domLessonRetention?.addEventListener("input", (event) => this.handleLessonRetentionInput(event));
    this.domLessonSuccessBanner.addEventListener("input", (event) => this.handleCapstoneReflectionInput(event));
    this.domLessonSuccessBanner.addEventListener("change", (event) => this.handleCapstoneReflectionInput(event));
    this.domLessonNotebook?.addEventListener("input", (event) => this.handleLessonNotebookInput(event));
    this.domLessonNotebook?.addEventListener("change", (event) => this.handleLessonNotebookInput(event));
    if (this.domGpaHudPill) {
      this.domGpaHudPill.addEventListener("click", () => this.openTranscriptModal());
    }

    // Sound Toggle
    this.domSoundToggleBtn.addEventListener("click", () => {
      this.soundEnabled = !this.soundEnabled;
      this.progressStorage.setItem("cc_sound", String(this.soundEnabled));
      this.domSoundToggleBtn.setAttribute("aria-pressed", String(this.soundEnabled));
      this.domSoundIcon.textContent = this.soundEnabled ? "🔊" : "🔇";
      if (this.soundEnabled) this.playSound("task_pass");
    });
    this.domSoundIcon.textContent = this.soundEnabled ? "🔊" : "🔇";

    this.domSoundToggleBtn.setAttribute("aria-pressed", String(this.soundEnabled));

    // Theme Toggle
    this.domThemeToggleBtn.addEventListener("click", () => {
      this.theme = this.theme === "dark" ? "light" : "dark";
      this.progressStorage.setItem("cc_theme", this.theme);
      document.documentElement.setAttribute("data-theme", this.theme);
      this.updateThemeButton();
    });

    // Editor: Sync line numbers gutter
    this.domCodeEditor.addEventListener("input", () => {
      this.updateGutter();
      this.saveEditorDraft();
    });
    this.domProgramStdin.addEventListener("input", () => {
      const lesson = this.getCurrentLesson();
      const independentChallenge = this.isIndependentChallengeFor(lesson);
      const key = independentChallenge ? `cc_challenge_stdin_${lesson.id}` : `cc_stdin_${lesson.id}`;
      this.progressStorage.setItem(key, this.domProgramStdin.value);
      if (independentChallenge) {
        this.renderTasks(lesson);
        this.renderIndependentChallengeSession(lesson);
      }
    });
    this.domCodeEditor.addEventListener("scroll", () => {
      this.domEditorGutter.scrollTop = this.domCodeEditor.scrollTop;
    });

    // Editor: Tab key handling (insert 2 spaces instead of losing focus)
    this.domCodeEditor.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = this.domCodeEditor.selectionStart;
        const end = this.domCodeEditor.selectionEnd;
        const value = this.domCodeEditor.value;
        this.domCodeEditor.value = value.substring(0, start) + "  " + value.substring(end);
        this.domCodeEditor.selectionStart = this.domCodeEditor.selectionEnd = start + 2;
        this.updateGutter();
        this.saveEditorDraft();
      } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        // Ctrl + Enter shortcut to run code
        e.preventDefault();
        this.runCode();
      }
    });

    // Action buttons
    this.domBtnRunCode.addEventListener("click", () => this.runCode());
    this.domBtnResetCode.addEventListener("click", () => this.resetCode());
    this.domBtnCopyCode.addEventListener("click", () => this.copyCode());
    this.domBtnClearTerm.addEventListener("click", () => this.clearTerminal());

    // Hint toggle
    this.domHintToggleBtn.addEventListener("click", () => {
      const isOpen = !this.domHintContentBox.classList.contains("open");
      this.domHintContentBox.classList.toggle("open", isOpen);
      this.domHintToggleBtn.setAttribute("aria-expanded", String(isOpen));
      const arrow = document.getElementById("hint-arrow");
      if (arrow) arrow.textContent = this.domHintContentBox.classList.contains("open") ? "▴" : "▾";
    });

    // Navigation
    this.domBtnNavPrev.addEventListener("click", () => this.prevLesson());
    this.domBtnNavNext.addEventListener("click", () => this.nextLesson());
    this.domBtnBannerNext.addEventListener("click", () => this.nextLesson());

    // Modal Close buttons
    this.domBtnCloseCourses.addEventListener("click", () => this.closeModals());
    this.domBtnCloseSyllabus.addEventListener("click", () => this.closeModals());
    this.domBtnCloseCheatsheet.addEventListener("click", () => this.closeModals());
    if (this.domBtnCloseTranscript) {
      this.domBtnCloseTranscript.addEventListener("click", () => this.closeModals());
    }

    // Close modal on click outside
    [this.domModalCourses, this.domModalSyllabus, this.domModalCheatsheet, this.domModalTranscript].filter(Boolean).forEach(modal => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) this.closeModals();
      });
    });

    // Cheatsheet live search
    this.domCheatsheetSearchInput.addEventListener("input", (e) => {
      this.renderCheatsheet(e.target.value.trim().toLowerCase());
    });

    window.addEventListener("focus", () => this.updateReviewReminder());
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) this.updateReviewReminder();
      else this.pausePlcSimulatorAutoRun();
    });
    window.setInterval(() => this.updateReviewReminder(), 60000);
  }

  updateThemeButton() {
    this.updateThemeButtonState();
    this.domThemeIcon.textContent = this.theme === "dark" ? "🌙" : "☀️";
  }

  updateThemeButtonState() {
    this.domThemeToggleBtn.setAttribute("aria-pressed", String(this.theme === "dark"));
    this.domThemeToggleBtn.setAttribute("aria-label", `Dark theme ${this.theme === "dark" ? "on" : "off"}; activate to switch theme`);
  }

  setLessonStage(stage, focusTab = false) {
    const availableStages = ["concept", "practice", "notebook"];
    if (!availableStages.includes(stage)) return;
    if (stage !== "concept") this.pausePlcSimulatorAutoRun();
    this.activeLessonStage = stage;
    document.querySelectorAll("[data-lesson-tab]").forEach((tab) => {
      const selected = tab.dataset.lessonTab === stage;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) tab.focus();
    });
    this.domLessonStagePanels.forEach((panel) => {
      panel.hidden = panel.id !== `lesson-panel-${stage}`;
    });
  }

  plcSimNode(tag, text = "", className = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = String(text);
    return node;
  }

  updatePlcSimulatorForLesson(lesson) {
    if (!this.domPlcSimulator) return;
    if (this.currentCourseId !== "plc") {
      this.pausePlcSimulatorAutoRun();
      this.domPlcSimulator.hidden = true;
      this.domPlcSimulator.open = false;
      this.plcSimulatorState = null;
      this.plcSimulatorLessonId = null;
      return;
    }

    this.domPlcSimulator.hidden = false;
    const badge = String(lesson?.badge || "").toLowerCase();
    const title = String(lesson?.title || "").toLowerCase();
    let scenarioId = "seal-in";
    if (badge === "intermediate") scenarioId = /4\s*[–-]\s*20|analog|hysteresis|scal/.test(title) ? "analog-hysteresis" : "timer-trap";
    else if (badge === "advanced" || badge === "professional") scenarioId = "batch-state";

    if (!this.plcSimulatorState || this.plcSimulatorLessonId !== lesson?.id) {
      this.plcSimulatorLessonId = lesson?.id || null;
      this.resetPlcSimulator(scenarioId);
    }
    this.domPlcSimulator.open = true;
  }

  createPlcSimulatorState(scenarioId) {
    const shared = { scenarioId, scanNumber: 0, history: [], lastSnapshot: null, previousSnapshot: null };
    if (scenarioId === "seal-in") {
      return { ...shared, inputs: { startPB: false, wireBreak: false, doubleCoilBug: false }, vars: { motorRun: false }, logicFacts: {} };
    }
    if (scenarioId === "timer-trap") {
      return { ...shared, inputs: { sensorIn: false, enableBranch: true, presetMs: 1000, mode: "buggy" }, vars: { sensorPrev: false, rTrigQ: false, timerET: 0, timerQ: false, scanTickMs: 250 }, logicFacts: {} };
    }
    if (scenarioId === "analog-hysteresis") {
      return { ...shared, inputs: { sensorMa: 12.0 }, vars: { rawAdc: 13824, levelPercent: 50, sensorFault: false, pumpOn: false }, logicFacts: {} };
    }
    return {
      ...shared,
      inputs: { startCmd: false, safetyRelayOK: true, levelHighFault: false, commsHeartbeatLost: false, resetPB: false },
      vars: { batchState: "IDLE", stepET: 0, stepPT: 1000, firstOutCode: 0, restartArmed: true, startPrev: false, resetPrev: false },
      logicFacts: {}
    };
  }

  resetPlcSimulator(scenarioId = null) {
    this.pausePlcSimulatorAutoRun();
    if (!this.domPlcSimulator || this.currentCourseId !== "plc") return;
    const selectedId = ["seal-in", "timer-trap", "analog-hysteresis", "batch-state"].includes(scenarioId)
      ? scenarioId
      : (this.domPlcScenarioSelect?.value || "seal-in");
    this.plcSimulatorState = this.createPlcSimulatorState(selectedId);
    if (this.domPlcScenarioSelect) this.domPlcScenarioSelect.value = selectedId;
    this.renderPlcSimulatorControls();
    const initial = this.buildPlcSimulatorSnapshot();
    this.plcSimulatorState.lastSnapshot = initial;
    this.plcSimulatorState.inputImage = { ...initial.inputs };
    this.renderPlcSimulatorSnapshot(initial, null);
    this.renderPlcSimulatorTrace();
    this.setPlcSimulatorPhase("");
    this.setPlcSimulatorStatus("Scenario reset. Step a scan to read inputs, evaluate logic top-to-bottom, and write outputs.", true);
  }

  setPlcSimulatorStatus(message, announce = false) {
    if (!this.domPlcStatus) return;
    this.domPlcStatus.textContent = message;
    this.domPlcStatus.setAttribute("aria-live", announce ? "polite" : (this.plcScanIntervalId !== null ? "off" : "polite"));
  }

  pausePlcSimulatorAutoRun() {
    const wasRunning = this.plcScanIntervalId !== null;
    if (this.plcScanIntervalId !== null) {
      window.clearInterval(this.plcScanIntervalId);
      this.plcScanIntervalId = null;
    }
    if (this.domPlcAutoButton) {
      this.domPlcAutoButton.setAttribute("aria-pressed", "false");
      this.domPlcAutoButton.textContent = "Auto-Run (250 ms/scan)";
    }
    if (wasRunning && this.domPlcStatus) {
      this.domPlcStatus.setAttribute("aria-live", "polite");
      this.domPlcStatus.textContent = "Auto-Run paused.";
    }
  }

  startPlcSimulatorAutoRun() {
    if (this.currentCourseId !== "plc" || !this.plcSimulatorState || this.domPlcSimulator?.hidden || !this.domPlcSimulator?.open) return;
    this.pausePlcSimulatorAutoRun();
    if (this.domPlcAutoButton) {
      this.domPlcAutoButton.setAttribute("aria-pressed", "true");
      this.domPlcAutoButton.textContent = "Pause Auto-Run";
    }
    this.setPlcSimulatorStatus("Auto-Run active at 250 ms per scan. Activate Pause Auto-Run to stop.", false);
    if (this.domPlcStatus) this.domPlcStatus.setAttribute("aria-live", "off");
    this.plcScanIntervalId = window.setInterval(() => this.stepPlcSimulatorScan(false), 250);
  }

  plcSimBoolean(value) {
    return value ? "TRUE" : "FALSE";
  }

  getPlcSimulatorInputImage() {
    const state = this.plcSimulatorState;
    if (!state) return {};
    const input = state.inputs;
    if (state.scenarioId === "seal-in") {
      return { Start_PB: this.plcSimBoolean(input.startPB), Stop_NC: this.plcSimBoolean(!input.wireBreak), Fault_WireBreak: this.plcSimBoolean(input.wireBreak), Double_Coil_Bug: this.plcSimBoolean(input.doubleCoilBug) };
    }
    if (state.scenarioId === "timer-trap") {
      return { Sensor_In: this.plcSimBoolean(input.sensorIn), Enable_Branch: this.plcSimBoolean(input.enableBranch), Preset_PT: `${input.presetMs} ms`, TON_Call_Mode: input.mode === "buggy" ? "Buggy conditional" : "Fixed unconditional" };
    }
    if (state.scenarioId === "analog-hysteresis") return { Sensor_mA: `${Number(input.sensorMa).toFixed(1)} mA` };
    return {
      Start_Cmd: this.plcSimBoolean(input.startCmd),
      SafetyRelay_OK: this.plcSimBoolean(input.safetyRelayOK),
      Level_High_Fault: this.plcSimBoolean(input.levelHighFault),
      Comms_Heartbeat_Lost: this.plcSimBoolean(input.commsHeartbeatLost),
      Reset_PB: this.plcSimBoolean(input.resetPB)
    };
  }

  buildPlcSimulatorSnapshot(inputImage = null, logic = "Waiting for the first scan.") {
    const state = this.plcSimulatorState;
    if (!state) return { inputs: {}, internal: {}, outputs: {}, logic, logicFacts: {} };
    const vars = state.vars;
    let internal = {};
    let outputs = {};
    if (state.scenarioId === "seal-in") {
      internal = { "Motor_Run (VAR)": this.plcSimBoolean(vars.motorRun) };
      outputs = { Motor_Run: this.plcSimBoolean(vars.motorRun) };
    } else if (state.scenarioId === "timer-trap") {
      internal = { "R_TRIG.Q": this.plcSimBoolean(vars.rTrigQ), "R_TRIG.CLK_prev": this.plcSimBoolean(vars.sensorPrev), "TON.ET": `${vars.timerET} ms`, "TON.Q": this.plcSimBoolean(vars.timerQ), "Scan tick": `${vars.scanTickMs} ms` };
      outputs = { Event_Pulse: this.plcSimBoolean(vars.rTrigQ), Timer_Done: this.plcSimBoolean(vars.timerQ) };
    } else if (state.scenarioId === "analog-hysteresis") {
      internal = { ADC_Raw: String(vars.rawAdc), Tank_Level: `${vars.levelPercent.toFixed(1)}%`, Sensor_Fault: this.plcSimBoolean(vars.sensorFault), Pump_On: this.plcSimBoolean(vars.pumpOn) };
      outputs = { Pump_On: this.plcSimBoolean(vars.pumpOn), Sensor_Fault: this.plcSimBoolean(vars.sensorFault) };
    } else {
      const firstOutLabels = { 0: "None", 1: "SafetyRelay_OK lost", 2: "Level_High_Fault", 3: "Comms_Heartbeat_Lost" };
      internal = { State: vars.batchState, "Step TON.ET": `${vars.stepET} ms`, "Step TON.PT": `${vars.stepPT} ms`, First_Out_Code: String(vars.firstOutCode), First_Out_Source: firstOutLabels[vars.firstOutCode] || "Unknown", Restart_Armed: this.plcSimBoolean(vars.restartArmed) };
      outputs = { Purge_Valve: this.plcSimBoolean(vars.batchState === "PURGE"), Mixer_On: this.plcSimBoolean(vars.batchState === "MIX"), Drain_Valve: this.plcSimBoolean(vars.batchState === "DRAIN"), Fault_Light: this.plcSimBoolean(vars.batchState === "FAULTED") };
    }
    return {
      inputs: { ...(inputImage || state.inputImage || this.getPlcSimulatorInputImage()) },
      internal,
      outputs,
      logic,
      logicFacts: { ...(state.logicFacts || {}) }
    };
  }

  stepPlcSimulatorScan(announce = true) {
    const state = this.plcSimulatorState;
    if (this.currentCourseId !== "plc" || !state || this.domPlcSimulator?.hidden) return;
    const priorSnapshot = state.lastSnapshot;
    const scanInputs = this.getPlcSimulatorInputImage();
    state.inputImage = { ...scanInputs };
    state.scanNumber += 1;
    state.phase = "inputs";
    this.setPlcSimulatorPhase("inputs");
    let logic = "";

    if (state.scenarioId === "seal-in") {
      const input = state.inputs;
      const stopNC = !input.wireBreak;
      const firstRung = (state.vars.motorRun || input.startPB) && stopNC;
      state.vars.motorRun = firstRung;
      let secondRung = null;
      if (input.doubleCoilBug) {
        secondRung = input.startPB && stopNC;
        state.vars.motorRun = secondRung;
      }
      state.logicFacts = { firstRung, secondRung, stopNC };
      logic = input.doubleCoilBug
        ? `Rung 1 writes Motor_Run=${this.plcSimBoolean(firstRung)}; Rung 2 writes the same coil=${this.plcSimBoolean(secondRung)} and overwrites it.`
        : `Seal-in rung computes (Motor_Run OR Start_PB) AND Stop_NC = ${this.plcSimBoolean(firstRung)}.`;
    } else if (state.scenarioId === "timer-trap") {
      const input = state.inputs;
      const risingEdge = input.sensorIn && !state.vars.sensorPrev;
      state.vars.rTrigQ = risingEdge;
      state.vars.sensorPrev = input.sensorIn;
      const timerInput = input.enableBranch && input.sensorIn;
      const callTimer = input.mode === "fixed" || input.enableBranch;
      if (callTimer) {
        if (!timerInput) {
          state.vars.timerET = 0;
          state.vars.timerQ = false;
        } else {
          state.vars.timerET = Math.min(input.presetMs, state.vars.timerET + state.vars.scanTickMs);
          state.vars.timerQ = state.vars.timerET >= input.presetMs;
        }
      }
      state.logicFacts = { risingEdge, callTimer, timerInput };
      logic = `R_TRIG.Q=${this.plcSimBoolean(risingEdge)} for this scan; ${callTimer ? `TON called with IN=${this.plcSimBoolean(timerInput)}` : "Buggy branch skipped TON; its instance state is not updated"}; TON.ET=${state.vars.timerET} ms, Q=${this.plcSimBoolean(state.vars.timerQ)}.`;
    } else if (state.scenarioId === "analog-hysteresis") {
      const mA = Number(state.inputs.sensorMa);
      const raw = Math.round(Math.max(0, Math.min(27648, ((mA - 4) / 16) * 27648)));
      const level = Math.max(0, Math.min(100, ((mA - 4) / 16) * 100));
      const fault = mA < 3.6 || mA > 20.5;
      let pumpOn = state.vars.pumpOn;
      if (fault) pumpOn = false;
      else if (!pumpOn && level < 30) pumpOn = true;
      else if (pumpOn && level >= 70) pumpOn = false;
      state.vars.rawAdc = raw;
      state.vars.levelPercent = level;
      state.vars.sensorFault = fault;
      state.vars.pumpOn = pumpOn;
      state.logicFacts = { fault, level, raw };
      logic = `Raw := clamp((Sensor_mA - 4) / 16 × 27648); Level := clamp((Sensor_mA - 4) / 16 × 100); fault=${this.plcSimBoolean(fault)}; pump=${this.plcSimBoolean(pumpOn)}.`;
    } else {
      const input = state.inputs;
      const startEdge = input.startCmd && !state.vars.startPrev;
      const resetEdge = input.resetPB && !state.vars.resetPrev;
      state.vars.startPrev = input.startCmd;
      state.vars.resetPrev = input.resetPB;
      const faults = [];
      if (!input.safetyRelayOK) faults.push({ code: 1, label: "SafetyRelay_OK lost" });
      if (input.levelHighFault) faults.push({ code: 2, label: "Level_High_Fault" });
      if (input.commsHeartbeatLost) faults.push({ code: 3, label: "Comms_Heartbeat_Lost" });
      let resetAccepted = false;
      if (faults.length) {
        if (state.vars.firstOutCode === 0) state.vars.firstOutCode = faults[0].code;
        state.vars.batchState = "FAULTED";
        state.vars.stepET = 0;
        state.vars.restartArmed = false;
      } else if (state.vars.batchState === "FAULTED") {
        if (resetEdge && input.safetyRelayOK) {
          state.vars.batchState = "IDLE";
          state.vars.stepET = 0;
          state.vars.firstOutCode = 0;
          state.vars.restartArmed = true;
          resetAccepted = true;
        }
      } else if (state.vars.batchState === "IDLE") {
        if (startEdge && state.vars.restartArmed) {
          state.vars.batchState = "PURGE";
          state.vars.stepET = 0;
        }
      } else {
        state.vars.stepET += 250;
        if (state.vars.stepET >= state.vars.stepPT) {
          state.vars.batchState = state.vars.batchState === "PURGE" ? "MIX" : state.vars.batchState === "MIX" ? "DRAIN" : "IDLE";
          state.vars.stepET = 0;
        }
      }
      state.logicFacts = { startEdge, resetEdge, resetAccepted, firstFaultThisScan: faults[0]?.label || "", laterFaults: faults.slice(1).map((fault) => fault.label) };
      const firstOutLabels = { 0: "None", 1: "SafetyRelay_OK lost", 2: "Level_High_Fault", 3: "Comms_Heartbeat_Lost" };
      logic = faults.length
        ? `Fault priority checked safety → level → comms. First_Out_Code=${state.vars.firstOutCode} (${firstOutLabels[state.vars.firstOutCode]}); active faults: ${faults.map((fault) => fault.label).join(", ")}. Later faults do not replace the latched first-out.`
        : resetAccepted
          ? "Reset edge accepted with fault inputs clear and safety feedback healthy; state returns to IDLE. A fresh Start_Cmd rising edge is still required."
        : state.vars.batchState === "FAULTED"
          ? (resetEdge ? "Reset edge accepted with safety feedback healthy; state returns to IDLE. A fresh Start_Cmd edge is still required." : `Safety feedback is ${this.plcSimBoolean(input.safetyRelayOK)}, but FAULTED / First_Out_Code=${state.vars.firstOutCode} remains latched until a deliberate Reset_PB rising edge.`)
          : `CASE state=${state.vars.batchState}; Start rising edge=${this.plcSimBoolean(startEdge)}; step TON ET=${state.vars.stepET} ms / PT=${state.vars.stepPT} ms.`;
    }

    state.phase = "logic";
    this.setPlcSimulatorPhase("logic");
    state.phase = "outputs";
    this.setPlcSimulatorPhase("outputs");
    const snapshot = this.buildPlcSimulatorSnapshot(state.inputImage, logic);
    state.previousSnapshot = priorSnapshot;
    state.lastSnapshot = snapshot;
    state.history.push({ number: state.scanNumber, snapshot, previous: priorSnapshot });
    if (state.history.length > 8) state.history.shift();
    this.renderPlcSimulatorSnapshot(snapshot, priorSnapshot);
    this.renderPlcSimulatorTrace();
    this.setPlcSimulatorStatus(`Scan ${state.scanNumber} complete: Inputs → Logic → Outputs. ${logic}`, announce);
  }

  setPlcSimulatorPhase(current) {
    this.domPlcPhaseIndicators?.forEach((item) => {
      const phase = item.dataset.plcPhase;
      const order = { inputs: 1, logic: 2, outputs: 3 };
      const completed = current && order[phase] < order[current];
      item.classList.toggle("is-complete", Boolean(completed));
      item.classList.toggle("is-current", phase === current);
      if (phase === current) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
  }

  renderPlcSimulatorSnapshot(snapshot, previous) {
    if (!snapshot) return;
    if (this.domPlcScanNumber) this.domPlcScanNumber.textContent = String(this.plcSimulatorState?.scanNumber || 0);
    this.renderPlcSimulatorTable(this.domPlcInputImage, snapshot.inputs, previous?.inputs, "input");
    this.renderPlcSimulatorTable(this.domPlcInternalState, snapshot.internal, previous?.internal, "internal");
    this.renderPlcSimulatorTable(this.domPlcOutputImage, snapshot.outputs, previous?.outputs, "output");
    this.renderPlcSimulatorLogic(snapshot);
  }

  renderPlcSimulatorTable(tbody, values, previousValues, kind) {
    if (!tbody) return;
    tbody.replaceChildren();
    Object.entries(values || {}).forEach(([key, value]) => {
      const row = document.createElement("tr");
      const name = this.plcSimNode("th", key);
      name.scope = "row";
      const cell = this.plcSimNode("td", value);
      const changed = previousValues && previousValues[key] !== value;
      if (changed) cell.classList.add("is-changed");
      const lowerKey = key.toLowerCase();
      const normalized = String(value).toUpperCase();
      if (normalized === "TRUE") {
        cell.dataset.state = /safetyrelay|stop_nc/.test(lowerKey)
          ? "safe"
          : /fault|lost|wirebreak|faulted/.test(lowerKey) ? "fault" : "energized";
      } else if (normalized === "FALSE") {
        cell.dataset.state = /safetyrelay|stop_nc/.test(lowerKey)
          ? "fault"
          : /fault|lost|wirebreak|sensor_fault/.test(lowerKey) ? "safe" : "off";
      } else if (normalized === "FAULTED") cell.dataset.state = "fault";
      else if (normalized === "IDLE") cell.dataset.state = "safe";
      cell.dataset.kind = kind;
      row.append(name, cell);
      tbody.appendChild(row);
    });
  }

  plcSimSummary(values) {
    return Object.entries(values || {}).map(([key, value]) => `${key}=${value}`).join("; ");
  }

  renderPlcSimulatorTrace() {
    const tbody = this.domPlcTraceRows;
    const state = this.plcSimulatorState;
    if (!tbody || !state) return;
    tbody.replaceChildren();
    if (!state.history.length) {
      const row = document.createElement("tr");
      const cell = this.plcSimNode("td", "No scans yet. Step the simulator to create a trace.");
      cell.colSpan = 5;
      row.appendChild(cell);
      tbody.appendChild(row);
      return;
    }
    const latestNumber = state.history[state.history.length - 1].number;
    state.history.forEach((record) => {
      const row = document.createElement("tr");
      if (record.number === latestNumber) row.classList.add("is-latest");
      const cells = [
        String(record.number),
        this.plcSimSummary(record.snapshot.inputs),
        record.snapshot.logic,
        this.plcSimSummary(record.snapshot.internal),
        this.plcSimSummary(record.snapshot.outputs)
      ];
      const previousCells = record.previous ? [
        String(record.number - 1),
        this.plcSimSummary(record.previous.inputs),
        record.previous.logic,
        this.plcSimSummary(record.previous.internal),
        this.plcSimSummary(record.previous.outputs)
      ] : null;
      cells.forEach((value, index) => {
        const cell = this.plcSimNode(index === 0 ? "th" : "td", value);
        if (index === 0) cell.scope = "row";
        if (record.number === latestNumber && previousCells && previousCells[index] !== value) cell.classList.add("is-changed");
        row.appendChild(cell);
      });
      tbody.appendChild(row);
    });
  }

  renderPlcSimulatorLogic(snapshot) {
    const root = this.domPlcLogicDisplay;
    if (!root) return;
    root.replaceChildren();
    const state = this.plcSimulatorState;
    if (!state) return;
    if (state.scenarioId === "seal-in") {
      const facts = snapshot.logicFacts || {};
      const rungList = document.createElement("ol");
      rungList.className = "plc-sim-rungs";
      const rung1 = document.createElement("li");
      rung1.className = facts.firstRung ? "is-energized" : "is-deenergized";
      rung1.append(this.plcSimNode("strong", `Rung 1 · Seal-in · ${facts.firstRung ? "ENERGIZED" : "de-energized"}`));
      rung1.append(this.plcSimNode("code", `|--+--[ Start_PB=${this.plcSimBoolean(state.inputs.startPB)} ]--+--[ Stop_NC=${this.plcSimBoolean(!state.inputs.wireBreak)} ]--( Motor_Run=${this.plcSimBoolean(facts.firstRung)} )--|\n|  +--[ Motor_Run feedback ]--+`));
      rungList.appendChild(rung1);
      if (state.inputs.doubleCoilBug) {
        const rung2 = document.createElement("li");
        rung2.className = facts.secondRung ? "is-energized is-warning" : "is-deenergized is-warning";
        rung2.append(this.plcSimNode("strong", `Rung 2 · Duplicate coil overwrites Motor_Run · ${this.plcSimBoolean(facts.secondRung)}`));
        rung2.append(this.plcSimNode("code", `|--[ Start_PB=${this.plcSimBoolean(state.inputs.startPB)} ]--[ Stop_NC=${this.plcSimBoolean(!state.inputs.wireBreak)} ]--( Motor_Run=${this.plcSimBoolean(facts.secondRung)} )--|`));
        rungList.appendChild(rung2);
      }
      root.appendChild(rungList);
      return;
    }
    const code = document.createElement("pre");
    code.className = "plc-sim-logic-code";
    if (state.scenarioId === "timer-trap") {
      code.textContent = state.inputs.mode === "buggy"
        ? "VAR\n    rSensorEdge : R_TRIG;\n    tonSensor : TON;\nEND_VAR\nrSensorEdge(CLK := Sensor_In);\nIF Enable_Branch THEN\n    tonSensor(IN := Sensor_In, PT := Preset_PT); (* skipped call leaves instance state unchanged *)\nEND_IF;"
        : "VAR\n    rSensorEdge : R_TRIG;\n    tonSensor : TON;\nEND_VAR\nrSensorEdge(CLK := Sensor_In);\ntonSensor(IN := Sensor_In AND Enable_Branch, PT := Preset_PT); (* called every scan *)";
    } else if (state.scenarioId === "analog-hysteresis") {
      code.textContent = "Sensor_Fault := (Sensor_mA < 3.6) OR (Sensor_mA > 20.5);\nRaw := LIMIT(0, (Sensor_mA - 4.0) / 16.0 * 27648, 27648);\nLevel_pct := LIMIT(0, (Sensor_mA - 4.0) / 16.0 * 100, 100);\nIF Sensor_Fault THEN Pump_On := FALSE;\nELSIF NOT Pump_On AND Level_pct < 30.0 THEN Pump_On := TRUE;\nELSIF Pump_On AND Level_pct >= 70.0 THEN Pump_On := FALSE; END_IF;";
    } else {
      code.textContent = "CASE Batch_State OF\n    IDLE:   (* fresh Start_Cmd edge -> PURGE *)\n    PURGE:  (* TON elapsed -> MIX *)\n    MIX:    (* TON elapsed -> DRAIN *)\n    DRAIN:  (* TON elapsed -> IDLE *)\n    FAULTED:(* latched until safe Reset_PB edge *)\nEND_CASE;\n(* First_Out_Code is set only when it is zero. *)";
    }
    root.appendChild(code);
  }

  renderPlcSimulatorControls() {
    const root = this.domPlcInputControls;
    const state = this.plcSimulatorState;
    if (!root || !state) return;
    root.replaceChildren();
    const fieldset = document.createElement("fieldset");
    fieldset.className = "plc-sim-fieldset";
    fieldset.appendChild(this.plcSimNode("legend", "Virtual inputs and mode"));
    const addToggle = (key, label, inputKey = key) => {
      const active = Boolean(state.inputs[inputKey]);
      const button = this.plcSimNode("button", `${label}: ${this.plcSimBoolean(active)}`, "btn-cc plc-sim-input-toggle");
      button.type = "button";
      button.setAttribute("aria-pressed", String(active));
      button.addEventListener("click", () => {
        state.inputs[inputKey] = !state.inputs[inputKey];
        const pressed = Boolean(state.inputs[inputKey]);
        button.setAttribute("aria-pressed", String(pressed));
        button.textContent = `${label}: ${this.plcSimBoolean(pressed)}`;
        this.setPlcSimulatorStatus(`${label} set to ${this.plcSimBoolean(state.inputs[inputKey])}; Step 1 Scan to latch it.`, true);
      });
      fieldset.appendChild(button);
    };
    const addSelect = (labelText, options, selected, onChange, id) => {
      const label = this.plcSimNode("label", labelText, "plc-sim-control-label");
      const select = document.createElement("select");
      select.id = id;
      options.forEach(([value, text]) => {
        const option = this.plcSimNode("option", text);
        option.value = value;
        select.appendChild(option);
      });
      select.value = String(selected);
      select.addEventListener("change", () => {
        onChange(select.value);
        this.setPlcSimulatorStatus(`${labelText} changed; Step 1 Scan to observe its effect.`, true);
      });
      label.appendChild(select);
      fieldset.appendChild(label);
    };

    if (state.scenarioId === "seal-in") {
      addToggle("startPB", "Start_PB · NO momentary/toggle");
      const fault = this.plcSimNode("button", state.inputs.wireBreak ? "Fault_WireBreak: ACTIVE (Reset Scenario to clear)" : "Fault_WireBreak · force Stop_NC := FALSE", "btn-cc plc-sim-input-toggle");
      fault.type = "button";
      fault.disabled = state.inputs.wireBreak;
      fault.setAttribute("aria-pressed", String(state.inputs.wireBreak));
      fault.addEventListener("click", () => {
        state.inputs.wireBreak = true;
        fault.disabled = true;
        fault.setAttribute("aria-pressed", "true");
        fault.textContent = "Fault_WireBreak: ACTIVE (Reset Scenario to clear)";
        this.setPlcSimulatorStatus("Wire break forces Stop_NC to FALSE. Step a scan to see the seal-in drop out.", true);
      });
      fieldset.appendChild(fault);
      addToggle("doubleCoilBug", "Demonstrate Double-Coil Bug");
    } else if (state.scenarioId === "timer-trap") {
      addToggle("sensorIn", "Sensor_In");
      addToggle("enableBranch", "Enable_Branch");
      addSelect("Preset_PT", [["250", "250 ms"], ["500", "500 ms"], ["1000", "1000 ms"], ["2000", "2000 ms"]], state.inputs.presetMs, (value) => { state.inputs.presetMs = Number(value); }, "plc-sim-ton-preset");
      addSelect("TON calling mode", [["buggy", "Buggy conditional TON"], ["fixed", "Fixed unconditional TON"]], state.inputs.mode, (value) => { state.inputs.mode = value; }, "plc-sim-ton-mode");
    } else if (state.scenarioId === "analog-hysteresis") {
      const rangeLabel = this.plcSimNode("label", `Sensor_mA: ${Number(state.inputs.sensorMa).toFixed(1)} mA`, "plc-sim-control-label");
      rangeLabel.htmlFor = "plc-sim-analog-input";
      const range = document.createElement("input");
      range.type = "range";
      range.id = "plc-sim-analog-input";
      range.min = "0";
      range.max = "22";
      range.step = "0.1";
      range.value = String(state.inputs.sensorMa);
      range.setAttribute("aria-label", "Sensor current, 0.0 to 22.0 milliamps");
      range.addEventListener("input", () => {
        state.inputs.sensorMa = Number(range.value);
        rangeLabel.firstChild.textContent = `Sensor_mA: ${Number(state.inputs.sensorMa).toFixed(1)} mA`;
      });
      rangeLabel.appendChild(range);
      fieldset.appendChild(rangeLabel);
      const quickValues = [[0, "Wire Break 0.0 mA"], [6, "Low 6.0 mA"], [12, "Mid 12.0 mA"], [18.5, "High 18.5 mA"], [21.5, "Over-range 21.5 mA"]];
      const quick = document.createElement("div");
      quick.className = "plc-sim-quick-values";
      quickValues.forEach(([value, label]) => {
        const button = this.plcSimNode("button", label, "btn-cc");
        button.type = "button";
        button.addEventListener("click", () => {
          state.inputs.sensorMa = value;
          const rangeInput = document.getElementById("plc-sim-analog-input");
          if (rangeInput) rangeInput.value = String(value);
          const sensorLabel = rangeInput?.closest("label");
          if (sensorLabel?.firstChild) sensorLabel.firstChild.textContent = `Sensor_mA: ${Number(value).toFixed(1)} mA`;
          this.setPlcSimulatorStatus(`${label} selected; Step 1 Scan to read and scale the signal.`, true);
        });
        quick.appendChild(button);
      });
      fieldset.appendChild(quick);
    } else {
      addToggle("startCmd", "Start_Cmd");
      addToggle("safetyRelayOK", "SafetyRelay_OK · NC hardwired feedback model");
      addToggle("levelHighFault", "Level_High_Fault");
      addToggle("commsHeartbeatLost", "Comms_Heartbeat_Lost");
      addToggle("resetPB", "Reset_PB");
    }
    root.appendChild(fieldset);
  }

  handleLessonStageKeydown(event) {
    const tabs = [...this.domLessonStageTabs.querySelectorAll("[data-lesson-tab]")];
    const currentIndex = tabs.indexOf(event.target.closest("[data-lesson-tab]"));
    if (currentIndex < 0) return;
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    this.setLessonStage(tabs[nextIndex].dataset.lessonTab, true);
  }

  /* ---------------- COURSE & LESSON LOGIC ---------------- */
  getCurrentCourse() {
    return this.courses[this.currentCourseId] || this.courses["typescript"];
  }

  getSavedLessonIndex(courseId) {
    const raw = this.progressStorage.getItem(`cc_lesson_idx_${courseId}`);
    const saved = raw === null ? 0 : Number(raw);
    if (raw !== null && (!/^\d+$/.test(raw) || !Number.isSafeInteger(saved))) {
      this.progressStorage.markProblem(`cc_lesson_idx_${courseId}`, "lesson position must be a nonnegative integer");
      return 0;
    }
    return Number.isInteger(saved) && saved >= 0 ? saved : 0;
  }

  getFlattenedLessons(course = this.getCurrentCourse()) {
    const list = [];
    course.units.forEach(u => {
      u.lessons.forEach(l => {
        const lesson = { ...l, unitTitle: u.title, supplemental: u.supplemental === true };
        const runtimeEvidence = globalThis.SKILL_RUNTIME_CHECKS?.[lesson.id] || null;
        if (runtimeEvidence?.cases?.length) {
          lesson.runnerMode = "native";
          lesson.sourceCheckOnly = false;
          lesson.behavioralTests = runtimeEvidence.cases;
          lesson.command = `Run ${runtimeEvidence.cases.length} behavior checks`;
        }
        list.push(lesson);
      });
    });
    return list;
  }

  getCurrentLesson() {
    const lessons = this.getFlattenedLessons();
    if (this.currentLessonIndex >= lessons.length) this.currentLessonIndex = lessons.length - 1;
    if (this.currentLessonIndex < 0) this.currentLessonIndex = 0;
    return lessons[this.currentLessonIndex];
  }

  loadCourse(courseId, lessonIndex = null) {
    if (!this.courses[courseId]) return;
    this.pausePlcSimulatorAutoRun();
    const targetLessons = this.getFlattenedLessons(this.courses[courseId]);
    const requestedIndex = lessonIndex === null ? this.getSavedLessonIndex(courseId) : Number(lessonIndex);
    const targetIndex = Math.max(0, Math.min(Number.isFinite(requestedIndex) ? requestedIndex : 0, targetLessons.length - 1));
    if (this.independentChallenge && (
      this.independentChallenge.courseId !== courseId ||
      this.independentChallenge.lessonId !== targetLessons[targetIndex]?.id
    )) this.independentChallenge = null;
    this.currentCourseId = courseId;
    this.progressStorage.setItem("cc_course", courseId);

    const lessons = this.getFlattenedLessons();
    this.currentLessonIndex = Math.max(0, Math.min(targetIndex, lessons.length - 1));
    this.progressStorage.setItem(`cc_lesson_idx_${this.currentCourseId}`, String(this.currentLessonIndex));

    const course = this.getCurrentCourse();
    this.domHeaderLangTitle.textContent = course.name;
    this.domHeaderLangIcon.textContent = course.icon;
    this.domCourseSelectorBtn.setAttribute("aria-label", `Currently studying ${course.name}. Select to switch language track.`);
    this.domCourseSelectorBtn.title = `Currently studying: ${course.name}. Select to switch language track.`;

    this.renderCurrentLesson();
    this.updateProgressBar();
    this.updateChallengeHeaderCount();
    this.updateAdaptiveExamHeader();
  }

  renderCurrentLesson() {
    this.pausePlcSimulatorAutoRun();
    const lesson = this.getCurrentLesson();
    this.setLessonStage("concept");
    const isIndependentChallenge = this.isIndependentChallengeFor(lesson);
    const challengeRecord = isIndependentChallenge ? this.getIndependentChallengeRecord(lesson.id) : null;
    const lessons = this.getFlattenedLessons();
    const totalLessons = lessons.length;
    const currentNum = this.currentLessonIndex + 1;

    // Left pane metadata
    this.domBreadcrumbUnit.textContent = lesson.unitTitle.toUpperCase();
    this.domBreadcrumbStep.textContent = `${currentNum} / ${totalLessons}`;
    this.domLessonTypeBadge.textContent = lesson.badge || "PRACTICE";
    this.domLessonHeadline.textContent = lesson.title;
    this.renderLessonOutcomes(lesson, isIndependentChallenge);
    this.renderLessonChallengeBridge(lesson);
    this.domLessonNarrative.replaceChildren();
    this.domLessonExplanationDisclosure.hidden = true;
    this.domLessonExplanationDisclosure.open = false;
    this.domLessonRetention.hidden = true;
    this.lessonRetentionSession = null;
    if (!isIndependentChallenge) {
      this.startLessonRetentionSession(lesson);
      this.renderLessonRetention(lesson);
    }
    this.domIndependentChallenge.hidden = !isIndependentChallenge;
    this.domLessonNotebook.hidden = false;
    if (isIndependentChallenge) this.renderIndependentChallengeSession(lesson);
    else this.domIndependentChallenge.innerHTML = "";
    const isAssessment = Boolean(lesson.assessmentOnly);
    const hasKnowledgeCheck = isAssessment || Boolean(lesson.knowledgeTopic);
    this.domWorkspace.classList.toggle("assessment-mode", isAssessment);
    this.domInstructions.hidden = isAssessment || !lesson.tasks?.length;
    this.domPracticeEmptyNote.hidden = !isAssessment && Boolean(lesson.tasks?.length);
    if (this.domHintContainer) this.domHintContainer.hidden = isIndependentChallenge;
    this.domLessonAssessment.hidden = !hasKnowledgeCheck;
    if (hasKnowledgeCheck) this.renderAssessment(lesson);
    else this.domLessonAssessment.innerHTML = "";
    this.domFooterStepCounter.textContent = `Exercise ${currentNum} of ${totalLessons}`;

    // Render tasks
    this.renderTasks(lesson);
    this.renderLessonNotebook(lesson);

    // Render hint
    this.domHintContentBox.classList.remove("open");
    this.domHintToggleBtn.setAttribute("aria-expanded", "false");
    const arrow = document.getElementById("hint-arrow");
    if (arrow) arrow.textContent = "▾";
    this.renderHint(lesson);

    // Hide success banner initially
    this.domLessonSuccessBanner.classList.remove("visible");
    const bannerHeading = this.domLessonSuccessBanner.querySelector("div:nth-child(2)");
    const bannerDescription = this.domLessonSuccessBanner.querySelector("div:nth-child(3)");
    if (bannerHeading) bannerHeading.textContent = "Exercise Complete!";
    if (bannerDescription) bannerDescription.textContent = "All tasks successfully validated. Ready for the next lesson!";
    const isCompleted = this.completedLessons.includes(lesson.id) && !isIndependentChallenge;
    this.renderCapstoneReflection(lesson, isCompleted);
    if (isCompleted) this.domLessonSuccessBanner.classList.add("visible");

    // Editor tab & command
    this.domEditorFilename.textContent = lesson.filename || "main.ts";
    this.domTerminalPrompt.textContent = `$ ${lesson.runnerMode === "native" ? `local ${this.currentCourseId} runner` : (lesson.command || "guided source check")}`;
    this.domCodeEditor.placeholder = lesson.filename && lesson.filename.endsWith(".py")
      ? "# Write your Python code here..."
      : (lesson.filename && lesson.filename.endsWith(".sql") ? "-- Write your SQL query here..." : "// Write your code here...");

    // Load saved editor draft or starter code
    const draftKey = isIndependentChallenge ? `cc_challenge_draft_${lesson.id}` : `cc_code_${lesson.id}`;
    const draft = this.progressStorage.getItem(draftKey);
    const predecessorDraft = !isIndependentChallenge && (lesson.projectCheckpoint || lesson.projectFinal) && lesson.projectPredecessorId
      ? this.progressStorage.getItem(`cc_code_${lesson.projectPredecessorId}`)
      : null;
    this.domCodeEditor.value = isIndependentChallenge ? (draft ?? "") : (draft !== null ? draft : predecessorDraft !== null ? predecessorDraft : lesson.starterCode);
    const stdinKey = isIndependentChallenge ? `cc_challenge_stdin_${lesson.id}` : `cc_stdin_${lesson.id}`;
    this.domProgramStdin.value = this.progressStorage.getItem(stdinKey) ?? lesson.stdin ?? "";
    const challengeLocked = isIndependentChallenge && !this.independentChallenge.begun;
    this.domCodeEditor.disabled = challengeLocked;
    this.domProgramStdin.disabled = challengeLocked;
    this.domBtnResetCode.disabled = challengeLocked;
    this.domBtnRunCode.disabled = challengeLocked || Boolean(
      isIndependentChallenge && challengeRecord?.attempts > 0 && challengeRecord.lastAttemptPassed === false && String(challengeRecord.reflection || "").trim().length < 12
    );
    this.updateGutter();

    // Clear terminal
    this.clearTerminal();
    this.updateRunnerMethodNote();

    // Update navigation buttons
    this.domBtnNavPrev.disabled = this.currentLessonIndex === 0;
    this.domBtnNavPrev.style.opacity = this.currentLessonIndex === 0 ? "0.4" : "1";

    if (isCompleted) {
      this.domBtnNavNext.classList.add("ready");
    } else {
      this.domBtnNavNext.classList.remove("ready");
    }
    this.updatePlcSimulatorForLesson(lesson);
  }

  renderLessonOutcomes(lesson, isIndependentChallenge = false) {
    if (!this.domLessonOutcomePanel || !this.domLessonOutcomeList) return;
    this.domLessonOutcomeList.replaceChildren();
    const outcomes = Array.isArray(lesson.learningTopics) ? lesson.learningTopics.filter(Boolean) : [];
    this.domLessonOutcomePanel.hidden = isIndependentChallenge || outcomes.length === 0;
    if (this.domLessonOutcomePanel.hidden) return;
    outcomes.forEach((outcome) => {
      const item = document.createElement("li");
      item.textContent = String(outcome);
      this.domLessonOutcomeList.appendChild(item);
    });
  }

  renderTasks(lesson) {
    this.domTaskChecklist.innerHTML = "";
    let passedTasks = this.getPassedTasks(lesson.id);
    if (this.isIndependentChallengeFor(lesson)) {
      const record = this.getIndependentChallengeRecord(lesson.id);
      const draft = this.progressStorage.getItem(`cc_challenge_draft_${lesson.id}`) || "";
      const stdin = this.progressStorage.getItem(`cc_challenge_stdin_${lesson.id}`) ?? lesson.stdin ?? "";
      const currentFingerprint = this.independentChallengeFingerprint(draft, stdin);
      passedTasks = record.codeFingerprint === currentFingerprint ? (record.passedTaskIds || []) : [];
    }

    const isIndependentChallenge = this.isIndependentChallengeFor(lesson);
    const draftKey = isIndependentChallenge ? `cc_challenge_draft_${lesson.id}` : `cc_code_${lesson.id}`;
    const storedDraft = this.progressStorage.getItem(draftKey);
    const challengeRecord = isIndependentChallenge ? this.getIndependentChallengeRecord(lesson.id) : null;
    const hasStarted = isIndependentChallenge
      ? Boolean(challengeRecord?.begun || Number(challengeRecord?.attempts) > 0 || storedDraft?.trim())
      : storedDraft !== null && storedDraft !== lesson.starterCode;
    const firstIncomplete = lesson.tasks.findIndex((task) => !passedTasks.includes(task.id));

    let previousPhase = "";
    lesson.tasks.forEach((task, idx) => {
      if (task.phase && task.phase !== previousPhase) {
        const phase = document.createElement("div");
        phase.className = "capstone-task-phase";
        phase.textContent = task.phase;
        this.domTaskChecklist.appendChild(phase);
        previousPhase = task.phase;
      }
      const isPassed = passedTasks.includes(task.id);
      const taskState = isPassed ? "validated" : (idx === firstIncomplete && hasStarted ? "in-progress" : "pending");
      const item = document.createElement("div");
      item.className = `task-item ${isPassed ? "passed" : ""} ${taskState}`;
      item.id = `task-node-${task.id}`;
      item.dataset.taskState = taskState;

      item.innerHTML = `
        <div class="task-checkbox" id="task-check-${this.escapeHtml(task.id)}" aria-hidden="true">
          ${isPassed ? "✓" : (idx + 1)}
        </div>
        <div class="task-body">
          <div class="task-text">${this.escapeHtml(task.text)}</div>
          <span class="task-state-label" id="task-state-${this.escapeHtml(task.id)}">${taskState === "validated" ? "Validated" : taskState === "in-progress" ? "In progress" : "Pending"}</span>
          <div class="task-feedback" id="task-feedback-${this.escapeHtml(task.id)}"></div>
        </div>
      `;
      this.domTaskChecklist.appendChild(item);
    });
  }

  updateTaskState(taskId, state) {
    const item = document.getElementById(`task-node-${taskId}`);
    const label = document.getElementById(`task-state-${taskId}`);
    if (!item || !label) return;
    item.dataset.taskState = state;
    item.classList.toggle("passed", state === "validated");
    item.classList.toggle("in-progress", state === "in-progress");
    label.textContent = state === "validated" ? "Validated" : state === "in-progress" ? "In progress" : "Pending";
  }

  isIndependentChallengeFor(lesson) {
    return Boolean(lesson && this.independentChallenge &&
      this.independentChallenge.courseId === this.currentCourseId &&
      this.independentChallenge.lessonId === lesson.id);
  }

  getIndependentChallengeRecord(lessonId) {
    const records = this.readLocalJSON("cc_independent_evidence", {});
    return records && typeof records === "object" && !Array.isArray(records) &&
      records[lessonId] && typeof records[lessonId] === "object" ? records[lessonId] : {};
  }

  saveIndependentChallengeRecord(lessonId, patch) {
    const records = this.readLocalJSON("cc_independent_evidence", {});
    const saved = records && typeof records === "object" && !Array.isArray(records) ? records : {};
    const previous = saved[lessonId] && typeof saved[lessonId] === "object" ? saved[lessonId] : {};
    const record = { ...previous, ...patch, updatedAt: new Date().toISOString() };
    saved[lessonId] = record;
    try {
      this.progressStorage.setItem("cc_independent_evidence", JSON.stringify(saved));
      if (this.isIndependentChallengeFor({ id: lessonId })) Object.assign(this.independentChallenge, patch);
    } catch (error) {
      this.appendTerminalLine("error", "Challenge progress could not be saved in browser storage.");
    }
    return record;
  }

  independentChallengeFingerprint(code, stdin = "") {
    const source = JSON.stringify([code, stdin]);
    let hash = 2166136261;
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return `${source.length}-${(hash >>> 0).toString(16)}`;
  }

  startIndependentChallenge(courseId, lessonIndex) {
    const course = this.courses[courseId];
    if (!course) return;
    const lessons = this.getFlattenedLessons(course);
    const lesson = lessons[Number(lessonIndex)];
    if (!lesson || lesson.assessmentOnly || lesson.capstone || !lesson.tasks?.length) return;
    const saved = this.getIndependentChallengeRecord(lesson.id);
    this.independentChallenge = {
      courseId,
      lessonId: lesson.id,
      begun: Boolean(saved.begun),
      attempts: Number(saved.attempts) || 0,
      hintsRevealed: Number(saved.hintsRevealed) || 0
    };
    this.closeModals();
    this.loadCourse(courseId, Number(lessonIndex));
  }

  exitIndependentChallenge() {
    if (!this.independentChallenge) return;
    const { courseId } = this.independentChallenge;
    const lessonIndex = this.currentLessonIndex;
    this.independentChallenge = null;
    this.loadCourse(courseId, lessonIndex);
  }

  renderIndependentChallengeSession(lesson) {
    if (!this.domIndependentChallenge || !this.isIndependentChallengeFor(lesson)) return;
    const record = this.getIndependentChallengeRecord(lesson.id);
    const plan = String(record.plan || "");
    const reflection = String(record.reflection || "");
    const hints = lesson.tasks.map((task) => task.hint).filter((hint) => typeof hint === "string" && hint.trim());
    const hintsRevealed = Math.min(Number(record.hintsRevealed) || 0, hints.length);
    const shownHint = hintsRevealed ? hints[hintsRevealed - 1] : "";
    const draft = this.progressStorage.getItem(`cc_challenge_draft_${lesson.id}`) || "";
    const stdin = this.progressStorage.getItem(`cc_challenge_stdin_${lesson.id}`) ?? lesson.stdin ?? "";
    const currentFingerprint = this.independentChallengeFingerprint(draft, stdin);
    const currentCodePassed = Boolean(record.passed && record.codeFingerprint === currentFingerprint);
    let status = "Write a short plan before you unlock the editor.";
    if (currentCodePassed) status = "Independent checks passed for the code currently saved in this challenge.";
    else if (record.passed) status = "A previous version passed. Your current code changed, so run the checks again to confirm it.";
    else if (Number(record.attempts) > 0) status = record.lastAttemptPassed ? "The last attempt passed; rerun after any edits to confirm this version." : "The last attempt needs revision. Explain what failed before running again.";
    else if (record.begun) status = "Editor unlocked. Work from the task requirements and your plan.";
    const needsReflection = Number(record.attempts) > 0 && record.lastAttemptPassed === false && reflection.trim().length < 12;
    const beginDisabled = plan.trim().length < 20 || Boolean(record.begun);
    const canRevealHint = Number(record.attempts) > 0 && hintsRevealed < hints.length;
    const hintLabel = hintsRevealed >= hints.length ? "All hints revealed" : `Reveal next hint (${hintsRevealed + 1} of ${hints.length})`;

    this.domIndependentChallenge.innerHTML = `
      <div class="independent-challenge-heading">
        <div><span class="challenge-eyebrow">INDEPENDENT PRACTICE</span><h2>Plan, solve, and explain</h2></div>
        <button type="button" class="btn-cc" data-challenge-action="exit">Exit challenge</button>
      </div>
      <p class="challenge-intro">${this.escapeHtml(lesson.title)} · The editor starts blank. Read the requirements below, then describe your approach before coding. Your guided lesson draft and progress stay separate.</p>
      <label class="challenge-field" for="challenge-plan">1. Plan your solution <small>At least 20 characters. Mention the steps or data you expect to use.</small>
        <textarea id="challenge-plan" data-challenge-field="plan" rows="3" placeholder="First I will… Then I will… I will check…">${this.escapeHtml(plan)}</textarea>
      </label>
      <div class="challenge-begin-row"><button type="button" class="btn-cc primary" data-challenge-action="begin" ${beginDisabled ? "disabled" : ""}>${record.begun ? "Editor unlocked" : "Save plan and unlock editor"}</button><span class="challenge-status" id="challenge-status" role="status">${this.escapeHtml(status)}</span></div>
      ${Number(record.attempts) > 0 ? `<label class="challenge-field" for="challenge-reflection">2. Debugging reflection <small>Before another run after a failed attempt, explain what the result showed and what you changed.</small>
        <textarea id="challenge-reflection" data-challenge-field="reflection" rows="3" placeholder="The check showed… I traced it to… I changed…">${this.escapeHtml(reflection)}</textarea>
      </label>` : ""}
      <div class="challenge-hint-row"><button type="button" class="btn-cc" data-challenge-action="hint" ${canRevealHint ? "" : "disabled"}>${this.escapeHtml(hintLabel)}</button><span>${Number(record.attempts) || 0} attempt${Number(record.attempts) === 1 ? "" : "s"} · ${hintsRevealed} hint${hintsRevealed === 1 ? "" : "s"} revealed</span></div>
      ${shownHint ? `<div class="challenge-revealed-hint"><strong>Hint ${hintsRevealed}:</strong> ${this.escapeHtml(shownHint)}</div>` : `<p class="challenge-hint-note">${hints.length ? "Hints unlock one at a time after your first attempt." : "This task has no extra hints. Use the requirements and test results to guide your work."}</p>`}
    `;
    this.domBtnRunCode.disabled = !record.begun || needsReflection;
    this.domBtnResetCode.disabled = !record.begun;
  }

  handleIndependentChallengeInput(event) {
    const control = event.target.closest("[data-challenge-field]");
    if (!control || !this.isIndependentChallengeFor(this.getCurrentLesson())) return;
    const field = control.dataset.challengeField;
    const record = this.saveIndependentChallengeRecord(this.independentChallenge.lessonId, { [field]: control.value });
    if (field === "plan") {
      const beginButton = this.domIndependentChallenge.querySelector('[data-challenge-action="begin"]');
      if (beginButton) beginButton.disabled = record.plan.trim().length < 20 || Boolean(record.begun);
    }
    if (field === "reflection") {
      const needsReflection = Number(record.attempts) > 0 && record.lastAttemptPassed === false && record.reflection.trim().length < 12;
      this.domBtnRunCode.disabled = !record.begun || needsReflection;
    }
    const status = this.domIndependentChallenge.querySelector("#challenge-status");
    if (status && field === "plan" && !record.begun) status.textContent = record.plan.trim().length >= 20 ? "Plan saved. Review it, then unlock the editor." : "Keep outlining your approach; 20 characters are needed to begin.";
  }

  handleIndependentChallengeClick(event) {
    const button = event.target.closest("[data-challenge-action]");
    if (!button || !this.isIndependentChallengeFor(this.getCurrentLesson())) return;
    const lesson = this.getCurrentLesson();
    const record = this.getIndependentChallengeRecord(lesson.id);
    if (button.dataset.challengeAction === "begin") {
      if (String(record.plan || "").trim().length < 20) return;
      this.saveIndependentChallengeRecord(lesson.id, { begun: true });
      this.renderIndependentChallengeSession(lesson);
      this.domCodeEditor.disabled = false;
      this.domProgramStdin.disabled = false;
      this.domBtnResetCode.disabled = false;
      this.domBtnRunCode.disabled = Number(record.attempts) > 0 && record.lastAttemptPassed === false && String(record.reflection || "").trim().length < 12;
    } else if (button.dataset.challengeAction === "hint") {
      const hints = lesson.tasks.map((task) => task.hint).filter((hint) => typeof hint === "string" && hint.trim());
      if (Number(record.attempts) < 1 || Number(record.hintsRevealed) >= hints.length) return;
      this.saveIndependentChallengeRecord(lesson.id, { hintsRevealed: (Number(record.hintsRevealed) || 0) + 1 });
      this.renderIndependentChallengeSession(lesson);
    } else if (button.dataset.challengeAction === "exit") {
      this.exitIndependentChallenge();
    }
  }

  getLessonNotebookEntry(lessonId, notebook = null) {
    const saved = notebook || this.readLocalJSON("cc_learning_notebook", {});
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    const entry = saved[lessonId];
    return entry && typeof entry === "object" && !Array.isArray(entry) ? entry : {};
  }

  renderLessonNotebook(lesson) {
    if (!this.domLessonNotebook) return;
    const entry = this.getLessonNotebookEntry(lesson.id);
    const explanation = String(entry.explanation || "");
    const question = String(entry.question || "");
    const confidence = String(entry.confidence || "");
    const status = document.getElementById("lesson-notebook-status");
    if (status) {
      const hasNotes = Boolean(explanation.trim() || question.trim() || confidence);
      const savedAt = Date.parse(entry.updatedAt);
      status.textContent = hasNotes && Number.isFinite(savedAt)
        ? `Saved ${new Date(savedAt).toLocaleString()}`
        : "Optional · saved automatically";
    }
    const explanationInput = this.domLessonNotebook.querySelector('[data-notebook-key="explanation"]');
    const questionInput = this.domLessonNotebook.querySelector('[data-notebook-key="question"]');
    const confidenceInput = this.domLessonNotebook.querySelector('[data-notebook-key="confidence"]');
    if (explanationInput) explanationInput.value = explanation;
    if (questionInput) questionInput.value = question;
    if (confidenceInput) confidenceInput.value = confidence;
  }

  handleLessonNotebookInput(event) {
    const control = event.target.closest("[data-notebook-key]");
    if (!control) return;
    const lesson = this.getCurrentLesson();
    const notebook = this.readLocalJSON("cc_learning_notebook", {});
    const saved = notebook && typeof notebook === "object" && !Array.isArray(notebook) ? notebook : {};
    const previous = this.getLessonNotebookEntry(lesson.id, saved);
    saved[lesson.id] = { ...previous, [control.dataset.notebookKey]: control.value, updatedAt: new Date().toISOString() };
    const status = document.getElementById("lesson-notebook-status");
    const didSave = this.progressStorage.setItem("cc_learning_notebook", JSON.stringify(saved));
    if (status) status.textContent = didSave
      ? `Saved on this device · ${new Date().toLocaleTimeString()}`
      : "Could not save this note. Your text is still visible in this session.";
    if (this.lessonRetentionSession?.lessonId === lesson.id) this.renderLessonRetention(lesson);
  }

  getLessonRetentionDescriptor(lesson) {
    if (!lesson?.id) return null;
    const catalog = window.POLYGLOT_LESSON_RETENTION;
    const descriptor = catalog?.lessonsById?.[lesson.id];
    return descriptor && typeof descriptor === "object" && !Array.isArray(descriptor) ? descriptor : null;
  }

  getRetentionQuestion(questionId) {
    if (!questionId) return null;
    if (!this.socraticQuestionById) this.socraticQuestionById = new Map(SOCRATIC_PRACTICE.map((question) => [question.id, question]));
    return this.socraticQuestionById.get(questionId) || null;
  }

  getLessonRetentionPractice(lesson, descriptor, courseId = descriptor?.trackId || this.currentCourseId) {
    const practice = descriptor?.practice || {};
    const course = this.courses[courseId];
    const courseLessons = course ? this.getFlattenedLessons(course) : [];
    const practiceLessonId = practice.relatedLessonId || practice.lessonId || lesson.id;
    const practiceLesson = courseLessons.find((item) => item.id === practiceLessonId) || null;
    const taskIds = practice.relatedLessonId
      ? (Array.isArray(practice.relatedTaskIds) ? practice.relatedTaskIds : [])
      : (Array.isArray(practice.taskIds) ? practice.taskIds : []);
    const taskSet = new Set((practiceLesson?.tasks || []).map((task) => task.id));
    const validTaskIds = taskIds.filter((id) => typeof id === "string" && taskSet.has(id));
    return {
      practice,
      lesson: practiceLesson,
      taskIds: validTaskIds,
      valid: Boolean(practiceLesson && taskIds.length > 0 && validTaskIds.length === taskIds.length)
    };
  }

  getLessonRetentionReadiness(lesson, courseId = this.currentCourseId) {
    const descriptor = this.getLessonRetentionDescriptor(lesson);
    if (!descriptor) return {
      descriptor: null,
      ready: false,
      recallReady: false,
      transferReviewNeeded: false,
      gaps: ["No lesson retention record is registered for this lesson."],
      practiceRef: { lesson: null, taskIds: [], valid: false }
    };

    const gaps = Array.isArray(descriptor.gaps) ? descriptor.gaps.filter((gap) => typeof gap === "string" && gap.trim()) : [];
    const evidence = descriptor.evidence && typeof descriptor.evidence === "object" ? descriptor.evidence : {};
    const transferGapPattern = /alternate transfer example.*reviewer-confirmed rubric/i;
    const coreGaps = gaps.filter((gap) => !transferGapPattern.test(gap));
    const addCoreGap = (message) => {
      coreGaps.push(message);
      gaps.push(message);
    };
    const transferReviewComplete = evidence.transferExampleReviewed === true && evidence.transferRubricReviewed === true;
    const transferReviewNeeded = descriptor.status === "recall-ready" || !transferReviewComplete;
    if (transferReviewNeeded && !gaps.some((gap) => transferGapPattern.test(gap))) {
      gaps.push("Needs an authored, language-specific alternate transfer example and reviewer-confirmed rubric before this record can be retention-ready.");
    }
    const practiceRef = this.getLessonRetentionPractice(lesson, descriptor, courseId);
    const questions = Array.isArray(descriptor.scheduledReview?.questionIds)
      ? descriptor.scheduledReview.questionIds.map((id) => this.getRetentionQuestion(id)).filter(Boolean)
      : [];
    const promptQuestion = this.getRetentionQuestion(descriptor.recallBefore?.questionId);
    const alternateIds = Array.isArray(descriptor.scheduledReview?.alternateQuestionIds)
      ? descriptor.scheduledReview.alternateQuestionIds
      : [];
    const expectedSkillId = descriptor.scheduledReview?.skillId;
    const validQuestion = (question) => Boolean(question && question.course === courseId && question.lessonId === lesson.id &&
      question.skillId === expectedSkillId && question.responseMode === "free-response" &&
      typeof question.prompt === "string" && question.prompt.trim() &&
      typeof question.modelAnswer === "string" && question.modelAnswer.trim() &&
      Array.isArray(question.hints) && question.hints.length > 0);
    const mappedQuestionIds = new Set(questions.map((question) => question.id));
    const retentionQuestionCount = questions.filter(validQuestion).length;
    const requiredEvidence = ["explanation", "mentalModel", "workedExample", "trace", "edgeCases", "tradeoffs", "practice", "preRecall", "teachBack", "scheduledRecall", "exampleAccuracyReviewed"];
    const flagsMissing = requiredEvidence.filter((key) => evidence[key] !== true);

    if (!descriptor.lessonId || descriptor.lessonId !== lesson.id) addCoreGap("The retention record does not match this stable lesson ID.");
    if (!descriptor.trackId || descriptor.trackId !== courseId) addCoreGap("The retention record is missing or has the wrong language track.");
    if (typeof lesson.narrative !== "string" || !lesson.narrative.trim() || evidence.explanation !== true) addCoreGap("A language-specific explanation is missing.");
    if (flagsMissing.includes("mentalModel")) addCoreGap("A plain-language mental model is missing.");
    if (flagsMissing.includes("workedExample") || flagsMissing.includes("trace")) addCoreGap("A worked example or step-by-step trace is missing.");
    if (flagsMissing.includes("edgeCases") || flagsMissing.includes("tradeoffs")) addCoreGap("Misconceptions, edge cases, or trade-offs need review.");
    if (flagsMissing.includes("exampleAccuracyReviewed")) addCoreGap("The language-specific example still needs reviewer confirmation.");
    if (!practiceRef.valid || evidence.practice !== true) addCoreGap("A real task-backed, language-specific practice link is missing.");
    if (!validQuestion(promptQuestion) || !mappedQuestionIds.has(descriptor.recallBefore?.questionId)) addCoreGap("A valid free-response prompt before the explanation is missing.");
    if (descriptor.teachBack?.notebookKey !== "explanation" || evidence.teachBack !== true) addCoreGap("The own-words teach-back is not connected to the saved learning notebook.");
    if (questions.length < 3 || retentionQuestionCount < 3 || alternateIds.length < 2 || alternateIds.some((id) => !mappedQuestionIds.has(id))) addCoreGap("At least two valid alternate recall prompts are required for later transfer practice.");
    if (evidence.preRecall !== true || evidence.scheduledRecall !== true || !expectedSkillId) addCoreGap("The lesson is not connected to a scheduled later-recall skill.");
    if (descriptor.status === "needs-work" && coreGaps.length === 0) addCoreGap("Core lesson content still needs work according to the curriculum coverage record.");
    if (!["needs-work", "recall-ready", "retention-ready"].includes(descriptor.status)) addCoreGap("The curriculum readiness status is missing or unrecognized.");
    const uniqueGaps = [...new Set(gaps)];
    const recallReady = ["recall-ready", "retention-ready"].includes(descriptor.status) && coreGaps.length === 0;
    const ready = recallReady && descriptor.status === "retention-ready" && transferReviewComplete && uniqueGaps.length === 0;
    return { descriptor, ready, recallReady, transferReviewNeeded, gaps: uniqueGaps, practiceRef, promptQuestion, questions };
  }

  getLessonRetentionRecords() {
    const saved = this.readLocalJSON("cc_lesson_retention_v1", {});
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  }

  getLessonRetentionRecord(lessonId, records = null) {
    const saved = records || this.getLessonRetentionRecords();
    const entry = saved[lessonId];
    return entry && typeof entry === "object" && !Array.isArray(entry) ? entry : {};
  }

  getUnfinishedRecallDraft(questionId) {
    if (!questionId) return "";
    const savedAnswer = this.getSocraticAnswers()[questionId];
    if (savedAnswer && savedAnswer.result !== "in-progress") return "";
    const savedNote = this.getSocraticNotes()[questionId];
    return typeof savedNote === "string" ? savedNote : "";
  }

  saveLessonRetentionRecord(lessonId, patch) {
    const records = this.getLessonRetentionRecords();
    const previous = this.getLessonRetentionRecord(lessonId, records);
    const record = { ...previous, attempts: Number.isSafeInteger(previous.attempts) && previous.attempts >= 0 ? previous.attempts : 0, ...patch, lessonId, updatedAt: new Date().toISOString() };
    records[lessonId] = record;
    return Boolean(this.progressStorage.setItem("cc_lesson_retention_v1", JSON.stringify(records)));
  }

  startLessonRetentionSession(lesson) {
    const readiness = this.getLessonRetentionReadiness(lesson, this.currentCourseId);
    const descriptor = readiness.descriptor;
    const record = this.getLessonRetentionRecord(lesson.id);
    const promptIds = [descriptor?.recallBefore?.questionId, ...(descriptor?.scheduledReview?.alternateQuestionIds || [])].filter(Boolean);
    const attempts = Math.max(0, Number(record.attempts) || 0);
    const pendingQuestionId = record.awaitingLessonSelfRating && typeof record.lastLessonQuestionId === "string"
      ? record.lastLessonQuestionId
      : null;
    const promptId = pendingQuestionId || (promptIds.length
      ? promptIds[attempts % promptIds.length]
      : descriptor?.recallBefore?.questionId);
    const restoredResponse = this.getUnfinishedRecallDraft(promptId);
    this.lessonRetentionSession = {
      lessonId: lesson.id,
      questionId: promptId,
      response: restoredResponse,
      draftRestored: Boolean(restoredResponse),
      hintLevel: 0,
      modelRevealed: Boolean(pendingQuestionId),
      selfRating: null,
      attempted: Boolean(pendingQuestionId)
    };
  }

  getLessonRetentionLaterReview(lesson, descriptor, record) {
    const skillId = descriptor?.scheduledReview?.skillId;
    if (!skillId) return "No later review is linked yet.";
    const review = this.getSpacedReviews()[skillId];
    if (!review?.dueAt) return "Not scheduled; complete a self-rated recall attempt first.";
    const dueTime = Date.parse(review.dueAt);
    const initialRecallTime = Date.parse(record.lastLessonSelfRatedAt || record.recalledAt || "");
    const laterReviewTime = Date.parse(record.lastLessonLaterReviewedAt || "");
    const laterReviewCompleted = Number.isFinite(initialRecallTime) && Number.isFinite(laterReviewTime) && laterReviewTime > initialRecallTime;
    const dueLabel = Number.isFinite(dueTime) && dueTime <= Date.now()
      ? "Due now"
      : `Next ${this.formatReviewDate(review.dueAt)}`;
    if (laterReviewCompleted) {
      return `${review.lastResult === "correct" ? "Reviewed; learner recalled it" : "Reviewed; learner asked for another review"} · ${dueLabel}`;
    }
    return `Scheduled · ${dueLabel}`;
  }

  getFreeResponseAnswerPresentation(question) {
    switch (question?.modelAnswerStatus) {
      case "content-backed":
        return {
          heading: "Content-backed model answer",
          revealLabel: "Show model answer",
          hiddenLabel: "model answer",
          afterReveal: "Compare your response with this content-backed model answer, then self-rate recall. The app does not grade free-response text."
        };
      case "guidance-only":
        return {
          heading: "Transfer guidance (not a model answer)",
          revealLabel: "Show transfer guidance (not a model answer)",
          hiddenLabel: "transfer guidance (not a model answer)",
          afterReveal: "This is transfer guidance, not a model answer. Use it to develop a different example, then self-rate whether you recalled the idea. The app does not grade free-response text."
        };
      case "incomplete":
        return {
          heading: "Answer not authored yet (coverage gap)",
          revealLabel: "Show answer coverage note",
          hiddenLabel: "answer coverage note",
          afterReveal: "A reviewed answer has not been authored for this prompt. This coverage note identifies work still needed; it does not verify your response."
        };
      case "corrected-pending-review":
        return {
          heading: "Correction awaiting review",
          revealLabel: "Show correction awaiting review",
          hiddenLabel: "correction awaiting review",
          afterReveal: "This correction is awaiting review, so treat it as provisional guidance and self-rate cautiously. The app does not grade free-response text."
        };
      default:
        return {
          heading: "Unverified guidance (not a model answer)",
          revealLabel: "Show unverified guidance",
          hiddenLabel: "unverified guidance (not a model answer)",
          afterReveal: "This guidance has no verified answer status, so do not treat it as a model answer. The app does not grade free-response text."
        };
    }
  }

  renderLessonRetention(lesson) {
    if (!this.domLessonRetention || this.isIndependentChallengeFor(lesson)) return;
    const readiness = this.getLessonRetentionReadiness(lesson, this.currentCourseId);
    const descriptor = readiness.descriptor;
    const session = this.lessonRetentionSession;
    const record = this.getLessonRetentionRecord(lesson.id);
    const lessonComplete = this.completedLessons.includes(lesson.id);
    const practiceRef = readiness.practiceRef;
    let practiceEvidence = "No task-backed practice is available.";
    if (practiceRef.valid) {
      const coding = this.getLessonCodingEvidence(practiceRef.lesson);
      const passed = practiceRef.taskIds.filter((id) => coding.current && coding.passedTaskIds.includes(id)).length;
      const externalOnly = Boolean(practiceRef.lesson.walkthroughOnly || practiceRef.lesson.externalPractice || practiceRef.practice.runnerMode === "unavailable" || practiceRef.practice.runnerMode === "guided" || this.courses[this.currentCourseId]?.catalog?.executionMode === "walkthrough");
      const taskLabel = practiceRef.lesson.externalPractice && coding.current && coding.testedLabel.startsWith("External tool run self-reported")
        ? `${passed}/${practiceRef.taskIds.length} requirements marked complete; external run learner-reported`
        : externalOnly
          ? `${passed}/${practiceRef.taskIds.length} guided source requirements marked complete; this app did not run the code`
          : `${passed}/${practiceRef.taskIds.length} guided source checks passed`;
      const runtimeLabel = coding.testCount
        ? ` · local runtime: ${coding.testedLabel}`
        : externalOnly ? "" : " · no local runtime checks configured";
      practiceEvidence = `${taskLabel}${runtimeLabel}${coding.stale ? " · code changed, recheck" : ""}`;
    }
    const notebookEntry = this.getLessonNotebookEntry(lesson.id);
    const hasTeachBack = typeof notebookEntry.explanation === "string" && notebookEntry.explanation.trim().length > 0;
    const practiceIndex = practiceRef.lesson
      ? this.getFlattenedLessons(this.courses[this.currentCourseId]).findIndex((item) => item.id === practiceRef.lesson.id)
      : -1;
    const practiceWalkthroughOnly = Boolean(practiceRef.lesson?.walkthroughOnly || practiceRef.practice.runnerMode === "guided" || practiceRef.practice.runnerMode === "unavailable" || this.courses[this.currentCourseId]?.catalog?.executionMode === "walkthrough");
    const practiceExecutionNote = practiceWalkthroughOnly
      ? "Walkthrough-based practice. Use the linked lesson's documented language tools; this screen does not execute that language."
      : "The linked lesson shows whether local runtime checks are configured and available on this device.";
    const courseLessons = this.getFlattenedLessons(this.courses[this.currentCourseId]);
    const renderRelationLinks = (ids, emptyLabel) => {
      const links = (Array.isArray(ids) ? ids : []).map((lessonId) => {
        const index = courseLessons.findIndex((item) => item.id === lessonId);
        const relatedLesson = index >= 0 ? courseLessons[index] : null;
        return relatedLesson ? `<li><button type="button" class="lesson-retention-path-link" data-retention-action="lesson-link" data-lesson-index="${index}">${this.escapeHtml(relatedLesson.title)}</button></li>` : "";
      }).filter(Boolean);
      return links.length ? `<ul>${links.join("")}</ul>` : `<p>${this.escapeHtml(emptyLabel)}</p>`;
    };
    const relations = descriptor?.relations || {};
    const pathMarkup = `<details class="lesson-retention-path"><summary>Where this lesson fits in ${this.escapeHtml(this.courses[this.currentCourseId]?.name || this.currentCourseId)}</summary>
      <section><h3>Prerequisite lessons</h3>${renderRelationLinks(relations.prerequisiteLessonIds, "No prerequisite links are recorded.")}</section>
      <section><h3>Later concepts</h3>${renderRelationLinks(relations.nextLessonIds, "No later lesson links are recorded.")}</section>
      <section><h3>Project checkpoints</h3>${renderRelationLinks(relations.projectCheckpointIds, "No project checkpoint links are recorded.")}</section>
      <section><h3>Final capstone</h3>${renderRelationLinks(relations.capstoneLessonId ? [relations.capstoneLessonId] : [], "No capstone link is recorded.")}</section>
    </details>`;
    const lastSelfRating = record.lastLessonSelfRating === "recalled"
      ? `Previously self-rated: recalled · ${this.escapeHtml(this.formatReviewDate(record.lastLessonSelfRatedAt))}`
      : record.lastLessonSelfRating === "again"
        ? `Previously self-rated: needs another review · ${this.escapeHtml(this.formatReviewDate(record.lastLessonSelfRatedAt))}`
        : Number(record.attempts) > 0 ? "A recall attempt is saved; self-rating is still needed." : "No recall attempt yet.";
    const laterReview = this.getLessonRetentionLaterReview(lesson, descriptor, record);
    const readinessLabel = readiness.ready
      ? "Retention-ready"
      : readiness.recallReady ? "Recall-ready" : "Core content needs work";
    const readinessClass = readiness.ready ? "is-ready" : readiness.recallReady ? "is-recall-ready" : "";
    const trackCoverage = window.POLYGLOT_LESSON_RETENTION?.summary?.byTrack?.[this.currentCourseId];
    const trackCoverageMarkup = trackCoverage
      ? `<p class="lesson-retention-track-coverage"><strong>Track curriculum readiness:</strong> <strong>${Number(trackCoverage.recallReadyCount) || 0} of ${Number(trackCoverage.totalRecords) || 0}</strong> records are recall-ready, including <strong>${Number(trackCoverage.retentionReadyCount) || 0}</strong> fully retention-ready; <strong>${Number(trackCoverage.coreNeedsWorkCount) || 0}</strong> still need core content work. Among recall-ready records, <strong>${Number(trackCoverage.missingTransferReviewCount) || 0}</strong> still need a reviewed transfer example and rubric. These are overlapping milestones: retention-ready is included in recall-ready, so do not add those counts. This describes curriculum coverage, not your personal completion.</p>`
      : "";
    const transferGapMarkup = readiness.recallReady && readiness.transferReviewNeeded
      ? `<p class="lesson-retention-transfer-gap"><strong>Transfer-review gap:</strong> the alternate transfer example and its rubric still need reviewer confirmation before this lesson is fully retention-ready.</p>`
      : "";
    const question = this.getRetentionQuestion(session?.questionId);
    const validPrompt = Boolean(question && question.responseMode === "free-response" && question.lessonId === lesson.id && question.course === this.currentCourseId);
    const answerPresentation = this.getFreeResponseAnswerPresentation(validPrompt ? question : null);
    const promptText = validPrompt ? question.prompt : "A recall prompt is not available for this lesson yet.";
    const hints = validPrompt && Array.isArray(question.hints) ? question.hints : [];
    const visibleHints = hints.slice(0, Math.min(session?.hintLevel || 0, hints.length));
    const hintMarkup = visibleHints.length ? `<div class="lesson-retention-hint" id="lesson-retention-hint" tabindex="-1" aria-live="polite"><strong>Hint ${visibleHints.length}:</strong> ${this.escapeHtml(visibleHints[visibleHints.length - 1])}</div>` : "";
    const modelMarkup = session?.modelRevealed && validPrompt
      ? `<div class="lesson-retention-model-answer" id="lesson-retention-model-answer" tabindex="-1"><h4>${this.escapeHtml(answerPresentation.heading)}</h4><p>${this.escapeHtml(question.modelAnswer)}</p>${question.explanation ? `<p>${this.escapeHtml(question.explanation)}</p>` : ""}</div>`
      : "";
    const recallStatus = session?.saveFailed
      ? "Your response is still available in this session, but browser storage could not confirm saving it."
      : session?.selfRating === "recalled"
      ? "Saved as recalled. The next free-response prompt is scheduled through Spaced Review."
      : session?.selfRating === "again"
        ? "Saved as needing another review. Read the hint or open the explanation, then try a different prompt."
        : session?.draftRestored && !session?.modelRevealed
          ? `Unfinished draft restored from this device. The ${answerPresentation.hiddenLabel} remains hidden.`
        : session?.modelRevealed ? answerPresentation.afterReveal : `Your response is not graded automatically. Write what you remember before revealing the ${answerPresentation.hiddenLabel}.`;
    const ratingMarkup = session?.modelRevealed && !session?.selfRating
      ? `<div class="lesson-retention-actions"><button type="button" class="btn-cc primary" data-retention-action="rate" data-rating="recalled">I recalled it</button><button type="button" class="btn-cc" data-retention-action="rate" data-rating="again">I need another review</button></div>`
      : session?.selfRating === "again"
        ? `<div class="lesson-retention-actions"><button type="button" class="btn-cc primary" data-retention-action="retry">Try another prompt with a hint</button><button type="button" class="btn-cc" data-retention-action="explanation">Open the lesson explanation</button></div>`
        : session?.selfRating === "recalled"
          ? `<div class="lesson-retention-actions"><button type="button" class="btn-cc" data-retention-action="retry">Practice another prompt</button></div>`
          : "";
    const answerMarkup = validPrompt
      ? `<label for="lesson-retention-response">Write a prediction or recall before revealing the explanation<textarea id="lesson-retention-response" data-retention-response rows="3" placeholder="Write what you remember, predict the result, or describe how the feature behaves.">${this.escapeHtml(session?.response || "")}</textarea></label>
        <div class="lesson-retention-actions"><button type="button" class="btn-cc" data-retention-action="hint" ${session?.hintLevel >= hints.length ? "disabled" : ""}>${session?.hintLevel ? "Show another hint" : "Show a hint"}</button><button type="button" class="btn-cc primary" data-retention-action="reveal" ${String(session?.response || "").trim() ? "" : "disabled"}>${this.escapeHtml(answerPresentation.revealLabel)} and unlock explanation</button></div>
        ${hintMarkup}${modelMarkup}${ratingMarkup}`
      : `<p class="lesson-retention-status" role="status">${this.escapeHtml(promptText)} The explanation remains available below so you can continue studying; this lesson has a content coverage gap.</p>`;

    this.domLessonRetention.hidden = false;
    this.domLessonRetention.innerHTML = `<div class="lesson-retention-heading-row"><div><h2 id="lesson-retention-heading">Recall before explanation · ${this.escapeHtml(this.courses[this.currentCourseId]?.name || this.currentCourseId)}</h2><p>Try to retrieve the idea in this language first. Your answer is saved privately and is self-rated, never automatically graded.</p></div><span class="lesson-retention-readiness ${readinessClass}">${this.escapeHtml(readinessLabel)}</span></div>
      <details class="lesson-study-guide">
        <summary>A four-step routine for learning this lesson</summary>
        <ol>
          <li><strong>Recall:</strong> Try the prompt before opening the explanation. A partial answer helps you find what to focus on.</li>
          <li><strong>Trace:</strong> If the explanation has an example, follow it step by step and predict how a value or decision changes. If not, note what you still need explained.</li>
          <li><strong>Apply:</strong> Use the linked practice or starter when available, and check a typical case and a boundary case. If a check fails, inspect the first mismatch and use one hint. For walkthrough-only tracks, use the setup guide and acceptance list; if no practice is linked, open a related lesson in the course path.</li>
          <li><strong>Teach back and revisit:</strong> Explain why your solution works in the Learning Notebook, then use Review later to retrieve the idea again.</li>
        </ol>
      </details>
      ${trackCoverageMarkup}
      ${transferGapMarkup}
      <div class="lesson-retention-evidence" aria-label="Separate lesson learning evidence">
        <div class="lesson-retention-evidence-item"><span>Lesson completion</span><strong>${lessonComplete ? "Completed" : "Not completed"}</strong></div>
        <div class="lesson-retention-evidence-item"><span>Recall evidence</span><strong>${this.escapeHtml(lastSelfRating)}</strong></div>
        <div class="lesson-retention-evidence-item"><span>Coding practice</span><strong>${this.escapeHtml(practiceEvidence)}</strong></div>
        <div class="lesson-retention-evidence-item"><span>Own-words explanation</span><strong>${hasTeachBack ? "Saved in learning notebook" : "Not written yet"}</strong></div>
        <div class="lesson-retention-evidence-item"><span>Later review</span><strong>${this.escapeHtml(laterReview)}</strong></div>
      </div>
      ${descriptor?.teachBack?.notebookKey === "explanation" ? `<div class="lesson-retention-teach-back"><strong>Explain it in your own words</strong><p>${this.escapeHtml(descriptor.teachBack.prompt || "Explain the main idea in your own words.")}</p><button type="button" class="btn-cc" data-retention-action="teach-back">${hasTeachBack ? "Review your explanation" : "Write your explanation"}</button></div>` : ""}
      ${practiceRef.valid && practiceIndex >= 0 ? `<div class="lesson-retention-practice-link"><strong>Language-specific coding practice</strong><p>${this.escapeHtml(practiceRef.practice.prompt || `Apply this idea in ${this.courses[this.currentCourseId]?.name || this.currentCourseId}.`)} ${practiceRef.taskIds.length} linked code check${practiceRef.taskIds.length === 1 ? "" : "s"} in ${this.escapeHtml(practiceRef.lesson.title)}.</p><button type="button" class="btn-cc" data-retention-action="practice">Open coding practice</button></div>` : ""}
      ${practiceRef.valid ? `<details class="lesson-retention-practice-guidance"><summary>Practice hint and check</summary><p><strong>Hint:</strong> ${this.escapeHtml(practiceRef.practice.hint || "Use the linked lesson's task hints.")}</p><p><strong>Check:</strong> ${this.escapeHtml(practiceRef.practice.check || "Complete the linked lesson's listed requirements.")}</p><p>${this.escapeHtml(practiceExecutionNote)}</p></details>` : ""}
      ${pathMarkup}
      ${readiness.gaps.length ? `<ul class="lesson-retention-gap-list" aria-label="Content readiness gaps">${readiness.gaps.map((gap) => `<li>${this.escapeHtml(gap)}</li>`).join("")}</ul>` : ""}
      ${validPrompt ? `<div class="lesson-retention-prompt"><h3>${this.escapeHtml(question.title || "Retrieve the idea")}</h3><p>${this.escapeHtml(promptText)}</p>${answerMarkup}<p class="lesson-retention-status" id="lesson-retention-status" role="status" tabindex="-1">${this.escapeHtml(recallStatus)}</p></div>` : answerMarkup}`;
    this.renderLessonExplanation(lesson, Boolean(session?.attempted || !validPrompt));
  }

  renderLessonExplanation(lesson, unlocked) {
    if (!this.domLessonExplanationDisclosure || !this.domLessonNarrative) return;
    this.domLessonExplanationDisclosure.hidden = !unlocked;
    if (!unlocked) {
      this.domLessonNarrative.replaceChildren();
      if (this.domLessonExplanationStatus) this.domLessonExplanationStatus.textContent = "Available after your first recall attempt";
      return;
    }
    if (!this.domLessonNarrative.childNodes.length) this.setSafeLessonNarrative(lesson.narrative);
    if (this.domLessonExplanationSummary) this.domLessonExplanationSummary.textContent = "Open the language-specific explanation";
    if (this.domLessonExplanationStatus) this.domLessonExplanationStatus.textContent = "Compare with your response; this does not complete coding practice";
  }

  setSafeLessonNarrative(markup) {
    const template = document.createElement("template");
    template.innerHTML = String(markup || "");
    const allowedTags = new Set(["A", "ABBR", "B", "BLOCKQUOTE", "BR", "CODE", "DD", "DETAILS", "DIV", "DL", "EM", "H2", "H3", "H4", "H5", "HR", "I", "KBD", "LI", "OL", "P", "PRE", "S", "SECTION", "SMALL", "SPAN", "STRONG", "SUB", "SUMMARY", "SUP", "TABLE", "TBODY", "TD", "TH", "THEAD", "TR", "U", "UL"]);
    const copyNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.nodeValue || "");
      if (node.nodeType !== Node.ELEMENT_NODE) return document.createDocumentFragment();
      const source = node;
      if (![...allowedTags].includes(source.tagName)) {
        if (["SCRIPT", "STYLE", "IFRAME", "OBJECT", "SVG", "MATH"].includes(source.tagName)) return document.createTextNode(source.textContent || "");
        const fragment = document.createDocumentFragment();
        Array.from(source.childNodes).forEach((child) => fragment.append(copyNode(child)));
        return fragment;
      }
      const element = document.createElement(source.tagName.toLowerCase());
      const classes = source.getAttribute("class");
      if (classes && /^[A-Za-z0-9 _-]{1,180}$/.test(classes)) element.className = classes;
      if (source.tagName === "A") {
        const href = source.getAttribute("href");
        if (href) {
          try {
            const url = new URL(href, document.baseURI);
            if (["http:", "https:", "mailto:"].includes(url.protocol)) element.setAttribute("href", href);
          } catch { /* Invalid links are rendered as plain text. */ }
        }
        if (source.getAttribute("target") === "_blank") {
          element.setAttribute("target", "_blank");
          element.setAttribute("rel", "noopener noreferrer");
        }
        const ariaLabel = source.getAttribute("aria-label");
        if (ariaLabel && ariaLabel.length <= 160) element.setAttribute("aria-label", ariaLabel);
      }
      if (source.tagName === "P" && source.getAttribute("aria-live") === "polite") element.setAttribute("aria-live", "polite");
      if (["TD", "TH"].includes(source.tagName)) {
        ["colspan", "rowspan"].forEach((attribute) => {
          const value = source.getAttribute(attribute);
          if (value && /^\d{1,2}$/.test(value)) element.setAttribute(attribute, value);
        });
      }
      Array.from(source.childNodes).forEach((child) => element.append(copyNode(child)));
      return element;
    };
    const fragment = document.createDocumentFragment();
    Array.from(template.content.childNodes).forEach((node) => fragment.append(copyNode(node)));
    this.domLessonNarrative.replaceChildren(fragment);
  }

  handleLessonRetentionInput(event) {
    const response = event.target.closest("[data-retention-response]");
    if (!response || !this.lessonRetentionSession || this.lessonRetentionSession.lessonId !== this.getCurrentLesson().id) return;
    this.lessonRetentionSession.response = response.value;
    this.lessonRetentionSession.draftRestored = false;
    const records = this.getSocraticNotes();
    records[this.lessonRetentionSession.questionId] = response.value;
    this.lessonRetentionSession.saveFailed = !this.progressStorage.setItem("cc_socratic_notes", JSON.stringify(records));
    const revealButton = this.domLessonRetention.querySelector('[data-retention-action="reveal"]');
    if (revealButton) revealButton.disabled = !response.value.trim();
  }

  handleLessonRetentionClick(event) {
    const button = event.target.closest("[data-retention-action]");
    if (!button || button.disabled) return;
    const lesson = this.getCurrentLesson();
    const readiness = this.getLessonRetentionReadiness(lesson, this.currentCourseId);
    const descriptor = readiness.descriptor;
    const session = this.lessonRetentionSession;
    const question = this.getRetentionQuestion(session?.questionId);
    const action = button.dataset.retentionAction;
    if (action === "lesson-link") {
      const index = Number(button.dataset.lessonIndex);
      const lessons = this.getFlattenedLessons(this.courses[this.currentCourseId]);
      if (Number.isSafeInteger(index) && index >= 0 && index < lessons.length) this.loadCourse(this.currentCourseId, index);
      return;
    }
    if (action === "practice") {
      const practiceRef = readiness.practiceRef;
      if (practiceRef.valid) {
        const practiceIndex = this.getFlattenedLessons(this.courses[this.currentCourseId]).findIndex((item) => item.id === practiceRef.lesson.id);
        if (practiceIndex >= 0) this.loadCourse(this.currentCourseId, practiceIndex);
      }
      return;
    }
    if (action === "teach-back") {
      if (this.domLessonNotebook) {
        this.domLessonNotebook.open = true;
        this.domLessonNotebook.scrollIntoView({ behavior: "smooth", block: "center" });
        this.domLessonNotebook.querySelector('[data-notebook-key="explanation"]')?.focus();
      }
      return;
    }
    if (!descriptor || !question || question.lessonId !== lesson.id || question.course !== this.currentCourseId) return;
    if (action === "hint") {
      session.hintLevel = Math.min(question.hints.length, session.hintLevel + 1);
      this.renderLessonRetention(lesson);
      this.domLessonRetention.querySelector("#lesson-retention-hint")?.focus();
      return;
    }
    if (action === "reveal") {
      if (!session.response.trim()) return;
      session.attempted = true;
      session.modelRevealed = true;
      const records = this.getLessonRetentionRecords();
      const previous = this.getLessonRetentionRecord(lesson.id, records);
      const retentionSaved = this.saveLessonRetentionRecord(lesson.id, {
        attempts: (Number(previous.attempts) || 0) + 1,
        lastLessonQuestionId: question.id,
        lastLessonAttemptAt: new Date().toISOString(),
        lastLessonSelfRating: null,
        awaitingLessonSelfRating: true
      });
      const answerSaved = this.saveSocraticFreeResponseResult(question, "in-progress", false);
      session.saveFailed = Boolean(session.saveFailed || !retentionSaved || !answerSaved);
      this.renderLessonRetention(lesson);
      this.renderLessonExplanation(lesson, true);
      this.domLessonRetention.querySelector("#lesson-retention-model-answer")?.focus();
      return;
    }
    if (action === "rate") {
      const recalled = button.dataset.rating === "recalled";
      const reviewSaved = this.recordSpacedReview(question, recalled, false);
      const reviewedAt = new Date().toISOString();
      const previous = this.getLessonRetentionRecord(lesson.id);
      const retentionSaved = this.saveLessonRetentionRecord(lesson.id, {
        awaitingLessonSelfRating: false,
        lastLessonSelfRating: recalled ? "recalled" : "again",
        lastLessonSelfRatedAt: reviewedAt,
        recalledAt: recalled ? (previous.recalledAt || reviewedAt) : previous.recalledAt || ""
      });
      session.saveFailed = Boolean(session.saveFailed || !reviewSaved || !retentionSaved || !this.saveSocraticFreeResponseResult(question, recalled ? "correct" : "again", true));
      session.selfRating = recalled ? "recalled" : "again";
      this.renderLessonRetention(lesson);
      this.updateReviewReminder();
      document.getElementById("lesson-retention-status")?.focus();
      return;
    }
    if (action === "retry") {
      const ids = [descriptor.recallBefore?.questionId, ...(descriptor.scheduledReview?.alternateQuestionIds || [])].filter(Boolean);
      const currentIndex = ids.indexOf(question.id);
      const nextId = ids.length ? ids[(currentIndex + 1 + ids.length) % ids.length] : question.id;
      const nextQuestion = this.getRetentionQuestion(nextId);
      if (!nextQuestion) return;
      this.lessonRetentionSession = { lessonId: lesson.id, questionId: nextId, response: "", hintLevel: nextQuestion.hints?.length ? 1 : 0, modelRevealed: false, selfRating: null, attempted: true };
      this.renderLessonRetention(lesson);
      this.domLessonRetention.querySelector("#lesson-retention-response")?.focus();
      return;
    }
    if (action === "explanation") {
      this.domLessonExplanationDisclosure.hidden = false;
      this.domLessonExplanationDisclosure.open = true;
      this.domLessonExplanationDisclosure.querySelector("summary")?.focus();
    }
  }

  saveSocraticFreeResponseResult(question, result, countAttempt = false) {
    const answers = this.getSocraticAnswers();
    const previous = answers[question.id] && typeof answers[question.id] === "object" ? answers[question.id] : {};
    answers[question.id] = {
      ...previous,
      result,
      attempts: (Number(previous.attempts) || 0) + (countAttempt ? 1 : 0),
      updatedAt: new Date().toISOString()
    };
    return Boolean(this.progressStorage.setItem("cc_socratic_answers", JSON.stringify(answers)));
  }

  exportLearningBackup() {
    if (!this.domLearningBackupStatus) return;
    try {
      const stored = this.progressStorage.getEntries(["cc_", "polyglot_study_topics_v1"]);
      const data = {};
      let omitted = 0;
      for (const [key, raw] of Object.entries(stored)) {
        const inspected = this.inspectProgressRaw(key, raw);
        if (!inspected.valid) {
          this.progressStorage.markProblem(key, inspected.reason);
          omitted += 1;
          continue;
        }
        data[key] = raw;
      }
      const backup = {
        format: "polyglot-course-progress",
        version: 2,
        exportedAt: new Date().toISOString(),
        data
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `polyglot-course-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.domLearningBackupStatus.textContent = `Exported ${Object.keys(data).length} valid saved items. ${omitted ? `${omitted} unreadable item(s) were left untouched and omitted; restore another valid backup to recover them. ` : ""}Keep the JSON file somewhere private.`;
    } catch (error) {
      this.domLearningBackupStatus.textContent = `Could not export progress: ${error.message || "browser storage is unavailable"}.`;
    }
  }

  async importLearningBackup(file) {
    if (!file || !this.domLearningBackupStatus) return;
    try {
      const validated = await this.readAndValidateLearningBackup(file);
      const mode = this.domLearningBackupMode?.value === "replace" ? "replace" : "merge";
      const explanation = mode === "replace"
        ? "Replace removes this app's saved progress in this browser, then restores the backup, including its selected language and settings."
        : "Merge combines completed items and keeps newer timestamped notes. Existing code drafts and settings in this browser take priority when both sides have a value.";
      const confirmed = window.confirm(`${explanation}\n\nNo changes are made until you confirm. Code in the backup is stored as text and will never be executed. Continue?`);
      if (!confirmed) {
        this.domLearningBackupStatus.textContent = "Restore canceled. Existing progress was not changed.";
        return;
      }

      const current = this.progressStorage.getEntries(["cc_", "polyglot_study_topics_v1"]);
      const writes = new Map();
      const removals = new Set();
      if (mode === "replace") {
        for (const key of Object.keys(current)) {
          if (!Object.hasOwn(validated.data, key)) removals.add(key);
        }
        for (const [key, value] of Object.entries(validated.data)) {
          if (current[key] !== value) writes.set(key, value);
        }
      } else {
        for (const [key, incoming] of Object.entries(validated.data)) {
          const local = Object.hasOwn(current, key) ? current[key] : null;
          const merged = this.mergeLearningBackupValue(key, local, incoming);
          if (merged !== local && merged !== null) writes.set(key, merged);
        }
      }

      const affected = new Set([...removals, ...writes.keys()]);
      const snapshot = new Map([...affected].map((key) => [key, Object.hasOwn(current, key) ? current[key] : null]));
      let rollbackFailed = false;
      try {
        for (const key of removals) {
          if (!this.progressStorage.removeItem(key, { allowCorruptReplacement: true })) throw new Error(`Could not remove ${key}.`);
        }
        for (const [key, value] of writes) {
          if (!this.progressStorage.setItem(key, value, { allowCorruptReplacement: true })) throw new Error(`Could not restore ${key}.`);
        }
      } catch (error) {
        for (const [key, oldValue] of snapshot) {
          const restored = oldValue === null
            ? this.progressStorage.removeItem(key, { allowCorruptReplacement: true })
            : this.progressStorage.setItem(key, oldValue, { allowCorruptReplacement: true });
          if (!restored) rollbackFailed = true;
        }
        const suffix = rollbackFailed
          ? " Browser storage also prevented a complete rollback; export any progress that remains accessible and check available storage."
          : " The previous progress values were restored.";
        throw new Error(`Browser storage could not complete the restore.${suffix} ${error.message || ""}`.trim());
      }

      this.progressStorage.clearProblems([...affected]);
      this.refreshProgressAfterRestore();
      const verb = mode === "replace" ? "Restored" : "Merged";
      this.domLearningBackupStatus.textContent = `${verb} ${writes.size} saved items${removals.size ? ` and removed ${removals.size} app progress item(s)` : ""}. ${mode === "merge" ? "Existing drafts and settings were kept where already saved." : "The backup's course and language settings were restored."} Code was not executed.`;
      this.progressStorage.setStatus();
    } catch (error) {
      this.domLearningBackupStatus.textContent = `Restore not applied: ${error.message || "Could not read this progress backup."}`;
      this.progressStorage.setStatus(this.domLearningBackupStatus.textContent, true);
    } finally {
      if (this.domLearningBackupFile) this.domLearningBackupFile.value = "";
    }
  }

  async readAndValidateLearningBackup(file) {
    const maxFileBytes = 8 * 1024 * 1024;
    const maxValueBytes = 1024 * 1024;
    const maxTotalValueBytes = 7 * 1024 * 1024;
    const maxEntries = 5000;
    if (file.size > maxFileBytes) throw new Error("This backup is larger than the 8 MB import limit.");

    let backup;
    try { backup = JSON.parse(await file.text()); }
    catch { throw new Error("This file is not valid JSON. No progress was changed."); }
    const plainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
    if (!plainObject(backup) || backup.format !== "polyglot-course-progress" || ![1, 2].includes(backup.version)) {
      throw new Error("This is not a supported Polyglot Programming School progress backup (versions 1 and 2 are supported).");
    }
    if (typeof backup.exportedAt !== "string" || !Number.isFinite(Date.parse(backup.exportedAt))) {
      throw new Error("The backup is missing a valid export timestamp.");
    }
    if (!plainObject(backup.data)) throw new Error("The backup data must be a JSON object.");

    const entries = Object.entries(backup.data);
    if (!entries.length) throw new Error("This backup contains no progress items.");
    if (entries.length > maxEntries) throw new Error("This backup contains too many progress items.");
    let totalBytes = 0;
    const data = Object.create(null);
    for (const [key, raw] of entries) {
      const supportedKey = /^cc_[A-Za-z0-9_-]{1,180}$/.test(key) || key === "polyglot_study_topics_v1";
      if (!supportedKey) throw new Error(`Unsupported storage key "${key}". The entire backup was rejected.`);
      if (typeof raw !== "string") throw new Error(`Progress value for "${key}" must be text. The entire backup was rejected.`);
      const valueBytes = new Blob([raw]).size;
      totalBytes += valueBytes;
      if (valueBytes > maxValueBytes || totalBytes > maxTotalValueBytes) throw new Error("A progress value exceeds the safe import size limit.");
      const inspected = this.inspectProgressRaw(key, raw);
      if (!inspected.valid) throw new Error(`The saved value for "${key}" is invalid (${inspected.reason}). No progress was changed.`);
      data[key] = raw;
    }
    return { version: backup.version, exportedAt: backup.exportedAt, data };
  }

  getProgressJSONKind(key) {
    if (key === "cc_completed_lessons" || key === "cc_study_topics" || key === "polyglot_study_topics_v1" || key.startsWith("cc_passed_tasks_")) return "string-array";
    if (key === "cc_socratic_notes") return "string-map";
    if (key === "cc_diagnostic_drafts") return "diagnostic-map";
    if (key === "cc_learning_hub_v1") return "learning-hub";
    if (["cc_spaced_reviews", "cc_coding_evidence", "cc_socratic_solved", "cc_socratic_answers", "cc_diagnostic_results", "cc_learning_notebook", "cc_lesson_retention_v1", "cc_independent_evidence", "cc_external_practice", "cc_portfolio_entries", "cc_challenge_bank_progress_v1", "cc_adaptive_exam_v1"].includes(key) || key.startsWith("cc_capstone_reflection_")) return "record-map";
    return null;
  }

  isValidLearningHubRecord(value) {
    const plainObject = (item) => item !== null && typeof item === "object" && !Array.isArray(item) && Object.getPrototypeOf(item) === Object.prototype;
    const validDate = (item) => typeof item === "string" && Number.isFinite(Date.parse(item));
    const integerBetween = (item, min, max) => Number.isSafeInteger(item) && item >= min && item <= max;
    const safeMapKey = (item) => typeof item === "string" && item.length > 0 && item.length <= 240 && !["__proto__", "constructor", "prototype"].includes(item);
    if (!plainObject(value) || Object.keys(value).some((field) => !["goals", "streak", "planHistory", "dojo", "atlasNotes", "updatedAt"].includes(field))) return false;
    if (!plainObject(value.goals) || Object.keys(value.goals).some((field) => field !== "dailyMinutes") ||
        !integerBetween(value.goals.dailyMinutes, 5, 240)) return false;
    if (!plainObject(value.streak) || Object.keys(value.streak).some((field) => !["current", "best", "lastCompletedDate"].includes(field)) ||
        !integerBetween(value.streak.current, 0, 100000) || !integerBetween(value.streak.best, value.streak.current, 100000) ||
        !(value.streak.lastCompletedDate === null || (typeof value.streak.lastCompletedDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.streak.lastCompletedDate)))) return false;
    if (!Array.isArray(value.planHistory) || value.planHistory.length > 90) return false;
    const planDates = new Set();
    const validSteps = new Set(["review", "exam", "challenge", "dojo", "reflection"]);
    for (const plan of value.planHistory) {
      if (!plainObject(plan) || Object.keys(plan).some((field) => !["date", "completedSteps", "reflection", "completedAt"].includes(field)) ||
          typeof plan.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(plan.date) || planDates.has(plan.date) ||
          !Array.isArray(plan.completedSteps) || plan.completedSteps.length > 5 ||
          plan.completedSteps.some((step) => !validSteps.has(step)) || new Set(plan.completedSteps).size !== plan.completedSteps.length ||
          typeof plan.reflection !== "string" || plan.reflection.length > 1000 ||
          !(plan.completedAt === null || validDate(plan.completedAt))) return false;
      planDates.add(plan.date);
    }
    if (!plainObject(value.dojo) || Object.keys(value.dojo).length > 10000) return false;
    for (const [kataId, record] of Object.entries(value.dojo)) {
      if (!safeMapKey(kataId) || !plainObject(record) || Object.keys(record).some((field) => !["attempts", "bestScore", "lastAt"].includes(field)) ||
          !integerBetween(record.attempts, 0, 10000000) || !integerBetween(record.bestScore, 0, 100) || !validDate(record.lastAt)) return false;
    }
    if (!plainObject(value.atlasNotes) || Object.keys(value.atlasNotes).length > 500) return false;
    for (const [noteId, note] of Object.entries(value.atlasNotes)) {
      if (!safeMapKey(noteId) || typeof note !== "string" || note.length > 500) return false;
    }
    return validDate(value.updatedAt);
  }

  isValidAdaptiveExamRecord(courseId, value) {
    const plainObject = (item) => item !== null && typeof item === "object" && !Array.isArray(item) && Object.getPrototypeOf(item) === Object.prototype;
    const safeText = (item, max = 240) => typeof item === "string" && item.length <= max;
    const validDate = (item) => typeof item === "string" && Number.isFinite(Date.parse(item));
    const integer = (item) => Number.isSafeInteger(item) && item >= 0;
    const fields = new Set(["rating", "tier", "answered", "correct", "bestStreak", "confidentMisses", "topics", "recentMistakes", "pinnedConcepts", "updatedAt"]);
    if (!this.courses[courseId] || !plainObject(value) || Object.keys(value).some((field) => !fields.has(field))) return false;
    if (!Number.isSafeInteger(value.rating) || value.rating < 600 || value.rating > 2000 ||
        !["Beginner", "Intermediate", "Advanced", "Mastery"].includes(value.tier) ||
        !integer(value.answered) || !integer(value.correct) || value.correct > value.answered ||
        !integer(value.bestStreak) || value.bestStreak > value.answered ||
        !integer(value.confidentMisses) || value.confidentMisses > value.answered - value.correct ||
        !validDate(value.updatedAt) || !plainObject(value.topics) || Object.keys(value.topics).length > 100 ||
        !Array.isArray(value.recentMistakes) || value.recentMistakes.length > 20 ||
        (value.pinnedConcepts !== undefined && (!Array.isArray(value.pinnedConcepts) || value.pinnedConcepts.length > 25))) return false;
    const topicFields = new Set(["seen", "correct", "confidentMisses", "lastMissedAt"]);
    for (const [topic, stats] of Object.entries(value.topics)) {
      if (!topic || topic.length > 80 || ["__proto__", "constructor", "prototype"].includes(topic) || !plainObject(stats) ||
          Object.keys(stats).some((field) => !topicFields.has(field)) || !integer(stats.seen) || !integer(stats.correct) ||
          stats.correct > stats.seen || !integer(stats.confidentMisses) || stats.confidentMisses > stats.seen - stats.correct ||
          !(stats.lastMissedAt === null || validDate(stats.lastMissedAt))) return false;
    }
    const mistakeFields = new Set(["questionId", "topic", "linkedSkillId", "prompt", "answer", "expected", "confidence", "at"]);
    const validMistakes = value.recentMistakes.every((mistake) => plainObject(mistake) &&
      Object.keys(mistake).every((field) => mistakeFields.has(field)) &&
      safeText(mistake.questionId, 200) && safeText(mistake.topic, 80) &&
      (mistake.linkedSkillId === null || safeText(mistake.linkedSkillId, 240)) &&
      safeText(mistake.prompt, 500) && safeText(mistake.answer, 500) && safeText(mistake.expected, 300) &&
      ["guessing", "somewhat", "confident"].includes(mistake.confidence) && validDate(mistake.at));
    if (!validMistakes) return false;
    const pinFields = new Set(["questionId", "topicId", "topic", "concept", "lessonId", "pinnedAt"]);
    const pins = value.pinnedConcepts || [];
    return new Set(pins.map((pin) => pin?.questionId)).size === pins.length && pins.every((pin) =>
      plainObject(pin) && Object.keys(pin).every((field) => pinFields.has(field)) &&
      safeText(pin.questionId, 200) && safeText(pin.topicId, 80) && safeText(pin.topic, 120) &&
      safeText(pin.concept, 500) && (pin.lessonId === null || safeText(pin.lessonId, 240)) && validDate(pin.pinnedAt));
  }

  inspectProgressRaw(key, raw) {
    const fail = (reason, recovered = undefined) => ({ valid: false, reason, recovered });
    if (key === "cc_course" && !this.courses[raw]) return fail("selected language is not in this catalog");
    if (key === "cc_theme" && raw !== "dark" && raw !== "light") return fail("theme must be dark or light");
    if (key === "cc_sound" && raw !== "true" && raw !== "false") return fail("sound setting must be true or false");
    if (key === "cc_lesson_order_version" && (raw.length > 80 || !raw.trim())) return fail("lesson order version is empty or too long");
    if (key.startsWith("cc_lesson_idx_")) {
      const courseId = key.slice("cc_lesson_idx_".length);
      const index = Number(raw);
      if (!this.courses[courseId] || !/^\d+$/.test(raw) || !Number.isSafeInteger(index)) return fail("lesson position must be a nonnegative integer for a known track");
    }

    const kind = this.getProgressJSONKind(key);
    if (!kind) return { valid: true, value: raw };
    let parsed;
    try { parsed = JSON.parse(raw); }
    catch { return fail("saved JSON could not be parsed"); }
    const plainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
    const safeMapKey = (item) => typeof item === "string" && item.length > 0 && item.length <= 240 && !["__proto__", "constructor", "prototype"].includes(item);

    if (key === "cc_learning_hub_v1") {
      return this.isValidLearningHubRecord(parsed)
        ? { valid: true, value: parsed }
        : fail("Learning Hub data does not match its size-limited schema");
    }

    if (kind === "string-array") {
      if (!Array.isArray(parsed)) return fail("saved value must be an array");
      const recovered = parsed.filter((item) => typeof item === "string" && item.length <= 240);
      return recovered.length === parsed.length
        ? { valid: true, value: recovered }
        : fail("some array entries were not safe text values", recovered);
    }
    if (!plainObject(parsed)) return fail("saved value must be a JSON object");

    const recovered = Object.create(null);
    let invalid = false;
    for (const [entryKey, value] of Object.entries(parsed)) {
      let valueValid = false;
      if (kind === "string-map") valueValid = typeof value === "string";
      else if (kind === "diagnostic-map") valueValid = Array.isArray(value) && value.every((item) => item === null || (Number.isSafeInteger(item) && item >= 0));
      else if (key === "cc_lesson_retention_v1") {
        const allowedFields = new Set([
          "lessonId", "attempts", "lastLessonQuestionId", "lastLessonAttemptAt", "lastLessonSelfRating",
          "awaitingLessonSelfRating", "lastLessonSelfRatedAt", "lastLessonLaterReviewedAt", "lastLessonLaterRating", "recalledAt", "updatedAt"
        ]);
        const validText = (field) => value[field] === undefined || (typeof value[field] === "string" && value[field].length <= 240);
        const validDate = (field) => !value[field] || (typeof value[field] === "string" && Number.isFinite(Date.parse(value[field])));
        valueValid = plainObject(value) && value.lessonId === entryKey &&
          Object.keys(value).every((field) => allowedFields.has(field)) &&
          Number.isSafeInteger(value.attempts) && value.attempts >= 0 &&
          ["lastLessonQuestionId", "lastLessonAttemptAt", "lastLessonSelfRatedAt", "recalledAt", "updatedAt"].every(validText) &&
          ["lastLessonAttemptAt", "lastLessonSelfRatedAt", "lastLessonLaterReviewedAt", "recalledAt", "updatedAt"].every(validDate) &&
          (value.lastLessonSelfRating === undefined || value.lastLessonSelfRating === null || value.lastLessonSelfRating === "" || value.lastLessonSelfRating === "recalled" || value.lastLessonSelfRating === "again") &&
          (value.lastLessonLaterRating === undefined || value.lastLessonLaterRating === "recalled" || value.lastLessonLaterRating === "again") &&
          (value.awaitingLessonSelfRating === undefined || typeof value.awaitingLessonSelfRating === "boolean");
      } else if (key === "cc_challenge_bank_progress_v1") {
        const progressFields = new Set(["status", "bestPassed", "totalCases", "points", "solvedAt", "updatedAt", "mode", "codeFingerprint", "submissions", "takeaway"]);
        const submissionFields = new Set(["submittedAt", "mode", "verdict", "passedCases", "totalCases", "durationMs", "codeFingerprint"]);
        const validDate = (item) => typeof item === "string" && Number.isFinite(Date.parse(item));
        const validSubmission = (item) => plainObject(item) &&
          Object.keys(item).every((field) => submissionFields.has(field)) &&
          validDate(item.submittedAt) &&
          ["submission", "sample-run", "custom-run", "learner-reported-external"].includes(item.mode) &&
          typeof item.verdict === "string" && item.verdict.length <= 100 &&
          Number.isSafeInteger(item.passedCases) && item.passedCases >= 0 &&
          Number.isSafeInteger(item.totalCases) && item.totalCases >= item.passedCases &&
          Number.isSafeInteger(item.durationMs) && item.durationMs >= 0 &&
          typeof item.codeFingerprint === "string" && item.codeFingerprint.length <= 64;
        valueValid = plainObject(value) &&
          Object.keys(value).every((field) => progressFields.has(field)) &&
          ["attempted", "solved"].includes(value.status) &&
          Number.isSafeInteger(value.bestPassed) && value.bestPassed >= 0 &&
          Number.isSafeInteger(value.totalCases) && value.totalCases >= value.bestPassed &&
          Number.isSafeInteger(value.points) && value.points >= 0 &&
          (value.solvedAt === null || validDate(value.solvedAt)) && validDate(value.updatedAt) &&
          ["local-runner", "learner-reported-external"].includes(value.mode) &&
          typeof value.codeFingerprint === "string" && value.codeFingerprint.length <= 64 &&
          (value.takeaway === undefined || (typeof value.takeaway === "string" && value.takeaway.length <= 1000)) &&
          Array.isArray(value.submissions) && value.submissions.length <= 10 && value.submissions.every(validSubmission);
      } else if (key === "cc_adaptive_exam_v1") {
        valueValid = this.isValidAdaptiveExamRecord(entryKey, value);
      } else valueValid = plainObject(value);
      if (!safeMapKey(entryKey) || !valueValid) {
        invalid = true;
        continue;
      }
      recovered[entryKey] = value;
    }
    return invalid
      ? fail("some saved object entries were malformed", recovered)
      : { valid: true, value: recovered };
  }

  mergeLearningBackupValue(key, localRaw, backupRaw) {
    if (localRaw === null) return backupRaw;
    const kind = this.getProgressJSONKind(key);
    if (!kind) return this.progressStorage.hasProblem(key) ? backupRaw : localRaw;
    const local = this.inspectProgressRaw(key, localRaw);
    const incoming = this.inspectProgressRaw(key, backupRaw);
    if (!incoming.valid) return localRaw;
    if (!local.valid) this.progressStorage.markProblem(key, local.reason);
    const current = local.valid ? local.value : local.recovered;
    const restored = incoming.value;
    if (current === undefined) return backupRaw;
    let combined;
    if (kind === "learning-hub") {
      const localIsNewer = (Date.parse(current.updatedAt) || 0) >= (Date.parse(restored.updatedAt) || 0);
      const preferred = localIsNewer ? current : restored;
      const other = localIsNewer ? restored : current;
      const dojo = { ...other.dojo, ...preferred.dojo };
      for (const [kataId, record] of Object.entries(other.dojo)) {
        const localRecord = dojo[kataId];
        if (!localRecord) continue;
        dojo[kataId] = {
          attempts: Math.max(localRecord.attempts, record.attempts),
          bestScore: Math.max(localRecord.bestScore, record.bestScore),
          lastAt: Date.parse(localRecord.lastAt) >= Date.parse(record.lastAt) ? localRecord.lastAt : record.lastAt
        };
      }
      const boundedDojo = Object.fromEntries(Object.entries(dojo)
        .sort((left, right) => Date.parse(right[1].lastAt) - Date.parse(left[1].lastAt))
        .slice(0, 10000));
      const plansByDate = new Map();
      [...current.planHistory, ...restored.planHistory].forEach((plan) => {
        const previous = plansByDate.get(plan.date);
        if (!previous) {
          plansByDate.set(plan.date, plan);
          return;
        }
        const previousTime = Date.parse(previous.completedAt || "") || 0;
        const nextTime = Date.parse(plan.completedAt || "") || 0;
        const latest = nextTime > previousTime ? plan : previous;
        plansByDate.set(plan.date, {
          ...latest,
          completedSteps: [...new Set([...previous.completedSteps, ...plan.completedSteps])],
          reflection: latest.reflection || previous.reflection || plan.reflection
        });
      });
      const atlasNoteEntries = Object.entries(other.atlasNotes).filter(([noteId]) => !Object.hasOwn(preferred.atlasNotes, noteId));
      const atlasNotes = Object.fromEntries([...atlasNoteEntries, ...Object.entries(preferred.atlasNotes)].slice(-500));
      combined = {
        goals: preferred.goals,
        streak: preferred.streak,
        planHistory: [...plansByDate.values()].sort((left, right) => left.date.localeCompare(right.date)).slice(-90),
        dojo: boundedDojo,
        atlasNotes,
        updatedAt: localIsNewer ? current.updatedAt : restored.updatedAt
      };
    } else if (kind === "string-array") {
      combined = [...new Set([...current, ...restored])];
    } else if (kind === "string-map") {
      combined = { ...restored, ...current };
    } else if (kind === "diagnostic-map") {
      combined = { ...restored };
      for (const [courseId, localAnswers] of Object.entries(current)) {
        const incomingAnswers = Array.isArray(combined[courseId]) ? combined[courseId] : [];
        const length = Math.max(localAnswers.length, incomingAnswers.length);
        combined[courseId] = Array.from({ length }, (_, index) => localAnswers[index] ?? incomingAnswers[index] ?? null);
      }
    } else {
      const timestampFields = {
        cc_spaced_reviews: "lastReviewedAt",
        cc_coding_evidence: "attemptedAt",
        cc_socratic_solved: "completedAt",
        cc_socratic_answers: "updatedAt",
        cc_diagnostic_results: "assessedAt",
        cc_learning_notebook: "updatedAt",
        cc_lesson_retention_v1: "updatedAt",
        cc_portfolio_entries: "updatedAt",
        cc_independent_evidence: "updatedAt",
        cc_challenge_bank_progress_v1: "updatedAt",
        cc_adaptive_exam_v1: "updatedAt"
      };
      const field = timestampFields[key] || "updatedAt";
      combined = { ...restored, ...current };
      for (const [entryKey, savedValue] of Object.entries(restored)) {
        const localValue = current[entryKey];
        if (!localValue || typeof localValue !== "object") continue;
        const incomingTime = Date.parse(savedValue[field]);
        const localTime = Date.parse(localValue[field]);
        if (Number.isFinite(incomingTime) && (!Number.isFinite(localTime) || incomingTime > localTime)) {
          combined[entryKey] = { ...localValue, ...savedValue };
        } else if (!Number.isFinite(incomingTime) && !Number.isFinite(localTime)) {
          combined[entryKey] = { ...savedValue, ...localValue };
        }
      }
      if (key === "cc_challenge_bank_progress_v1") {
        for (const [entryKey, restoredValue] of Object.entries(restored)) {
          const localValue = current[entryKey];
          if (!localValue || typeof localValue !== "object" || !restoredValue || typeof restoredValue !== "object") continue;
          const localHasTakeaway = typeof localValue.takeaway === "string";
          const restoredHasTakeaway = typeof restoredValue.takeaway === "string";
          if (!localHasTakeaway && !restoredHasTakeaway) continue;
          const localTime = Date.parse(localValue.updatedAt);
          const restoredTime = Date.parse(restoredValue.updatedAt);
          const useRestoredTakeaway = restoredHasTakeaway && (!localHasTakeaway || (Number.isFinite(restoredTime) && (!Number.isFinite(localTime) || restoredTime > localTime)));
          const takeaway = useRestoredTakeaway ? restoredValue.takeaway : localValue.takeaway;
          if (combined[entryKey]) combined[entryKey] = { ...combined[entryKey], takeaway };
        }
      } else if (key === "cc_adaptive_exam_v1") {
        for (const [courseId, restoredValue] of Object.entries(restored)) {
          const localValue = current[courseId];
          if (!localValue || !restoredValue || typeof localValue !== "object" || typeof restoredValue !== "object") continue;
          const byQuestion = new Map();
          [...(restoredValue.pinnedConcepts || []), ...(localValue.pinnedConcepts || [])].forEach((pin) => {
            if (pin?.questionId) byQuestion.set(pin.questionId, pin);
          });
          combined[courseId] = { ...combined[courseId], pinnedConcepts: [...byQuestion.values()].slice(-25) };
        }
      }
    }
    return JSON.stringify(combined);
  }

  refreshProgressAfterRestore() {
    this.completedLessons = this.readLocalJSON("cc_completed_lessons", []);
    const restoredCourse = this.progressStorage.getItem("cc_course");
    this.currentCourseId = this.courses[restoredCourse] ? restoredCourse : "typescript";
    this.currentLessonIndex = this.getSavedLessonIndex(this.currentCourseId);
    const restoredTheme = this.progressStorage.getItem("cc_theme");
    this.theme = restoredTheme === "light" ? "light" : "dark";
    this.soundEnabled = this.progressStorage.getItem("cc_sound") !== "false";
    document.documentElement.setAttribute("data-theme", this.theme);
    this.updateThemeButton();
    this.loadCourse(this.currentCourseId, this.currentLessonIndex);
    this.updateAcademicHUD();
    this.updateReviewReminder();
    this.renderReviewDashboard();
    window.dispatchEvent(new CustomEvent("polyglot-progress-restored"));
  }

  escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    })[char]);
  }

  readLocalJSON(key, fallback) {
    const raw = this.progressStorage.getItem(key);
    if (raw === null) return fallback;
    const inspected = this.inspectProgressRaw(key, raw);
    if (!inspected.valid) {
      this.progressStorage.markProblem(key, inspected.reason);
      return inspected.recovered === undefined ? fallback : inspected.recovered;
    }
    return inspected.value;
  }

  getSpacedReviews() {
    const savedReviews = this.readLocalJSON("cc_spaced_reviews", {});
    const saved = savedReviews && typeof savedReviews === "object" && !Array.isArray(savedReviews) ? savedReviews : {};
    const questionIds = new Set(SOCRATIC_PRACTICE.map((question) => question.id));
    const reviews = Object.fromEntries(Object.entries(saved).filter(([key]) => !questionIds.has(key)));
    const solved = this.getSocraticSolved();
    const skillGroups = this.getReviewSkillGroups();
    let changed = false;
    skillGroups.forEach((group) => {
      const existing = reviews[group.skillId];
      const legacyRecords = group.questions.map((question) => ({ question, record: saved[question.id] })).filter((item) => item.record);
      if (legacyRecords.length) {
        const mostRecent = legacyRecords.sort((left, right) => (Date.parse(right.record.lastReviewedAt || right.record.dueAt) || 0) - (Date.parse(left.record.lastReviewedAt || left.record.dueAt) || 0))[0];
        const existingTime = Date.parse(existing?.lastReviewedAt || existing?.dueAt) || 0;
        const legacyTime = Date.parse(mostRecent.record.lastReviewedAt || mostRecent.record.dueAt) || 0;
        if (!existing || legacyTime > existingTime) {
          const lastQuestionId = mostRecent.record.lastQuestionId || mostRecent.question.id;
          reviews[group.skillId] = {
            ...mostRecent.record,
            lastQuestionId,
            variantsSeen: Array.isArray(mostRecent.record.variantsSeen) ? mostRecent.record.variantsSeen : [lastQuestionId]
          };
        }
        changed = true;
      }
      if (reviews[group.skillId]) return;
      const solvedVariants = group.questions.filter((question) => solved[question.id]?.solved);
      if (!solvedVariants.length) return;
      const latestSolved = solvedVariants.sort((left, right) => (Date.parse(solved[right.id].completedAt) || 0) - (Date.parse(solved[left.id].completedAt) || 0))[0];
      const completedAt = Date.parse(solved[latestSolved.id].completedAt) || Date.now();
      reviews[group.skillId] = {
        intervalDays: 1,
        repetitions: 1,
        correctStreak: 1,
        totalAttempts: 1,
        correctAttempts: 1,
        lastResult: "correct",
        lastQuestionId: latestSolved.id,
        variantsSeen: [latestSolved.id],
        lastReviewedAt: new Date(completedAt).toISOString(),
        dueAt: new Date(completedAt + 86400000).toISOString()
      };
      changed = true;
    });
    if (changed || Object.keys(reviews).length !== Object.keys(saved).length) {
      this.progressStorage.setItem("cc_spaced_reviews", JSON.stringify(reviews));
    }
    return reviews;
  }

  getQuestionSkillId(question) {
    return question.skillId || `${question.course}:${question.topic.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
  }

  getReviewSkillGroups(language = "all") {
    const groups = new Map();
    SOCRATIC_PRACTICE.filter((question) => language === "all" || question.course === language).forEach((question) => {
      const skillId = this.getQuestionSkillId(question);
      if (!groups.has(skillId)) groups.set(skillId, { skillId, skillName: question.skillName || question.topic, course: question.course, questions: [] });
      groups.get(skillId).questions.push(question);
    });
    return [...groups.values()];
  }

  getReviewRecord(question, reviews = this.getSpacedReviews()) {
    return reviews[this.getQuestionSkillId(question)];
  }

  getDueReviewQuestions(reviews = this.getSpacedReviews(), language = "all") {
    const now = Date.now();
    return this.getReviewSkillGroups(language)
      .filter((group) => {
        const dueAt = Date.parse(reviews[group.skillId]?.dueAt);
        return Number.isFinite(dueAt) && dueAt <= now;
      })
      .sort((left, right) => Date.parse(reviews[left.skillId].dueAt) - Date.parse(reviews[right.skillId].dueAt))
      .map((group) => {
        const lastQuestionId = reviews[group.skillId].lastQuestionId;
        return group.questions.find((question) => question.id !== lastQuestionId) || group.questions[0];
      });
  }

  getReviewIntervalLabel(days) {
    if (days >= 365) return `${Math.round(days / 365)} year${Math.round(days / 365) === 1 ? "" : "s"}`;
    if (days >= 30) return `${Math.round(days / 30)} month${Math.round(days / 30) === 1 ? "" : "s"}`;
    return `${days} day${days === 1 ? "" : "s"}`;
  }

  formatReviewDate(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "Not scheduled";
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(date);
  }

  formatReviewDue(value) {
    const dueAt = Date.parse(value);
    if (!Number.isFinite(dueAt)) return "Due now";
    const gap = dueAt - Date.now();
    if (gap <= 0) {
      const overdueMinutes = Math.floor(Math.abs(gap) / 60000);
      if (overdueMinutes < 60) return "Due now";
      const overdueHours = Math.floor(overdueMinutes / 60);
      if (overdueHours < 24) return `${overdueHours}h overdue`;
      const overdueDays = Math.floor(overdueHours / 24);
      return `${overdueDays}d overdue`;
    }
    if (gap < 86400000) return `Due in ${Math.max(1, Math.ceil(gap / 3600000))}h`;
    if (gap < 172800000) return "Due tomorrow";
    return `Due ${this.formatReviewDate(value)}`;
  }

  getReviewLesson(question) {
    const course = this.courses[question.course];
    if (!course) return { course: null, lessonIndex: 0, lesson: null };
    const lessons = this.getFlattenedLessons(course);
    let lessonIndex = typeof question.lessonId === "string" ? lessons.findIndex((lesson) => lesson.id === question.lessonId) : -1;
    const query = String(question.lessonQuery || "").toLowerCase();
    if (lessonIndex < 0 && query) lessonIndex = lessons.findIndex((lesson) => lesson.title.toLowerCase().includes(query));
    if (lessonIndex < 0 && query) lessonIndex = lessons.findIndex((lesson) => (lesson.learningTopics || []).some((topic) => topic.toLowerCase().includes(query)));
    return { course, lessonIndex: lessonIndex < 0 ? 0 : lessonIndex, lesson: lessonIndex < 0 ? null : lessons[lessonIndex] };
  }

  getDiagnosticQuestions(courseId) {
    const levelOrder = { Beginner: 0, Intermediate: 1, Advanced: 2, Mastery: 3 };
    return SOCRATIC_PRACTICE.filter((question) => question.course === courseId && !question.retentionOnly && question.responseMode !== "free-response")
      .sort((left, right) => (levelOrder[left.level] ?? 0) - (levelOrder[right.level] ?? 0));
  }

  openDiagnosticModal() {
    this.domDiagnosticLanguageFilter.innerHTML = "";
    Object.values(this.courses).forEach((course) => {
      const option = document.createElement("option");
      option.value = course.id;
      option.textContent = course.name;
      this.domDiagnosticLanguageFilter.appendChild(option);
    });
    this.domDiagnosticLanguageFilter.value = this.currentCourseId;
    this.domModalDiagnostic.classList.add("active");
    this.domModalDiagnostic.setAttribute("aria-hidden", "false");
    this.renderDiagnosticWelcome();
  }

  renderDiagnosticWelcome() {
    const courseId = this.domDiagnosticLanguageFilter.value || this.currentCourseId;
    const course = this.courses[courseId];
    const savedResults = this.readLocalJSON("cc_diagnostic_results", {});
    const previous = savedResults && typeof savedResults === "object" && !Array.isArray(savedResults) ? savedResults[courseId] : null;
    const previousScore = Number(previous?.score);
    const previousTotal = Number(previous?.total);
    const previousPercentage = Number(previous?.percentage);
    const previousDate = Date.parse(previous?.assessedAt);
    const previousNote = previous
      ? `<p class="diagnostic-previous-result">Last attempt: ${Number.isFinite(previousScore) ? previousScore : 0} of ${Number.isFinite(previousTotal) ? previousTotal : 0} correct (${Number.isFinite(previousPercentage) ? previousPercentage : 0}%)${Number.isFinite(previousDate) ? ` on ${this.escapeHtml(new Date(previousDate).toLocaleDateString())}` : ""}.</p>`
      : `<p class="diagnostic-previous-result">No diagnostic saved for this language yet. Your answers stay in this browser.</p>`;
    const questionCount = this.getDiagnosticQuestions(courseId).length;
    this.domDiagnosticContent.innerHTML = `
      <section class="diagnostic-welcome">
        <h3>${this.escapeHtml(course?.name || "Language track")} diagnostic</h3>
        <p>${questionCount} short questions sample beginner, intermediate, advanced, and mastery ideas. Try to answer without notes; missed questions become lesson recommendations.</p>
        ${previousNote}
        <button type="button" class="btn-cc primary" data-diagnostic-action="start">Start ${questionCount}-question diagnostic</button>
        <button type="button" class="btn-cc" data-diagnostic-action="coding">Try hands-on coding checks</button>
      </section>`;
  }

  getCodingDiagnosticChallenges(courseId) {
    const lessons = this.getFlattenedLessons(this.courses[courseId]);
    const candidates = lessons.map((lesson, lessonIndex) => ({ lesson, lessonIndex }))
      .filter(({ lesson }) => !lesson.assessmentOnly && !lesson.capstone && Array.isArray(lesson.tasks) && lesson.tasks.length > 0);
    if (!candidates.length) return [];
    const levels = ["Beginner", "Intermediate", "Advanced", "Mastery"];
    const usedIndexes = new Set();
    return levels.map((level, levelIndex) => {
      const target = Math.round((levelIndex / Math.max(1, levels.length - 1)) * (candidates.length - 1));
      let candidateIndex = target;
      while (usedIndexes.has(candidateIndex) && candidateIndex < candidates.length - 1) candidateIndex += 1;
      while (usedIndexes.has(candidateIndex) && candidateIndex > 0) candidateIndex -= 1;
      usedIndexes.add(candidateIndex);
      const candidate = candidates[candidateIndex];
      return { ...candidate, level };
    });
  }

  getLessonCodingEvidence(lesson, storedEvidence = null) {
    const savedEvidence = storedEvidence || this.readLocalJSON("cc_coding_evidence", {});
    const saved = savedEvidence && typeof savedEvidence === "object" && !Array.isArray(savedEvidence) ? savedEvidence : {};
    const record = saved[lesson.id];
    const code = this.getLessonEditorCode(lesson);
    const current = Boolean(record?.fingerprint && record.fingerprint === this.getCodeFingerprint(code));
    const tasks = Array.isArray(lesson.tasks) ? lesson.tasks : [];
    const externalMap = lesson.externalPractice ? this.readLocalJSON("cc_external_practice", {}) : {};
    const externalRecord = externalMap && typeof externalMap === "object" && !Array.isArray(externalMap) ? externalMap[lesson.id] : null;
    const externalCurrent = Boolean(externalRecord?.verifiedAt && externalRecord.codeFingerprint === this.getCodeFingerprint(code));
    const evidenceCurrent = current || externalCurrent;
    const passedTaskIds = current && Array.isArray(record.passedTaskIds)
      ? record.passedTaskIds
      : externalCurrent ? tasks.map((task) => task.id) : [];
    const passedTaskCount = tasks.filter((task) => passedTaskIds.includes(task.id)).length;
    const implemented = tasks.length
      ? (current && Boolean(record.implemented) && passedTaskCount === tasks.length) || externalCurrent
      : this.completedLessons.includes(lesson.id);
    const hasRuntimeChecks = lesson.runnerMode === "native" && Array.isArray(lesson.behavioralTests) && lesson.behavioralTests.length > 0;
    const tested = !hasRuntimeChecks || (current && Boolean(record?.tested?.passed));
    const passedTestCount = hasRuntimeChecks && current ? Math.min(lesson.behavioralTests.length, Math.max(0, Number(record?.tested?.passedCases) || 0)) : 0;
    const testedLabel = !hasRuntimeChecks
      ? externalCurrent ? "External tool run self-reported; not runner verified" : lesson.externalPractice ? "External run and acceptance check required" : "Not configured"
      : !current
        ? record ? "Saved code changed; rerun checks" : "Not run"
        : record?.tested
          ? `${passedTestCount}/${lesson.behavioralTests.length} runtime checks passed`
          : "Not run";
    return {
      current:evidenceCurrent,
      attempted:Boolean(record || externalRecord),
      stale:Boolean((record && !current) || (externalRecord && !externalCurrent)),
      implemented,
      tested,
      complete: implemented && tested,
      passedTaskCount,
      taskCount: tasks.length,
      testCount: hasRuntimeChecks ? lesson.behavioralTests.length : 0,
      passedTestCount,
      passedTaskIds,
      testedLabel
    };
  }

  getLessonEditorCode(lesson) {
    const saved = this.progressStorage.getItem(`cc_code_${lesson.id}`);
    if (saved !== null) return saved;
    const predecessor = lesson.projectPredecessorId
      ? this.progressStorage.getItem(`cc_code_${lesson.projectPredecessorId}`)
      : null;
    return predecessor !== null ? predecessor : lesson.starterCode ?? "";
  }

  renderCodingDiagnostic() {
    const courseId = this.domDiagnosticLanguageFilter.value || this.currentCourseId;
    const course = this.courses[courseId];
    const challenges = this.getCodingDiagnosticChallenges(courseId);
    if (!challenges.length) {
      this.domDiagnosticContent.innerHTML = `<section class="diagnostic-welcome"><h3>Hands-on coding check</h3><p>This track has no task-based lessons available for the coding check yet.</p><button type="button" class="btn-cc" data-diagnostic-action="back">Back to study plan</button></section>`;
      return;
    }
    const completed = challenges.filter(({ lesson }) => this.getLessonCodingEvidence(lesson).complete).length;
    const cards = challenges.map(({ lesson, lessonIndex, level }) => {
      const evidence = this.getLessonCodingEvidence(lesson);
      const status = evidence.complete ? "Passed"
        : evidence.stale ? "Code changed · rerun"
          : evidence.attempted && evidence.testCount && evidence.passedTaskCount === evidence.taskCount && !evidence.tested ? "Runtime checks need work"
            : evidence.attempted ? `${evidence.passedTaskCount} / ${evidence.taskCount} task checks`
              : "Not attempted";
      const tasks = lesson.tasks.slice(0, 2).map((task) => `<li>${this.escapeHtml(task.text)}</li>`).join("");
      const extraTaskCount = Math.max(0, lesson.tasks.length - 2);
      return `<article class="diagnostic-code-card ${evidence.complete ? "passed" : ""}">
        <div class="diagnostic-recommendation-meta"><span>${this.escapeHtml(level)}</span><span>${this.escapeHtml(lesson.unitTitle)}</span><span>${evidence.testCount ? `${evidence.testCount} runtime checks` : "Code checks"}</span><span>${this.escapeHtml(status)}</span></div>
        <h4>${this.escapeHtml(lesson.title)}</h4>
        <ul>${tasks}${extraTaskCount ? `<li>Complete ${extraTaskCount} more course task${extraTaskCount === 1 ? "" : "s"} in the workspace.</li>` : ""}</ul>
        <p>${lesson.externalPractice ? "Open this exercise, write your own solution, run it with the documented external language tool, and record the acceptance review. The app does not execute it." : `Open this exercise, write your own solution, then run it. ${evidence.testCount ? "The compiler and behavior checks must pass." : "All guided code checks must pass."}`}</p>
        <button type="button" class="btn-cc ${evidence.complete ? "" : "primary"}" data-diagnostic-action="coding-lesson" data-course-id="${this.escapeHtml(courseId)}" data-lesson-index="${lessonIndex}">${evidence.complete ? "Review challenge" : "Open challenge"}</button>
      </article>`;
    }).join("");
    this.domDiagnosticContent.innerHTML = `
      <section class="diagnostic-coding">
        <div class="diagnostic-coding-heading"><div><h3>${this.escapeHtml(course?.name || "Language track")} coding check</h3><p>These are course-specific exercises. Configured local runtimes run compiler and behavior checks; walkthrough tracks require learner-recorded external verification.</p></div><strong>${completed} / ${challenges.length} passed</strong></div>
        <p class="diagnostic-storage-note">Open a challenge, make your own solution, and run all checks. Return here to see your saved results. If a language runtime is missing, install it before attempting its runnable checks.</p>
        <div class="diagnostic-code-grid">${cards}</div>
        <button type="button" class="btn-cc" data-diagnostic-action="back">Back to study plan</button>
      </section>`;
  }

  startDiagnostic() {
    const courseId = this.domDiagnosticLanguageFilter.value || this.currentCourseId;
    const questions = this.getDiagnosticQuestions(courseId);
    const savedDrafts = this.readLocalJSON("cc_diagnostic_drafts", {});
    const courseAnswers = Array.isArray(savedDrafts[courseId]) ? savedDrafts[courseId] : [];
    if (!questions.length) {
      this.domDiagnosticContent.innerHTML = '<div class="diagnostic-empty">No diagnostic prompts are available for this language yet.</div>';
      return;
    }
    const questionMarkup = questions.map((question, questionIndex) => `
      <fieldset class="diagnostic-question" id="diagnostic-question-${questionIndex}">
        <legend><span>${this.escapeHtml(question.level)} · ${this.escapeHtml(question.type)}</span><strong>${questionIndex + 1}. ${this.escapeHtml(question.title)}</strong></legend>
        <p>${this.escapeHtml(question.prompt)}</p>
        ${question.code ? `<pre><code>${this.escapeHtml(question.code)}</code></pre>` : ""}
        <div class="diagnostic-choices">${question.choices.map((choice, choiceIndex) => `
          <label class="diagnostic-choice"><input type="radio" name="diagnostic-${questionIndex}" value="${choiceIndex}" ${courseAnswers[questionIndex] === choiceIndex ? "checked" : ""}><span>${this.escapeHtml(choice)}</span></label>
        `).join("")}</div>
        <div class="diagnostic-feedback" id="diagnostic-feedback-${questionIndex}" aria-live="polite"></div>
      </fieldset>
    `).join("");
    this.domDiagnosticContent.innerHTML = `
      <p class="diagnostic-instructions">Choose one answer for each question. You will see explanations and a short list of linked lessons afterward.</p>
      <form id="diagnostic-form" data-course-id="${this.escapeHtml(courseId)}">
        <div class="diagnostic-question-list">${questionMarkup}</div>
        <p id="diagnostic-submit-note" class="diagnostic-submit-note" aria-live="polite"></p>
        <button type="button" class="btn-cc primary" data-diagnostic-action="submit">Show my study plan</button>
      </form>`;
  }

  handleDiagnosticAnswerChange(event) {
    const input = event.target.closest('input[type="radio"][name^="diagnostic-"]');
    if (!input) return;
    const form = input.closest("#diagnostic-form");
    if (!form) return;
    const courseId = form.dataset.courseId;
    const questionIndex = Number(input.name.slice("diagnostic-".length));
    const selectedIndex = Number(input.value);
    if (!Number.isSafeInteger(questionIndex) || questionIndex < 0 || !Number.isSafeInteger(selectedIndex) || selectedIndex < 0) return;
    const drafts = this.readLocalJSON("cc_diagnostic_drafts", {});
    const answers = Array.isArray(drafts[courseId]) ? [...drafts[courseId]] : [];
    answers[questionIndex] = selectedIndex;
    drafts[courseId] = answers;
    this.progressStorage.setItem("cc_diagnostic_drafts", JSON.stringify(drafts));
  }

  submitDiagnostic() {
    const form = document.getElementById("diagnostic-form");
    if (!form) return;
    const courseId = form.dataset.courseId;
    const questions = this.getDiagnosticQuestions(courseId);
    const answers = questions.map((question, questionIndex) => {
      const selected = form.querySelector(`input[name="diagnostic-${questionIndex}"]:checked`);
      return { question, selectedIndex: selected ? Number(selected.value) : null, correct: Boolean(selected && Number(selected.value) === question.answer) };
    });
    const unanswered = answers.findIndex((answer) => answer.selectedIndex === null);
    if (unanswered >= 0) {
      const note = document.getElementById("diagnostic-submit-note");
      note.textContent = `Answer question ${unanswered + 1} before viewing your study plan.`;
      document.getElementById(`diagnostic-question-${unanswered}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    let score = 0;
    answers.forEach(({ question, selectedIndex, correct }, questionIndex) => {
      const questionNode = document.getElementById(`diagnostic-question-${questionIndex}`);
      questionNode?.classList.toggle("correct", correct);
      questionNode?.classList.toggle("incorrect", !correct);
      const feedback = document.getElementById(`diagnostic-feedback-${questionIndex}`);
      const explanation = correct ? question.explanation : (question.whyWrong?.[selectedIndex] || question.explanation);
      if (feedback) feedback.innerHTML = `<strong>${correct ? "Correct." : "Review this idea."}</strong> ${this.escapeHtml(explanation)}`;
      if (correct) score += 1;
    });

    const percentage = Math.round((score / Math.max(1, questions.length)) * 100);
    const assessedAt = new Date().toISOString();
    const savedResults = this.readLocalJSON("cc_diagnostic_results", {});
    const saved = savedResults && typeof savedResults === "object" && !Array.isArray(savedResults) ? savedResults : {};
    saved[courseId] = {
      score,
      total: questions.length,
      percentage,
      assessedAt,
      answers: answers.map(({ question, selectedIndex, correct }) => ({ questionId: question.id, selectedIndex, correct }))
    };
    this.progressStorage.setItem("cc_diagnostic_results", JSON.stringify(saved));
    form.querySelectorAll("input").forEach((input) => { input.disabled = true; });
    const submitButton = form.querySelector('[data-diagnostic-action="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Study plan generated";
    }
    this.renderDiagnosticRecommendations(courseId, score, questions.length, answers);
  }

  renderDiagnosticRecommendations(courseId, score, total, answers) {
    const course = this.courses[courseId];
    const levelOrder = { Beginner: 0, Intermediate: 1, Advanced: 2, Mastery: 3 };
    const missedSkills = new Map();
    answers.filter((answer) => !answer.correct).forEach(({ question }) => {
      const skillId = this.getQuestionSkillId(question);
      if (!missedSkills.has(skillId)) missedSkills.set(skillId, { question, missed: 0, lesson: this.getReviewLesson(question) });
      missedSkills.get(skillId).missed += 1;
    });
    const recommendations = [...missedSkills.values()]
      .sort((left, right) => (levelOrder[left.question.level] ?? 0) - (levelOrder[right.question.level] ?? 0));
    const recommendationMarkup = recommendations.map(({ question, missed, lesson }) => `
      <article class="diagnostic-recommendation">
        <div class="diagnostic-recommendation-meta"><span>${this.escapeHtml(question.level)}</span><span>${this.escapeHtml(question.type)}</span><span>${missed} prompt${missed === 1 ? "" : "s"} to revisit</span></div>
        <h4>${this.escapeHtml(question.skillName || question.topic)}</h4>
        <p>Review <strong>${this.escapeHtml(lesson.lesson?.title || question.lessonQuery)}</strong>, then try the linked practice prompt again.</p>
        ${lesson.lesson ? `<button type="button" class="btn-cc" data-diagnostic-action="lesson" data-course-id="${this.escapeHtml(courseId)}" data-lesson-index="${lesson.lessonIndex}">Open this lesson</button>` : ""}
      </article>`).join("");

    let nextStep = "";
    if (!recommendations.length) {
      const courseLessons = this.getFlattenedLessons(course);
      const nextLessonIndex = courseLessons.findIndex((lesson) => !this.completedLessons.includes(lesson.id));
      const highestLevelAnswer = [...answers].sort((left, right) => (levelOrder[right.question.level] ?? 0) - (levelOrder[left.question.level] ?? 0))[0];
      const stretchLesson = nextLessonIndex >= 0
        ? { lesson: courseLessons[nextLessonIndex], lessonIndex: nextLessonIndex }
        : this.getReviewLesson(highestLevelAnswer.question);
      nextStep = `<article class="diagnostic-recommendation diagnostic-strength">
        <div class="diagnostic-recommendation-meta"><span>Strong recall in this snapshot</span></div>
        <h4>Keep building</h4>
        <p>Continue with <strong>${this.escapeHtml(stretchLesson.lesson?.title || "the next course lesson")}</strong>. The diagnostic samples concepts and does not replace the coding exercises.</p>
        ${stretchLesson.lesson ? `<button type="button" class="btn-cc" data-diagnostic-action="lesson" data-course-id="${this.escapeHtml(courseId)}" data-lesson-index="${stretchLesson.lessonIndex}">Continue learning</button>` : ""}
      </article>`;
    }

    this.domDiagnosticContent.insertAdjacentHTML("beforeend", `
      <section class="diagnostic-results" aria-live="polite">
        <div class="diagnostic-score"><span>Diagnostic snapshot</span><strong>${score} / ${total}</strong><small>${Math.round((score / Math.max(1, total)) * 100)}% correct</small></div>
        <div class="diagnostic-plan-heading"><h3>Your next steps</h3><p>${recommendations.length ? "Start with these lessons in prerequisite order, then retake the diagnostic." : "You answered this snapshot correctly. Continue with the course work below."}</p></div>
        <div class="diagnostic-recommendations">${recommendationMarkup || nextStep}</div>
        <p class="diagnostic-storage-note">Saved on this device. Use Practice and Review for spaced recall; use course exercises to show that you can implement each idea.</p>
        <button type="button" class="btn-cc" data-diagnostic-action="retry">Retake diagnostic</button>
      </section>`);
    document.querySelector(".diagnostic-results")?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  handleDiagnosticClick(event) {
    const button = event.target.closest("[data-diagnostic-action]");
    if (!button) return;
    const action = button.dataset.diagnosticAction;
    if (action === "start" || action === "retry") {
      this.startDiagnostic();
    } else if (action === "coding") {
      this.renderCodingDiagnostic();
    } else if (action === "back") {
      this.renderDiagnosticWelcome();
    } else if (action === "coding-lesson") {
      this.closeModals();
      this.loadCourse(button.dataset.courseId, Number(button.dataset.lessonIndex));
    } else if (action === "submit") {
      this.submitDiagnostic();
    } else if (action === "lesson") {
      this.closeModals();
      this.loadCourse(button.dataset.courseId, Number(button.dataset.lessonIndex));
    }
  }

  getCodeFingerprint(code) {
    let hash = 2166136261;
    const source = String(code);
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
  }

  getSkillCodingEvidence(skill) {
    const question = skill.questions[0];
    let { course, lesson } = this.getReviewLesson(question);
    if (question.retentionOnly && lesson) {
      const descriptor = this.getLessonRetentionDescriptor(lesson);
      const practiceRef = this.getLessonRetentionPractice(lesson, descriptor, question.course);
      if (practiceRef.valid) lesson = practiceRef.lesson;
      else lesson = null;
    }
    if (!course || !lesson || !Array.isArray(lesson.tasks) || !lesson.tasks.length) {
      return { lesson: null, course, taskCount: 0, testCount: 0, passedTaskCount: 0, implementation: "Unavailable", tested: "Unavailable", implemented: false, testsPassed: false };
    }

    const storedEvidence = this.readLocalJSON("cc_coding_evidence", {});
    const saved = storedEvidence && typeof storedEvidence === "object" && !Array.isArray(storedEvidence) ? storedEvidence : {};
    const record = saved[lesson.id];
    const legacyTaskIds = !record ? this.readLocalJSON(`cc_passed_tasks_${lesson.id}`, []) : [];
    const legacyPassedCount = Array.isArray(legacyTaskIds)
      ? lesson.tasks.filter((task) => legacyTaskIds.includes(task.id)).length
      : 0;
    const currentCode = this.progressStorage.getItem(`cc_code_${lesson.id}`) ?? lesson.starterCode ?? "";
    const isCurrent = Boolean(record?.fingerprint && record.fingerprint === this.getCodeFingerprint(currentCode));
    const passedTaskIds = isCurrent && Array.isArray(record.passedTaskIds) ? record.passedTaskIds : [];
    const taskCount = lesson.tasks.length;
    const passedTaskCount = lesson.tasks.filter((task) => passedTaskIds.includes(task.id)).length;
    const implementation = !record
      ? legacyPassedCount ? `Previous checks · ${legacyPassedCount} / ${taskCount}; rerun` : "Not started"
      : !isCurrent
        ? "Code changed · recheck"
        : record.implemented && passedTaskCount === taskCount
          ? "Implemented"
          : passedTaskCount
            ? `${passedTaskCount} / ${taskCount} checks`
            : "Not yet implemented";

    const hasRuntimeChecks = lesson.runnerMode === "native" && Array.isArray(lesson.behavioralTests) && lesson.behavioralTests.length > 0;
    const testCount = hasRuntimeChecks ? lesson.behavioralTests.length : 0;
    let tested = hasRuntimeChecks ? "Not run" : "Not configured";
    if (hasRuntimeChecks && record?.tested) {
      tested = !isCurrent
        ? "Code changed · rerun"
        : record.tested.passed
          ? `${record.tested.passedCases} / ${record.tested.totalCases} passed`
          : `${record.tested.passedCases} / ${record.tested.totalCases} passed · fix failures`;
    }
    return {
      lesson, course, taskCount, testCount, passedTaskCount, implementation, tested, hasRuntimeChecks,
      implemented: isCurrent && Boolean(record.implemented) && passedTaskCount === taskCount,
      testsPassed: isCurrent && Boolean(record?.tested?.passed),
      stale: Boolean((record && !isCurrent) || legacyPassedCount),
      legacy: Boolean(legacyPassedCount)
    };
  }

  recordCodingEvidence(lesson, code, passedTaskIds, allPassed, runResult) {
    if (!lesson?.id || !Array.isArray(lesson.tasks) || !lesson.tasks.length) return;
    const storedEvidence = this.readLocalJSON("cc_coding_evidence", {});
    const saved = storedEvidence && typeof storedEvidence === "object" && !Array.isArray(storedEvidence) ? storedEvidence : {};
    const fingerprint = this.getCodeFingerprint(code);
    const previous = saved[lesson.id];
    const sameCode = previous?.fingerprint === fingerprint;
    const hasRuntimeChecks = lesson.runnerMode === "native" && Array.isArray(lesson.behavioralTests) && lesson.behavioralTests.length > 0;
    const results = Array.isArray(runResult?.behaviorResults) ? runResult.behaviorResults : [];
    const tested = hasRuntimeChecks
      ? {
          passed: results.length === lesson.behavioralTests.length && results.every((result) => result.passed),
          passedCases: results.filter((result) => result.passed).length,
          totalCases: lesson.behavioralTests.length,
          at: new Date().toISOString()
        }
      : (sameCode ? previous.tested || null : null);

    saved[lesson.id] = {
      fingerprint,
      passedTaskIds,
      implemented: allPassed && passedTaskIds.length === lesson.tasks.length,
      attemptedAt: new Date().toISOString(),
      tested
    };
    this.progressStorage.setItem("cc_coding_evidence", JSON.stringify(saved));
  }

  openSocraticLesson(question) {
    const mapping = this.getReviewLesson(question);
    if (!mapping.course || !mapping.lesson || mapping.lessonIndex < 0) {
      const message = "This prompt does not have a verified lesson link yet. Its lesson link was left unopened so you are not sent to an unrelated lesson.";
      if (this.domModalSocratic?.classList.contains("active") && this.domSocraticQuestionCard) {
        let status = this.domSocraticQuestionCard.querySelector("[data-unresolved-lesson-status]");
        if (!status) {
          status = document.createElement("p");
          status.className = "socratic-free-status";
          status.dataset.unresolvedLessonStatus = "true";
          status.setAttribute("role", "status");
          status.setAttribute("aria-live", "polite");
          this.domSocraticQuestionCard.prepend(status);
        }
        status.textContent = message;
      } else if (this.domModalReview?.classList.contains("active") && this.domReviewDueList) {
        let status = this.domReviewDueList.querySelector("[data-unresolved-lesson-status]");
        if (!status) {
          status = document.createElement("p");
          status.className = "review-dashboard-empty";
          status.dataset.unresolvedLessonStatus = "true";
          status.setAttribute("role", "status");
          status.setAttribute("aria-live", "polite");
          this.domReviewDueList.prepend(status);
        }
        status.textContent = message;
      }
      return false;
    }
    this.closeModals();
    this.loadCourse(question.course, mapping.lessonIndex);
    return true;
  }

  updateReviewReminder() {
    if (!this.domBtnOpenReview || !this.domReviewDueCount) return;
    const dueCount = this.getDueReviewQuestions().length;
    this.domReviewDueCount.textContent = String(dueCount);
    this.domReviewDueCount.hidden = dueCount === 0;
    this.domBtnOpenReview.setAttribute("aria-label", dueCount ? `Review due skills (${dueCount} due)` : "Review spaced practice and mastery");
    this.domBtnOpenReview.title = dueCount ? `${dueCount} skill${dueCount === 1 ? "" : "s"} due for review` : "Review your schedule and long-term recall";
  }

  openReviewModal() {
    const selected = this.domReviewLanguageFilter.value || "all";
    this.domReviewLanguageFilter.innerHTML = '<option value="all">All languages</option>';
    Object.values(this.courses).forEach((course) => {
      const option = document.createElement("option");
      option.value = course.id;
      option.textContent = course.name;
      this.domReviewLanguageFilter.appendChild(option);
    });
    this.domReviewLanguageFilter.value = selected === "all" || this.courses[selected] ? selected : "all";
    this.domModalReview.classList.add("active");
    this.domModalReview.setAttribute("aria-hidden", "false");
    this.renderReviewDashboard();
  }

  renderReviewDashboard() {
    if (!this.domReviewDueList) return;
    const reviews = this.getSpacedReviews();
    const language = this.domReviewLanguageFilter.value || "all";
    const visibleSkills = this.getReviewSkillGroups(language);
    const dueQuestions = this.getDueReviewQuestions(reviews, language);
    const trackedSkills = visibleSkills.filter((skill) => reviews[skill.skillId]?.totalAttempts > 0);
    const masteredSkills = visibleSkills.filter((skill) => reviews[skill.skillId]?.lastResult === "correct" && reviews[skill.skillId]?.intervalDays >= 14 && Date.parse(reviews[skill.skillId]?.dueAt) > Date.now());
    const upcomingSkills = visibleSkills.filter((skill) => {
      const dueAt = Date.parse(reviews[skill.skillId]?.dueAt);
      return Number.isFinite(dueAt) && dueAt > Date.now();
    }).sort((left, right) => Date.parse(reviews[left.skillId].dueAt) - Date.parse(reviews[right.skillId].dueAt));
    const upcomingThisWeek = upcomingSkills.filter((skill) => Date.parse(reviews[skill.skillId].dueAt) <= Date.now() + 7 * 86400000).length;

    this.domReviewStats.innerHTML = `
      <div class="review-stat-card due"><span>Due now</span><strong>${dueQuestions.length}</strong><small>Short recall checks ready</small></div>
      <div class="review-stat-card mastered"><span>Retained skills</span><strong>${masteredSkills.length} / ${visibleSkills.length}</strong><small>Reached a 14-day interval</small></div>
      <div class="review-stat-card"><span>In progress</span><strong>${trackedSkills.length}</strong><small>Skills with saved attempts</small></div>
      <div class="review-stat-card"><span>Next 7 days</span><strong>${upcomingThisWeek}</strong><small>Scheduled follow-up reviews</small></div>`;

    this.domReviewDueSummary.textContent = `${dueQuestions.length} skill${dueQuestions.length === 1 ? "" : "s"} due`;
    if (!dueQuestions.length) {
      const nextSkill = upcomingSkills[0];
      this.domReviewDueList.innerHTML = `<div class="review-dashboard-empty"><strong>${trackedSkills.length ? "You are caught up." : "Your review schedule starts with Practice."}</strong>${trackedSkills.length ? "There are no overdue skills in this language filter." : "Answer a Practice prompt to begin a personalized recall schedule."}<div class="review-due-actions"><button type="button" class="btn-cc primary" data-review-action="practice">Open Practice</button></div></div>`;
      this.domReviewUpcomingSummary.innerHTML = nextSkill
        ? `<strong>Next scheduled:</strong> ${this.escapeHtml(nextSkill.skillName)} · ${this.escapeHtml(this.formatReviewDate(reviews[nextSkill.skillId].dueAt))}`
        : "Upcoming reviews will appear here after you solve or miss a practice prompt.";
    } else {
      this.domReviewDueList.innerHTML = dueQuestions.map((question) => {
        const skill = visibleSkills.find((item) => item.skillId === this.getQuestionSkillId(question)) || this.getReviewSkillGroups().find((item) => item.skillId === this.getQuestionSkillId(question));
        const record = reviews[this.getQuestionSkillId(question)];
        const courseName = this.courses[question.course]?.name || question.course;
        const resultText = record.lastResult === "again" ? "Needs another recall" : `Previous interval: ${this.getReviewIntervalLabel(Math.max(1, record.intervalDays || 1))}`;
        const seen = Array.isArray(record.variantsSeen) ? record.variantsSeen.length : 0;
        return `<article class="review-due-card ${record.lastResult === "again" ? "review-relearn" : ""}">
          <h4>${this.escapeHtml(skill?.skillName || question.skillName || question.topic)}</h4>
          <div class="review-due-meta"><span>${this.escapeHtml(courseName)}</span><span>${this.escapeHtml(question.level)}</span><span>${this.escapeHtml(this.formatReviewDue(record.dueAt))}</span></div>
          <p>Fresh prompt: ${this.escapeHtml(question.title)} · ${this.escapeHtml(resultText)} · ${Number(record.correctStreak || 0)} successful recall${Number(record.correctStreak || 0) === 1 ? "" : "s"} in a row · ${seen} of ${skill?.questions.length || 1} variants tried</p>
          <div class="review-due-actions"><button type="button" class="btn-cc primary" data-review-action="start" data-question-id="${this.escapeHtml(question.id)}">Review now</button><button type="button" class="btn-cc" data-review-action="lesson" data-question-id="${this.escapeHtml(question.id)}">Open lesson</button><button type="button" class="btn-cc" data-review-action="snooze" data-question-id="${this.escapeHtml(question.id)}">Tomorrow</button></div>
        </article>`;
      }).join("");
      const soon = upcomingSkills[0];
      this.domReviewUpcomingSummary.innerHTML = soon
        ? `<strong>Also coming up:</strong> ${upcomingSkills.length} skill${upcomingSkills.length === 1 ? "" : "s"} scheduled. Next is ${this.escapeHtml(soon.skillName)} on ${this.escapeHtml(this.formatReviewDate(reviews[soon.skillId].dueAt))}.`
        : "No other follow-up reviews are scheduled yet.";
    }

    const courses = language === "all" ? Object.values(this.courses) : [this.courses[language]].filter(Boolean);
    this.domReviewLanguageMastery.innerHTML = courses.map((course) => {
      const skills = this.getReviewSkillGroups(course.id);
      const mastered = skills.filter((skill) => reviews[skill.skillId]?.lastResult === "correct" && reviews[skill.skillId]?.intervalDays >= 14 && Date.parse(reviews[skill.skillId]?.dueAt) > Date.now()).length;
      const started = skills.filter((skill) => reviews[skill.skillId]?.totalAttempts > 0).length;
      const due = this.getDueReviewQuestions(reviews, course.id).length;
      const percentage = Math.round((mastered / Math.max(1, skills.length)) * 100);
      return `<div class="review-language-row"><div class="review-language-row-top"><strong>${this.escapeHtml(course.name)}</strong><span>${mastered} / ${skills.length} retained${due ? ` · ${due} due` : ""}</span></div><div class="review-language-bar" role="progressbar" aria-label="${this.escapeHtml(course.name)} retained skills" aria-valuemin="0" aria-valuemax="${skills.length}" aria-valuenow="${mastered}"><span style="width:${percentage}%"></span></div><small>${started} started · ${skills.length - started} not attempted</small></div>`;
    }).join("") || '<div class="review-dashboard-empty">No language track is available for this filter.</div>';

    const codingBySkill = new Map(visibleSkills.map((skill) => [skill.skillId, this.getSkillCodingEvidence(skill)]));
    const skillStatuses = visibleSkills.map((skill) => {
      const record = reviews[skill.skillId];
      const dueAt = Date.parse(record?.dueAt);
      const due = Number.isFinite(dueAt) && dueAt <= Date.now();
      const revisiting = record?.lastResult === "again" || due;
      const retained = record?.lastResult === "correct" && record.intervalDays >= 14 && !due;
      const status = revisiting ? "Needs revisit" : retained ? "Retained" : record?.totalAttempts ? "Practiced" : "Not started";
      const statusClass = revisiting ? "needs-review" : retained ? "retained" : record?.totalAttempts ? "practiced" : "not-started";
      const seen = Array.isArray(record?.variantsSeen) ? record.variantsSeen.length : 0;
      const courseName = this.courses[skill.course]?.name || skill.course;
      const supportingText = record?.dueAt
        ? `${seen} of ${skill.questions.length} prompt variants tried · ${this.escapeHtml(this.formatReviewDue(record.dueAt))}`
        : `${skill.questions.length} varied prompts · practice to start this skill`;
      const coding = codingBySkill.get(skill.skillId);
      const recallEvidence = revisiting ? "Needs review" : retained ? "Retained" : record?.lastResult === "correct" ? "Practiced" : record?.totalAttempts ? "Retry due" : "Not started";
      const codingNote = !coding.lesson
        ? "No matching exercise is available yet."
        : coding.legacy
          ? "Older task checks were saved without a code-version record. Rerun this exercise to refresh the evidence."
        : coding.stale
          ? "The saved code changed after its last check. Run the exercise again to refresh this evidence."
          : record?.totalAttempts && !coding.implemented
            ? "Recall is recorded; complete this coding exercise to show implementation evidence."
        : coding.tested === "Not configured"
          ? "This lesson has guided source checks but no runtime acceptance checks."
          : coding.tested === "Not run"
            ? "Run the exercise to record compiler/runtime evidence."
            : coding.implementation === "Implemented"
              ? "Implementation checks passed for this saved code."
              : "Use the linked exercise to build and check this skill.";
      const nextAction = coding.implemented && (!coding.hasRuntimeChecks || coding.testsPassed)
        ? "Review exercise"
        : "Build this skill";
      return `<article class="review-skill-card ${statusClass}">
        <div class="review-skill-card-head"><div><span>${this.escapeHtml(courseName)}</span><h4>${this.escapeHtml(skill.skillName)}</h4></div><strong>${status}</strong></div>
        <p>${supportingText}</p>
        <div class="review-skill-evidence" aria-label="Learning evidence">
          <div><span>Recall</span><strong>${this.escapeHtml(recallEvidence)}</strong></div>
          <div><span>Implemented</span><strong>${this.escapeHtml(coding.implementation)}</strong></div>
          <div><span>Tested</span><strong>${this.escapeHtml(coding.tested)}</strong></div>
        </div>
        <p class="review-skill-evidence-note">${this.escapeHtml(codingNote)}</p>
        ${coding.lesson ? `<p class="review-skill-exercise-title">Course exercise: ${this.escapeHtml(coding.lesson.title)}</p>` : ""}
        <div class="review-skill-variants">${skill.questions.map((question) => `<span class="${record?.variantsSeen?.includes(question.id) ? "seen" : ""}" title="${this.escapeHtml(question.title)}">${this.escapeHtml(question.level)}</span>`).join("")}</div>
        ${coding.lesson ? `<div class="review-due-actions"><button type="button" class="btn-cc primary" data-review-action="exercise" data-question-id="${this.escapeHtml(skill.questions[0].id)}">${nextAction}</button></div>` : ""}
      </article>`;
    }).join("");
    const revisitCount = visibleSkills.filter((skill) => {
      const record = reviews[skill.skillId];
      return record?.lastResult === "again" || (Number.isFinite(Date.parse(record?.dueAt)) && Date.parse(record.dueAt) <= Date.now());
    }).length;
    const codingEvidence = [...codingBySkill.values()];
    const mappedExercises = codingEvidence.filter((evidence) => evidence.lesson);
    const implementedCount = codingEvidence.filter((evidence) => evidence.implemented).length;
    const runnableEvidence = codingEvidence.filter((evidence) => evidence.hasRuntimeChecks);
    const testedCount = runnableEvidence.filter((evidence) => evidence.testsPassed).length;
    this.domReviewSkillMapSummary.textContent = `${masteredSkills.length} retained by recall · ${implementedCount} of ${mappedExercises.length} exercises implemented · ${testedCount} of ${runnableEvidence.length} runnable checks passed · ${revisitCount} to revisit`;
    this.domReviewSkillMap.innerHTML = skillStatuses || '<div class="review-dashboard-empty">No tagged skills are available for this filter.</div>';
    this.renderLearningPath(language);
    this.renderCurriculumCoverage(language);
    this.renderCourseMap(language);
    this.renderPortfolioBuilder();
    this.updateReviewReminder();
  }

  renderCurriculumCoverage(language = this.domReviewLanguageFilter?.value || "all") {
    if (!this.domReviewCoverageMap || !this.domReviewCoverageSummary) return;
    const courses = language === "all" ? Object.values(this.courses) : [this.courses[language]].filter(Boolean);
    const projects = this.getPortfolioProjects();
    const savedEvidence = this.readLocalJSON("cc_coding_evidence", {});
    const totals = { outcomes: 0, lessonsWithOutcomes: 0, mappedOutcomes: 0, skills: 0, mappedSkills: 0, reviewCandidates: 0, outcomesWithoutChecks: 0 };
    const cards = courses.map((course) => {
      const lessons = this.getFlattenedLessons(course).filter((lesson) => !lesson.supplemental);
      const outcomes = lessons.reduce((sum, lesson) => sum + (Array.isArray(lesson.learningTopics) ? lesson.learningTopics.length : 0), 0);
      const lessonsWithOutcomes = lessons.filter((lesson) => Array.isArray(lesson.learningTopics) && lesson.learningTopics.length > 0);
      const mappedOutcomes = lessonsWithOutcomes.reduce((sum, lesson) => sum + (lesson.tasks?.length || lesson.assessment?.length ? lesson.learningTopics.length : 0), 0);
      const reviewCandidates = lessons.filter((lesson) => !lesson.assessmentOnly && !lesson.knowledgeTopic && !lesson.learningTopics?.length && !lesson.tasks?.length).length;
      const outcomesWithoutChecks = lessonsWithOutcomes.reduce((sum, lesson) => sum + (lesson.tasks?.length || lesson.assessment?.length ? 0 : lesson.learningTopics.length), 0);
      const skills = this.getReviewSkillGroups(course.id).map((skill) => ({ skill, evidence: this.getSkillCodingEvidence(skill) }));
      const mappedSkills = skills.filter(({ evidence }) => evidence.lesson && evidence.taskCount > 0).length;
      totals.outcomes += outcomes;
      totals.lessonsWithOutcomes += lessonsWithOutcomes.length;
      totals.mappedOutcomes += mappedOutcomes;
      totals.skills += skills.length;
      totals.mappedSkills += mappedSkills;
      totals.reviewCandidates += reviewCandidates;
      totals.outcomesWithoutChecks += outcomesWithoutChecks;

      const project = projects.find((item) => item.course.id === course.id);
      const projectState = !project ? "No capstone mapped" : project.completed ? "Ready" : project.evidence.stale ? "Recheck needed" : "In progress";
      const projectChecks = project
        ? `${project.passedSourceTaskCount}/${project.sourceTaskCount} project checks passed | ${project.evidence.testCount ? this.escapeHtml(project.evidence.testedLabel) : "no runtime checks configured"}`
        : "No integrated project evidence is linked to this track.";
      const coverage = course.coverageMap || { outcomes:[], keyTerms:[], checkpoints:[], gaps:{ lessons:[], requiredOutcomes:[] } };
      const lessonIndexById = new Map(lessons.map((lesson, index) => [lesson.id, index]));
      const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
      const openLessonButton = (lessonId, label) => {
        const lessonIndex = lessonIndexById.get(lessonId);
        return lessonIndex === undefined ? this.escapeHtml(label) : `<button type="button" class="btn-cc" data-review-action="coverage-open-lesson" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${lessonIndex}">${this.escapeHtml(label)}</button>`;
      };
      const checkpointById = new Map(coverage.checkpoints.map((checkpoint) => [checkpoint.id, checkpoint]));
      const requirementRows = coverage.outcomes.map((outcome) => {
        const checkpoint = outcome.checkpointId ? checkpointById.get(outcome.checkpointId) : null;
        return `<article class="coverage-requirement-row"><div><strong>${this.escapeHtml(outcome.outcome)}</strong><small>${this.escapeHtml(outcome.level)} · ${this.escapeHtml(outcome.status)}</small></div><div class="coverage-requirement-links">${openLessonButton(outcome.lessonId, "Open lesson")}<span>${outcome.practiceTaskIds.length} coding practice check${outcome.practiceTaskIds.length === 1 ? "" : "s"}</span>${checkpoint ? openLessonButton(checkpoint.id, `Checkpoint ${coverage.checkpoints.indexOf(checkpoint) + 1}`) : "<span>Mapped to final capstone</span>"}${outcome.capstoneLessonId ? openLessonButton(outcome.capstoneLessonId, "Final capstone") : ""}</div></article>`;
      }).join("");
      const termRows = coverage.keyTerms.map((term) => {
        const lessonButtons = term.lessonIds.slice(0, 3).map((lessonId) => openLessonButton(lessonId, "Lesson")).join("");
        const aliases = Array.isArray(term.aliases) && term.aliases.length ? ` · Also called: ${term.aliases.map((alias) => this.escapeHtml(alias)).join(", ")}` : "";
        return `<article class="coverage-term-row"><div><strong>${this.escapeHtml(term.term)}</strong><small>${this.escapeHtml(term.definition || "Language-specific term")}${aliases}</small></div><span>${this.escapeHtml(term.level || "Intermediate")} · ${term.lessonIds.length} linked lesson${term.lessonIds.length === 1 ? "" : "s"} · ${term.practiceTaskIds.length} practice checks</span><div>${lessonButtons}</div></article>`;
      }).join("");
      const checkpointRows = coverage.checkpoints.map((checkpoint, index) => `<article class="coverage-checkpoint-row"><strong>${this.escapeHtml(checkpoint.title)}</strong><span>Outcomes ${checkpoint.outcomeIds.length} · practice checks ${checkpoint.practiceTaskIds.length}</span>${openLessonButton(checkpoint.id, `Open checkpoint ${index + 1}`)}<span>Final: ${this.escapeHtml(coverage.capstone?.title || "Not mapped")}</span></article>`).join("");
      const contentGaps = [
        ...(coverage.gaps.lessons || []).map((gap) => `${gap.reason}: ${gap.title}`),
        ...(coverage.gaps.requiredOutcomes || []).map((gap) => `Required outcome not mapped: ${gap}`),
        ...(coverage.gaps.missingCapstone ? ["No final capstone mapped"] : [])
      ];
      const depthReview = coverage.depthReview || { requiredLessonCount:0, reviewedLessonCount:0, remainingLessonCount:0, reviewedLessons:[], remainingLessonIds:[], exampleReviewedCount:0, runtimeExecutedExampleCount:0, walkthroughReviewedExampleCount:0, exampleReviewFollowupIds:[] };
      const reviewedDepthRows = (depthReview.reviewedLessons || []).map((entry) => `<li>${openLessonButton(entry.id, entry.title)} <small>${this.escapeHtml(entry.batch || "Review batch")}</small></li>`).join("");
      const remainingDepthRows = (depthReview.remainingLessonIds || []).map((lessonId) => {
        const lesson = lessonById.get(lessonId);
        return `<li>${openLessonButton(lessonId, lesson?.title || lessonId)}</li>`;
      }).join("");
      const exampleReviewStatus = `Language-example review: ${depthReview.exampleReviewedCount || 0}/${depthReview.reviewedLessonCount || 0} reviewed; ${depthReview.runtimeExecutedExampleCount || 0} executed by a reviewer in an external runtime (not this app's runner); ${depthReview.walkthroughReviewedExampleCount || 0} walkthrough-reviewed; ${(depthReview.exampleReviewFollowupIds || []).length} need reviewer follow-up.`;
      const depthReviewMarkup = `<details class="coverage-detail coverage-depth-review"><summary>Teaching-depth review (${depthReview.reviewedLessonCount || 0}/${depthReview.requiredLessonCount || 0}; ${depthReview.remainingLessonCount || 0} remaining)</summary><p>This is a staged teaching-quality review. Language-example review and runtime execution are tracked separately.</p><p><strong>${this.escapeHtml(exampleReviewStatus)}</strong></p><section><h4>Deep-reviewed lessons</h4><ul class="coverage-depth-list">${reviewedDepthRows || '<li>No lessons have completed the depth review yet.</li>'}</ul></section><section><h4>Lessons still needing the depth review</h4><ul class="coverage-depth-list">${remainingDepthRows || '<li>All required instructional lessons have a depth-review record.</li>'}</ul></section></details>`;
      const mapMarkup = `<details class="coverage-detail coverage-requirement-map"><summary>Required outcome, term, practice, checkpoint, and capstone map (${coverage.outcomes.length} outcomes · ${coverage.keyTerms.length} terms · ${coverage.checkpoints.length} project checkpoints)</summary><section><h4>Required outcomes</h4>${requirementRows || '<p class="coverage-gap">No outcome-to-lesson map is recorded.</p>'}</section><section><h4>Key terms and lesson links</h4>${termRows || '<p class="coverage-gap">No language-specific glossary terms link to lessons.</p>'}</section><section><h4>Project progression</h4>${checkpointRows || '<p class="coverage-gap">No progressive project checkpoints are mapped.</p>'}<p><strong>Final capstone:</strong> ${coverage.capstone ? openLessonButton(coverage.capstone.lessonId, coverage.capstone.title) : "Missing"}</p></section>${contentGaps.length ? `<section class="coverage-gap-list"><h4>Remaining curriculum gaps</h4><ul>${contentGaps.map((gap) => `<li>${this.escapeHtml(gap)}</li>`).join("")}</ul></section>` : '<p class="coverage-map-complete">All required curriculum outcomes, lesson practices, checkpoints, glossary links, and a final capstone are mapped.</p>'}</details>`;

      const lessonRows = lessons.map((lesson, lessonIndex) => {
        const lessonTopics = Array.isArray(lesson.learningTopics) ? lesson.learningTopics : [];
        const evidence = lesson.assessmentOnly || lesson.knowledgeTopic ? null : this.getLessonCodingEvidence(lesson, savedEvidence);
        const taskCount = lesson.tasks?.length || 0;
        const runtimeCount = evidence?.testCount || 0;
        const evidenceLabel = lesson.foundationsTopic
          ? "Concept recall check; exercise can be done on paper"
          : lesson.knowledgeTopic && !taskCount
          ? "Recall check; optional language scratchpad has no coding grade"
          : lesson.assessmentOnly
          ? "Knowledge review; no coding checks configured"
          : taskCount
            ? `${evidence?.passedTaskCount || 0}/${taskCount} guided checks passed${evidence?.stale ? " | saved code needs recheck" : ""}`
            : "No guided code checks configured";
        const runtimeLabel = runtimeCount
          ? `${runtimeCount} runtime cases | ${this.escapeHtml(evidence.testedLabel)}`
          : "No runtime cases configured";
        const topicMarkup = lessonTopics.length
          ? `<ul>${lessonTopics.map((topic) => `<li>${this.escapeHtml(topic)}</li>`).join("")}</ul>`
          : lesson.assessmentOnly || (lesson.knowledgeTopic && !taskCount)
            ? `<p class="coverage-no-outcomes">Assessment lesson; outcomes are in its questions.</p>`
            : taskCount
              ? `<p class="coverage-no-outcomes">Lesson outcomes are expressed through the guided task requirements.</p>`
              : `<p class="coverage-no-outcomes">No named learning outcome or guided code check is recorded; review this lesson mapping.</p>`;
        return `<article class="coverage-lesson">
          <div class="coverage-lesson-main"><span>${this.escapeHtml(lesson.unitTitle)}</span><h5>${this.escapeHtml(lesson.title)}</h5>${topicMarkup}</div>
          <div class="coverage-lesson-evidence"><strong>${lessonTopics.length} outcome${lessonTopics.length === 1 ? "" : "s"} | ${taskCount} guided check${taskCount === 1 ? "" : "s"}</strong><span>${this.escapeHtml(evidenceLabel)}</span><span>${runtimeLabel}</span><button type="button" class="btn-cc" data-review-action="coverage-open-lesson" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${lessonIndex}">Open lesson</button></div>
        </article>`;
      }).join("");

      const skillRows = skills.map(({ skill, evidence }) => {
        const mapping = evidence.lesson
          ? `${this.escapeHtml(evidence.lesson.title)} | ${evidence.taskCount} guided checks${evidence.hasRuntimeChecks ? ` | ${evidence.testCount} runtime cases` : " | no runtime cases"}`
          : "No matching coding exercise is mapped yet.";
        return `<article class="coverage-skill"><div><strong>${this.escapeHtml(skill.skillName)}</strong><span>${mapping}</span></div>${evidence.lesson ? `<button type="button" class="btn-cc" data-review-action="coverage-open-skill" data-question-id="${this.escapeHtml(skill.questions[0]?.id || "")}">${this.escapeHtml(evidence.implementation)} | Open exercise</button><span class="coverage-skill-runtime">${this.escapeHtml(evidence.tested)}</span>` : "<span class=\"coverage-gap\">Mapping gap</span>"}</article>`;
      }).join("");
      const detailsOpen = courses.length === 1 ? "open" : "";
      return `<details class="coverage-course" ${detailsOpen}>
        <summary><strong>${this.escapeHtml(course.icon || "")} ${this.escapeHtml(course.name)}</strong><span>${outcomes} outcomes | ${lessonsWithOutcomes.length} lessons | ${mappedSkills}/${skills.length} Practice skills mapped | Capstone: ${projectState}</span></summary>
        <div class="coverage-course-body">
          ${depthReviewMarkup}
          ${mapMarkup}
          <div class="coverage-metrics"><div><span>Named outcomes</span><strong>${outcomes}</strong><small>Recorded on ${lessonsWithOutcomes.length} lessons</small></div><div><span>Outcomes with guided checks</span><strong>${mappedOutcomes}/${outcomes}</strong><small>Checks are attached at lesson level</small></div><div><span>Practice skills mapped</span><strong>${mappedSkills}/${skills.length}</strong><small>Each link opens its matched exercise</small></div></div>
          <div class="coverage-audit-flags"><span>${reviewCandidates} non-review lesson${reviewCandidates === 1 ? "" : "s"} need a named-outcome/check mapping review</span><span>${outcomesWithoutChecks} named outcome${outcomesWithoutChecks === 1 ? "" : "s"} have no guided code check</span></div>
          <section class="coverage-detail"><h4>Practice skill to exercise links</h4><div class="coverage-skill-list">${skillRows || '<p class="review-dashboard-empty">No tagged Practice skills are available for this language.</p>'}</div></section>
          <details class="coverage-detail coverage-lessons"><summary>Documented outcomes and lesson checks (${lessons.length} lessons)</summary><div class="coverage-lesson-list">${lessonRows}</div></details>
          <section class="coverage-capstone"><div><span>Integrated project evidence</span><strong>${this.escapeHtml(project?.lesson.title || "No capstone mapped")}</strong><small>${projectChecks}</small></div>${project ? `<span class="coverage-capstone-status ${project.completed ? "complete" : project.evidence.stale ? "stale" : ""}">${projectState}</span><button type="button" class="btn-cc" data-review-action="coverage-open-project" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${project.lessonIndex}">Open capstone</button>` : ""}</section>
        </div>
      </details>`;
    }).join("");
    this.domReviewCoverageSummary.textContent = `${totals.outcomes} named outcomes across ${totals.lessonsWithOutcomes} lessons | ${totals.mappedOutcomes}/${totals.outcomes} outcomes sit in lessons with coding or recall checks | ${totals.mappedSkills}/${totals.skills} tagged Practice skills link to coding exercises | ${totals.reviewCandidates} lessons need mapping review | ${totals.outcomesWithoutChecks} outcomes have no lesson checks`;
    this.domReviewCoverageMap.innerHTML = cards || '<div class="review-dashboard-empty">No curriculum coverage data is available for this filter.</div>';
  }

  getPortfolioProjects() {
    return Object.values(this.courses).flatMap((course) => {
      const lessons = this.getFlattenedLessons(course);
      return lessons.flatMap((lesson, lessonIndex) => {
        if (lesson.badge !== "PORTFOLIO CAPSTONE") return [];
        const evidence = this.getLessonCodingEvidence(lesson);
        const coding = this.readLocalJSON("cc_coding_evidence", {})?.[lesson.id] || {};
        const passedTaskIds = evidence.current && Array.isArray(coding.passedTaskIds) ? coding.passedTaskIds : [];
        const sourceTasks = (lesson.tasks || []).filter((task) => !/-acceptance-\d+$/.test(task.id));
        const passedSourceTaskCount = sourceTasks.filter((task) => passedTaskIds.includes(task.id)).length;
        return [{
          course,
          lesson,
          lessonIndex,
          evidence,
          sourceTaskCount: sourceTasks.length,
          passedSourceTaskCount,
          completed: this.completedLessons.includes(lesson.id) && evidence.complete && this.isCapstoneReflectionComplete(lesson)
        }];
      });
    });
  }

  renderPortfolioBuilder() {
    if (!this.domPortfolioProjectList || !this.domPortfolioBuilderSummary) return;
    const projects = this.getPortfolioProjects();
    const readyProjects = projects.filter((project) => project.completed);
    if (!readyProjects.some((project) => project.lesson.id === this.portfolioSelectedProjectId)) {
      this.portfolioSelectedProjectId = null;
    }
    this.domPortfolioBuilderSummary.textContent = `${readyProjects.length} of ${projects.length} capstones ready for a portfolio entry. Complete every project task and runtime acceptance check to unlock export.`;
    this.domPortfolioProjectList.innerHTML = projects.map(({ course, lesson, lessonIndex, evidence, completed }) => `
      <article class="portfolio-project-card ${completed ? "ready" : "incomplete"}">
        <div class="portfolio-project-card-heading"><span>${this.escapeHtml(course.icon || "")}</span><div><small>${this.escapeHtml(course.name)}</small><h4>${this.escapeHtml(lesson.title)}</h4></div><strong>${completed ? "Ready" : evidence.stale ? "Recheck needed" : "In progress"}</strong></div>
        <p>${completed ? `${evidence.passedSourceTaskCount} project checks and ${evidence.testCount} runtime acceptance checks passed for the saved code.` : "Finish and verify this capstone in the course workspace before exporting it."}</p>
        <div class="portfolio-project-actions">
          ${completed ? `<button type="button" class="btn-cc primary" data-portfolio-action="select" data-project-id="${this.escapeHtml(lesson.id)}">${this.portfolioSelectedProjectId === lesson.id ? "Entry selected" : "Build entry"}</button>` : ""}
          <button type="button" class="btn-cc" data-portfolio-action="open" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${lessonIndex}">${completed ? "Review project" : "Open capstone"}</button>
        </div>
      </article>`).join("");

    if (!this.domPortfolioEntryEditor) return;
    const selected = readyProjects.find((project) => project.lesson.id === this.portfolioSelectedProjectId);
    if (!selected) {
      this.domPortfolioEntryEditor.hidden = true;
      return;
    }

    const { course, lesson, evidence } = selected;
    const entryMap = this.readLocalJSON("cc_portfolio_entries", {});
    const savedEntries = entryMap && typeof entryMap === "object" && !Array.isArray(entryMap) ? entryMap : {};
    const savedEntry = savedEntries[lesson.id] && typeof savedEntries[lesson.id] === "object" && !Array.isArray(savedEntries[lesson.id]) ? savedEntries[lesson.id] : {};
    const reflection = this.readLocalJSON(`cc_capstone_reflection_${lesson.id}`, {});
    const scoreFields = [
      ["score_correctness", "Correctness and boundaries"],
      ["score_tests", "Tests and diagnosis"],
      ["score_reliability", "Reliability and security"],
      ["score_delivery", "Delivery and communication"]
    ];
    const validRubricScore = (value) => (typeof value === "number" || (typeof value === "string" && /^[0-3]$/.test(value))) && Number.isInteger(Number(value)) && Number(value) >= 0 && Number(value) <= 3;
    const numericScores = scoreFields.map(([key]) => reflection?.[key])
      .filter(validRubricScore)
      .map(Number);
    const rubricScore = numericScores.length === scoreFields.length ? `${numericScores.reduce((sum, value) => sum + value, 0)} / 12` : `${numericScores.length} of 4 dimensions scored`;
    const evidenceRecord = this.readLocalJSON("cc_coding_evidence", {})?.[lesson.id] || {};
    const tests = Array.isArray(lesson.behavioralTests) ? lesson.behavioralTests : [];
    const runtimeAt = evidenceRecord.tested?.at ? new Date(evidenceRecord.tested.at).toLocaleString() : "date not recorded";
    const reflectionItems = [
      ["decision", "Design decision"],
      ["failure", "Boundary or failure evidence"],
      ["next", "Next improvement"]
    ].filter(([key]) => typeof reflection?.[key] === "string" && reflection[key].trim());
    this.domPortfolioEntryTitle.textContent = lesson.title;
    this.domPortfolioEntryLanguage.textContent = `${course.icon || ""} ${course.name}`;
    this.domPortfolioEntryAuthor.value = String(savedEntry.author || "");
    this.domPortfolioEntryOverview.value = String(savedEntry.overview || "");
    this.domPortfolioEntryEvidence.innerHTML = `
      <h5>Saved learning evidence</h5>
      <ul>
        <li>${evidence.passedSourceTaskCount} / ${evidence.sourceTaskCount} project source checks passed for this code version.</li>
        <li>${evidenceRecord.tested?.passed ? `${evidenceRecord.tested.passedCases} / ${evidenceRecord.tested.totalCases} runtime acceptance checks passed` : `${tests.length} runtime checks are required`}; ${this.escapeHtml(runtimeAt)}.</li>
        <li>Self-review: ${this.escapeHtml(rubricScore)}.</li>
      </ul>
      ${tests.length ? `<details><summary>Acceptance cases</summary><ul>${tests.map((test) => `<li>${this.escapeHtml(test.name || "Acceptance check")}</li>`).join("")}</ul></details>` : ""}
      ${reflectionItems.length ? `<details><summary>Saved design reflections</summary>${reflectionItems.map(([key, label]) => `<p><strong>${label}:</strong> ${this.escapeHtml(reflection[key])}</p>`).join("")}</details>` : '<p class="portfolio-evidence-note">Add decision, failure, and next-step notes in the capstone self-review to make this entry richer.</p>'}
      <p class="portfolio-evidence-note">The report labels this as course-runner evidence. It does not claim peer review, deployment, or external certification.</p>`;
    this.domPortfolioEntryEditor.hidden = false;
    if (this.domPortfolioEntryStatus && !this.domPortfolioEntryStatus.textContent.startsWith("Saved")) {
      this.domPortfolioEntryStatus.textContent = "Your entry saves automatically in this browser.";
    }
  }

  handlePortfolioProjectClick(event) {
    const button = event.target.closest("[data-portfolio-action]");
    if (!button) return;
    if (button.dataset.portfolioAction === "open") {
      this.closeModals();
      this.loadCourse(button.dataset.courseId, Number(button.dataset.lessonIndex));
      return;
    }
    const project = this.getPortfolioProjects().find((item) => item.lesson.id === button.dataset.projectId && item.completed);
    if (!project) return;
    this.portfolioSelectedProjectId = project.lesson.id;
    this.renderPortfolioBuilder();
    this.domPortfolioEntryEditor?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  handlePortfolioEntryInput(event) {
    const control = event.target.closest("[data-portfolio-field]");
    if (!control || !this.portfolioSelectedProjectId) return;
    const entries = this.readLocalJSON("cc_portfolio_entries", {});
    const saved = entries && typeof entries === "object" && !Array.isArray(entries) ? entries : {};
    const previous = saved[this.portfolioSelectedProjectId] && typeof saved[this.portfolioSelectedProjectId] === "object" && !Array.isArray(saved[this.portfolioSelectedProjectId])
      ? saved[this.portfolioSelectedProjectId]
      : {};
    saved[this.portfolioSelectedProjectId] = { ...previous, [control.dataset.portfolioField]: control.value, updatedAt: new Date().toISOString() };
    const didSave = this.progressStorage.setItem("cc_portfolio_entries", JSON.stringify(saved));
    if (this.domPortfolioEntryStatus) this.domPortfolioEntryStatus.textContent = didSave
      ? "Saved on this device."
      : "Could not save this entry. Your text is still visible in this session.";
  }

  getPortfolioArtifact() {
    const project = this.getPortfolioProjects().find((item) => item.lesson.id === this.portfolioSelectedProjectId && item.completed);
    if (!project) throw new Error("Choose a completed capstone before exporting a portfolio entry.");
    const entries = this.readLocalJSON("cc_portfolio_entries", {});
    const saved = entries && typeof entries === "object" && !Array.isArray(entries) ? entries[project.lesson.id] || {} : {};
    const reflection = this.readLocalJSON(`cc_capstone_reflection_${project.lesson.id}`, {});
    const coding = this.readLocalJSON("cc_coding_evidence", {})?.[project.lesson.id] || {};
    const code = this.getLessonEditorCode(project.lesson);
    return { ...project, author: String(saved.author || "").trim(), overview: String(saved.overview || "").trim(), reflection, coding, code, generatedAt: new Date().toISOString() };
  }

  makePortfolioMarkdown(artifact) {
    const { course, lesson, author, overview, reflection, evidence, coding, code, generatedAt } = artifact;
    const dimensions = [
      ["score_correctness", "Correctness and boundaries"],
      ["score_tests", "Tests and diagnosis"],
      ["score_reliability", "Reliability and security"],
      ["score_delivery", "Delivery and communication"]
    ];
    const fenceLength = Math.max(3, ...((code.match(/`+/g) || []).map((fence) => fence.length + 1)));
    const fence = "`".repeat(fenceLength);
    const tests = (lesson.behavioralTests || []).map((test) => `- Passed: ${test.name || "Acceptance check"}`).join("\n") || "- No runtime acceptance cases are configured for this project.";
    const reflectionText = [["decision", "Design decision"], ["failure", "Boundary or failure evidence"], ["next", "Next improvement"]]
      .map(([key, label]) => typeof reflection?.[key] === "string" && reflection[key].trim() ? `### ${label}\n\n${reflection[key].trim()}` : "")
      .filter(Boolean).join("\n\n");
    const validRubricScore = (value) => (typeof value === "number" || (typeof value === "string" && /^[0-3]$/.test(value))) && Number.isInteger(Number(value)) && Number(value) >= 0 && Number(value) <= 3;
    const scores = dimensions.map(([key, label]) => {
      const value = reflection?.[key];
      const rating = validRubricScore(value) ? `${Number(value)} / 3` : "Not scored";
      return `- ${label}: ${rating}`;
    }).join("\n");
    const verifiedAt = coding.tested?.at ? new Date(coding.tested.at).toLocaleString() : "not recorded";
    return `# ${lesson.title}\n\n${author ? `**Author:** ${author}  \n` : ""}**Language:** ${course.name}  \n**Source file:** \`${lesson.filename || "main"}\`  \n**Exported:** ${new Date(generatedAt).toLocaleString()}\n\n## Project summary\n\n${overview || "Add a project summary in the portfolio builder before sharing this entry."}\n\n## Course verification\n\n- Project source checks: ${artifact.passedSourceTaskCount} / ${artifact.sourceTaskCount} passed for the exported code version.\n- Runtime acceptance checks: ${coding.tested?.passed ? `${coding.tested.passedCases} / ${coding.tested.totalCases} passed` : "not currently passing"}.\n- Runtime evidence date: ${verifiedAt}.\n\n${tests}\n\n## Self-review\n\n${scores}\n\n${reflectionText ? `## Design reflections\n\n${reflectionText}\n\n` : ""}## Source code\n\n${fence}${lesson.filename?.split(".").pop() || "text"}\n${code}\n${fence}\n\n## Evidence limits\n\nThese results came from the course's local checks for the saved code version. They do not represent independent peer review, deployment, or an external certification.\n`;
  }

  exportPortfolioEntry(format) {
    if (!this.domPortfolioEntryStatus) return;
    try {
      const artifact = this.getPortfolioArtifact();
      const report = this.makePortfolioMarkdown(artifact);
      const safeProjectName = `${artifact.course.id}-${artifact.lesson.id}`.replace(/[^a-z0-9_-]+/gi, "-").toLowerCase();
      if (format === "markdown") {
        this.downloadBlob(new Blob([report], { type: "text/markdown;charset=utf-8" }), `portfolio-${safeProjectName}.md`);
        this.domPortfolioEntryStatus.textContent = "Downloaded Markdown report with the saved code and evidence.";
        return;
      }
      const fileName = String(artifact.lesson.filename || "project-source.txt").split(/[\\/]/).pop().replace(/[^a-z0-9_.-]+/gi, "_");
      const evidence = {
        generatedAt: artifact.generatedAt,
        projectId: artifact.lesson.id,
        course: artifact.course.name,
        codeFingerprint: this.getCodeFingerprint(artifact.code),
        projectSourceChecks: { passed: artifact.passedSourceTaskCount, total: artifact.sourceTaskCount },
        runtimeChecks: {
          passed: artifact.coding.tested?.passed === true,
          passedCases: artifact.coding.tested?.passedCases || 0,
          totalCases: artifact.coding.tested?.totalCases || artifact.evidence.testCount,
          checkedAt: artifact.coding.tested?.at || null,
          cases: (artifact.lesson.behavioralTests || []).map((test) => test.name || "Acceptance check")
        },
        selfReview: artifact.reflection,
        evidenceScope: "Local course checks for the saved source version; not peer review, deployment, or certification."
      };
      const zip = this.createPortfolioZip([
        { name: "README.md", text: report },
        { name: `src/${fileName}`, text: artifact.code },
        { name: "portfolio-evidence.json", text: JSON.stringify(evidence, null, 2) }
      ]);
      this.downloadBlob(zip, `portfolio-${safeProjectName}.zip`);
      this.domPortfolioEntryStatus.textContent = "Downloaded project bundle with README, source file, and verification evidence.";
    } catch (error) {
      this.domPortfolioEntryStatus.textContent = error.message || "Could not create this portfolio export.";
    }
  }

  downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  createPortfolioZip(files) {
    const encoder = new TextEncoder();
    const crcTable = new Uint32Array(256);
    for (let index = 0; index < 256; index += 1) {
      let value = index;
      for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
      crcTable[index] = value >>> 0;
    }
    const crc32 = (bytes) => {
      let value = 0xffffffff;
      for (const byte of bytes) value = crcTable[(value ^ byte) & 0xff] ^ (value >>> 8);
      return (value ^ 0xffffffff) >>> 0;
    };
    const date = new Date();
    const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
    const dosDate = ((Math.max(1980, date.getFullYear()) - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    for (const file of files) {
      const name = encoder.encode(file.name);
      const data = encoder.encode(file.text);
      const checksum = crc32(data);
      const local = new Uint8Array(30 + name.length + data.length);
      const localView = new DataView(local.buffer);
      localView.setUint32(0, 0x04034b50, true);
      localView.setUint16(4, 20, true);
      localView.setUint16(6, 0x0800, true);
      localView.setUint16(8, 0, true);
      localView.setUint16(10, dosTime, true);
      localView.setUint16(12, dosDate, true);
      localView.setUint32(14, checksum, true);
      localView.setUint32(18, data.length, true);
      localView.setUint32(22, data.length, true);
      localView.setUint16(26, name.length, true);
      localView.setUint16(28, 0, true);
      local.set(name, 30);
      local.set(data, 30 + name.length);
      localParts.push(local);

      const central = new Uint8Array(46 + name.length);
      const centralView = new DataView(central.buffer);
      centralView.setUint32(0, 0x02014b50, true);
      centralView.setUint16(4, 20, true);
      centralView.setUint16(6, 20, true);
      centralView.setUint16(8, 0x0800, true);
      centralView.setUint16(10, 0, true);
      centralView.setUint16(12, dosTime, true);
      centralView.setUint16(14, dosDate, true);
      centralView.setUint32(16, checksum, true);
      centralView.setUint32(20, data.length, true);
      centralView.setUint32(24, data.length, true);
      centralView.setUint16(28, name.length, true);
      centralView.setUint16(30, 0, true);
      centralView.setUint16(32, 0, true);
      centralView.setUint16(34, 0, true);
      centralView.setUint16(36, 0, true);
      centralView.setUint32(38, 0, true);
      centralView.setUint32(42, offset, true);
      central.set(name, 46);
      centralParts.push(central);
      offset += local.length;
    }
    const centralSize = centralParts.reduce((size, part) => size + part.length, 0);
    const end = new Uint8Array(22);
    const endView = new DataView(end.buffer);
    endView.setUint32(0, 0x06054b50, true);
    endView.setUint16(4, 0, true);
    endView.setUint16(6, 0, true);
    endView.setUint16(8, files.length, true);
    endView.setUint16(10, files.length, true);
    endView.setUint32(12, centralSize, true);
    endView.setUint32(16, offset, true);
    endView.setUint16(20, 0, true);
    return new Blob([...localParts, ...centralParts, end], { type: "application/zip" });
  }

  getLessonLearningOutcomes(lesson) {
    const topics = Array.isArray(lesson.learningTopics) ? lesson.learningTopics : [];
    const taskOutcomes = Array.isArray(lesson.tasks) ? lesson.tasks.map((task) => task.text).filter(Boolean) : [];
    const outcomes = [...topics, ...taskOutcomes].map((item) => String(item).trim()).filter(Boolean);
    return [...new Set(outcomes)].slice(0, 5);
  }

  getCoursePathRecommendation(course, lessons, statuses) {
    const dueQuestion = this.getDueReviewQuestions(this.getSpacedReviews(), course.id)[0];
    if (dueQuestion) {
      const mapped = this.getReviewLesson(dueQuestion);
      return {
        type: "practice",
        question: dueQuestion,
        lesson: mapped.lesson,
        lessonIndex: mapped.lesson ? mapped.lessonIndex : -1,
        reason: `A spaced-recall review for ${dueQuestion.skillName || dueQuestion.topic} is due.`
      };
    }

    const diagnosticResults = this.readLocalJSON("cc_diagnostic_results", {});
    const saved = diagnosticResults && typeof diagnosticResults === "object" && !Array.isArray(diagnosticResults) ? diagnosticResults[course.id] : null;
    const assessmentAt = Date.parse(saved?.assessedAt);
    const reviews = this.getSpacedReviews();
    const levelOrder = { Beginner: 0, Intermediate: 1, Advanced: 2, Mastery: 3 };
    const missedQuestions = (saved?.answers || [])
      .filter((answer) => answer && answer.correct === false)
      .map((answer) => SOCRATIC_PRACTICE.find((question) => question.id === answer.questionId))
      .filter(Boolean)
      .filter((question) => {
        const reviewedAt = Date.parse(reviews[this.getQuestionSkillId(question)]?.lastReviewedAt);
        return !Number.isFinite(assessmentAt) || !Number.isFinite(reviewedAt) || reviewedAt < assessmentAt;
      })
      .sort((left, right) => (levelOrder[left.level] ?? 0) - (levelOrder[right.level] ?? 0));

    for (const question of missedQuestions) {
      const mapped = this.getReviewLesson(question);
      if (!mapped.lesson) continue;
      const firstUnfinishedPrerequisite = statuses.findIndex((status, index) => index < mapped.lessonIndex && status !== "complete");
      const lessonIndex = firstUnfinishedPrerequisite >= 0 ? firstUnfinishedPrerequisite : mapped.lessonIndex;
      const lesson = lessons[lessonIndex];
      if (firstUnfinishedPrerequisite < 0 && statuses[lessonIndex] === "complete") {
        return {
          type: "practice",
          question,
          lesson: mapped.lesson,
          lessonIndex: mapped.lessonIndex,
          reason: `Your last diagnostic flagged ${question.skillName || question.topic}; try a fresh recall prompt for this skill.`
        };
      }
      return {
        type: "lesson",
        lesson,
        lessonIndex,
        reason: firstUnfinishedPrerequisite >= 0
          ? `Your diagnostic flagged ${question.skillName || question.topic}. This earlier course step builds the preparation for that topic.`
          : `Your last diagnostic flagged ${question.skillName || question.topic}; revisit it before moving on.`
      };
    }

    const nextIndex = statuses.findIndex((status) => status !== "complete");
    if (nextIndex < 0) return null;
    return {
      type: "lesson",
      lesson: lessons[nextIndex],
      lessonIndex: nextIndex,
      reason: nextIndex === 0
        ? "Start with this track's first lesson, then follow the course sequence."
        : "Continue with the earliest lesson whose course checks are not complete."
    };
  }

  renderLearningPath(language = this.domReviewLanguageFilter?.value || "all") {
    if (!this.domReviewLearningPath) return;
    const courses = language === "all" ? Object.values(this.courses) : [this.courses[language]].filter(Boolean);
    this.domReviewLearningPath.classList.toggle("single-track", courses.length === 1);
    const cards = courses.map((course) => {
      const allLessons = this.getFlattenedLessons(course);
      const lessons = allLessons.filter((lesson) => !lesson.supplemental);
      const savedEvidence = this.readLocalJSON("cc_coding_evidence", {});
      const statuses = lessons.map((lesson) => this.getCourseLessonMapStatus(lesson, savedEvidence));
      const trackProgress = this.getTrackProgress(course);
      const completed = trackProgress.complete;
      const percentage = trackProgress.percentage;
      const recommendation = this.getCoursePathRecommendation(course, lessons, statuses);
      const unitProgress = new Map();
      lessons.forEach((lesson, index) => {
        if (!unitProgress.has(lesson.unitTitle)) unitProgress.set(lesson.unitTitle, { total: 0, complete: 0 });
        const unit = unitProgress.get(lesson.unitTitle);
        unit.total += 1;
        if (statuses[index] === "complete") unit.complete += 1;
      });
      const unitsMarkup = [...unitProgress.entries()].map(([title, progress]) => {
        const unitPercentage = Math.round((progress.complete / Math.max(1, progress.total)) * 100);
        return `<div class="learning-path-unit"><span>${this.escapeHtml(title)}</span><strong>${progress.complete}/${progress.total}</strong><div class="review-language-bar" role="progressbar" aria-label="${this.escapeHtml(title)} progress" aria-valuemin="0" aria-valuemax="${progress.total}" aria-valuenow="${progress.complete}"><span style="width:${unitPercentage}%"></span></div></div>`;
      }).join("");

      let recommendationMarkup;
      if (!recommendation) {
        const gap = trackProgress.remaining.find((item) => item.kind === "content-gap");
        recommendationMarkup = trackProgress.completeTrack
          ? `<div class="learning-path-next learning-path-finished"><span>Track complete</span><h4>All required course work is complete</h4><p>All lessons, language coding practice, project checkpoints, runtime or external checks, and final capstone review requirements are complete. This records course work, not a guarantee of professional mastery.</p><button type="button" class="btn-cc" data-review-action="practice">Open Practice</button></div>`
          : `<div class="learning-path-next"><span>${gap ? "Curriculum gap" : "Requirements remain"}</span><h4>${this.escapeHtml(gap?.label || trackProgress.remaining[0]?.label || "Course requirements remain")}</h4><p>${gap ? "The coverage map found a missing required lesson or topic. Review the gap before calling this track complete." : "Open the coverage map to locate unfinished practice, checkpoint, runtime, or capstone requirements."}</p><button type="button" class="btn-cc primary" data-review-action="coverage-open-course" data-course-id="${this.escapeHtml(course.id)}">Open coverage map</button></div>`;
      } else {
        const lesson = recommendation.lesson;
        const outcomes = lesson ? this.getLessonLearningOutcomes(lesson) : [];
        const prerequisite = recommendation.lessonIndex > 0 ? lessons[recommendation.lessonIndex - 1] : null;
        const prerequisiteStatus = prerequisite ? this.getCourseLessonMapStatus(prerequisite, savedEvidence) : "complete";
        const outcomeMarkup = outcomes.length ? `<ul>${outcomes.map((outcome) => `<li>${this.escapeHtml(outcome)}</li>`).join("")}</ul>` : "";
        const prerequisiteMarkup = prerequisite
          ? `<p class="learning-path-prerequisite"><strong>Recommended lead-in:</strong> ${this.escapeHtml(prerequisite.title)} · ${prerequisiteStatus === "complete" ? "complete" : "not complete yet"}</p>`
          : `<p class="learning-path-prerequisite"><strong>Recommended lead-in:</strong> none; this is the first lesson in the course.</p>`;
        const actionButton = recommendation.type === "practice"
          ? `<button type="button" class="btn-cc primary" data-review-action="path-practice" data-question-id="${this.escapeHtml(recommendation.question.id)}">Review this skill</button>${lesson ? `<button type="button" class="btn-cc" data-review-action="path-lesson" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${allLessons.findIndex((item) => item.id === lesson.id)}">Open related lesson</button>` : ""}`
          : `<button type="button" class="btn-cc primary" data-review-action="path-lesson" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${allLessons.findIndex((item) => item.id === lesson?.id)}">Continue this track</button>`;
        recommendationMarkup = `<div class="learning-path-next"><span>Recommended next</span><h4>${this.escapeHtml(lesson?.title || recommendation.question?.skillName || "Review your course")}</h4><p>${this.escapeHtml(recommendation.reason)}</p>${prerequisiteMarkup}${outcomeMarkup ? `<div class="learning-path-outcomes"><strong>Skills and outcomes</strong>${outcomeMarkup}</div>` : ""}<div class="review-due-actions">${actionButton}</div></div>`;
      }

      return `<article class="learning-path-course">
        <div class="learning-path-course-heading"><div><span>${this.escapeHtml(course.icon || "")}</span><h4>${this.escapeHtml(course.name)}</h4></div><strong>${completed}/${trackProgress.total} requirements · ${percentage}%</strong></div>
        <div class="review-language-bar" role="progressbar" aria-label="${this.escapeHtml(course.name)} required curriculum progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percentage}"><span style="width:${percentage}%"></span></div>
        <div class="learning-path-units">${unitsMarkup}</div>
        ${recommendationMarkup}
      </article>`;
    }).join("");
    this.domReviewLearningPath.innerHTML = cards || '<div class="review-dashboard-empty">No learning paths match this language filter.</div>';
  }

  getCourseLessonMapStatus(lesson, savedEvidence) {
    if ((lesson.assessmentOnly || lesson.knowledgeTopic) && !lesson.tasks?.length) return this.completedLessons.includes(lesson.id) ? "complete" : "not-started";
    const evidence = this.getLessonCodingEvidence(lesson, savedEvidence);
    if (evidence.complete && this.completedLessons.includes(lesson.id) && (!lesson.projectFinal || this.isCapstoneReflectionComplete(lesson))) return "complete";
    if (evidence.stale) return "stale";
    if (evidence.attempted || this.progressStorage.getItem(`cc_code_${lesson.id}`) !== null) return "in-progress";
    if (this.completedLessons.includes(lesson.id)) return "stale";
    return "not-started";
  }

  renderCourseMap(language = this.domReviewLanguageFilter?.value || "all") {
    if (!this.domReviewCourseMap) return;
    const courses = language === "all" ? Object.values(this.courses) : [this.courses[language]].filter(Boolean);
    const query = (this.domReviewCourseMapSearch?.value || "").trim().toLowerCase();
    const statusFilter = this.domReviewCourseMapStatus?.value || "all";
    const savedEvidence = this.readLocalJSON("cc_coding_evidence", {});
    const savedNotebook = this.readLocalJSON("cc_learning_notebook", {});
    const savedChallenges = this.readLocalJSON("cc_independent_evidence", {});
    let total = 0;
    let complete = 0;
    let started = 0;
    let shown = 0;
    let noted = 0;
    const courseMarkup = courses.map((course) => {
      const lessons = this.getFlattenedLessons(course);
      const lessonRows = lessons.map((lesson, lessonIndex) => {
        total += 1;
        const status = this.getCourseLessonMapStatus(lesson, savedEvidence);
        if (status === "complete") complete += 1;
        if (status === "in-progress" || status === "stale") started += 1;
        const searchable = `${course.name} ${lesson.unitTitle} ${lesson.title} ${(lesson.learningTopics || []).join(" ")}`.toLowerCase();
        if ((query && !searchable.includes(query)) || (statusFilter !== "all" && status !== statusFilter)) return "";
        shown += 1;
        const notebookEntry = this.getLessonNotebookEntry(lesson.id, savedNotebook);
        const hasNotebook = Boolean(
          (typeof notebookEntry.explanation === "string" && notebookEntry.explanation.trim()) ||
          (typeof notebookEntry.question === "string" && notebookEntry.question.trim()) ||
          (typeof notebookEntry.confidence === "string" && notebookEntry.confidence)
        );
        if (hasNotebook) noted += 1;
        const evidence = lesson.assessmentOnly || (lesson.knowledgeTopic && !lesson.tasks?.length) ? null : this.getLessonCodingEvidence(lesson, savedEvidence);
        const challengeEvidence = savedChallenges && typeof savedChallenges === "object" ? savedChallenges[lesson.id] || {} : {};
        const challengeDraft = this.progressStorage.getItem(`cc_challenge_draft_${lesson.id}`) || "";
        const challengeStdin = this.progressStorage.getItem(`cc_challenge_stdin_${lesson.id}`) ?? lesson.stdin ?? "";
        const challengePassed = Boolean(challengeEvidence.passed && challengeEvidence.codeFingerprint === this.independentChallengeFingerprint(challengeDraft, challengeStdin));
        const challengeLabel = lesson.foundationsTopic
          ? "Paper-based concept practice"
          : Number(challengeEvidence.attempts) > 0
          ? `Independent challenge: ${challengePassed ? "passed" : challengeEvidence.passed ? "recheck changed code" : `${challengeEvidence.attempts} attempt${challengeEvidence.attempts === 1 ? "" : "s"}`}`
          : "Independent challenge: not attempted";
        const statusLabel = status === "complete" ? (lesson.projectCheckpoint ? "Checkpoint passed" : lesson.capstone ? "Capstone requirements complete" : lesson.knowledgeTopic ? "Recall and coding practice passed" : lesson.assessmentOnly ? "Completed" : "Checks passed")
          : status === "stale" ? "Recheck needed"
            : status === "in-progress" ? (evidence?.stale ? "Code changed · recheck" : evidence?.testCount && evidence.passedTaskCount === evidence.taskCount && !evidence.tested ? "Runtime checks need work" : `${evidence?.passedTaskCount || 0} / ${evidence?.taskCount || lesson.tasks?.length || 0} task checks`)
              : "Not started";
        const className = status === "complete" ? "complete" : status === "stale" ? "stale" : status === "in-progress" ? "in-progress" : "not-started";
        const outcomes = this.getLessonLearningOutcomes(lesson);
        const prerequisite = lessonIndex > 0 ? lessons[lessonIndex - 1] : null;
        const prerequisiteStatus = prerequisite ? this.getCourseLessonMapStatus(prerequisite, savedEvidence) : "complete";
        const detailMarkup = `<details class="course-map-lesson-details"><summary>Skills and prerequisites</summary>${outcomes.length ? `<ul>${outcomes.map((outcome) => `<li>${this.escapeHtml(outcome)}</li>`).join("")}</ul>` : "<p>Review the lesson explanation and complete its listed tasks.</p>"}<p><strong>Recommended lead-in:</strong> ${prerequisite ? `${this.escapeHtml(prerequisite.title)} · ${prerequisiteStatus === "complete" ? "complete" : "not complete yet"}` : "Start here; there is no earlier lesson in this track."}</p></details>`;
        const challengeButton = !lesson.assessmentOnly && !lesson.knowledgeTopic && !lesson.capstone && lesson.tasks?.length
          ? `<button type="button" class="btn-cc" data-review-action="map-challenge" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${lessonIndex}">${Number(challengeEvidence.attempts) > 0 ? (challengePassed ? "Review challenge" : "Resume challenge") : "Try independently"}</button>`
          : "";
        return `<article class="course-map-lesson ${className}">
          <div><span>${this.escapeHtml(lesson.unitTitle)}</span><h5>${this.escapeHtml(lesson.title)}</h5><small>${evidence?.testCount ? `${evidence.testCount} runtime checks` : lesson.externalPractice ? "External verification · learner-reported" : lesson.foundationsTopic ? "1 recall check · paper exercise" : lesson.knowledgeTopic && lesson.tasks?.length ? `${lesson.tasks.length} coding checks + recall check` : lesson.knowledgeTopic ? "1 recall check · optional language scratchpad" : lesson.assessmentOnly ? "Knowledge review" : `${lesson.tasks?.length || 0} guided checks`} · ${hasNotebook ? "Reflection saved" : "No reflection yet"}</small><small>${this.escapeHtml(challengeLabel)}</small>${detailMarkup}</div>
          <strong>${this.escapeHtml(statusLabel)}</strong>
          <div class="course-map-actions">${challengeButton}<button type="button" class="btn-cc" data-review-action="map-lesson" data-course-id="${this.escapeHtml(course.id)}" data-lesson-index="${lessonIndex}">Open</button></div>
        </article>`;
      }).join("");
      if (!lessonRows) return "";
      const courseLessonCount = lessons.length;
      return `<details class="course-map-course" ${query || language !== "all" ? "open" : ""}><summary><strong>${this.escapeHtml(course.name)}</strong><span>${courseLessonCount} lessons</span></summary><div class="course-map-lessons">${lessonRows}</div></details>`;
    }).join("");
    if (this.domReviewCourseMapSummary) {
      this.domReviewCourseMapSummary.textContent = `${total} lessons across ${courses.length} language track${courses.length === 1 ? "" : "s"} · ${complete} completed · ${started} with coding work · ${noted} with saved reflections · ${shown} shown`;
    }
    this.domReviewCourseMap.innerHTML = courseMarkup || '<div class="review-dashboard-empty">No lessons match these filters.</div>';
  }

  handleReviewDashboardClick(event) {
    const button = event.target.closest("[data-review-action]");
    if (!button) return;
    const action = button.dataset.reviewAction;
    if (action === "map-lesson" || action === "coverage-open-lesson" || action === "coverage-open-project") {
      this.independentChallenge = null;
      this.closeModals();
      this.loadCourse(button.dataset.courseId, Number(button.dataset.lessonIndex));
      return;
    }
    if (action === "coverage-open-course") {
      if (this.domReviewLanguageFilter) this.domReviewLanguageFilter.value = button.dataset.courseId;
      this.renderCurriculumCoverage(button.dataset.courseId);
      this.domReviewCoverageMap?.scrollIntoView({ behavior:"smooth", block:"start" });
      return;
    }
    if (action === "map-challenge") {
      this.startIndependentChallenge(button.dataset.courseId, Number(button.dataset.lessonIndex));
      return;
    }
    if (action === "path-lesson") {
      this.independentChallenge = null;
      this.closeModals();
      this.loadCourse(button.dataset.courseId, Number(button.dataset.lessonIndex));
      return;
    }
    const question = SOCRATIC_PRACTICE.find((item) => item.id === button.dataset.questionId);
    if (action === "coverage-open-skill") {
      if (question) this.openSocraticLesson(question);
      return;
    }
    if (action === "path-practice") {
      if (question) this.startSpacedReview(question);
      return;
    }
    if (action === "practice") {
      this.closeModals();
      this.modalReturnFocus = button;
      this.openSocraticModal();
      return;
    }
    if (!question) return;
    if (action === "start") {
      this.startSpacedReview(question);
    } else if (action === "lesson" || action === "exercise") {
      this.openSocraticLesson(question);
    } else if (action === "snooze") {
      const reviews = this.getSpacedReviews();
      const skillId = this.getQuestionSkillId(question);
      if (reviews[skillId]) {
        reviews[skillId].dueAt = new Date(Date.now() + 86400000).toISOString();
        this.progressStorage.setItem("cc_spaced_reviews", JSON.stringify(reviews));
        this.renderReviewDashboard();
      }
    }
  }

  recordSpacedReview(question, correct, isReview) {
    const reviews = this.getSpacedReviews();
    const skillId = this.getQuestionSkillId(question);
    const previous = reviews[skillId] || {};
    const intervals = [1, 3, 7, 14, 30, 60, 90, 180, 365];
    let intervalDays = 0;
    let dueAt;
    if (correct) {
      if (isReview && previous.lastResult === "correct") {
        const currentIndex = Math.max(0, intervals.findIndex((days) => days >= Math.max(1, Number(previous.intervalDays) || 1)));
        intervalDays = intervals[Math.min(currentIndex + 1, intervals.length - 1)];
        dueAt = new Date(Date.now() + intervalDays * 86400000).toISOString();
      } else if (previous.lastResult === "correct" && previous.dueAt) {
        intervalDays = Number(previous.intervalDays) || 1;
        dueAt = previous.dueAt;
      } else {
        intervalDays = 1;
        dueAt = new Date(Date.now() + 86400000).toISOString();
      }
    } else {
      dueAt = new Date(Date.now() + 86400000).toISOString();
    }
    const now = Date.now();
    const variantsSeen = new Set(Array.isArray(previous.variantsSeen) ? previous.variantsSeen : []);
    variantsSeen.add(question.id);
    reviews[skillId] = {
      intervalDays,
      repetitions: correct ? Number(previous.repetitions || 0) + 1 : 0,
      correctStreak: correct ? Number(previous.correctStreak || 0) + 1 : 0,
      totalAttempts: Number(previous.totalAttempts || 0) + 1,
      correctAttempts: Number(previous.correctAttempts || 0) + (correct ? 1 : 0),
      lastResult: correct ? "correct" : "again",
      lastQuestionId: question.id,
      variantsSeen: [...variantsSeen],
      lastReviewedAt: new Date(now).toISOString(),
      dueAt
    };
    const saved = this.progressStorage.setItem("cc_spaced_reviews", JSON.stringify(reviews));
    this.updateReviewReminder();
    return Boolean(saved);
  }

  getSocraticSolved() {
    return this.readLocalJSON("cc_socratic_solved", {});
  }

  getSocraticNotes() {
    return this.readLocalJSON("cc_socratic_notes", {});
  }

  getSocraticAnswers() {
    return this.readLocalJSON("cc_socratic_answers", {});
  }

  saveSocraticAnswer(question, answerIndex, result = "in-progress", countAttempt = false) {
    const answers = this.getSocraticAnswers();
    const previous = answers[question.id] || {};
    answers[question.id] = {
      answer: answerIndex,
      result,
      attempts: (Number(previous.attempts) || 0) + (countAttempt ? 1 : 0),
      updatedAt: new Date().toISOString()
    };
    this.progressStorage.setItem("cc_socratic_answers", JSON.stringify(answers));
  }

  openSocraticModal() {
    this.populateSocraticLanguageFilter(this.currentCourseId);
    this.domSocraticLanguageFilter.value = this.currentCourseId;
    this.domModalSocratic.classList.add("active");
    this.domModalSocratic.setAttribute("aria-hidden", "false");
    this.resetSocraticQuestion();
    this.domSocraticLanguageFilter.focus();
  }

  populateSocraticLanguageFilter(selectedLanguage = this.currentCourseId) {
    this.domSocraticLanguageFilter.innerHTML = "";
    const allLanguages = document.createElement("option");
    allLanguages.value = "all";
    allLanguages.textContent = "All languages";
    this.domSocraticLanguageFilter.appendChild(allLanguages);
    Object.values(this.courses).forEach((course) => {
      const option = document.createElement("option");
      option.value = course.id;
      option.textContent = course.name;
      this.domSocraticLanguageFilter.appendChild(option);
    });
    this.domSocraticLanguageFilter.value = selectedLanguage;
  }

  startSpacedReview(question) {
    const returnFocus = document.activeElement;
    this.closeModals();
    this.modalReturnFocus = returnFocus;
    this.populateSocraticLanguageFilter(question.course);
    this.domSocraticLevelFilter.value = "all";
    this.domSocraticTypeFilter.value = "all";
    this.socraticCurrentId = question.id;
    this.socraticSelectedIndex = null;
    this.socraticHintLevel = 0;
    this.socraticReviewMode = true;
    this.socraticFreeResponseState = null;
    this.domModalSocratic.classList.add("active");
    this.domModalSocratic.setAttribute("aria-hidden", "false");
    this.renderSocraticPractice();
    this.domSocraticLanguageFilter.focus();
  }

  getFilteredSocraticQuestions() {
    const language = this.domSocraticLanguageFilter.value;
    const level = this.domSocraticLevelFilter.value;
    const type = this.domSocraticTypeFilter.value;
    const levelOrder = { Beginner: 0, Intermediate: 1, Advanced: 2, Mastery: 3 };
    return SOCRATIC_PRACTICE.filter((question) =>
      (!question.retentionOnly || question.id === this.socraticCurrentId) &&
      (language === "all" || question.course === language) &&
      (level === "all" || question.level === level) &&
      (type === "all" || question.type === type)
    ).sort((left, right) => levelOrder[left.level] - levelOrder[right.level]);
  }

  resetSocraticQuestion() {
    this.socraticCurrentId = null;
    this.socraticSelectedIndex = null;
    this.socraticHintLevel = 0;
    this.socraticReviewMode = false;
    this.socraticFreeResponseState = null;
    this.renderSocraticPractice();
  }

  renderSocraticPractice() {
    const questions = this.getFilteredSocraticQuestions();
    const solved = this.getSocraticSolved();
    const multipleChoiceCount = SOCRATIC_PRACTICE.filter((item) => !item.retentionOnly && item.responseMode !== "free-response").length;
    const solvedCount = Object.keys(solved).filter((id) => solved[id]?.solved && !this.getRetentionQuestion(id)?.retentionOnly).length;
    this.domSocraticProgressLabel.textContent = `${solvedCount} of ${multipleChoiceCount} multiple-choice prompts solved · free responses are self-rated`;
    this.domSocraticFilterCount.textContent = `${questions.length} prompt${questions.length === 1 ? "" : "s"} in this view`;
    if (!questions.length) {
      this.domSocraticQuestionCard.innerHTML = `<div class="socratic-empty"><strong>No prompts match these filters.</strong><span>Try another level or practice type.</span></div>`;
      return;
    }

    let question = questions.find((item) => item.id === this.socraticCurrentId);
    if (!question) {
      question = questions.find((item) => !solved[item.id]?.solved) || questions[0];
      this.socraticCurrentId = question.id;
      this.socraticSelectedIndex = null;
      this.socraticHintLevel = 0;
    }
    if (question.retentionOnly || question.responseMode === "free-response") {
      if (!this.socraticFreeResponseState || this.socraticFreeResponseState.questionId !== question.id) {
        const restoredResponse = this.getUnfinishedRecallDraft(question.id);
        this.socraticFreeResponseState = { questionId: question.id, response: restoredResponse, draftRestored: Boolean(restoredResponse), hintLevel: 0, modelRevealed: false, selfRating: null, attempted: false };
      }
      this.renderSocraticFreeResponse(question);
      return;
    }
    const priorAnswer = solved[question.id]?.solved && !this.socraticReviewMode ? solved[question.id] : null;
    const savedAnswer = this.getSocraticAnswers()[question.id];
    if (!priorAnswer && this.socraticSelectedIndex === null && Number.isInteger(savedAnswer?.answer)) {
      if (savedAnswer.answer >= 0 && savedAnswer.answer < question.choices.length) {
        this.socraticSelectedIndex = savedAnswer.answer;
      } else {
        this.progressStorage.markProblem("cc_socratic_answers", `saved answer for ${question.id} is outside its choice list`);
      }
    }
    const notes = this.getSocraticNotes();
    const reasoning = notes[question.id] || "";
    const typeLabel = { prediction: "Predict output", debugging: "Find the bug", design: "Choose a design" }[question.type] || "Practice";
    const choices = question.choices.map((choice, index) => {
      const isSelected = priorAnswer ? index === priorAnswer.answer : index === this.socraticSelectedIndex;
      const isCorrect = priorAnswer && index === question.answer;
      return `<button type="button" class="socratic-choice ${isSelected ? "selected" : ""} ${isCorrect ? "correct" : ""}" data-socratic-action="select" data-choice-index="${index}" aria-pressed="${Boolean(isSelected)}" ${priorAnswer ? "disabled" : ""}><span class="socratic-choice-letter">${String.fromCharCode(65 + index)}</span><span>${this.escapeHtml(choice)}</span></button>`;
    }).join("");

    let resultPanel = "";
    if (priorAnswer) {
      const reviewRecord = this.getReviewRecord(question);
      const scheduleNote = reviewRecord?.dueAt ? `<p class="review-schedule-note">Next review: ${this.escapeHtml(this.formatReviewDate(reviewRecord.dueAt))} (in ${this.escapeHtml(this.getReviewIntervalLabel(Math.max(1, reviewRecord.intervalDays || 1)))})</p>` : "";
      resultPanel = `<div class="socratic-feedback correct" role="status"><strong>Reason it through:</strong> ${this.escapeHtml(question.explanation)}<p>You solved this prompt earlier. Revisit the linked lesson to deepen the idea or choose another challenge.</p>${scheduleNote}</div>
        ${question.runCode ? `<div id="socratic-run-result"></div>` : ""}
        <div class="socratic-result-actions">${question.runCode ? `<button type="button" class="btn-cc" data-socratic-action="run">Run sample and compare</button>` : ""}<button type="button" class="btn-cc" data-socratic-action="lesson">Review related lesson</button><button type="button" class="btn-cc primary" data-socratic-action="next">Next prompt</button></div>`;
    } else {
      const visibleHint = question.hints.slice(0, this.socraticHintLevel);
      const hintMarkup = visibleHint.length ? `<div class="socratic-hints" aria-live="polite">${visibleHint.map((hint, index) => `<p><strong>Hint ${index + 1}:</strong> ${this.escapeHtml(hint)}</p>`).join("")}</div>` : "";
      resultPanel = `<div class="socratic-feedback" id="socratic-feedback" role="status">Choose the answer that best matches your reasoning. A wrong answer is a chance to inspect the idea, not a penalty.</div>
        ${hintMarkup}
        <div class="socratic-result-actions"><button type="button" class="btn-cc" data-socratic-action="hint" ${this.socraticHintLevel >= question.hints.length ? "disabled" : ""}>${this.socraticHintLevel ? "Show next hint" : "Give me a hint"}</button><button type="button" class="btn-cc primary" data-socratic-action="check" ${this.socraticSelectedIndex === null || reasoning.trim().length < 8 ? "disabled" : ""}>Check my reasoning</button></div>
        <p class="socratic-input-note">Write a short reason (at least 8 characters) and select an answer before checking.</p>`;
    }

    this.domSocraticQuestionCard.innerHTML = `
      <div class="socratic-question-meta"><span>${this.escapeHtml(this.courses[question.course]?.name || question.course)}</span><span>${this.escapeHtml(question.level)}</span><span>${this.escapeHtml(typeLabel)}</span></div>
      <h3>${this.escapeHtml(question.title)}</h3>
      <p class="socratic-topic">${this.escapeHtml(question.topic)}</p>
      <p class="socratic-prompt">${this.escapeHtml(question.prompt)}</p>
      ${question.code ? `<pre class="socratic-code"><code>${this.escapeHtml(question.code)}</code></pre>` : ""}
      <label class="socratic-reason-label" for="socratic-reasoning">Your reasoning</label>
      <textarea id="socratic-reasoning" class="socratic-reasoning" data-socratic-reasoning="true" rows="3" placeholder="I predict... because...">${this.escapeHtml(reasoning)}</textarea>
      <div class="socratic-choices" role="group" aria-label="Choose an answer">${choices}</div>
      ${resultPanel}`;
  }

  renderSocraticFreeResponse(question) {
    const state = this.socraticFreeResponseState;
    const answerPresentation = this.getFreeResponseAnswerPresentation(question);
    const hints = Array.isArray(question.hints) ? question.hints : [];
    const visibleHints = hints.slice(0, Math.min(Number(state.hintLevel) || 0, hints.length));
    const hintMarkup = visibleHints.length
      ? `<div class="socratic-free-hint" id="socratic-free-hint" tabindex="-1" aria-live="polite"><strong>Hint ${visibleHints.length}:</strong> ${this.escapeHtml(visibleHints[visibleHints.length - 1])}</div>`
      : "";
    const modelMarkup = state.modelRevealed
      ? `<section class="socratic-free-model-answer" id="socratic-free-model-answer" tabindex="-1" aria-labelledby="socratic-free-model-heading"><h4 id="socratic-free-model-heading">${this.escapeHtml(answerPresentation.heading)}</h4><p>${this.escapeHtml(question.modelAnswer || "No reviewed answer content is available for this prompt yet.")}</p>${question.explanation ? `<p>${this.escapeHtml(question.explanation)}</p>` : ""}</section>`
      : "";
    const reviewRecord = this.getReviewRecord(question);
    const statusText = state.saveFailed
      ? "Your response remains available in this session, but browser storage could not confirm saving the answer or review."
      : state.selfRating === "recalled"
      ? `Saved as recalled. ${reviewRecord?.dueAt ? `Next review: ${this.formatReviewDate(reviewRecord.dueAt)}.` : "The scheduler will bring this skill back later."}`
      : state.selfRating === "again"
        ? `Saved as needing another review. ${reviewRecord?.dueAt ? `Next attempt: ${this.formatReviewDate(reviewRecord.dueAt)}.` : "The scheduler will bring this skill back later."}`
        : state.draftRestored && !state.modelRevealed
          ? `Unfinished draft restored from this device. The ${answerPresentation.hiddenLabel} remains hidden.`
        : state.modelRevealed
          ? answerPresentation.afterReveal
          : `Write your own prediction or recall before revealing the ${answerPresentation.hiddenLabel}. Your response is not automatically graded.`;
    let actions = "";
    if (!state.modelRevealed) {
      actions = `<div class="socratic-free-actions"><button type="button" class="btn-cc" data-socratic-action="free-hint" ${state.hintLevel >= hints.length ? "disabled" : ""}>${state.hintLevel ? "Show another hint" : "Show a hint"}</button><button type="button" class="btn-cc primary" data-socratic-action="free-reveal" ${String(state.response || "").trim() ? "" : "disabled"}>${this.escapeHtml(answerPresentation.revealLabel)}</button>${state.hintLevel > 0 || String(state.response || "").trim() ? `<button type="button" class="btn-cc" data-socratic-action="free-retry">Clear response and try again</button>` : ""}</div>`;
    } else if (!state.selfRating) {
      actions = `<div class="socratic-free-actions"><button type="button" class="btn-cc primary" data-socratic-action="free-rate" data-rating="recalled">I recalled it</button><button type="button" class="btn-cc" data-socratic-action="free-rate" data-rating="again">I need another review</button></div>`;
    } else {
      actions = `<div class="socratic-free-actions"><button type="button" class="btn-cc" data-socratic-action="free-variant">Try another prompt for this lesson</button><button type="button" class="btn-cc primary" data-socratic-action="free-next">Continue to another prompt</button><button type="button" class="btn-cc" data-socratic-action="lesson">Open the related lesson</button></div>`;
    }

    this.domSocraticQuestionCard.innerHTML = `<div class="socratic-question-meta"><span>${this.escapeHtml(this.courses[question.course]?.name || question.course)}</span><span>${this.escapeHtml(question.level)}</span><span>Free-response recall</span></div>
      <h3>${this.escapeHtml(question.title || "Retrieve this idea")}</h3>
      <p class="socratic-topic">${this.escapeHtml(question.topic || question.skillName || "Lesson recall")}</p>
      <p class="socratic-prompt">${this.escapeHtml(question.prompt)}</p>
      <label class="socratic-free-response-label" for="socratic-free-response">Your prediction or recall</label>
      <textarea id="socratic-free-response" class="socratic-free-response" data-socratic-free-response rows="4" aria-describedby="socratic-free-help" placeholder="Write what you remember before revealing the ${this.escapeHtml(answerPresentation.hiddenLabel)}.">${this.escapeHtml(state.response || "")}</textarea>
      <p class="socratic-input-note" id="socratic-free-help">This response is saved as a note, but the course will not compare it to an answer key.</p>
      ${hintMarkup}${modelMarkup}
      <div class="socratic-free-status" id="socratic-free-status" role="status" aria-live="polite" tabindex="-1">${this.escapeHtml(statusText)}</div>
      ${actions}`;
  }

  handleSocraticFreeResponseInput(event, question) {
    const field = event.target.closest("[data-socratic-free-response]");
    if (!field || !this.socraticFreeResponseState || this.socraticFreeResponseState.questionId !== question.id) return;
    this.socraticFreeResponseState.response = field.value;
    this.socraticFreeResponseState.draftRestored = false;
    const notes = this.getSocraticNotes();
    notes[question.id] = field.value;
    this.socraticFreeResponseState.saveFailed = !this.progressStorage.setItem("cc_socratic_notes", JSON.stringify(notes));
    const reveal = this.domSocraticQuestionCard.querySelector('[data-socratic-action="free-reveal"]');
    if (reveal) reveal.disabled = !field.value.trim();
  }

  getNextFreeResponseVariant(question) {
    const variants = SOCRATIC_PRACTICE.filter((item) => item.retentionOnly && this.getQuestionSkillId(item) === this.getQuestionSkillId(question));
    const record = this.getReviewRecord(question);
    const seen = new Set(Array.isArray(record?.variantsSeen) ? record.variantsSeen : []);
    return variants.find((item) => item.id !== question.id && !seen.has(item.id))
      || variants.find((item) => item.id !== question.id)
      || question;
  }

  handleSocraticFreeResponseClick(action, button, question) {
    const state = this.socraticFreeResponseState;
    if (!state || state.questionId !== question.id) return true;
    if (action === "free-hint") {
      state.hintLevel = Math.min(Array.isArray(question.hints) ? question.hints.length : 0, state.hintLevel + 1);
      this.renderSocraticPractice();
      this.domSocraticQuestionCard.querySelector("#socratic-free-hint")?.focus();
      return true;
    }
    if (action === "free-reveal") {
      const response = this.domSocraticQuestionCard.querySelector("[data-socratic-free-response]")?.value || state.response;
      if (!response.trim()) return true;
      state.response = response;
      state.attempted = true;
      state.modelRevealed = true;
      const answerSaved = this.saveSocraticFreeResponseResult(question, "in-progress", false);
      state.saveFailed = Boolean(state.saveFailed || !answerSaved);
      this.renderSocraticPractice();
      this.domSocraticQuestionCard.querySelector("#socratic-free-model-answer")?.focus();
      return true;
    }
    if (action === "free-retry") {
      state.response = "";
      state.draftRestored = false;
      state.modelRevealed = false;
      state.selfRating = null;
      state.attempted = true;
      const notes = this.getSocraticNotes();
      notes[question.id] = "";
      state.saveFailed = !this.progressStorage.setItem("cc_socratic_notes", JSON.stringify(notes));
      this.renderSocraticPractice();
      this.domSocraticQuestionCard.querySelector("[data-socratic-free-response]")?.focus();
      return true;
    }
    if (action === "free-rate") {
      if (!state.modelRevealed) return true;
      const recalled = button.dataset.rating === "recalled";
      const reviewSaved = this.recordSpacedReview(question, recalled, this.socraticReviewMode);
      let retentionSaved = true;
      if (question.retentionOnly && question.lessonId && this.socraticReviewMode) {
        retentionSaved = this.saveLessonRetentionRecord(question.lessonId, {
          lastLessonLaterReviewedAt: new Date().toISOString(),
          lastLessonLaterRating: recalled ? "recalled" : "again"
        });
      }
      state.saveFailed = Boolean(state.saveFailed || !reviewSaved || !retentionSaved || !this.saveSocraticFreeResponseResult(question, recalled ? "correct" : "again", true));
      state.selfRating = recalled ? "recalled" : "again";
      this.updateReviewReminder();
      if (this.domModalReview?.classList.contains("active")) this.renderReviewDashboard();
      this.renderSocraticPractice();
      this.domSocraticQuestionCard.querySelector("#socratic-free-status")?.focus();
      return true;
    }
    if (action === "free-variant") {
      const next = this.getNextFreeResponseVariant(question);
      this.socraticCurrentId = next.id;
      this.socraticFreeResponseState = { questionId: next.id, response: "", hintLevel: 0, modelRevealed: false, selfRating: null, attempted: false };
      this.renderSocraticPractice();
      this.domSocraticQuestionCard.querySelector("[data-socratic-free-response]")?.focus();
      return true;
    }
    if (action === "free-next") {
      const language = this.domSocraticLanguageFilter.value || question.course;
      const due = this.getDueReviewQuestions(this.getSpacedReviews(), language).find((item) => item.id !== question.id);
      if (due) {
        this.socraticCurrentId = due.id;
        this.socraticReviewMode = true;
        this.socraticFreeResponseState = null;
      } else {
        const candidates = SOCRATIC_PRACTICE.filter((item) => !item.retentionOnly && item.responseMode !== "free-response" &&
          (language === "all" || item.course === language) &&
          (this.domSocraticLevelFilter.value === "all" || item.level === this.domSocraticLevelFilter.value) &&
          (this.domSocraticTypeFilter.value === "all" || item.type === this.domSocraticTypeFilter.value));
        const next = candidates.find((item) => !this.getSocraticSolved()[item.id]?.solved) || candidates[0];
        if (!next) {
          const variant = this.getNextFreeResponseVariant(question);
          this.socraticCurrentId = variant.id;
          this.socraticFreeResponseState = { questionId: variant.id, response: "", hintLevel: 0, modelRevealed: false, selfRating: null, attempted: false };
        } else {
          this.socraticCurrentId = next.id;
          this.socraticReviewMode = false;
          this.socraticFreeResponseState = null;
        }
      }
      this.socraticSelectedIndex = null;
      this.socraticHintLevel = 0;
      this.renderSocraticPractice();
      this.domSocraticQuestionCard.querySelector("[data-socratic-free-response], [data-socratic-reasoning]")?.focus();
      return true;
    }
    return false;
  }

  handleSocraticInput(event) {
    const activeQuestion = this.getRetentionQuestion(this.socraticCurrentId);
    if (activeQuestion?.retentionOnly || activeQuestion?.responseMode === "free-response") {
      this.handleSocraticFreeResponseInput(event, activeQuestion);
      return;
    }
    if (!event.target.matches("[data-socratic-reasoning]")) return;
    const notes = this.getSocraticNotes();
    notes[this.socraticCurrentId] = event.target.value;
    this.progressStorage.setItem("cc_socratic_notes", JSON.stringify(notes));
    const checkButton = this.domSocraticQuestionCard.querySelector('[data-socratic-action="check"]');
    if (checkButton) checkButton.disabled = this.socraticSelectedIndex === null || event.target.value.trim().length < 8;
  }

  handleSocraticClick(event) {
    const button = event.target.closest("[data-socratic-action]");
    if (!button || button.disabled) return;
    const action = button.dataset.socraticAction;
    const questions = this.getFilteredSocraticQuestions();
    const question = questions.find((item) => item.id === this.socraticCurrentId);
    if (!question) return;

    if (question.retentionOnly || question.responseMode === "free-response") {
      if (action === "lesson") {
        this.openSocraticLesson(question);
        return;
      }
      if (this.handleSocraticFreeResponseClick(action, button, question)) return;
    }

    if (action === "select") {
      this.socraticSelectedIndex = Number(button.dataset.choiceIndex);
      this.saveSocraticAnswer(question, this.socraticSelectedIndex);
      this.domSocraticQuestionCard.querySelectorAll('[data-socratic-action="select"]').forEach((choice) => {
        const selected = Number(choice.dataset.choiceIndex) === this.socraticSelectedIndex;
        choice.classList.toggle("selected", selected);
        choice.setAttribute("aria-pressed", String(selected));
      });
      const reasoning = this.domSocraticQuestionCard.querySelector("[data-socratic-reasoning]")?.value || "";
      const checkButton = this.domSocraticQuestionCard.querySelector('[data-socratic-action="check"]');
      if (checkButton) checkButton.disabled = reasoning.trim().length < 8;
      return;
    }

    if (action === "hint") {
      this.socraticHintLevel = Math.min(question.hints.length, this.socraticHintLevel + 1);
      this.renderSocraticPractice();
      return;
    }

    if (action === "check") {
      if (this.socraticSelectedIndex === null) return;
      const reasoning = this.domSocraticQuestionCard.querySelector("[data-socratic-reasoning]")?.value.trim() || "";
      if (reasoning.length < 8) {
        const feedback = document.getElementById("socratic-feedback");
        if (feedback) feedback.textContent = "First, write one short sentence about what you expect and why.";
        return;
      }
      const solved = this.getSocraticSolved();
      if (this.socraticSelectedIndex === question.answer) {
        solved[question.id] = { solved: true, answer: this.socraticSelectedIndex, completedAt: new Date().toISOString() };
        this.progressStorage.setItem("cc_socratic_solved", JSON.stringify(solved));
        this.saveSocraticAnswer(question, this.socraticSelectedIndex, "correct", true);
        this.recordSpacedReview(question, true, this.socraticReviewMode);
        this.socraticReviewMode = false;
        this.playSound("task_pass");
        this.renderSocraticPractice();
      } else {
        this.saveSocraticAnswer(question, this.socraticSelectedIndex, "incorrect", true);
        this.recordSpacedReview(question, false, this.socraticReviewMode);
        const feedback = document.getElementById("socratic-feedback");
        const why = question.whyWrong[this.socraticSelectedIndex] || "Check the code's behavior and compare it with the requirement.";
        if (feedback) {
          feedback.classList.add("incorrect");
          feedback.innerHTML = `<strong>Not quite yet.</strong> ${this.escapeHtml(why)} <span>Adjust your reasoning and try again, or reveal a hint. This idea will return for review tomorrow.</span>`;
        }
        const actions = this.domSocraticQuestionCard.querySelector(".socratic-result-actions");
        if (actions && !actions.querySelector('[data-socratic-action="lesson"]')) {
          const lessonButton = document.createElement("button");
          lessonButton.type = "button";
          lessonButton.className = "btn-cc";
          lessonButton.dataset.socraticAction = "lesson";
          lessonButton.textContent = "Review related lesson";
          actions.prepend(lessonButton);
        }
        if (question.runCode && actions && !actions.querySelector('[data-socratic-action="run"]')) {
          const runButton = document.createElement("button");
          runButton.type = "button";
          runButton.className = "btn-cc";
          runButton.dataset.socraticAction = "run";
          runButton.textContent = "Run sample and compare";
          actions.prepend(runButton);
          const resultPanel = document.createElement("div");
          resultPanel.id = "socratic-run-result";
          this.domSocraticQuestionCard.insertBefore(resultPanel, actions);
        }
      }
      return;
    }

    if (action === "run") {
      this.runSocraticExample(question, button);
      return;
    }

    if (action === "next") {
      const nextDue = this.getDueReviewQuestions().find((item) => item.id !== question.id);
      if (nextDue) {
        this.populateSocraticLanguageFilter(nextDue.course);
        this.socraticCurrentId = nextDue.id;
        this.socraticSelectedIndex = null;
        this.socraticHintLevel = 0;
        this.socraticReviewMode = true;
        this.renderSocraticPractice();
        return;
      }
      const currentIndex = questions.findIndex((item) => item.id === question.id);
      const next = questions.slice(currentIndex + 1).concat(questions.slice(0, currentIndex + 1)).find((item) => !this.getSocraticSolved()[item.id]?.solved) || questions[(currentIndex + 1) % questions.length];
      this.socraticCurrentId = next.id;
      this.socraticSelectedIndex = null;
      this.socraticHintLevel = 0;
      this.socraticReviewMode = false;
      this.renderSocraticPractice();
      return;
    }

    if (action === "lesson") {
      this.openSocraticLesson(question);
    }
  }

  async runSocraticExample(question, button) {
    const resultPanel = this.domSocraticQuestionCard.querySelector("#socratic-run-result");
    if (!resultPanel) return;
    button.disabled = true;
    button.textContent = "Running local example…";
    resultPanel.innerHTML = `<div class="socratic-run-result">Running with this computer's ${this.escapeHtml(this.courses[question.course]?.name || question.course)} toolchain…</div>`;
    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: question.course, code: question.runCode, filename: question.filename, stdin: "" })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The local runner could not run this example.");
      if (result.unavailable) throw new Error(result.error || "This language toolchain is not installed.");
      const actualOutput = String(result.stdout || "").trim();
      const savedAnswer = this.getSocraticSolved()[question.id]?.answer;
      const predictionIndex = Number.isInteger(savedAnswer) ? savedAnswer : this.socraticSelectedIndex;
      const prediction = predictionIndex === null ? "Not recorded" : question.choices[predictionIndex];
      let matches = false;
      if (result.ok && question.expectedJson) {
        try { matches = JSON.stringify(JSON.parse(actualOutput)) === JSON.stringify(question.expectedJson); }
        catch { matches = false; }
      } else if (result.ok) {
        matches = actualOutput === String(question.expectedOutput ?? "").trim();
      }
      const status = matches ? "Matched" : (result.ok ? "Different output" : "Run failed");
      const actual = actualOutput || (result.ok ? "(no output)" : String(result.stderr || "The program did not run successfully.").trim());
      const expected = question.expectedJson ? JSON.stringify(question.expectedJson, null, 2) : String(question.expectedOutput ?? "");
      resultPanel.innerHTML = `<div class="socratic-run-result ${matches ? "matched" : "not-matched"}" role="status"><strong>${status}</strong><div class="socratic-run-comparison"><div><span>Your prediction</span><pre>${this.escapeHtml(prediction)}</pre></div><div><span>Expected output</span><pre>${this.escapeHtml(expected)}</pre></div><div><span>Actual output</span><pre>${this.escapeHtml(actual)}</pre></div></div>${!matches && result.stderr ? `<p>${this.escapeHtml(String(result.stderr).trim())}</p>` : ""}</div>`;
    } catch (error) {
      resultPanel.innerHTML = `<div class="socratic-run-result not-matched" role="status"><strong>Could not compare this run</strong><p>${this.escapeHtml(error.message)}</p><span>Start the course with npm start and install this language's command-line toolchain.</span></div>`;
    } finally {
      button.disabled = false;
      button.textContent = "Run sample and compare";
    }
  }

  renderCapstoneReflection(lesson, isCompleted) {
    const panel = document.getElementById("capstone-reflection");
    if (!panel) return;
    if (!lesson.capstone || !isCompleted) {
      panel.hidden = true;
      panel.innerHTML = "";
      return;
    }

    const saved = this.readLocalJSON(`cc_capstone_reflection_${lesson.id}`, {});
    const dimensions = [
      ["correctness", "Correctness and boundaries", "Core behavior, validation, authorization or type boundaries, and invalid inputs."],
      ["tests", "Tests and diagnosis", "Success, boundary, and failure tests; explain how to reproduce a failure."],
      ["reliability", "Reliability and security", "Resource limits, cancellation, persistence, privacy, and recovery."],
      ["delivery", "Delivery and communication", "Setup, sample use, design trade-offs, CI, deployment, and recovery notes."]
    ];
    const reflectionPrompts = [
      ["decision", "Which design decision mattered most? What alternatives did you consider?"],
      ["failure", "Which boundary or failure case did you test, and what evidence shows it works?"],
      ["next", "What limitation remains, and what would you improve before real users depend on it?"]
    ];
    panel.hidden = false;
    panel.innerHTML = `<div class="capstone-reflection-heading"><strong>Explain and review your capstone</strong><span>Saved automatically in this browser</span></div>
      <p class="capstone-reflection-intro">Use evidence from your project. Be specific about what you built and what you would improve next.</p>
      <div class="capstone-score-grid">${dimensions.map(([key, title, description]) => `<label class="capstone-score-item"><span><strong>${title}</strong><small>${description}</small></span><select class="capstone-reflection-control" data-reflection-key="score_${key}" aria-label="Score ${title}"><option value="">Choose 0–3</option><option value="0">0 · Missing</option><option value="1">1 · Happy path</option><option value="2">2 · Edge cases</option><option value="3">3 · Tested and resilient</option></select></label>`).join("")}</div>
      <div class="capstone-reflection-prompts">${reflectionPrompts.map(([key, prompt]) => `<label>${prompt}<textarea class="capstone-reflection-control" data-reflection-key="${key}" rows="3" placeholder="Write what you did, the evidence, and what you learned.">${this.escapeHtml(saved[key] || "")}</textarea></label>`).join("")}</div>
      <div class="capstone-reflection-summary" id="capstone-reflection-summary" role="status"></div>`;
    panel.querySelectorAll("[data-reflection-key]").forEach((control) => {
      const key = control.dataset.reflectionKey;
      if (key.startsWith("score_")) control.value = saved[key] ?? "";
    });
    this.updateCapstoneReflectionSummary(panel, saved);
  }

  handleCapstoneReflectionInput(event) {
    const control = event.target.closest("[data-reflection-key]");
    if (!control) return;
    const lesson = this.getCurrentLesson();
    if (!lesson.capstone) return;
    const key = `cc_capstone_reflection_${lesson.id}`;
    const saved = this.readLocalJSON(key, {});
    saved[control.dataset.reflectionKey] = control.value;
    saved.updatedAt = new Date().toISOString();
    this.progressStorage.setItem(key, JSON.stringify(saved));
    this.updateCapstoneReflectionSummary(document.getElementById("capstone-reflection"), saved);
    this.updateProgressBar();
    this.updateAcademicHUD();
  }

  updateCapstoneReflectionSummary(panel, saved) {
    const summary = panel?.querySelector("#capstone-reflection-summary");
    if (!summary) return;
    const keys = ["score_correctness", "score_tests", "score_reliability", "score_delivery"];
    const scored = keys.filter((key) => saved[key] !== undefined && saved[key] !== "");
    const total = scored.reduce((sum, key) => sum + Number(saved[key]), 0);
    const criticalEvidence = Number(saved.score_correctness) > 0 && Number(saved.score_tests) > 0;
    const complete = scored.length === keys.length;
    const targetMet = complete && total >= 10 && criticalEvidence;
    summary.textContent = complete
      ? `Self-review: ${total} / 12 points. ${targetMet ? "Mastery target met; keep your repository evidence and peer review with the project." : "Add evidence until you reach 10 points, with nonzero correctness and testing scores."}`
      : `Self-review: ${total} / 12 points · ${scored.length} of 4 dimensions scored. Rate each dimension against evidence in your project.`;
    summary.classList.toggle("meets-target", targetMet);
  }

  renderAssessment(lesson) {
    const questions = lesson.assessment || [];
    const questionMarkup = questions.map((question, questionIndex) => `
      <div class="assessment-question" id="assessment-question-${questionIndex}">
        <div class="assessment-question-title">${questionIndex + 1}. ${this.escapeHtml(question.prompt)}</div>
        ${question.choices.map((choice, choiceIndex) => `
          <label class="assessment-choice">
            <input type="radio" name="assessment-${questionIndex}" value="${choiceIndex}">
            <span>${this.escapeHtml(choice)}</span>
          </label>
        `).join("")}
        <div class="assessment-feedback">${this.escapeHtml(question.explanation)}</div>
      </div>
    `).join("");

    this.domLessonAssessment.innerHTML = `
      <div class="assessment-intro">${lesson.foundationsTopic ? "No coding experience is required. Try the short exercise before answering from memory; passing records this lesson." : lesson.knowledgeTopic && lesson.tasks?.length ? "Answer from memory, then complete the language-specific coding practice as a separate requirement. Walkthrough tracks require you to run and verify the work with their documented external tool." : lesson.knowledgeTopic ? "Answer from memory, then review the explanation. Pass this recall check to record the topic; the language scratchpad is optional and ungraded." : "Answer from memory, then review the explanation for each item. You need at least 75% to pass this checkpoint."}</div>
      ${questionMarkup}
      <button class="btn-cc primary" id="btn-submit-assessment">${lesson.knowledgeTopic ? "Check topic answer" : "Check answers"}</button>
      <div class="assessment-result" id="assessment-result" aria-live="polite"></div>
    `;
    document.getElementById("btn-submit-assessment").addEventListener("click", () => this.submitAssessment(lesson));
  }

  submitAssessment(lesson) {
    let score = 0;
    lesson.assessment.forEach((question, questionIndex) => {
      const selected = document.querySelector(`input[name="assessment-${questionIndex}"]:checked`);
      const correct = selected && Number(selected.value) === question.answer;
      const questionNode = document.getElementById(`assessment-question-${questionIndex}`);
      questionNode.classList.toggle("correct", Boolean(correct));
      questionNode.classList.toggle("incorrect", !correct);
      if (correct) score += 1;
    });
    const percent = Math.round((score / lesson.assessment.length) * 100);
    const passed = percent >= 75;
    const result = document.getElementById("assessment-result");
    result.textContent = passed
      ? `${lesson.knowledgeTopic ? "Topic check passed" : "Checkpoint passed"}: ${score} of ${lesson.assessment.length} correct (${percent}%). Review the explanation, then continue.`
      : `You got ${score} of ${lesson.assessment.length} correct (${percent}%). Read the explanation and try again; 75% is required.`;
    result.style.color = passed ? "var(--accent-green)" : "var(--accent-yellow)";
    if (passed) this.completeLesson(lesson, "Knowledge check passed.");
  }

  async refreshRuntimeStatus() {
    try {
      const response = await fetch("/api/runtimes", { cache: "no-store" });
      if (!response.ok) throw new Error("Local runner unavailable");
      const data = await response.json();
      this.runtimeInventory = data.runtimes;
      this.updateRunnerMethodNote();
      if (this.domModalChallenges?.classList.contains("active")) this.renderChallengeBrowser();
      if (this.domModalExam?.classList.contains("active") && this.examAnswered && this.examCurrentQuestion) this.updateAdaptiveExamRelatedActions(this.examCurrentQuestion);
    } catch {
      this.runtimeInventory = null;
      this.updateRunnerMethodNote();
      if (this.domModalChallenges?.classList.contains("active")) this.renderChallengeBrowser();
      if (this.domModalExam?.classList.contains("active") && this.examAnswered && this.examCurrentQuestion) this.updateAdaptiveExamRelatedActions(this.examCurrentQuestion);
    }
  }

  updateRunnerMethodNote() {
    if (!this.domRunnerMethodNote) return;
    const lesson = this.getCurrentLesson();
    if (lesson?.foundationsTopic) {
      this.domRunnerMethodNote.textContent = "Optional shared foundations supplement. Your selected language's own course starts first; use this section whenever a shared idea needs review.";
      return;
    }
    if (lesson?.knowledgeTopic && !lesson.tasks?.length) {
      const runtime = this.runtimeInventory?.[this.currentCourseId];
      this.domRunnerMethodNote.textContent = runtime?.available
        ? `${runtime.label} can run this optional scratchpad. Output is not graded; pass the recall check to record the topic.`
        : `Optional ${this.courses[this.currentCourseId]?.name || "language"} scratchpad; a local runtime is needed to run it. The recall check records topic progress.`;
      return;
    }
    if (!this.runtimeInventory) {
      this.domRunnerMethodNote.textContent = "Start this course with npm start to enable real compilers and behavioral checks. Code runs locally with your user permissions; only run code you trust.";
      return;
    }
    const runtime = this.runtimeInventory[this.currentCourseId];
    if (!runtime) return;
    if (lesson.assessmentOnly) {
      this.domRunnerMethodNote.textContent = "Knowledge checkpoint. Answer from memory and review the feedback after submitting.";
    } else if (runtime.available && lesson.runnerMode === "native") {
      this.domRunnerMethodNote.textContent = `${runtime.label} is ready for this runnable lesson. Programs run locally with your user permissions; only run code you trust.`;
    } else if (runtime.available) {
      this.domRunnerMethodNote.textContent = `${runtime.label} is installed. This lesson is a guided code excerpt checked against its learning goals; runnable lessons use the real toolchain.`;
    } else {
      this.domRunnerMethodNote.textContent = `${runtime.label} is not installed. Guided source checks are available; ${runtime.detail}`;
    }
  }

  renderHint(lesson) {
    const hintSnippets = lesson.tasks.map((t, idx) => `
      <div style="margin-bottom: 8px;">
        <strong>Task ${idx + 1}:</strong> ${this.escapeHtml(t.hint)}
      </div>
    `).join("");

    this.domHintContentBox.innerHTML = hintSnippets;
  }

  getPassedTasks(lessonId) {
    return this.readLocalJSON(`cc_passed_tasks_${lessonId}`, []);
  }

  setPassedTasks(lessonId, taskIds) {
    this.progressStorage.setItem(`cc_passed_tasks_${lessonId}`, JSON.stringify(taskIds));
  }

  /* ---------------- EDITOR GUTTER & DRAFTS ---------------- */
  updateGutter() {
    const lines = this.domCodeEditor.value.split("\n").length;
    let numbers = "";
    for (let i = 1; i <= lines; i++) {
      numbers += `${i}\n`;
    }
    this.domEditorGutter.textContent = numbers;
  }

  saveEditorDraft() {
    const lesson = this.getCurrentLesson();
    if (this.isIndependentChallengeFor(lesson)) {
      this.progressStorage.setItem(`cc_challenge_draft_${lesson.id}`, this.domCodeEditor.value);
      this.renderTasks(lesson);
      this.renderIndependentChallengeSession(lesson);
    } else {
      this.progressStorage.setItem(`cc_code_${lesson.id}`, this.domCodeEditor.value);
      this.updateProgressBar();
      this.renderTasks(lesson);
    }
  }

  resetCode() {
    const lesson = this.getCurrentLesson();
    const independentChallenge = this.isIndependentChallengeFor(lesson);
    const prompt = independentChallenge
      ? "Clear your independent challenge draft? Your guided course draft will be kept."
      : "Reset editor to starter code? Your changes will be reverted.";
    if (confirm(prompt)) {
      this.domCodeEditor.value = independentChallenge ? "" : lesson.starterCode;
      this.progressStorage.removeItem(`${independentChallenge ? "cc_challenge_draft" : "cc_code"}_${lesson.id}`);
      this.updateGutter();
      if (independentChallenge) {
        this.renderTasks(lesson);
        this.renderIndependentChallengeSession(lesson);
      }
      this.appendTerminalLine("system", independentChallenge ? "Independent challenge editor cleared." : "Editor restored to original starter code.");
    }
  }

  copyCode() {
    navigator.clipboard.writeText(this.domCodeEditor.value).then(() => {
      const origText = this.domBtnCopyCode.innerHTML;
      this.domBtnCopyCode.innerHTML = "<span>✓</span> <span>Copied!</span>";
      setTimeout(() => {
        this.domBtnCopyCode.innerHTML = origText;
      }, 1500);
    });
  }

  /* ---------------- RUN & VALIDATION ENGINE ---------------- */
  runCode() {
    return this.runCourseCode();
  }

  async runCourseCode() {
    const lesson = this.getCurrentLesson();
    if (lesson.assessmentOnly) return;
    if (lesson.tasks?.length) this.setLessonStage("practice");
    const independentChallenge = this.isIndependentChallengeFor(lesson);
    const challengeRecord = independentChallenge ? this.getIndependentChallengeRecord(lesson.id) : null;
    if (independentChallenge && !challengeRecord.begun) {
      this.appendTerminalLine("system", "Write a solution plan and unlock the editor before your first attempt.");
      return;
    }
    if (independentChallenge && Number(challengeRecord.attempts) > 0 && challengeRecord.lastAttemptPassed === false && String(challengeRecord.reflection || "").trim().length < 12) {
      this.appendTerminalLine("system", "Add a short debugging reflection before running again.");
      return;
    }
    const code = this.domCodeEditor.value;
    const logs = [];
    let stdoutText = "";
    let runResult = null;
    let executionFailureType = "";
    this.clearTerminal();
    this.setTerminalStatus("running", "Running...");
    this.appendTerminalLine("prompt", `$ ${lesson.command || "run"}`);
    this.domBtnRunCode.disabled = true;
    try {
      if (lesson.runnerMode === "native") {
        const cases = lesson.behavioralTests?.length ? lesson.behavioralTests : [{}];
        const behaviorResults = [];
        for (let index = 0; index < cases.length; index += 1) {
          const test = cases[index];
          const result = await this.runLocalProgram(lesson, code, test);
          if (index === 0) {
            runResult = result;
            stdoutText = result.stdout || "";
          }
          const output = String(result.stdout || "").trim();
          const exactMatch = test.expectedOutput === undefined || output === test.expectedOutput.trim();
          const includesMatch = (test.expectedIncludes || []).every(value => output.includes(value));
          const excludesMatch = (test.expectedExcludes || []).every(value => !output.includes(value));
          const expectedFailure = Boolean(test.expectedErrorIncludes);
          const executionMatched = expectedFailure
            ? !result.ok && String(result.stderr || "").includes(test.expectedErrorIncludes)
            : result.ok;
          const passed = Boolean(executionMatched && exactMatch && includesMatch && excludesMatch);
          behaviorResults.push({ passed, result, test });
          if (result.stderr) this.appendTerminalLine(expectedFailure && executionMatched ? "system" : (result.ok ? "system" : "error"), result.stderr.trim());
          if (result.stdout) this.appendTerminalLine(result.ok ? "log" : "error", result.stdout.trimEnd());
          const checkName = test.name ? ` “${test.name}”` : ` ${index + 1}`;
          if (lesson.knowledgeTopic && !lesson.tasks?.length) {
            this.appendTerminalLine(passed ? "success" : "error", passed
              ? "Scratch program ran; no correctness check is configured for this optional exercise."
              : "Scratch program did not finish successfully. Review the error and try again.");
          } else {
            this.appendTerminalLine(passed ? "success" : "error", passed ? `Behavior check${checkName} passed.` : `Behavior check${checkName} failed. Compare output with the expected result.`);
          }
          if (!passed) this.renderBehaviorFailure(test, result, output, index);
        }
        runResult = { ...(runResult || {}), behaviorResults };
      } else if (lesson.sourceCheckOnly) {
        this.appendTerminalLine("system", "Guided source checks are enabled for this lesson. Runnable exercises use your installed language compiler and runtime.");
      } else {
        const originalLog = console.log;
        const originalError = console.error;
        console.log = (...args) => {
          logs.push(args.join(" "));
          this.appendTerminalLine("log", args.map(value => typeof value === "object" ? JSON.stringify(value) : String(value)).join(" "));
        };
        console.error = (...args) => this.appendTerminalLine("error", args.join(" "));
        try {
          if (["python", "rust", "go"].includes(this.currentCourseId)) {
            stdoutText = this.simulateOtherLanguages(this.currentCourseId, code, logs);
          } else {
            const jsCode = this.stripTypeScriptTypes(code);
            new Function(jsCode)();
          }
        } finally {
          console.log = originalLog;
          console.error = originalError;
        }
        stdoutText = logs.join("\n");
      }
    } catch (error) {
      executionFailureType = error.name === "SyntaxError" ? "Syntax error" : "Runtime error";
      this.appendTerminalLine("error", `Runner error: ${error.message}`);
    } finally {
      this.domBtnRunCode.disabled = false;
    }

    if (lesson.knowledgeTopic && !lesson.tasks?.length) {
      this.setTerminalStatus(executionFailureType ? "error" : "success", executionFailureType || "Output");
      this.appendTerminalLine("system", "This scratch run is optional and ungraded. Pass the recall check to record lesson progress.");
      this.domTerminalBody.scrollTop = this.domTerminalBody.scrollHeight;
      return;
    }

    let allPassed = true;
    const passedTaskIds = [];
    lesson.tasks.forEach((task, index) => {
      const taskNode = document.getElementById(`task-node-${task.id}`);
      const checkNode = document.getElementById(`task-check-${task.id}`);
      const feedbackNode = document.getElementById(`task-feedback-${task.id}`);
      let pass = false;
      let errorMessage = "";
      try { pass = task.test(code, stdoutText, logs, runResult); }
      catch (error) { errorMessage = error.message; }
      if (pass) {
        passedTaskIds.push(task.id);
        taskNode?.classList.add("passed");
        taskNode?.classList.remove("failed");
        this.updateTaskState(task.id, "validated");
        if (checkNode) checkNode.textContent = "✓";
        if (feedbackNode) feedbackNode.style.display = "none";
        this.appendTerminalLine("success", `Task ${index + 1} passed.`);
      } else {
        allPassed = false;
        taskNode?.classList.add("failed");
        taskNode?.classList.remove("passed");
        this.updateTaskState(task.id, "in-progress");
        if (checkNode) checkNode.textContent = "×";
        if (feedbackNode) {
          feedbackNode.textContent = errorMessage || (independentChallenge
            ? "This requirement is not met yet. Compare the result with the task, reflect on the failure, and try again."
            : "Task not completed yet. Try again, or open a hint.");
          feedbackNode.style.display = "block";
        }
        this.appendTerminalLine("error", `Task ${index + 1} is not met yet.`);
      }
    });
    const requiredBehaviorCount = lesson.runnerMode === "native" && Array.isArray(lesson.behavioralTests) ? lesson.behavioralTests.length : 0;
    const behaviorChecksPassed = requiredBehaviorCount === 0 || (
      Array.isArray(runResult?.behaviorResults) &&
      runResult.behaviorResults.length === requiredBehaviorCount &&
      runResult.behaviorResults.every((result) => result.passed)
    );
    const practicePassed = allPassed && behaviorChecksPassed;
    const failedBehavior = runResult?.behaviorResults?.find((result) => !result.passed && !result.result?.ok);
    const nativeFailureText = String(failedBehavior?.result?.stderr || failedBehavior?.result?.stdout || "");
    const nativeFailureType = /syntax|parse error|compil(?:e|ation) error|unexpected token/i.test(nativeFailureText) ? "Syntax error" : "Runtime error";
    if (practicePassed) this.setTerminalStatus("success", "Success");
    else if (executionFailureType || failedBehavior) this.setTerminalStatus("error", executionFailureType || nativeFailureType);
    else this.setTerminalStatus("warning", "Checks need work");
    if (independentChallenge) {
      const attemptedAt = new Date().toISOString();
      const currentRecord = this.getIndependentChallengeRecord(lesson.id);
      const attemptNumber = (Number(currentRecord.attempts) || 0) + 1;
      const codeFingerprint = this.independentChallengeFingerprint(code, this.domProgramStdin.value);
      const attemptHistory = Array.isArray(currentRecord.attemptHistory) ? currentRecord.attemptHistory : [];
      attemptHistory.push({
        attempt: attemptNumber,
        attemptedAt,
        passed: practicePassed,
        passedTaskCount: passedTaskIds.length,
        taskCount: lesson.tasks.length,
        codeFingerprint,
        behaviorChecks: (runResult?.behaviorResults || []).map((result) => ({ name: result.test?.name || "Behavior check", passed: Boolean(result.passed) }))
      });
      this.saveIndependentChallengeRecord(lesson.id, {
        attempts: attemptNumber,
        passed: practicePassed,
        lastAttemptPassed: practicePassed,
        reflection: practicePassed ? currentRecord.reflection || "" : "",
        passedTaskIds,
        taskCount: lesson.tasks.length,
        codeFingerprint,
        lastAttemptAt: attemptedAt,
        lastPassedAt: practicePassed ? attemptedAt : currentRecord.lastPassedAt || null,
        attemptHistory: attemptHistory.slice(-20)
      });
      this.appendTerminalLine(practicePassed ? "success" : "system", practicePassed
        ? "Independent challenge passed. This attempt is recorded separately from guided course progress."
        : "Attempt recorded. Review the checks, write a debugging reflection, then revise and run again.");
      this.renderIndependentChallengeSession(lesson);
    } else {
      this.setPassedTasks(lesson.id, passedTaskIds);
      this.recordCodingEvidence(lesson, code, passedTaskIds, allPassed, runResult);
      if (practicePassed) {
        this.completeLesson(lesson);
        this.appendTerminalLine("success", "All tasks and required behavior checks passed.");
      } else if (allPassed && !behaviorChecksPassed) {
        this.appendTerminalLine("system", "The guided code checks passed, but one or more required runtime behavior checks still need work.");
      }
    }
    if (!practicePassed) this.playSound("task_fail");
    this.domTerminalBody.scrollTop = this.domTerminalBody.scrollHeight;
  }

  renderBehaviorFailure(test, result, output, index) {
    const expectations = [];
    if (test.expectedOutput !== undefined) expectations.push(`Exact output:\n${test.expectedOutput.trim() || "(no output)"}`);
    if (test.expectedIncludes?.length) expectations.push(`Output should include: ${test.expectedIncludes.join(", ")}`);
    if (test.expectedExcludes?.length) expectations.push(`Output should not include: ${test.expectedExcludes.join(", ")}`);
    if (test.expectedErrorIncludes) expectations.push(`Expected an error containing: ${test.expectedErrorIncludes}`);
    if (!expectations.length) expectations.push("The program should run successfully.");
    const actual = result.ok
      ? (output || "(program finished without output)")
      : String(result.stderr || result.stdout || "The program did not finish successfully.").trim();
    const independentChallenge = this.isIndependentChallengeFor(this.getCurrentLesson());
    const hint = independentChallenge
      ? "Compare the expected and actual results, trace the failing case through your code, and revise one part of your approach."
      : (test.hint || `Trace the inputs for “${test.name || `check ${index + 1}`}” through your code. Fix the first incorrect step, then run the check again.`);
    this.appendTerminalHTML(`
      <article class="behavior-feedback-card" role="status">
        <h4>What this check expected</h4>
        <pre>${this.escapeHtml(expectations.join("\n\n").slice(0, 1400))}</pre>
        <h4>What your program returned</h4>
        <pre>${this.escapeHtml(String(actual).slice(0, 1800))}</pre>
        <p><strong>Try this next:</strong> ${this.escapeHtml(hint)}</p>
      </article>`);
  }

  async runLocalProgram(lesson, code, test = {}) {
    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: this.currentCourseId,
          code,
          filename: lesson.filename,
          stdin: test.stdin ?? this.domProgramStdin.value,
          harness: test.harness || "",
          prefix: test.prefix || "",
          bindings: test.bindings || undefined
        })
      });
      const result = await response.json();
      if (!response.ok) return { ok: false, stdout: "", stderr: result.error || "Local runner error.", exitCode: -1 };
      if (result.unavailable) this.appendTerminalLine("system", result.error);
      return result;
    } catch {
      return { ok: false, stdout: "", stderr: "Could not reach the local runner. Start the project with npm start, then open http://127.0.0.1:4173.", exitCode: -1 };
    }
  }

  completeLesson(lesson) {
    if (!this.completedLessons.includes(lesson.id)) {
      this.completedLessons.push(lesson.id);
      this.progressStorage.setItem("cc_completed_lessons", JSON.stringify(this.completedLessons));
    }
    this.playSound("lesson_complete");
    this.triggerConfetti();
    if (lesson.tasks?.length && this.getLessonCodingEvidence(lesson).complete) {
      const heading = this.domLessonSuccessBanner.querySelector("div:nth-child(2)");
      const description = this.domLessonSuccessBanner.querySelector("div:nth-child(3)");
      if (heading) heading.textContent = lesson.projectCheckpoint ? "Project Checkpoint Passed!" : lesson.capstone ? "Capstone Checks Passed!" : "Coding Practice Passed!";
      if (description) description.textContent = lesson.externalPractice
        ? "Your external run and acceptance review are recorded as learner-reported evidence; this course did not execute the code."
        : "The current saved code satisfies the listed course checks. Continue and reuse this work in the next project step.";
    } else if (lesson.assessmentOnly || lesson.knowledgeTopic) {
      const heading = this.domLessonSuccessBanner.querySelector("div:nth-child(2)");
      const description = this.domLessonSuccessBanner.querySelector("div:nth-child(3)");
      if (heading) heading.textContent = "Knowledge Check Passed!";
      if (description) description.textContent = lesson.foundationsTopic
        ? "You recalled a core programming idea. Continue to your first language lesson when you are ready."
        : lesson.knowledgeTopic
          ? "You recalled this topic correctly. Try its language challenge when you are ready."
          : "You reviewed the key ideas for this stage. Continue when you are ready.";
    }
    this.renderCapstoneReflection(lesson, true);
    this.domLessonSuccessBanner.classList.add("visible");
    this.domBtnNavNext.classList.add("ready");
    this.updateProgressBar();
    this.updateAcademicHUD();
  }

  stripTypeScriptTypes(code) {
    return code
      .replace(/interface\s+\w+[\s\S]*?\{[\s\S]*?\}/g, "")
      .replace(/type\s+\w+[\s\S]*?=[\s\S]*?;/g, "")
      .replace(/as\s+(?:string|number|boolean|any|unknown|never|UserId|OrderId|DeepReadonly<[^>]+>|[A-Za-z0-9_]+)/g, "")
      .replace(/:\s*(?:string|number|boolean|any|void|unknown|never|\[[^\]]+\]|Array<[^>]+>|EventHandler<[^>]+>|DeepReadonly<[^>]+>|\w+\[\]|\w+)/g, "")
      .replace(/<[A-Za-z0-9,\s<>[\]]+>/g, "");
  }

  simulateSQL(query) {
    const q = query
      .replace(/--[^\n]*/g, "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .trim()
      .toUpperCase();

    if (q.startsWith("CREATE TABLE") || q.startsWith("CREATE INDEX")) {
      return `
        <div style="color: var(--accent-green); font-weight: 600; margin-bottom: 6px;">
          ✓ Schema statement recognized in preview
        </div>
        <div style="color: var(--text-secondary); font-size: 12px;">
          This browser preview does not change a real database. Run the statement in SQLite or your chosen database to validate it fully.
        </div>
      `;
    }

    if (/^(INSERT|UPDATE|DELETE|BEGIN|COMMIT|ROLLBACK)\b/.test(q)) {
      return `<div style="color: var(--accent-cyan); margin-top: 8px;">Statement recognized for practice. The preview does not modify stored data; use a database engine to run it.</div>`;
    }

    if (!q.startsWith("SELECT") && !q.startsWith("WITH")) {
      return `<div style="color: var(--accent-red); margin-top: 8px;">This preview supports SELECT and WITH output plus source checks for other lessons. Use a database engine for complete SQL execution.</div>`;
    }

    // Mock Database Tables
    const students = [
      { id: 101, name: "Ada Lovelace", major: "Computer Science", gpa: 3.95, year: 2024 },
      { id: 102, name: "Alan Turing", major: "Mathematics", gpa: 3.98, year: 2024 },
      { id: 103, name: "Grace Hopper", major: "Systems Engineering", gpa: 3.88, year: 2023 },
      { id: 104, name: "Claude Shannon", major: "Information Theory", gpa: 3.65, year: 2025 },
      { id: 105, name: "Katherine Johnson", major: "Mathematics", gpa: 3.92, year: 2023 }
    ];

    const enrollments = [
      { student_id: 101, course_name: "CS101: Intro to Algorithmic Thought", grade: "A+" },
      { student_id: 102, course_name: "MATH301: Discrete Probability", grade: "A+" },
      { student_id: 103, course_name: "SYS201: Compiler Construction", grade: "A" },
      { student_id: 104, course_name: "INFO400: Cryptography & Signals", grade: "A" },
      { student_id: 105, course_name: "MATH301: Discrete Probability", grade: "A+" }
    ];

    if (/\b(FROM|JOIN)\s+LEARNERS\b/.test(q)) {
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Preview data for learners (3 sample rows)</div>
        <table class="terminal-table">
          <thead><tr><th>name</th><th>city</th></tr></thead>
          <tbody><tr><td>Ada</td><td>London</td></tr><tr><td>Grace</td><td>New York</td></tr><tr><td>Alan</td><td>Manchester</td></tr></tbody>
        </table>
      `;
    }

    if (!/\b(FROM|JOIN)\s+(STUDENTS|ENROLLMENTS)\b/.test(q) && !q.startsWith("WITH")) {
      return `<div style="color: var(--accent-cyan); margin-top: 8px;">SQL syntax preview only. This course sandbox does not contain that table's data; run the query in a database with the matching schema.</div>`;
    }

    if (q.includes("INNER JOIN")) {
      let rows = "";
      students.forEach(s => {
        const enr = enrollments.find(e => e.student_id === s.id);
        if (enr) {
          rows += `<tr><td>${s.name}</td><td>${enr.course_name}</td><td>${enr.grade}</td></tr>`;
        }
      });
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output from INNER JOIN: (5 rows returned)</div>
        <table class="terminal-table">
          <thead><tr><th>name</th><th>course_name</th><th>grade</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    if (q.includes("GROUP BY")) {
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output: (3 grouped rows)</div>
        <table class="terminal-table">
          <thead><tr><th>major</th><th>student_count</th><th>avg_gpa</th></tr></thead>
          <tbody>
            <tr><td>Computer Science</td><td>1</td><td>3.95</td></tr>
            <tr><td>Mathematics</td><td>2</td><td>3.95</td></tr>
            <tr><td>Systems Engineering</td><td>1</td><td>3.88</td></tr>
          </tbody>
        </table>
      `;
    }

    if (q.includes("LIMIT 3")) {
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output: (Top 3 students by GPA)</div>
        <table class="terminal-table">
          <thead><tr><th>name</th><th>gpa</th></tr></thead>
          <tbody>
            <tr><td>Alan Turing</td><td>3.98</td></tr>
            <tr><td>Ada Lovelace</td><td>3.95</td></tr>
            <tr><td>Katherine Johnson</td><td>3.92</td></tr>
          </tbody>
        </table>
      `;
    }

    if (q.includes("DENSE_RANK")) {
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output: (Analytical Window Partition Results)</div>
        <table class="terminal-table">
          <thead><tr><th>name</th><th>major</th><th>gpa</th><th>major_rank</th></tr></thead>
          <tbody>
            <tr><td>Ada Lovelace</td><td>Computer Science</td><td>3.95</td><td>1</td></tr>
            <tr><td>Claude Shannon</td><td>Information Theory</td><td>3.65</td><td>1</td></tr>
            <tr><td>Alan Turing</td><td>Mathematics</td><td>3.98</td><td>1</td></tr>
            <tr><td>Katherine Johnson</td><td>Mathematics</td><td>3.92</td><td>2</td></tr>
            <tr><td>Grace Hopper</td><td>Systems Engineering</td><td>3.88</td><td>1</td></tr>
          </tbody>
        </table>
      `;
    }

    if (q.startsWith("WITH") || q.includes("ORGHIERARCHY") || q.includes("HONORROLL")) {
      const honor = students.filter(s => s.gpa >= 3.9);
      let rows = honor.map(s => `<tr><td>${s.id}</td><td>${s.name}</td><td>0</td></tr>`).join("");
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output from CTE: (${honor.length} root records)</div>
        <table class="terminal-table">
          <thead><tr><th>id</th><th>name</th><th>depth</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    // Default SELECT
    let filtered = students;
    if (q.includes("GPA >= 3.5")) {
      filtered = students.filter(s => s.gpa >= 3.5);
    }
    let rows = filtered.map(s => `<tr><td>${s.name}</td><td>${s.gpa}</td></tr>`).join("");
    return `
      <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output: (${filtered.length} rows returned)</div>
      <table class="terminal-table">
        <thead><tr><th>name</th><th>gpa</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  simulateOtherLanguages(lang, code, logs) {
    if (lang === "python") {
      const printRegex = /print\s*\((.*?)\)/g;
      let match;
      while ((match = printRegex.exec(code)) !== null) {
        let content = match[1].trim();
        if (content.includes("greeting") && content.includes("lessons")) {
          content = "Hello, world! 1";
        } else if (content.includes("course_name") || content.includes("kb_bytes")) {
          content = "Track: Polyglot Python, Bytes: 1024";
        } else if (content.includes("frameworks[0:2]") || content.includes("frameworks[:2]")) {
          content = "['FastAPI', 'Django']";
        } else if (content.includes("profile")) {
          content = "{'user': 'coder_42', 'role': 'Engineer', 'xp': 500, 'tier': 'Pro'}";
        } else if (content.includes("grade")) {
          content = "A";
        } else if (content.includes("discounted")) {
          content = "[72.0, 108.0, 180.0]";
        } else if (content.includes("str(s)") || content.includes("s")) {
          content = "Katherine Johnson (Mathematics)";
        }
        logs.push(content);
        this.appendTerminalLine("log", content);
      }
    } else if (lang === "rust") {
      if (code.includes("println!")) {
        if (code.includes("counter")) {
          logs.push("Counter: 5");
          this.appendTerminalLine("log", "Counter: 5");
        } else if (code.includes("user.is_active")) {
          logs.push("Active: true");
          this.appendTerminalLine("log", "Active: true");
        } else if (code.includes("greeting")) {
          logs.push("Hello, world!");
          this.appendTerminalLine("log", "Hello, world!");
        }
      }
    } else if (lang === "go") {
      if (code.includes("fmt.Println")) {
        if (code.includes("course") && code.includes("stars")) {
          logs.push("Polyglot Go 5");
          this.appendTerminalLine("log", "Polyglot Go 5");
        } else if (code.includes("msg")) {
          logs.push("Ping!");
          this.appendTerminalLine("log", "Ping!");
        } else if (code.includes("greeting")) {
          logs.push("Hello, world!");
          this.appendTerminalLine("log", "Hello, world!");
        }
      }
    }
    return logs.join("\n");
  }

  /* ---------------- TERMINAL HELPERS ---------------- */
  clearTerminal() {
    this.domTerminalOutputArea.innerHTML = "";
    this.setTerminalStatus("ready", "Ready");
  }

  setTerminalStatus(state, label) {
    if (!this.domTerminalStatus) return;
    this.domTerminalStatus.dataset.state = state;
    this.domTerminalStatus.textContent = label;
  }

  appendTerminalLine(type, text) {
    const line = document.createElement("div");
    if (type === "prompt") {
      line.className = "terminal-prompt";
      line.style.marginTop = "4px";
      line.style.marginBottom = "8px";
    } else if (type === "success") {
      line.className = "terminal-success";
      line.style.marginTop = "4px";
    } else if (type === "error") {
      line.className = "terminal-error";
      line.style.marginTop = "4px";
    } else {
      line.className = type === "log" ? "terminal-log" : "terminal-system";
      line.style.marginBottom = "4px";
    }
    line.textContent = text;
    this.domTerminalOutputArea.appendChild(line);
  }

  appendTerminalHTML(html) {
    const container = document.createElement("div");
    container.innerHTML = html;
    this.domTerminalOutputArea.appendChild(container);
  }

  /* ---------------- NAVIGATION ---------------- */
  prevLesson() {
    if (this.currentLessonIndex > 0) {
      this.currentLessonIndex--;
      this.progressStorage.setItem(`cc_lesson_idx_${this.currentCourseId}`, String(this.currentLessonIndex));
      this.renderCurrentLesson();
    }
  }

  nextLesson() {
    const lessons = this.getFlattenedLessons();
    if (this.currentLessonIndex < lessons.length - 1) {
      this.currentLessonIndex++;
      this.progressStorage.setItem(`cc_lesson_idx_${this.currentCourseId}`, String(this.currentLessonIndex));
      this.renderCurrentLesson();
    } else {
      const progress = this.getTrackProgress();
      alert(progress.completeTrack
        ? `Congratulations! All required lessons, coding practices, project checkpoints, and final capstone requirements for ${this.getCurrentCourse().name} are complete.`
        : `This is the end of the current path, but ${progress.remaining.length} required item${progress.remaining.length === 1 ? " remains" : "s remain"}. Use Learning Path or Review → Curriculum coverage to find the next requirement.`);
    }
  }

  isCapstoneReflectionComplete(lesson) {
    if (!lesson?.id) return false;
    const reflection = this.readLocalJSON(`cc_capstone_reflection_${lesson.id}`, {});
    const dimensions = ["correctness", "tests", "reliability", "delivery"];
    const scoresValid = dimensions.every((dimension) => /^[0-3]$/.test(String(reflection[`score_${dimension}`] ?? "")));
    const scoreTotal = dimensions.reduce((total, dimension) => total + (Number(reflection[`score_${dimension}`]) || 0), 0);
    const writingComplete = ["decision", "failure", "next"].every((key) => typeof reflection[key] === "string" && reflection[key].trim().length >= 10);
    return scoresValid && scoreTotal >= 10 && Number(reflection.score_correctness) > 0 && Number(reflection.score_tests) > 0 && writingComplete;
  }

  getTrackProgress(course = this.getCurrentCourse()) {
    const lessons = this.getFlattenedLessons(course).filter((lesson) => !lesson.supplemental);
    const savedCompleted = new Set(this.completedLessons);
    const requirements = [];
    const evidenceById = new Map();
    const add = (id, label, complete, kind) => requirements.push({ id, label, complete:Boolean(complete), kind });

    lessons.forEach((lesson) => {
      const hasRecall = Boolean(lesson.assessment?.length || lesson.knowledgeTopic || lesson.assessmentOnly);
      const completed = savedCompleted.has(lesson.id);
      add(`${lesson.id}:lesson`, `${lesson.projectCheckpoint ? "Project checkpoint" : lesson.capstone ? "Final capstone" : "Lesson"}: ${lesson.title}`,
        completed && (!hasRecall || savedCompleted.has(lesson.id)), "lesson");

      if (lesson.tasks?.length) {
        const evidence = this.getLessonCodingEvidence(lesson);
        evidenceById.set(lesson.id, evidence);
        lesson.tasks.forEach((task) => {
          add(`${lesson.id}:task:${task.id}`, `Coding practice: ${lesson.title} — ${String(task.text).replace(/<[^>]*>/g, "")}`,
            evidence.current && evidence.passedTaskIds.includes(task.id), "practice");
        });
        if (evidence.testCount) {
          add(`${lesson.id}:runtime`, `Runtime checks: ${lesson.title} (${evidence.testCount})`, evidence.tested, "runtime");
        }
      }
      if (lesson.projectCheckpoint) {
        const evidence = evidenceById.get(lesson.id) || this.getLessonCodingEvidence(lesson);
        add(`${lesson.id}:checkpoint`, `Progressive project checkpoint ${lesson.projectNumber}: ${lesson.projectName}`,
          completed && evidence.complete, "checkpoint");
      }
    });

    const finalLesson = lessons.find((lesson) => lesson.projectFinal || lesson.id === course.projectPath?.capstoneLessonId);
    if (finalLesson) {
      add(`${finalLesson.id}:final-review`, "Final capstone: reflection rubric and written evidence", this.isCapstoneReflectionComplete(finalLesson), "capstone");
    }

    const gaps = course.coverageMap?.gaps || {};
    (gaps.lessons || []).forEach((gap) => add(`gap:${gap.id}`, `Curriculum gap: ${gap.reason} — ${gap.title}`, false, "content-gap"));
    (gaps.requiredOutcomes || []).forEach((gap) => add(`gap:outcome:${gap}`, `Curriculum gap: no lesson maps ${gap}`, false, "content-gap"));
    if (gaps.missingCapstone) add("gap:capstone", "Curriculum gap: no final capstone is mapped", false, "content-gap");
    const completeCount = requirements.filter((item) => item.complete).length;
    return {
      requirements,
      total:requirements.length,
      complete:completeCount,
      remaining:requirements.filter((item) => !item.complete),
      completeTrack:requirements.length > 0 && completeCount === requirements.length,
      percentage:requirements.length ? Math.floor((completeCount / requirements.length) * 100) : 0,
      evidenceById
    };
  }

  updateProgressBar() {
    const course = this.getCurrentCourse();
    if (!course) return;
    const progress = this.getTrackProgress(course);
    const percent = progress.completeTrack ? 100 : Math.min(99, progress.percentage);
    if (this.domProgressBarFill) this.domProgressBarFill.style.width = `${percent}%`;
    if (this.domProgressPercentLabel) this.domProgressPercentLabel.textContent = `${percent}% Complete`;
    const track = this.domProgressBarFill?.parentElement;
    if (track) {
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-label", `${course.name} required curriculum progress`);
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(percent));
      track.setAttribute("title", `${progress.complete} of ${progress.total} required items complete`);
    }
    if (this.domTrackRequirementsSummary) {
      const gapCount = progress.remaining.filter((item) => item.kind === "content-gap").length;
      const next = progress.remaining.find((item) => item.kind !== "content-gap");
      this.domTrackRequirementsSummary.textContent = progress.completeTrack
        ? `All ${progress.total} required items complete · the capstone self-review is included.`
        : gapCount
          ? `${progress.remaining.length} required items remain; ${gapCount} curriculum coverage gap${gapCount === 1 ? "" : "s"} block completion. Open Review → Curriculum coverage.`
          : `${progress.remaining.length} of ${progress.total} required items remain${next ? ` · Next: ${next.label}` : ""}.`;
    }
  }

  /* ---------------- MODALS: COURSES, SYLLABUS, CHEATSHEET ---------------- */
  openCoursesModal() {
    this.pausePlcSimulatorAutoRun();
    this.renderCourseBrowser();
    this.domModalCourses.classList.add("active");
    this.domCourseBrowserSearch?.focus();
  }

  isCourseRunnerBacked(course) {
    return Boolean(course && this.adaptiveExam?.trackModes?.runner?.includes(course.id));
  }

  getCourseBrowserCategory(course) {
    const categoryByTrack = {
      typescript: "web", javascript: "web", ruby: "web", bash: "web", powershell: "web", swift: "web", dart: "web", lua: "web", perl: "web", objectivec: "web", gdscript: "web",
      rust: "systems", go: "systems", cpp: "systems", c: "systems", zig: "systems", assembly: "systems", verilog: "systems", vhdl: "systems", ada: "systems", nim: "systems",
      java: "backend", php: "backend", csharp: "backend", kotlin: "backend", laravel: "backend", groovy: "backend", vbnet: "backend", crystal: "backend", solidity: "backend",
      scala: "functional", haskell: "functional", elixir: "functional", fsharp: "functional", clojure: "functional", erlang: "functional", ocaml: "functional",
      python: "data", r: "data", matlab: "data", julia: "data", fortran: "data", cobol: "data",
      sql: "query", html: "query", css: "query", plc: "query", graphql: "query", nix: "query"
    };
    if (categoryByTrack[course?.id]) return categoryByTrack[course.id];
    const metadata = `${course?.catalog?.category || ""} ${course?.catalog?.kind || ""}`.toLowerCase();
    if (/hardware|system|embedded|assembly/.test(metadata)) return "systems";
    if (/functional|actor|lisp/.test(metadata)) return "functional";
    if (/scientific|numerical|data|enterprise|financial/.test(metadata)) return "data";
    if (/query|markup|styling|config|industrial control|iec 61131/.test(metadata)) return "query";
    if (/backend|jvm|\.net|framework|smart contract/.test(metadata)) return "backend";
    return "web";
  }

  renderCourseBrowser() {
    if (!this.domCourseListGrid) return;
    const query = String(this.domCourseBrowserSearch?.value || "").trim().toLocaleLowerCase();
    const category = this.courseBrowserCategory || "all";
    const courses = Object.values(this.courses).filter((course) => {
      const runner = this.isCourseRunnerBacked(course);
      const categoryMatches = category === "all" || (category === "runner" ? runner : this.getCourseBrowserCategory(course) === category);
      const searchText = `${course.name || ""} ${course.id || ""} ${course.tagline || ""} ${course.catalog?.category || ""}`.toLocaleLowerCase();
      return categoryMatches && (!query || searchText.includes(query));
    }).sort((left, right) => String(left.name).localeCompare(String(right.name)));
    this.domCourseListGrid.replaceChildren();
    courses.forEach((course) => {
      const lessons = this.getFlattenedLessons(course).filter((lesson) => !lesson.assessmentOnly || lesson.knowledgeTopic).length;
      const runner = this.isCourseRunnerBacked(course);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `lang-card-item${course.id === this.currentCourseId ? " active" : ""}`;
      card.dataset.courseId = course.id;
      if (course.id === this.currentCourseId) card.setAttribute("aria-current", "true");
      const header = document.createElement("span");
      header.className = "lang-card-header";
      const icon = document.createElement("span");
      icon.className = "lang-card-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = course.icon || "◈";
      const name = document.createElement("span");
      name.textContent = course.name || course.id;
      header.append(icon, name);
      const badge = document.createElement("span");
      badge.className = `lang-card-execution-badge ${runner ? "runner" : "walkthrough"}`;
      badge.textContent = runner ? "Local runner" : "Walkthrough only";
      const description = document.createElement("span");
      description.className = "lang-card-desc";
      description.textContent = course.tagline || course.catalog?.category || "Language-specific learning track";
      const count = document.createElement("span");
      count.className = "lang-card-count";
      count.textContent = `${course.units?.length || 0} stages · ${lessons} lessons`;
      card.append(header, badge, description, count);
      card.addEventListener("click", () => {
        this.closeModals();
        this.loadCourse(course.id, 0);
      });
      this.domCourseListGrid.appendChild(card);
    });
    if (this.domCourseBrowserStatus) {
      this.domCourseBrowserStatus.textContent = `${courses.length} of ${Object.keys(this.courses).length} tracks shown${category === "runner" ? " · local runner" : ""}${query ? ` for “${this.domCourseBrowserSearch.value.trim()}”` : ""}.`;
    }
  }

  openSyllabusModal() {
    const course = this.getCurrentCourse();
    document.getElementById("syllabus-modal-title").textContent = `${course.name} Syllabus`;
    this.domSyllabusUnitsContainer.innerHTML = "";

    let flatIndex = 0;
    course.units.forEach(u => {
      const unitCompleted = u.lessons.filter(l => this.completedLessons.includes(l.id)).length;
      const unitEl = document.createElement("div");
      unitEl.className = "syllabus-unit";
      unitEl.innerHTML = `
        <div class="syllabus-unit-title" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span>${u.title}</span>
          <span style="font-size: 11px; color: ${unitCompleted === u.lessons.length ? 'var(--accent-green)' : 'var(--text-muted)'}; font-weight: 700;">
            ${unitCompleted} / ${u.lessons.length} COMPLETED
          </span>
        </div>
      `;

      const grid = document.createElement("div");
      grid.className = "syllabus-lesson-grid";

      u.lessons.forEach(l => {
        const thisIdx = flatIndex++;
        const isCompleted = this.completedLessons.includes(l.id);
        const isActive = thisIdx === this.currentLessonIndex;

        const item = document.createElement("div");
        item.className = `syllabus-lesson-item ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}`;
        item.innerHTML = `
          <div class="syllabus-status-icon">${isCompleted ? "✓" : (thisIdx + 1)}</div>
          <div class="syllabus-lesson-info">
            <div class="syllabus-lesson-title">${l.title}</div>
            <div class="syllabus-lesson-tasks">${l.foundationsTopic ? "1 Recall Check · Paper Exercise" : l.knowledgeTopic ? "1 Recall Check · Optional Language Challenge" : l.assessmentOnly ? `${l.assessment.length} Review Questions` : `${l.tasks.length} Step-by-Step Tasks`}</div>
          </div>
        `;
        item.addEventListener("click", () => {
          this.closeModals();
          this.loadCourse(this.currentCourseId, thisIdx);
        });
        grid.appendChild(item);
      });

      unitEl.appendChild(grid);
      this.domSyllabusUnitsContainer.appendChild(unitEl);
    });

    this.domModalSyllabus.classList.add("active");
  }

  openCheatsheetModal() {
    const course = this.getCurrentCourse();
    document.getElementById("cheatsheet-modal-title").textContent = `${course.name} Cheatsheet & Glossary`;
    this.domCheatsheetSearchInput.value = "";
    this.renderCheatsheet();
    this.domModalCheatsheet.classList.add("active");
  }

  renderCheatsheet(query = "") {
    this.domCheatsheetCardsContainer.innerHTML = "";
    const filtered = this.glossary.filter(item => {
      if (!query) return true;
      return item.term.toLowerCase().includes(query) ||
             item.def.toLowerCase().includes(query) ||
             item.usedIn.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
      this.domCheatsheetCardsContainer.innerHTML = `
        <div style="padding: 20px; text-align: center; color: var(--text-muted);">
          No terms found matching "${query}".
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement("div");
      card.className = "cheatsheet-item";
      card.innerHTML = `
        <div class="cheatsheet-term">${item.term}</div>
        <div class="cheatsheet-def">${item.def}</div>
        <div class="cheatsheet-tags">Used in: <strong>${item.usedIn}</strong></div>
      `;
      this.domCheatsheetCardsContainer.appendChild(card);
    });
  }

  openTranscriptModal() {
    this.updateAcademicHUD();
    if (!this.domTranscriptCoursesBody) return;

    this.domTranscriptCoursesBody.innerHTML = "";
    Object.values(this.courses).forEach(c => {
      const lessons = this.getFlattenedLessons(c);
      const completedCount = lessons.filter(l => this.completedLessons.includes(l.id)).length;
      const ratio = lessons.length > 0 ? (completedCount / lessons.length) : 0;

      let status = "Not started";
      let statusColor = "var(--text-muted)";
      if (ratio === 1.0) {
        status = "Complete";
        statusColor = "var(--accent-green)";
      } else if (completedCount > 0) {
        status = "In progress";
        statusColor = "var(--accent-yellow)";
      }

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <span style="font-weight: 700; color: var(--text-primary);">${c.name}</span>
          <div style="font-size: 11px; color: var(--text-muted);">${c.tagline}</div>
        </td>
        <td style="font-family: var(--font-mono); font-weight: 700; color: var(--accent-cyan);">${lessons.length}</td>
        <td style="color: ${statusColor}; font-weight: 600;">
          ${completedCount} / ${lessons.length} lessons (${Math.round(ratio * 100)}%)
        </td>
        <td style="font-family: var(--font-mono); font-weight: 800; color: ${ratio === 1 ? 'var(--accent-green)' : 'var(--text-primary)'};">
          ${status}
        </td>
      `;
      this.domTranscriptCoursesBody.appendChild(tr);
    });

    if (this.domModalTranscript) {
      this.domModalTranscript.classList.add("active");
    }
  }

  updateAcademicHUD() {
    const allCourses = Object.values(this.courses);
    const courseProgress = allCourses.map((course) => this.getTrackProgress(course));
    const totalRequirements = courseProgress.reduce((sum, progress) => sum + progress.total, 0);
    const completeRequirements = courseProgress.reduce((sum, progress) => sum + progress.complete, 0);
    const percent = courseProgress.length && courseProgress.every((progress) => progress.completeTrack)
      ? 100
      : Math.min(99, Math.floor((completeRequirements / Math.max(1, totalRequirements)) * 100));
    const progressLabel = percent === 100 ? "All track requirements complete" : "Required course work";

    if (this.domHudCreditsCount) this.domHudCreditsCount.textContent = `${completeRequirements} requirements`;
    if (this.domHudGpaVal) this.domHudGpaVal.textContent = `${percent}% complete`;
    if (this.domHudHonorsBadge) this.domHudHonorsBadge.textContent = progressLabel;

    if (this.domTranscriptCreditsVal) this.domTranscriptCreditsVal.textContent = String(completeRequirements);
    if (this.domTranscriptLabsVal) this.domTranscriptLabsVal.textContent = `${completeRequirements} / ${totalRequirements}`;
    if (this.domTranscriptStandingVal) this.domTranscriptStandingVal.textContent = completeRequirements ? `${percent}% complete` : "Keep learning";
    if (this.domTranscriptGpaDisplay) this.domTranscriptGpaDisplay.textContent = `${percent}%`;
    if (this.domTranscriptHonorsDisplay) this.domTranscriptHonorsDisplay.textContent = progressLabel;
  }

  challengeNode(tagName, text = "", className = "") {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  getChallengeProgressMap() {
    const saved = this.readLocalJSON("cc_challenge_bank_progress_v1", {});
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : Object.create(null);
  }

  getChallengeRecord(problemId) {
    const map = this.getChallengeProgressMap();
    const record = Object.hasOwn(map, problemId) ? map[problemId] : null;
    return record && typeof record === "object" && !Array.isArray(record) ? record : null;
  }

  getChallengeStatus(problemId) {
    const record = this.getChallengeRecord(problemId);
    if (record?.status === "solved") return "solved";
    if (record?.status === "attempted" || (Array.isArray(record?.submissions) && record.submissions.length)) return "attempted";
    return "unsolved";
  }

  getChallengeStats(courseId) {
    const challenges = this.challengeCatalog.filter((item) => item.courseId === courseId);
    const solved = challenges.filter((item) => this.getChallengeStatus(item.id) === "solved");
    return {
      total: challenges.length,
      solved: solved.length,
      points: solved.reduce((sum, item) => sum + Math.max(0, Number(item.points) || 0), 0)
    };
  }

  updateChallengeHeaderCount() {
    if (!this.domChallengeSolvedCount) return;
    const course = this.getCurrentCourse();
    const stats = this.getChallengeStats(this.currentCourseId);
    this.domChallengeSolvedCount.textContent = `${stats.solved} / ${stats.total}`;
    this.domChallengeSolvedCount.setAttribute("aria-label", `${stats.solved} of ${stats.total} coding challenges solved for ${course?.name || this.currentCourseId}`);
    this.domBtnOpenChallenges?.setAttribute("aria-label", `Coding challenges: ${stats.solved} of ${stats.total} solved for ${course?.name || this.currentCourseId}`);
  }

  populateChallengeTrackFilter() {
    if (!this.domChallengeTrackFilter) return;
    const current = this.courses[this.currentCourseId];
    this.domChallengeTrackFilter.replaceChildren();
    this.domChallengeTrackFilter.add(new Option(`Current track — ${current?.name || this.currentCourseId}`, this.currentCourseId));
    this.domChallengeTrackFilter.add(new Option("All tracks (supplemental)", "all"));
    Object.values(this.courses).filter((course) => course.id !== this.currentCourseId && this.challengeCatalog.some((item) => item.courseId === course.id))
      .forEach((course) => this.domChallengeTrackFilter.add(new Option(course.name, course.id)));
  }

  openChallengesModal(problemId = null) {
    if (!this.domModalChallenges) return;
    this.challengeReturnFocus = document.activeElement;
    this.populateChallengeTrackFilter();
    const linkedProblem = problemId ? this.challengeCatalog.find((item) => item.id === problemId) : null;
    this.domChallengeTrackFilter.value = linkedProblem?.courseId || this.currentCourseId;
    this.domChallengeDifficultyFilter.value = "all";
    this.domChallengeTopicFilter.value = "all";
    this.domChallengeStatusFilter.value = "all";
    this.domChallengePackFilter.value = linkedProblem?.packId || "all";
    this.domChallengeSearch.value = "";
    this.challengeSelectedId = linkedProblem?.id || null;
    this.domModalChallenges.classList.add("active");
    this.domModalChallenges.setAttribute("aria-hidden", "false");
    this.renderChallengeBrowser();
    if (linkedProblem) this.domChallengeProblemTitle.focus();
    else this.domChallengeTrackFilter.focus();
  }

  handleChallengesKeydown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      this.closeModals();
      return;
    }
    if (event.key !== "Tab") return;
    const dialog = this.domModalChallenges?.querySelector('[role="dialog"]');
    const focusable = Array.from(dialog?.querySelectorAll("button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], summary, [tabindex]:not([tabindex='-1'])") || [])
      .filter((node) => !node.hidden && node.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      dialog?.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  renderChallengeBrowser() {
    if (!this.domChallengeProblemList) return;
    const trackId = this.domChallengeTrackFilter.value || this.currentCourseId;
    const trackChallenges = this.challengeCatalog.filter((item) => trackId === "all" || item.courseId === trackId);
    const packIds = Array.from(new Set(trackChallenges.map((item) => item.packId).filter((id) => typeof id === "string" && id)));
    const previousPack = this.domChallengePackFilter.value;
    this.domChallengePackFilter.replaceChildren(new Option("All packs", "all"));
    this.challengePacks.filter((pack) => packIds.includes(pack.id)).sort((a, b) => (a.order || 0) - (b.order || 0))
      .forEach((pack) => this.domChallengePackFilter.add(new Option(pack.title, pack.id)));
    this.domChallengePackFilter.value = packIds.includes(previousPack) ? previousPack : "all";
    const topics = Array.from(new Set(trackChallenges.flatMap((item) => Array.isArray(item.topics) ? item.topics : [])))
      .filter((topic) => typeof topic === "string").sort((a, b) => a.localeCompare(b));
    const previousTopic = this.domChallengeTopicFilter.value;
    this.domChallengeTopicFilter.replaceChildren(new Option("All topics", "all"));
    topics.forEach((topic) => this.domChallengeTopicFilter.add(new Option(topic, topic)));
    this.domChallengeTopicFilter.value = topics.includes(previousTopic) ? previousTopic : "all";

    const difficulty = this.domChallengeDifficultyFilter.value;
    const topic = this.domChallengeTopicFilter.value;
    const status = this.domChallengeStatusFilter.value;
    const packId = this.domChallengePackFilter.value;
    const query = this.domChallengeSearch.value.trim().toLocaleLowerCase();
    const filtered = trackChallenges.filter((item) => {
      if (difficulty !== "all" && item.difficulty !== difficulty) return false;
      if (topic !== "all" && !(item.topics || []).includes(topic)) return false;
      if (status !== "all" && this.getChallengeStatus(item.id) !== status) return false;
      if (packId !== "all" && item.packId !== packId) return false;
      if (!query) return true;
      const courseName = this.courses[item.courseId]?.name || item.courseId;
      const pack = this.challengePacks.find((candidate) => candidate.id === item.packId);
      return [item.title, item.statement, courseName, pack?.title || "", ...(item.topics || [])].join(" ").toLocaleLowerCase().includes(query);
    });

    if (!filtered.some((item) => item.id === this.challengeSelectedId)) this.challengeSelectedId = filtered[0]?.id || null;
    this.domChallengeFilterCount.textContent = `${filtered.length} problem${filtered.length === 1 ? "" : "s"}`;
    this.renderChallengeStats(trackId);
    this.renderChallengePackCards(trackId, trackChallenges);
    this.renderChallengeRecommendedNext(trackId === "all" ? this.currentCourseId : trackId);
    this.renderChallengeProblemList(filtered);
    this.renderChallengeWorkspace();
  }

  getChallengeLearningContext(courseId) {
    const course = this.courses[courseId];
    if (!course) return { course: null, lesson: null, lessonIndex: -1, stage: "Beginner" };
    const allLessons = this.getFlattenedLessons(course);
    const lessons = allLessons.filter((lesson) => !lesson.supplemental);
    const currentLesson = courseId === this.currentCourseId
      ? this.getCurrentLesson()
      : allLessons.find((lesson) => !lesson.supplemental && !this.completedLessons.includes(lesson.id));
    let lessonIndex = currentLesson ? lessons.findIndex((lesson) => lesson.id === currentLesson.id) : -1;
    if (lessonIndex < 0 && currentLesson) {
      const fullIndex = allLessons.findIndex((lesson) => lesson.id === currentLesson.id);
      lessonIndex = lessons.findIndex((lesson) => allLessons.indexOf(lesson) >= fullIndex);
    }
    if (lessonIndex < 0) lessonIndex = Math.max(0, lessons.length - 1);
    lessonIndex = Math.min(Math.max(0, lessonIndex), Math.max(0, lessons.length - 1));
    const lesson = lessons[lessonIndex] || null;
    const coreUnits = course.units.filter((unit) => !unit.supplemental);
    const unitIndex = lesson ? coreUnits.findIndex((unit) => unit.lessons.some((item) => item.id === lesson.id)) : 0;
    const stageText = `${lesson?.unitTitle || ""} ${lesson?.level || ""} ${lesson?.stage || ""}`.toLocaleLowerCase();
    let stage = "";
    if (/professional|architecture|capstone|expert/.test(stageText)) stage = "Professional";
    else if (/advanced/.test(stageText)) stage = "Advanced";
    else if (/intermediate|core/.test(stageText)) stage = "Intermediate";
    else if (/beginner|foundation|stage 1/.test(stageText)) stage = "Beginner";
    if (!stage) {
      const unitCount = Math.max(1, coreUnits.length);
      const ratio = (unitIndex + 0.5) / unitCount;
      stage = ratio < 0.25 ? "Beginner" : ratio < 0.5 ? "Intermediate" : ratio < 0.75 ? "Advanced" : "Professional";
    }
    return { course, lesson, lessonIndex, stage };
  }

  renderChallengePackCards(trackId, trackChallenges) {
    if (!this.domChallengePackCards) return;
    this.domChallengePackCards.replaceChildren();
    const counts = new Map();
    for (const problem of trackChallenges) {
      if (!counts.has(problem.packId)) counts.set(problem.packId, { total: 0, solved: 0 });
      const count = counts.get(problem.packId);
      count.total += 1;
      if (this.getChallengeStatus(problem.id) === "solved") count.solved += 1;
    }
    const packs = this.challengePacks.filter((pack) => counts.has(pack.id)).sort((a, b) => (a.order || 0) - (b.order || 0));
    if (!packs.length) {
      this.domChallengePackCards.appendChild(this.challengeNode("p", "No packs are available for this track yet.", "challenge-empty-state"));
      return;
    }
    packs.forEach((pack) => {
      const count = counts.get(pack.id);
      const card = this.challengeNode("button", "", `challenge-pack-card${this.domChallengePackFilter.value === pack.id ? " selected" : ""}`);
      card.type = "button";
      card.dataset.challengePack = pack.id;
      card.setAttribute("aria-pressed", String(this.domChallengePackFilter.value === pack.id));
      card.append(
        this.challengeNode("strong", pack.title),
        this.challengeNode("span", pack.learningGoal || pack.summary || "Practice a connected set of challenges.", "challenge-pack-goal"),
        this.challengeNode("span", `${count.solved} / ${count.total} solved`, "challenge-pack-progress")
      );
      this.domChallengePackCards.appendChild(card);
    });
  }

  renderChallengeRecommendedNext(courseId) {
    if (!this.domChallengeRecommendedNext) return;
    this.domChallengeRecommendedNext.replaceChildren();
    const context = this.getChallengeLearningContext(courseId);
    const trackChallenges = this.challengeCatalog.filter((item) => item.courseId === courseId);
    if (!context.course || !trackChallenges.length) {
      this.domChallengeRecommendedNext.append(this.challengeNode("strong", "Recommended next"), this.challengeNode("p", "No challenges are registered for the active track yet."));
      return;
    }
    const lessonIds = new Map(this.getFlattenedLessons(context.course).map((lesson, index) => [lesson.id, index]));
    const stageCandidates = trackChallenges.filter((problem) => {
      const pack = this.challengePacks.find((item) => item.id === problem.packId);
      return String(pack?.recommendedStage || "").toLocaleLowerCase().includes(context.stage.toLocaleLowerCase());
    });
    const directUnsolved = context.lesson
      ? trackChallenges.filter((problem) => (problem.relatedLessonIds || []).includes(context.lesson.id) && this.getChallengeStatus(problem.id) !== "solved")
      : [];
    const stageUnsolved = stageCandidates.filter((problem) => this.getChallengeStatus(problem.id) !== "solved");
    const allUnsolved = trackChallenges.filter((problem) => this.getChallengeStatus(problem.id) !== "solved");
    const pool = directUnsolved.length ? directUnsolved : stageUnsolved.length ? stageUnsolved : allUnsolved;
    const score = (problem) => {
      const status = this.getChallengeStatus(problem.id);
      const direct = context.lesson && (problem.relatedLessonIds || []).includes(context.lesson.id) ? 100 : 0;
      const relatedIndices = (problem.relatedLessonIds || []).map((id) => lessonIds.get(id)).filter(Number.isInteger);
      const distance = relatedIndices.length ? Math.min(...relatedIndices.map((index) => Math.abs(index - context.lessonIndex))) : 1000;
      const progress = status === "unsolved" ? 30 : status === "attempted" ? 15 : 0;
      return direct + progress - Math.min(distance, 100);
    };
    const recommendation = [...pool].sort((a, b) => score(b) - score(a))[0];
    const title = this.challengeNode("strong", "Recommended next");
    const stage = this.challengeNode("span", `${context.course.name} · ${context.stage} stage`, "challenge-recommendation-context");
    this.domChallengeRecommendedNext.append(title, stage);
    if (!recommendation) {
      this.domChallengeRecommendedNext.appendChild(this.challengeNode("p", `All challenges for ${context.course.name} are solved. Continue with ${context.lesson?.title || "the track"} or revisit a completed pack.`));
      return;
    }
    const detail = this.challengeNode("p", context.lesson
      ? `Based on “${context.lesson.title}” and your current lesson position.`
      : "Based on your current course progress.");
    const button = this.challengeNode("button", `Open: ${recommendation.title}`, "challenge-recommendation-button");
    button.type = "button";
    button.dataset.challengeRecommendationId = recommendation.id;
    this.domChallengeRecommendedNext.append(detail, button);
  }

  renderLessonChallengeBridge(lesson) {
    if (!this.domLessonChallengeBridge || !this.domLessonChallengeBridgeList) return;
    const related = this.challengeCatalog.filter((problem) => problem.courseId === this.currentCourseId && (problem.relatedLessonIds || []).includes(lesson.id));
    this.domLessonChallengeBridgeList.replaceChildren();
    this.domLessonChallengeBridge.hidden = related.length === 0;
    related.forEach((problem) => {
      const item = this.challengeNode("li");
      const status = this.getChallengeStatus(problem.id);
      const button = this.challengeNode("button", "", "lesson-challenge-link");
      button.type = "button";
      button.dataset.lessonChallengeId = problem.id;
      const statusBadge = this.challengeNode("span", status === "solved" ? "Solved" : status === "attempted" ? "Attempted" : "Not solved", `challenge-status-badge status-${status}`);
      statusBadge.dataset.lessonChallengeStatus = problem.id;
      button.append(
        this.challengeNode("strong", problem.title),
        statusBadge
      );
      item.appendChild(button);
      this.domLessonChallengeBridgeList.appendChild(item);
    });
  }

  appendChallengeTrackStat(container, course) {
    const stats = this.getChallengeStats(course.id);
    const card = this.challengeNode("div", "", "challenge-stat-card");
    card.dataset.challengeStatsTrack = course.id;
    const name = this.challengeNode("strong", course.name);
    const result = this.challengeNode("span", `${stats.solved} / ${stats.total} solved · ${stats.points} points earned`);
    card.append(name, result);
    result.classList.add("challenge-stat-value");
    container.appendChild(card);
  }

  renderChallengeStats(trackId) {
    this.domChallengeTrackStats.replaceChildren();
    if (trackId !== "all") {
      const course = this.courses[trackId];
      if (course) this.appendChallengeTrackStat(this.domChallengeTrackStats, course);
      return;
    }
    const current = this.courses[this.currentCourseId];
    if (current) this.appendChallengeTrackStat(this.domChallengeTrackStats, current);
    const details = this.challengeNode("details", "", "challenge-all-track-stats");
    const summary = this.challengeNode("summary", "All track totals (supplemental cross-track view)");
    const grid = this.challengeNode("div", "", "challenge-stat-grid");
    Object.values(this.courses).filter((course) => this.challengeCatalog.some((item) => item.courseId === course.id))
      .forEach((course) => this.appendChallengeTrackStat(grid, course));
    details.append(summary, grid);
    this.domChallengeTrackStats.appendChild(details);
  }

  renderChallengeProblemList(challenges) {
    this.domChallengeProblemList.replaceChildren();
    if (!challenges.length) {
      this.domChallengeProblemList.appendChild(this.challengeNode("p", "No challenges match these filters.", "challenge-empty-state"));
      return;
    }
    challenges.forEach((problem) => {
      const selected = problem.id === this.challengeSelectedId;
      const status = this.getChallengeStatus(problem.id);
      const button = this.challengeNode("button", "", `challenge-problem-card${selected ? " selected" : ""}`);
      button.type = "button";
      button.dataset.challengeSelect = problem.id;
      button.setAttribute("aria-pressed", String(selected));
      const heading = this.challengeNode("strong", problem.title);
      const meta = this.challengeNode("span", `${this.courses[problem.courseId]?.name || problem.courseId} · ${problem.difficulty} · ${problem.points} points`, "challenge-problem-meta");
      const badgeRow = this.challengeNode("span", "", "challenge-problem-badges");
      const statusBadge = this.challengeNode("span", status === "solved" ? "Solved" : status === "attempted" ? "Attempted" : "Unsolved", `challenge-status-badge status-${status}`);
      statusBadge.dataset.challengeStatus = problem.id;
      badgeRow.appendChild(statusBadge);
      badgeRow.appendChild(this.challengeNode("span", problem.executionMode === "walkthrough" || problem.walkthroughOnly ? "Walkthrough" : "Local runner", `challenge-mode-badge ${problem.executionMode === "walkthrough" || problem.walkthroughOnly ? "walkthrough" : "runner"}`));
      this.challengeStyleLabels(problem).forEach((label) => badgeRow.appendChild(this.challengeNode("span", label, `challenge-style-badge style-${this.challengeStyleClass(label)}`)));
      button.append(heading, meta, badgeRow);
      this.domChallengeProblemList.appendChild(button);
    });
  }

  challengeStyleLabels(problem) {
    if (this.isWalkthroughChallenge(problem)) return ["Walkthrough"];
    if (problem.challengeStyle === "bug-hunt") return problem.courseId === "sql" ? ["Bug hunt", "SQL query"] : ["Bug hunt"];
    if (problem.courseId === "sql" || problem.challengeStyle === "sql") return ["SQL query"];
    if (problem.challengeStyle === "stdin") return ["Stdin CLI"];
    return ["Function contract"];
  }

  challengeStyleClass(label) {
    return String(label).toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  updateChallengeProgressViews(problem, renderSelectedProblem = true) {
    const status = this.getChallengeStatus(problem.id);
    const selectedStatus = this.domChallengeProblemBadges?.querySelector("[data-challenge-header-status]");
    if (selectedStatus && this.challengeSelectedId === problem.id) {
      selectedStatus.className = `challenge-status-badge status-${status}`;
      selectedStatus.textContent = status === "solved" ? "Solved" : status === "attempted" ? "Attempted" : "Unsolved";
    }
    this.domChallengeProblemList?.querySelectorAll("[data-challenge-status]").forEach((badge) => {
      if (badge.dataset.challengeStatus !== problem.id) return;
      badge.className = `challenge-status-badge status-${status}`;
      badge.textContent = status === "solved" ? "Solved" : status === "attempted" ? "Attempted" : "Unsolved";
    });
    this.domChallengeTrackStats?.querySelectorAll("[data-challenge-stats-track]").forEach((card) => {
      const course = this.courses[card.dataset.challengeStatsTrack];
      const result = card.querySelector(".challenge-stat-value");
      if (!course || !result) return;
      const stats = this.getChallengeStats(course.id);
      result.textContent = `${stats.solved} / ${stats.total} solved · ${stats.points} points earned`;
    });
    this.domChallengePackCards?.querySelectorAll("[data-challenge-pack]").forEach((card) => {
      const packId = card.dataset.challengePack;
      const packChallenges = this.challengeCatalog.filter((item) => item.packId === packId && (this.domChallengeTrackFilter.value === "all" || item.courseId === this.domChallengeTrackFilter.value));
      const solved = packChallenges.filter((item) => this.getChallengeStatus(item.id) === "solved").length;
      const progress = card.querySelector(".challenge-pack-progress");
      if (progress) progress.textContent = `${solved} / ${packChallenges.length} solved`;
    });
    this.updateChallengeHeaderCount();
    const selectedTrack = this.domChallengeTrackFilter?.value;
    this.renderChallengeRecommendedNext(!selectedTrack || selectedTrack === "all" ? this.currentCourseId : selectedTrack);
    this.domLessonChallengeBridgeList?.querySelectorAll("[data-lesson-challenge-status]").forEach((badge) => {
      if (badge.dataset.lessonChallengeStatus !== problem.id) return;
      badge.className = `challenge-status-badge status-${status}`;
      badge.textContent = status === "solved" ? "Solved" : status === "attempted" ? "Attempted" : "Not solved";
    });
    if (renderSelectedProblem && this.challengeSelectedId === problem.id) {
      const wasLocked = !this.domChallengeEditorial?.querySelector("details");
      const editorialWasOpen = Boolean(this.domChallengeEditorial?.querySelector("details")?.open);
      this.renderChallengeResults(problem);
      this.renderChallengeSubmissionHistory(problem);
      this.renderChallengeEditorial(problem);
      const editorial = this.domChallengeEditorial?.querySelector("details");
      if (editorial && editorialWasOpen) editorial.open = true;
      if (editorial && wasLocked && status === "solved") {
        editorial.classList.add("challenge-editorial-unlocked");
        window.setTimeout(() => editorial.classList.remove("challenge-editorial-unlocked"), 900);
      }
      this.updateChallengeRunnerControls(problem);
    }
  }

  selectCodingChallenge(problemId) {
    if (!this.challengeCatalog.some((item) => item.id === problemId)) return;
    this.challengeSelectedId = problemId;
    this.challengeHintLevels[problemId] = this.challengeHintLevels[problemId] || 0;
    this.renderChallengeBrowser();
    this.domChallengeProblemTitle.focus?.();
  }

  renderChallengeWorkspace() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId) || null;
    if (!problem) {
      this.domChallengeProblemTitle.textContent = "Select a challenge";
      this.domChallengeProblemBadges.replaceChildren();
      this.domChallengeTopicTags.replaceChildren();
      this.domChallengeStatement.replaceChildren();
      this.domChallengeConstraints.replaceChildren();
      this.domChallengeInputFormat.textContent = "";
      this.domChallengeOutputFormat.textContent = "";
      this.domChallengeSamples.replaceChildren();
      this.domChallengeRelatedLessons.replaceChildren();
      this.domChallengeExternalPanel.hidden = true;
      this.domChallengeHintsList.replaceChildren();
      this.domChallengeEditorial.replaceChildren();
      this.domChallengeSubmissionHistory.replaceChildren();
      this.domChallengeCodeEditor.value = "";
      this.domChallengeCodeEditor.disabled = true;
      this.domChallengeTakeaway.value = "";
      this.domChallengeTakeaway.disabled = true;
      this.domChallengeTakeawayStatus.textContent = "Saved with this challenge's progress - 0 / 1000 characters";
      this.domChallengeCustomInput.value = "";
      this.domChallengeCustomInput.disabled = true;
      this.domChallengeRunnerGuidance.textContent = "Choose a problem to see runner instructions.";
      this.domChallengeRuntimeNote.textContent = "";
      this.domChallengeTestResults.replaceChildren();
      this.updateChallengeRunnerControls(null);
      return;
    }

    const course = this.courses[problem.courseId];
    const walkthrough = this.isWalkthroughChallenge(problem);
    const status = this.getChallengeStatus(problem.id);
    this.domChallengeProblemTitle.textContent = problem.title;
    this.domChallengeModeTrack.textContent = `${course?.name || problem.courseId} · ${problem.difficulty} · ${walkthrough ? "Walkthrough / external tool" : "Local runner"}`;
    this.domChallengeProblemBadges.replaceChildren();
    const selectedStatus = this.challengeNode("span", status === "solved" ? "Solved" : status === "attempted" ? "Attempted" : "Unsolved", `challenge-status-badge status-${status}`);
    selectedStatus.dataset.challengeHeaderStatus = "true";
    this.domChallengeProblemBadges.append(
      this.challengeNode("span", problem.difficulty, `challenge-difficulty-badge difficulty-${String(problem.difficulty).toLowerCase()}`),
      this.challengeNode("span", walkthrough ? "Walkthrough / external tool" : "Local runner", `challenge-mode-badge ${walkthrough ? "walkthrough" : "runner"}`),
      selectedStatus,
      this.challengeNode("span", `${Number(problem.points) || 0} points`)
    );
    this.challengeStyleLabels(problem).forEach((label) => this.domChallengeProblemBadges.appendChild(this.challengeNode("span", label, `challenge-style-badge style-${this.challengeStyleClass(label)}`)));
    this.domChallengeTopicTags.replaceChildren();
    (Array.isArray(problem.topics) ? problem.topics : []).forEach((item) => this.domChallengeTopicTags.appendChild(this.challengeNode("span", item, "challenge-topic-tag")));
    this.renderChallengeProblemDetails(problem);
    this.renderChallengeExternalPanel(problem);
    this.renderChallengeHints(problem);
    this.renderChallengeEditorial(problem);
    this.renderChallengeSubmissionHistory(problem);

    this.domChallengeEditorLanguage.textContent = `${course?.name || problem.courseId} · ${problem.filename || "source file"}`;
    const savedDraft = this.progressStorage.getItem(`cc_challenge_bank_draft_${problem.id}`);
    this.domChallengeCodeEditor.value = savedDraft === null ? String(problem.starterCode || "") : savedDraft;
    this.domChallengeCodeEditor.disabled = false;
    this.domChallengeTakeaway.value = String(this.getChallengeRecord(problem.id)?.takeaway || "").slice(0, 1000);
    this.domChallengeTakeaway.disabled = false;
    this.domChallengeTakeawayStatus.textContent = `Saved with this challenge's progress - ${this.domChallengeTakeaway.value.length} / 1000 characters`;
    const savedCustomInput = this.progressStorage.getItem(`cc_challenge_bank_stdin_${problem.id}`);
    this.domChallengeCustomInput.value = savedCustomInput === null
      ? (problem.courseId === "sql" ? "{}" : "")
      : savedCustomInput;
    this.domChallengeCustomInput.disabled = walkthrough;
    this.domChallengeCustomInputLabel.hidden = walkthrough;
    this.domChallengeCustomInputCaption.textContent = problem.courseId === "sql" ? "SQL named bindings (JSON)" : "Custom input (stdin)";
    this.domChallengeCustomInputHelp.textContent = problem.courseId === "sql"
      ? "Enter a JSON object of safe named bindings. The first visible test setup SQL supplies the example tables."
      : "This text is sent as stdin for one local run.";
    this.domBtnChallengeReset.disabled = false;
    this.renderChallengeResults(problem);
    this.updateChallengeRunnerControls(problem);
    this.updateChallengeExternalVerification();
  }

  isWalkthroughChallenge(problem) {
    return Boolean(problem?.walkthroughOnly || problem?.executionMode === "walkthrough" || this.courses[problem?.courseId]?.catalog?.executionMode === "walkthrough");
  }

  renderChallengeProblemDetails(problem) {
    this.domChallengeStatement.replaceChildren();
    const paragraphs = String(problem.statement || "").split(/\n\s*\n/).filter((part) => part.trim());
    (paragraphs.length ? paragraphs : [String(problem.statement || "Problem statement is not available.")])
      .forEach((paragraph) => this.domChallengeStatement.appendChild(this.challengeNode("p", paragraph)));
    this.domChallengeConstraints.replaceChildren();
    (Array.isArray(problem.constraints) ? problem.constraints : []).forEach((constraint) => this.domChallengeConstraints.appendChild(this.challengeNode("li", constraint)));
    this.domChallengeInputFormat.textContent = String(problem.inputFormat || "Not specified.");
    this.domChallengeOutputFormat.textContent = String(problem.outputFormat || "Not specified.");
    this.domChallengeSamples.replaceChildren();
    (Array.isArray(problem.samples) ? problem.samples : []).forEach((sample, index) => {
      const card = this.challengeNode("article", "", "challenge-sample-card");
      card.appendChild(this.challengeNode("h5", `Sample ${index + 1}`));
      const input = this.challengeNode("div", "", "challenge-sample-pair");
      input.append(this.challengeNode("strong", "Input"), this.challengeNode("pre", sample.input ?? ""));
      const output = this.challengeNode("div", "", "challenge-sample-pair");
      output.append(this.challengeNode("strong", "Output"), this.challengeNode("pre", sample.output ?? ""));
      card.append(input, output);
      if (sample.explanation) card.appendChild(this.challengeNode("p", sample.explanation, "challenge-sample-explanation"));
      this.domChallengeSamples.appendChild(card);
    });
    this.domChallengeRelatedLessons.replaceChildren();
    const lessons = this.courses[problem.courseId] ? this.getFlattenedLessons(this.courses[problem.courseId]) : [];
    const related = Array.isArray(problem.relatedLessonIds) ? problem.relatedLessonIds : [];
    related.forEach((lessonId) => {
      const index = lessons.findIndex((lesson) => lesson.id === lessonId);
      if (index < 0) return;
      const lesson = lessons[index];
      const button = this.challengeNode("button", `${this.courses[problem.courseId].name}: ${lesson.title}`, "challenge-related-link");
      button.type = "button";
      button.dataset.challengeLesson = lesson.id;
      button.dataset.courseId = problem.courseId;
      button.dataset.lessonIndex = String(index);
      this.domChallengeRelatedLessons.appendChild(button);
    });
    if (!this.domChallengeRelatedLessons.childElementCount) {
      this.domChallengeRelatedLessons.appendChild(this.challengeNode("p", "No related lesson link is available for this challenge."));
    }
  }

  renderChallengeExternalPanel(problem) {
    const walkthrough = this.isWalkthroughChallenge(problem);
    this.domChallengeExternalPanel.hidden = !walkthrough;
    if (!walkthrough) return;
    const guidance = problem.officialToolGuidance && typeof problem.officialToolGuidance === "object" ? problem.officialToolGuidance : {};
    this.domChallengeExternalInstructions.textContent = String(guidance.instructions || "Use the language's own documented toolchain for this walkthrough-only challenge.");
    this.domChallengeExternalCommand.textContent = guidance.command ? `Suggested command: ${guidance.command}` : "Follow the language's official run instructions.";
    this.domChallengeExternalAcceptance.replaceChildren();
    (Array.isArray(problem.externalAcceptance) ? problem.externalAcceptance : []).forEach((item) => this.domChallengeExternalAcceptance.appendChild(this.challengeNode("li", item)));
    const docs = String(guidance.documentationUrl || "");
    try {
      const url = new URL(docs, window.location.href);
      const safeUrl = ["https:", "http:"].includes(url.protocol);
      this.domChallengeExternalDocs.hidden = !safeUrl;
      if (safeUrl) {
        this.domChallengeExternalDocs.href = url.href;
        this.domChallengeExternalDocs.textContent = `Official documentation: ${url.hostname}`;
      }
    } catch {
      this.domChallengeExternalDocs.hidden = true;
      this.domChallengeExternalDocs.removeAttribute("href");
    }
    const fingerprint = this.getCodeFingerprint(this.domChallengeCodeEditor.value);
    this.domChallengeExternalCheckbox.checked = this.challengeExternalConfirmations.get(problem.id) === fingerprint;
    this.updateChallengeExternalVerification();
  }

  renderChallengeHints(problem) {
    const hints = Array.isArray(problem.hints) ? problem.hints : [];
    const revealed = Math.min(hints.length, Math.max(0, Number(this.challengeHintLevels[problem.id]) || 0));
    this.domChallengeHintsSummary.textContent = `Progressive hints (${revealed} / ${hints.length} revealed)`;
    this.domChallengeHintsList.replaceChildren();
    hints.slice(0, revealed).forEach((hint) => this.domChallengeHintsList.appendChild(this.challengeNode("li", hint)));
    this.domChallengeHintsDisclosure.hidden = hints.length === 0;
    this.domBtnChallengeNextHint.disabled = revealed >= hints.length;
    this.domBtnChallengeNextHint.textContent = revealed >= hints.length ? "All hints revealed" : `Reveal hint ${revealed + 1}`;
  }

  revealNextChallengeHint() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem) return;
    const count = Array.isArray(problem.hints) ? problem.hints.length : 0;
    this.challengeHintLevels[problem.id] = Math.min(count, (Number(this.challengeHintLevels[problem.id]) || 0) + 1);
    this.renderChallengeHints(problem);
    this.domChallengeHintsList.lastElementChild?.scrollIntoView({ block: "nearest" });
  }

  renderChallengeEditorial(problem) {
    this.domChallengeEditorial.replaceChildren();
    if (this.getChallengeStatus(problem.id) !== "solved" && !this.challengeEditorialRevealed.has(problem.id)) {
      this.domChallengeEditorial.appendChild(this.challengeNode("p", "Try the problem before reading the approach or reference solution."));
      const button = this.challengeNode("button", "Reveal editorial and reference solution", "btn-cc");
      button.type = "button";
      button.dataset.challengeRevealEditorial = "true";
      this.domChallengeEditorial.appendChild(button);
      return;
    }
    const editorial = problem.editorial && typeof problem.editorial === "object" ? problem.editorial : {};
    const details = this.challengeNode("details", "", "challenge-disclosure");
    const summary = this.challengeNode("summary", "Editorial and reference solution");
    details.appendChild(summary);
    if (editorial.approach) details.appendChild(this.challengeNode("p", editorial.approach));
    const complexity = this.challengeNode("p", "", "challenge-complexity");
    complexity.append(this.challengeNode("strong", "Time: "), document.createTextNode(String(editorial.timeComplexity || "Not specified.")), document.createTextNode(" · "), this.challengeNode("strong", "Space: "), document.createTextNode(String(editorial.spaceComplexity || "Not specified.")));
    details.appendChild(complexity);
    if (Array.isArray(editorial.pitfalls) && editorial.pitfalls.length) {
      details.appendChild(this.challengeNode("h5", "Common pitfalls"));
      const pitfalls = this.challengeNode("ul");
      editorial.pitfalls.forEach((item) => pitfalls.appendChild(this.challengeNode("li", item)));
      details.appendChild(pitfalls);
    }
    details.appendChild(this.challengeNode("h5", "Reference solution"));
    const pre = this.challengeNode("pre", "", "challenge-reference-code");
    pre.appendChild(this.challengeNode("code", problem.referenceSolution || "Reference solution not provided."));
    details.appendChild(pre);
    this.domChallengeEditorial.appendChild(details);
  }

  revealChallengeEditorial() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem) return;
    if (this.getChallengeStatus(problem.id) !== "solved" && !window.confirm("This will reveal the suggested approach and reference solution. Continue after making your own attempt?")) return;
    this.challengeEditorialRevealed.add(problem.id);
    this.renderChallengeEditorial(problem);
  }

  renderChallengeSubmissionHistory(problem) {
    this.domChallengeSubmissionHistory.replaceChildren();
    const record = this.getChallengeRecord(problem.id);
    const submissions = Array.isArray(record?.submissions) ? record.submissions.slice(-10).reverse() : [];
    if (!submissions.length) {
      this.domChallengeSubmissionHistory.appendChild(this.challengeNode("p", "No runs recorded yet."));
      return;
    }
    submissions.forEach((submission) => {
      const entry = this.challengeNode("article", "", "challenge-history-item");
      const date = Number.isFinite(Date.parse(submission.submittedAt)) ? new Date(submission.submittedAt).toLocaleString() : "Saved run";
      const mode = submission.mode === "learner-reported-external" ? "Learner-reported external run" : submission.mode === "sample-run" ? "Sample tests" : submission.mode === "custom-run" ? "Custom input" : "Submission";
      entry.append(
        this.challengeNode("strong", submission.verdict || "Run recorded"),
        this.challengeNode("span", `${mode} · ${submission.passedCases} / ${submission.totalCases} passed · ${submission.durationMs} ms`),
        this.challengeNode("time", date)
      );
      this.domChallengeSubmissionHistory.appendChild(entry);
    });
  }

  updateChallengeRunnerControls(problem) {
    const state = this.getChallengeExecutionState(problem);
    const testCases = Array.isArray(problem?.testCases) ? problem.testCases : [];
    const visibleTests = testCases.filter((test) => !test.hidden);
    const hasTests = testCases.length > 0;
    const canRun = Boolean(problem && state.available && !this.challengeRunning);
    this.domBtnChallengeRunSamples.disabled = !canRun || visibleTests.length === 0;
    this.domBtnChallengeRunCustom.disabled = !canRun;
    this.domBtnChallengeSubmit.disabled = !canRun || !hasTests;
    this.domChallengeRunnerState.className = `challenge-status-badge ${this.challengeRunning ? "running" : state.kind}`;
    this.domChallengeRunnerState.textContent = this.challengeRunning ? "Running" : state.label;
    this.domChallengeRuntimeNote.textContent = state.message;
    this.domChallengeRunnerGuidance.textContent = state.guidance;
  }

  getChallengeExecutionState(problem) {
    if (!problem) return { available: false, kind: "", label: "Ready", message: "", guidance: "Choose a problem to see runner instructions." };
    if (this.isWalkthroughChallenge(problem)) {
      return { available: false, kind: "walkthrough", label: "Walkthrough", message: "This track is walkthrough-only. The app does not send or execute this code.", guidance: "Use the checklist and official-tool guidance in the statement pane; external verification is learner-reported." };
    }
    const runtime = this.runtimeInventory?.[problem.courseId];
    if (!this.runtimeInventory || !runtime) {
      return { available: false, kind: "unavailable", label: "Checking runtime", message: "Local runtime status is unavailable. Start or reload the course with npm start to check this track's runner.", guidance: "Run and Submit stay disabled until this app can confirm the local runtime." };
    }
    if (!runtime.available) {
      return { available: false, kind: "unavailable", label: "Unavailable", message: `${runtime.label || problem.courseId} is unavailable. ${runtime.detail || "Install the documented toolchain and restart the course."}`, guidance: "Run and Submit are disabled because the server reports that this runtime is unavailable." };
    }
    if (problem.executionMode !== "runner") {
      return { available: false, kind: "unavailable", label: "Not configured", message: "This challenge is not marked for local execution.", guidance: "Use its walkthrough guidance and external acceptance criteria." };
    }
    return { available: true, kind: "ready", label: "Ready", message: `Local runner available · ${runtime.label || problem.courseId}.`, guidance: "Visible samples are shown before submission. Hidden tests reveal only pass/fail and timing." };
  }

  renderChallengeResults(problem) {
    this.domChallengeTestResults.replaceChildren();
    const run = problem ? this.challengeLastResults[problem.id] : null;
    if (!run) {
      this.domChallengeTestResults.appendChild(this.challengeNode("p", "Run the visible samples, try custom input, or submit for all test cases.", "challenge-empty-state"));
      return;
    }
    const summary = this.challengeNode("div", "", "challenge-run-summary");
    summary.append(
      this.challengeNode("strong", run.verdict, `challenge-verdict-badge verdict-${this.challengeVerdictClass(run.verdict)}`),
      this.challengeNode("span", `${run.passedCases} / ${run.totalCases} passed · ${run.durationMs} ms`)
    );
    this.domChallengeTestResults.appendChild(summary);
    (run.cases || []).forEach((item) => {
      const card = this.challengeNode("article", "", `challenge-case-result${item.passed ? " passed" : " failed"}`);
      const title = item.hidden ? `Hidden case ${item.hiddenIndex}` : (item.name || "Sample case");
      card.append(
        this.challengeNode("strong", title),
        this.challengeNode("span", item.passed ? "Passed" : item.verdict, `challenge-case-state ${item.passed ? "case-passed" : "case-failed"}`),
        this.challengeNode("span", `${item.durationMs} ms`, "challenge-case-duration")
      );
      if (item.hidden) {
        if (!item.passed && item.hint) card.appendChild(this.challengeNode("p", `Hint: ${item.hint}`, "challenge-case-hint"));
      } else {
        if (item.inputSummary !== undefined) this.appendChallengeOutput(card, item.inputLabel || "Input", item.inputSummary);
        if (item.expected !== undefined) this.appendChallengeOutput(card, "Expected", item.expected);
        if (item.actual !== undefined) this.appendChallengeOutput(card, "Actual stdout", item.actual);
        if (item.stderr) this.appendChallengeOutput(card, "stderr", item.stderr);
        if (!item.passed && item.verdict === "Wrong Answer") {
          const tip = this.challengeWrongAnswerTip(item);
          if (tip) card.appendChild(this.challengeNode("p", tip, "challenge-output-diagnostic"));
        }
      }
      this.domChallengeTestResults.appendChild(card);
    });
  }

  appendChallengeOutput(container, label, value) {
    const block = this.challengeNode("div", "", "challenge-output-block");
    block.append(this.challengeNode("strong", label), this.challengeNode("pre", value));
    container.appendChild(block);
  }

  challengeWrongAnswerTip(item) {
    const actual = String(item.actual === "(no output)" ? "" : item.actual || "");
    const expected = String(item.expected || "");
    if (!actual.trim() && expected.trim()) return "Diagnostic: stdout is blank. Check that your solution prints or returns the required result for this case.";
    if (actual.trim() && expected.trim() && actual.trim() !== expected.trim() && actual.trim().toLocaleLowerCase() === expected.trim().toLocaleLowerCase()) {
      return "Diagnostic: the text differs only by letter case. Output matching is case-sensitive.";
    }
    if (actual !== expected && actual.trim() === expected.trim()) {
      return "Diagnostic: leading and trailing whitespace is ignored for expected-output checks. If this case still fails, inspect internal spacing, line breaks, labels, or additional acceptance checks.";
    }
    if (actual.replace(/\s+/g, "") === expected.replace(/\s+/g, "") && actual !== expected) {
      return "Diagnostic: the non-whitespace characters match, but spacing or line breaks differ. Compare each output line with the required format.";
    }
    return "Diagnostic: compare capitalization, blank lines, separators, and the exact output shape with the expected result.";
  }

  challengeVerdictClass(verdict) {
    if (verdict === "Accepted") return "accepted";
    if (verdict === "Wrong Answer") return "wrong-answer";
    if (verdict === "Compile Error") return "compile-error";
    if (verdict === "Time Limit Exceeded") return "time-limit";
    if (verdict === "Output Limit Exceeded") return "output-limit";
    if (verdict === "Runtime Error") return "runtime-error";
    return "neutral";
  }

  saveChallengeDraft() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem) return;
    this.progressStorage.setItem(`cc_challenge_bank_draft_${problem.id}`, this.domChallengeCodeEditor.value);
  }

  saveChallengeTakeaway() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem || !this.domChallengeTakeaway) return;
    const takeaway = String(this.domChallengeTakeaway.value || "").slice(0, 1000);
    if (this.domChallengeTakeaway.value !== takeaway) this.domChallengeTakeaway.value = takeaway;
    const map = Object.assign(Object.create(null), this.getChallengeProgressMap());
    const previous = this.getChallengeRecord(problem.id);
    if (!previous && !takeaway) {
      this.domChallengeTakeawayStatus.textContent = "Saved with this challenge's progress - 0 / 1000 characters";
      return;
    }
    const now = new Date().toISOString();
    const value = previous ? { ...previous } : {
      status: "attempted",
      bestPassed: 0,
      totalCases: Array.isArray(problem.testCases) ? problem.testCases.length : 0,
      points: 0,
      solvedAt: null,
      mode: this.isWalkthroughChallenge(problem) ? "learner-reported-external" : "local-runner",
      codeFingerprint: "",
      submissions: []
    };
    value.takeaway = takeaway;
    value.updatedAt = now;
    map[problem.id] = value;
    const saved = this.progressStorage.setItem("cc_challenge_bank_progress_v1", JSON.stringify(map));
    this.domChallengeTakeawayStatus.textContent = saved
      ? `Saved with this challenge's progress - ${takeaway.length} / 1000 characters`
      : "This note could not be saved. Check browser storage availability.";
    if (!previous && saved) {
      this.domChallengeProblemList?.querySelectorAll("[data-challenge-status]").forEach((badge) => {
        if (badge.dataset.challengeStatus !== problem.id) return;
        badge.className = "challenge-status-badge status-attempted";
        badge.textContent = "Attempted";
      });
      this.domLessonChallengeBridgeList?.querySelectorAll("[data-lesson-challenge-status]").forEach((badge) => {
        if (badge.dataset.lessonChallengeStatus !== problem.id) return;
        badge.className = "challenge-status-badge status-attempted";
        badge.textContent = "Attempted";
      });
    }
  }

  saveChallengeCustomInput() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem || this.isWalkthroughChallenge(problem)) return;
    this.progressStorage.setItem(`cc_challenge_bank_stdin_${problem.id}`, this.domChallengeCustomInput.value);
  }

  resetChallengeDraft() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem) return;
    if (this.domChallengeCodeEditor.value !== String(problem.starterCode || "") && !window.confirm("Replace this challenge's saved draft with its starter code?")) return;
    this.domChallengeCodeEditor.value = String(problem.starterCode || "");
    this.saveChallengeDraft();
    this.updateChallengeExternalVerification();
  }

  updateChallengeExternalConfirmation() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem || !this.isWalkthroughChallenge(problem)) return;
    if (this.domChallengeExternalCheckbox.checked) this.challengeExternalConfirmations.set(problem.id, this.getCodeFingerprint(this.domChallengeCodeEditor.value));
    else this.challengeExternalConfirmations.delete(problem.id);
    this.updateChallengeExternalVerification();
  }

  updateChallengeExternalVerification() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem || !this.isWalkthroughChallenge(problem)) return;
    const code = String(this.domChallengeCodeEditor.value || "");
    const fingerprint = this.getCodeFingerprint(code);
    const changed = Boolean(code.trim()) && code.trim() !== String(problem.starterCode || "").trim();
    const confirmed = this.challengeExternalConfirmations.get(problem.id) === fingerprint;
    const alreadyRecorded = this.getChallengeRecord(problem.id)?.submissions?.some((item) => item.mode === "learner-reported-external" && item.codeFingerprint === fingerprint);
    this.domChallengeExternalCheckbox.disabled = !changed || Boolean(alreadyRecorded);
    this.domChallengeExternalCheckbox.checked = changed && confirmed && !alreadyRecorded;
    this.domBtnChallengeExternalVerify.disabled = !changed || !confirmed || Boolean(alreadyRecorded);
    this.domBtnChallengeExternalVerify.textContent = alreadyRecorded ? "Verification saved for this code" : "Record external verification";
    this.domChallengeExternalStatus.textContent = alreadyRecorded
      ? "This exact code version has learner-reported verification saved. The app did not run it."
      : changed
        ? "Check the statement's acceptance list, run this version with the documented tool, then confirm here."
        : "Edit the starter code before recording learner-reported external verification.";
  }

  recordChallengeProgress(problem, event) {
    const map = Object.assign(Object.create(null), this.getChallengeProgressMap());
    const previous = this.getChallengeRecord(problem.id) || {};
    const now = new Date().toISOString();
    const submissions = Array.isArray(previous.submissions) ? previous.submissions.slice(-9) : [];
    const totalCases = Math.max(
      0,
      Number(event.totalCases) || 0,
      Number(previous.totalCases) || 0,
      Number(previous.bestPassed) || 0
    );
    const passedCases = Math.max(0, Math.min(totalCases, Number(event.passedCases) || 0));
    const solved = Boolean(event.solved || previous.status === "solved");
    const submission = {
      submittedAt: now,
      mode: event.mode,
      verdict: String(event.verdict || "Run recorded").slice(0, 100),
      passedCases,
      totalCases,
      durationMs: Math.max(0, Math.floor(Number(event.durationMs) || 0)),
      codeFingerprint: String(event.codeFingerprint || "").slice(0, 64)
    };
    submissions.push(submission);
    map[problem.id] = {
      status: solved ? "solved" : "attempted",
      bestPassed: Math.max(Number(previous.bestPassed) || 0, passedCases),
      totalCases,
      points: solved ? Math.max(0, Number(problem.points) || Number(previous.points) || 0) : Math.max(0, Number(previous.points) || 0),
      solvedAt: previous.solvedAt || (event.solved ? now : null),
      updatedAt: now,
      mode: event.mode === "learner-reported-external" ? "learner-reported-external" : "local-runner",
      codeFingerprint: submission.codeFingerprint,
      submissions: submissions.slice(-10),
      ...(typeof previous.takeaway === "string" ? { takeaway: previous.takeaway } : {})
    };
    if (!this.progressStorage.setItem("cc_challenge_bank_progress_v1", JSON.stringify(map))) {
      this.domChallengeRuntimeNote.textContent = "This run finished, but browser storage could not save challenge progress.";
      return false;
    }
    this.updateChallengeHeaderCount();
    return true;
  }

  recordChallengeExternalVerification() {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem || !this.isWalkthroughChallenge(problem)) return;
    const code = String(this.domChallengeCodeEditor.value || "");
    const fingerprint = this.getCodeFingerprint(code);
    if (!code.trim() || code.trim() === String(problem.starterCode || "").trim() || this.challengeExternalConfirmations.get(problem.id) !== fingerprint) {
      this.updateChallengeExternalVerification();
      return;
    }
    const criteriaCount = Array.isArray(problem.externalAcceptance) ? problem.externalAcceptance.length : 0;
    if (this.recordChallengeProgress(problem, {
      mode: "learner-reported-external",
      verdict: "Learner-reported external verification",
      passedCases: criteriaCount,
      totalCases: criteriaCount,
      durationMs: 0,
      codeFingerprint: fingerprint,
      solved: true
    })) {
      this.challengeExternalConfirmations.delete(problem.id);
      this.challengeLastResults[problem.id] = {
        verdict: "Learner-reported external verification",
        passedCases: criteriaCount,
        totalCases: criteriaCount,
        durationMs: 0,
        cases: []
      };
      this.domChallengeExternalStatus.textContent = "Saved as learner-reported external verification. This app did not execute the code.";
      this.updateChallengeProgressViews(problem, true);
    }
  }

  formatChallengeValue(value) {
    if (typeof value === "string") return value;
    try { return JSON.stringify(value, null, 2); }
    catch { return String(value); }
  }

  canonicalChallengeValue(value) {
    if (Array.isArray(value)) return value.map((item) => this.canonicalChallengeValue(item));
    if (value && typeof value === "object") {
      return Object.keys(value).sort().reduce((result, key) => {
        result[key] = this.canonicalChallengeValue(value[key]);
        return result;
      }, {});
    }
    return value;
  }

  async executeChallengeCase(problem, code, testCase, overrides = {}) {
    const payload = {
      language: problem.courseId,
      code,
      filename: problem.filename || `Main.${String(this.courses[problem.courseId]?.catalog?.extension || "txt").replace(/^\./, "")}`,
      stdin: overrides.stdin ?? testCase.stdin ?? "",
      harness: overrides.harness ?? testCase.harness ?? "",
      prefix: overrides.prefix ?? testCase.prefix ?? "",
      bindings: overrides.bindings ?? testCase.bindings
    };
    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) {
        return { ok: false, stdout: "", stderr: String(data?.error || "The local runner returned an error."), exitCode: -1, durationMs: 0, timedOut: false, outputTruncated: false };
      }
      const duration = Number(data?.durationMs);
      return {
        ok: data?.ok === true,
        stdout: String(data?.stdout ?? ""),
        stderr: String(data?.stderr ?? data?.error ?? ""),
        exitCode: Number.isInteger(data?.exitCode) ? data.exitCode : -1,
        durationMs: Number.isFinite(duration) && duration >= 0 ? Math.floor(duration) : 0,
        timedOut: data?.timedOut === true,
        outputTruncated: data?.outputTruncated === true,
        stage: typeof data?.stage === "string" ? data.stage : "",
        unavailable: data?.unavailable === true
      };
    } catch (error) {
      return { ok: false, stdout: "", stderr: error?.message || "Could not reach the local runner.", exitCode: -1, durationMs: 0, timedOut: false, outputTruncated: false };
    }
  }

  evaluateChallengeCase(testCase, result) {
    const stdout = String(result.stdout || "");
    const stderr = String(result.stderr || "");
    const expectedError = typeof testCase.expectedErrorIncludes === "string" && testCase.expectedErrorIncludes.length > 0;
    let matches = true;
    if (Object.hasOwn(testCase, "expectedJson")) {
      try {
        matches = JSON.stringify(this.canonicalChallengeValue(JSON.parse(stdout))) === JSON.stringify(this.canonicalChallengeValue(testCase.expectedJson));
      } catch { matches = false; }
    } else if (Object.hasOwn(testCase, "expectedOutput")) {
      matches = stdout.trim() === String(testCase.expectedOutput).trim();
    }
    if (Array.isArray(testCase.expectedIncludes)) matches = matches && testCase.expectedIncludes.every((item) => stdout.includes(String(item)));
    if (Array.isArray(testCase.expectedExcludes)) matches = matches && testCase.expectedExcludes.every((item) => !stdout.includes(String(item)));
    const passed = expectedError
      ? !result.ok && stderr.includes(testCase.expectedErrorIncludes)
      : result.ok && matches;
    let verdict = "Accepted";
    if (!passed) {
      if (result.timedOut) verdict = "Time Limit Exceeded";
      else if (result.outputTruncated) verdict = "Output Limit Exceeded";
      else if (result.stage === "compile") verdict = "Compile Error";
      else if (!result.ok) verdict = "Runtime Error";
      else verdict = "Wrong Answer";
    }
    return { passed, verdict };
  }

  async runChallenge(action) {
    const problem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId);
    if (!problem || this.challengeRunning || this.isWalkthroughChallenge(problem)) return;
    const execution = this.getChallengeExecutionState(problem);
    if (!execution.available) {
      this.domChallengeRuntimeNote.textContent = execution.message;
      return;
    }
    const allTests = Array.isArray(problem.testCases) ? problem.testCases : [];
    let tests = action === "samples" ? allTests.filter((item) => !item.hidden) : allTests;
    let overrides = {};
    if (action === "custom") {
      if (problem.courseId === "sql") {
        let bindings;
        try {
          bindings = JSON.parse(this.domChallengeCustomInput.value.trim() || "{}");
          if (!bindings || typeof bindings !== "object" || Array.isArray(bindings)) throw new Error("Use a JSON object of named SQL bindings, such as {\"min_id\": 2}.");
        } catch (error) {
          this.domChallengeRuntimeNote.textContent = error.message || "SQL bindings must be valid JSON.";
          this.domChallengeCustomInput.focus();
          return;
        }
        const visibleSetup = allTests.find((item) => !item.hidden) || {};
        overrides = { stdin: "", prefix: visibleSetup.prefix || "", harness: visibleSetup.harness || "", bindings };
      } else {
        overrides = { stdin: this.domChallengeCustomInput.value };
      }
      tests = [{ id: "custom-input", name: "Custom input", hidden: false }];
    }
    if (!tests.length) {
      this.domChallengeRuntimeNote.textContent = action === "samples" ? "This challenge has no visible sample tests to run." : "This challenge has no executable test cases.";
      return;
    }

    const code = this.domChallengeCodeEditor.value;
    const caseResults = [];
    let durationMs = 0;
    this.challengeRunning = true;
    this.updateChallengeRunnerControls(problem);
    this.domChallengeTestResults.replaceChildren(this.challengeNode("p", "Running test cases in order…", "challenge-empty-state"));
    try {
      for (let index = 0; index < tests.length; index += 1) {
        const testCase = tests[index];
        const result = await this.executeChallengeCase(problem, code, testCase, overrides);
        if (result.unavailable) {
          const runtime = this.runtimeInventory?.[problem.courseId];
          if (runtime) {
            runtime.available = false;
            runtime.detail = result.stderr || "The local runner reported that this runtime is unavailable.";
          }
          this.challengeLastResults[problem.id] = {
            mode: action,
            verdict: "Runtime unavailable",
            passedCases: 0,
            totalCases: 0,
            durationMs: result.durationMs,
            cases: []
          };
          this.domChallengeRuntimeNote.textContent = result.stderr || "The local runner reported that this runtime is unavailable. Restart the course after installing the toolchain.";
          this.renderChallengeResults(problem);
          return;
        }
        const evaluated = action === "custom" ? { passed: result.ok, verdict: result.ok ? "Completed" : this.evaluateChallengeCase({}, result).verdict } : this.evaluateChallengeCase(testCase, result);
        durationMs += result.durationMs;
        const hidden = action !== "custom" && Boolean(testCase.hidden);
        caseResults.push({
          hidden,
          hiddenIndex: hidden ? tests.slice(0, index + 1).filter((item) => item.hidden).length : 0,
          name: hidden ? "" : String(testCase.name || (action === "custom" ? "Custom input" : `Sample ${index + 1}`)),
          passed: evaluated.passed,
          verdict: evaluated.verdict,
          durationMs: result.durationMs,
          hint: hidden && !evaluated.passed ? String(testCase.hint || "") : "",
          inputLabel: problem.courseId === "sql" ? "SQL bindings" : "Input / stdin",
          inputSummary: hidden || action === "custom" ? undefined : problem.courseId === "sql"
            ? this.formatChallengeValue(testCase.bindings || {})
            : String(testCase.stdin ?? testCase.input ?? ""),
          expected: hidden || action === "custom" ? undefined : Object.hasOwn(testCase, "expectedJson") ? this.formatChallengeValue(testCase.expectedJson) : Object.hasOwn(testCase, "expectedOutput") ? String(testCase.expectedOutput) : undefined,
          actual: hidden ? undefined : result.stdout || (result.ok ? "(no output)" : ""),
          stderr: hidden ? "" : result.stderr
        });
      }
      const passedCases = caseResults.filter((item) => item.passed).length;
      const failedCase = caseResults.find((item) => !item.passed);
      const verdict = failedCase ? failedCase.verdict : action === "custom" ? "Completed" : "Accepted";
      this.challengeLastResults[problem.id] = { mode: action, verdict, passedCases, totalCases: caseResults.length, durationMs, cases: caseResults };
      const progressMode = action === "submit" ? "submission" : action === "samples" ? "sample-run" : "custom-run";
      this.recordChallengeProgress(problem, {
        mode: progressMode,
        verdict,
        passedCases: action === "custom" ? 0 : passedCases,
        totalCases: allTests.length,
        durationMs,
        codeFingerprint: this.getCodeFingerprint(code),
        solved: action === "submit" && caseResults.length === allTests.length && passedCases === allTests.length
      });
    } finally {
      this.challengeRunning = false;
      if (this.domModalChallenges?.classList.contains("active")) {
        this.updateChallengeProgressViews(problem, this.challengeSelectedId === problem.id);
        const selectedProblem = this.challengeCatalog.find((item) => item.id === this.challengeSelectedId) || null;
        this.updateChallengeRunnerControls(selectedProblem);
      }
    }
  }

  getAdaptiveExamRecords() {
    const raw = this.progressStorage.getItem("cc_adaptive_exam_v1");
    if (raw === null) return Object.create(null);
    const inspected = this.inspectProgressRaw("cc_adaptive_exam_v1", raw);
    if (!inspected.valid) {
      this.progressStorage.markProblem("cc_adaptive_exam_v1", inspected.reason);
      return inspected.recovered || Object.create(null);
    }
    return inspected.value;
  }

  getAdaptiveExamTier(rating) {
    const value = Number.isFinite(Number(rating)) ? Number(rating) : 1000;
    if (value < 850) return "Beginner";
    if (value < 1100) return "Intermediate";
    if (value < 1400) return "Advanced";
    return "Mastery";
  }

  updateAdaptiveExamHeader() {
    if (!this.domExamRatingBadge) return;
    const records = this.getAdaptiveExamRecords();
    const record = records[this.currentCourseId];
    const rating = Number.isSafeInteger(record?.rating) ? record.rating : 1000;
    const tier = this.getAdaptiveExamTier(rating);
    this.domExamRatingBadge.textContent = `${tier} · ${rating}`;
    this.domExamRatingBadge.setAttribute("aria-label", `${this.courses[this.currentCourseId]?.name || this.currentCourseId} exam tier ${tier}, rating ${rating}`);
    this.domBtnOpenExam?.setAttribute("aria-label", `Open Teaching Exam for ${this.courses[this.currentCourseId]?.name || this.currentCourseId}; ${tier} tier, rating ${rating}`);
  }

  populateAdaptiveExamSetup() {
    if (!this.domExamTrackSelect) return;
    this.domExamTrackSelect.replaceChildren();
    Object.values(this.courses).forEach((course) => {
      const option = document.createElement("option");
      option.value = course.id;
      option.textContent = course.name;
      this.domExamTrackSelect.appendChild(option);
    });
    this.domExamTrackSelect.value = this.currentCourseId;
    this.domExamMixTrackList?.replaceChildren();
    Object.values(this.courses).forEach((course) => {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = course.id;
      checkbox.checked = course.id === this.currentCourseId;
      checkbox.dataset.examMixCourse = course.id;
      label.append(checkbox, document.createTextNode(course.name));
      this.domExamMixTrackList.appendChild(label);
    });
    this.populateAdaptiveExamTechStacks();
    this.updateExamModeControls();
  }

  populateAdaptiveExamTechStacks() {
    if (!this.domExamTechStackSelect) return;
    const catalog = window.POLYGLOT_TECH_STACKS;
    const stacks = Array.isArray(catalog?.stacks) ? catalog.stacks : [];
    this.domExamTechStackSelect.replaceChildren();
    const domains = new Map((Array.isArray(catalog?.domains) ? catalog.domains : []).map((domain) => [domain.id, domain.name]));
    const groups = new Map();
    stacks.forEach((stack) => {
      const label = domains.get(stack.domain) || "Other";
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(stack);
    });
    [...groups.entries()].sort(([left], [right]) => left.localeCompare(right)).forEach(([label, groupStacks]) => {
      const group = document.createElement("optgroup");
      group.label = label;
      groupStacks.forEach((stack) => {
        const option = document.createElement("option");
        option.value = String(stack.id);
        option.textContent = String(stack.name || stack.id);
        group.appendChild(option);
      });
      this.domExamTechStackSelect.appendChild(group);
    });
  }

  updateExamModeControls() {
    const mode = this.domExamModeSelect?.value || "endless";
    if (this.domExamGauntletOptions) this.domExamGauntletOptions.hidden = mode !== "gauntlet";
    if (this.domExamMixTracks) this.domExamMixTracks.hidden = mode !== "polyglot-mix";
    if (this.domExamTechStackOptions) this.domExamTechStackOptions.hidden = mode !== "tech-stacks";
    if (this.domExamSessionNote) {
      const notes = {
        endless: "Endless Tutor adapts to your answers. Pause and resume whenever you need a break.",
        gauntlet: "Boss Round questions appear every fifth question. The timer pauses when you pause and is cleared when this modal closes.",
        "weak-spots": "Prioritizes topics you have missed, confident misses, and due skills that map to this track's existing spaced-review prompts.",
        "polyglot-mix": "Supplemental mode: choose multiple tracks. Ratings and saved results remain separate for every track.",
        "tech-stacks": "Walkthrough-only architecture questions about selected stacks. No code is run or deployed; answers use the existing study-result records for their linked language tracks."
      };
      this.domExamSessionNote.textContent = notes[mode] || notes.endless;
    }
  }

  openAdaptiveExamModal() {
    if (!this.domModalExam) return;
    this.closeModals();
    this.modalReturnFocus = document.activeElement;
    this.populateAdaptiveExamSetup();
    this.domExamModalSetOpen(true);
    this.renderAdaptiveExamTelemetry(this.currentCourseId);
    this.domExamSessionStatus.textContent = this.adaptiveExam
      ? `Ready for ${this.courses[this.currentCourseId]?.name || this.currentCourseId}.`
      : "The adaptive exam engine did not load. Reload the page after checking its script file.";
    this.domExamStartButton.disabled = !this.adaptiveExam;
    this.domExamDialog?.focus();
    this.domExamModeSelect?.focus();
  }

  domExamModalSetOpen(isOpen) {
    this.domModalExam?.classList.toggle("active", Boolean(isOpen));
    this.domModalExam?.setAttribute("aria-hidden", String(!isOpen));
  }

  startAdaptiveExam(options = {}) {
    if (!this.adaptiveExam) return;
    this.clearAdaptiveExamTimer();
    if (this.examSession) this.adaptiveExam.endSession(this.examSession);
    if (this.domExamTrackSelect) this.domExamTrackSelect.disabled = false;
    if (this.domExamModeSelect) this.domExamModeSelect.disabled = false;
    this.domExamMixTrackList?.querySelectorAll("input").forEach((item) => { item.disabled = false; });
    if (this.domExamTechStackSelect) this.domExamTechStackSelect.disabled = false;
    const replayCandidates = Array.isArray(options.replayTopics) ? options.replayTopics.filter((item) => this.courses[item.courseId] && typeof item.topic === "string") : null;
    const replayTopics = replayCandidates?.length ? replayCandidates : null;
    const replayCourseIds = replayTopics ? [...new Set(replayTopics.map((item) => item.courseId))] : [];
    const selectedTrack = replayCourseIds[0] || this.domExamTrackSelect.value || this.currentCourseId;
    const mode = replayTopics ? (replayCourseIds.length > 1 ? "polyglot-mix" : "endless") : (this.domExamModeSelect.value || "endless");
    const stackRecords = Array.isArray(window.POLYGLOT_TECH_STACKS?.stacks) ? window.POLYGLOT_TECH_STACKS.stacks : [];
    const selectedStackOptions = [...(this.domExamTechStackSelect?.selectedOptions || [])].map((option) => option.value);
    const stackIds = mode === "tech-stacks"
      ? (Array.isArray(options.stackIds) ? [...new Set(options.stackIds)] : selectedStackOptions.length ? selectedStackOptions : stackRecords.map((stack) => stack.id))
      : null;
    if (replayTopics) {
      this.domExamTrackSelect.value = selectedTrack;
      this.domExamModeSelect.value = mode;
      this.domExamMixTrackList?.querySelectorAll("[data-exam-mix-course]").forEach((item) => { item.checked = replayCourseIds.includes(item.value); });
      this.updateExamModeControls();
    }
    const mixCourseIds = mode === "tech-stacks"
      ? [...new Set(stackRecords.filter((stack) => stackIds.includes(stack.id)).flatMap((stack) => stack.relatedCourseIds || []).filter((courseId) => Boolean(this.courses[courseId])))]
      : replayTopics
      ? replayCourseIds
      : mode === "polyglot-mix"
        ? [...this.domExamMixTrackList.querySelectorAll("[data-exam-mix-course]:checked")].map((item) => item.value)
        : [selectedTrack];
    if (!mixCourseIds.length && mode !== "tech-stacks") {
      this.domExamSessionStatus.textContent = "Select at least one track for the supplemental mix.";
      return;
    }
    if (mode === "tech-stacks" && !stackIds.length) {
      this.domExamSessionStatus.textContent = "The Tech Stacks catalog is unavailable or has no registered stacks.";
      return;
    }
    const records = this.getAdaptiveExamRecords();
    const ratingsByCourse = Object.create(null);
    mixCourseIds.forEach((courseId) => { ratingsByCourse[courseId] = { rating: records[courseId]?.rating || 1000 }; });
    try {
      this.examSession = this.adaptiveExam.createSession({
        courseId: selectedTrack,
        mode,
        mixCourseIds,
        ...(mode === "tech-stacks" ? { stackIds } : {}),
        learnerState: { ratingsByCourse },
        seed: `browser:${Date.now()}:${selectedTrack}:${mode}`
      });
    } catch (error) {
      this.domExamSessionStatus.textContent = `Could not start this session: ${error.message || "invalid setup"}`;
      return;
    }
    this.examCurrentQuestion = null;
    this.examVariantSourceQuestion = null;
    this.examAnswer = null;
    this.examOrder = [];
    this.examConfidence = null;
    this.examAnswered = false;
    this.examPaused = false;
    this.examEnded = false;
    this.examStrikes = 0;
    this.examStreakByTrack = Object.create(null);
    this.examSessionStats = { answered: 0, correct: 0, confidence: Object.create(null) };
    this.examReplayActive = Boolean(replayTopics?.length);
    if (!this.examReplayActive && this.domExamReplayNote) this.domExamReplayNote.hidden = true;
    if (replayTopics?.length) {
      this.examSession.reviewQueue.push(...replayTopics.map((item) => ({
        dueAt: 1,
        courseId: item.courseId,
        topic: item.topic,
        questionId: `session-replay:${item.courseId}:${item.topic}`
      })));
      if (this.domExamReplayNote) {
        this.domExamReplayNote.hidden = false;
        this.domExamReplayNote.textContent = `Targeted replay queued fresh variants for ${replayTopics.length} missed topic${replayTopics.length === 1 ? "" : "s"}.`;
      }
    }
    if (mode === "weak-spots") this.seedAdaptiveExamWeakSpots(selectedTrack, records[selectedTrack]);
    this.domExamStartButton.hidden = true;
    this.domExamPauseButton.hidden = false;
    this.domExamPauseButton.textContent = "Pause";
    this.domExamPauseButton.setAttribute("aria-pressed", "false");
    this.domExamTrackSelect.disabled = true;
    this.domExamModeSelect.disabled = true;
    this.domExamMixTrackList.querySelectorAll("input").forEach((item) => { item.disabled = true; });
    if (this.domExamTechStackSelect) this.domExamTechStackSelect.disabled = true;
    this.domExamTimerRow.hidden = mode !== "gauntlet";
    if (mode === "gauntlet") {
      this.examTimerRemainingMs = Number(this.domExamTimerMinutes.value || 10) * 60 * 1000;
      this.startAdaptiveExamTimer();
    }
    this.updateExamStrikeDisplay();
    this.nextAdaptiveExamQuestion();
  }

  seedAdaptiveExamWeakSpots(courseId, record) {
    if (!this.examSession || !record) return;
    const topicStats = Object.create(null);
    Object.entries(record.topics || {}).forEach(([topic, stat]) => {
      topicStats[topic] = {
        seen: stat.seen + stat.confidentMisses,
        correct: stat.correct,
        misses: Math.max(0, stat.seen - stat.correct) + stat.confidentMisses
      };
    });
    this.examSession.topicStats[courseId] = topicStats;

    const reviews = this.getSpacedReviews();
    const groups = this.getReviewSkillGroups(courseId);
    const used = new Set();
    groups.forEach((group) => {
      const review = reviews[group.skillId];
      if (!review || !Number.isFinite(Date.parse(review.dueAt)) || Date.parse(review.dueAt) > Date.now()) return;
      const linkedMistake = (record.recentMistakes || []).find((mistake) => mistake.linkedSkillId === group.skillId && record.topics?.[mistake.topic]);
      const topic = linkedMistake?.topic || (record.topics?.[group.skillId] ? group.skillId : null);
      if (!topic || used.has(topic)) return;
      used.add(topic);
      this.examSession.reviewQueue.push({ dueAt: 1, courseId, topic, questionId: review.lastQuestionId || `due:${group.skillId}` });
    });
  }

  nextAdaptiveExamQuestion() {
    if (!this.examSession || this.examEnded || this.examPaused) return;
    try {
      this.examCurrentQuestion = this.adaptiveExam.nextQuestion(this.examSession);
      this.examVariantSourceQuestion = null;
      this.examAnswer = null;
      this.examOrder = (this.examCurrentQuestion.orderItems || []).map((item) => item.id);
      this.examConfidence = null;
      this.examAnswered = false;
      this.examHintsUsed = 0;
      if (this.domExamHintOutput) { this.domExamHintOutput.textContent = ""; this.domExamHintOutput.hidden = true; }
      if (this.domExamHintButton) {
        const hints = Array.isArray(this.examCurrentQuestion.hints) ? this.examCurrentQuestion.hints : [];
        this.domExamHintButton.hidden = hints.length === 0;
        this.domExamHintButton.disabled = false;
        this.domExamHintButton.textContent = "Need a hint? (1/2)";
      }
      this.domExamFeedback.hidden = true;
      this.domExamNextButton.hidden = true;
      this.domExamSimilarButton.hidden = true;
      this.domExamRelatedLesson.hidden = true;
      this.domExamRelatedChallenge.hidden = true;
      this.domExamRunSnippet.hidden = true;
      this.domExamPinMicroLesson.hidden = true;
      this.domExamConfidence.hidden = false;
      this.domExamConfidence.querySelectorAll("[data-exam-confidence]").forEach((button) => button.setAttribute("aria-pressed", "false"));
      this.domExamRunnerResult.hidden = true;
      this.renderAdaptiveExamQuestion(this.examCurrentQuestion);
      this.updateAdaptiveExamPinButtons();
      const question = this.examCurrentQuestion;
      const boss = question.isBoss ? " · Boss Round" : "";
      this.domExamQuestionMeta.textContent = `${question.trackName || question.courseId} · ${question.difficulty || "Adaptive"}${boss}`;
      this.domExamSessionStatus.textContent = `Question ${question.sequence || this.examSession.questionsIssued} · ${question.topic || "Review"}${boss}`;
      this.updateAdaptiveExamSubmitState();
      this.renderAdaptiveExamTelemetry(question.courseId);
      const firstControl = this.domExamQuestionStage.querySelector("input:not(:disabled), button:not(:disabled), textarea:not(:disabled)");
      if (firstControl) firstControl.focus();
      else {
        const prompt = this.domExamQuestionStage.querySelector(".exam-question-prompt");
        if (prompt) { prompt.tabIndex = -1; prompt.focus(); }
      }
    } catch (error) {
      this.domExamSessionStatus.textContent = `Could not generate the next question: ${error.message || "engine error"}`;
    }
  }

  renderAdaptiveExamQuestion(question) {
    if (!this.domExamQuestionStage || !question) return;
    const node = (tag, value, className = "") => {
      const element = document.createElement(tag);
      if (value !== undefined && value !== null) element.textContent = String(value);
      if (className) element.className = className;
      return element;
    };
    this.domExamQuestionStage.replaceChildren();
    this.domExamQuestionStage.dataset.examFormat = question.format;
    this.domExamQuestionStage.appendChild(node("p", question.prompt || "", "exam-question-prompt"));
    const contextValue = question.input !== undefined ? question.input : question.scenarioBrief;
    if (contextValue !== undefined && contextValue !== null && question.format !== "incident-decision") {
      this.domExamQuestionStage.appendChild(node("p", `Input / context: ${this.adaptiveExamDisplay(contextValue)}`, "exam-question-context"));
    }
    if (question.code) {
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = String(question.code);
      pre.appendChild(code);
      this.domExamQuestionStage.appendChild(pre);
    }

    if (question.format === "mcq") {
      const group = node("fieldset", null, "exam-choice-list");
      const legend = node("legend", "Choose one answer");
      group.appendChild(legend);
      (question.choices || []).forEach((choice, index) => {
        const label = node("label", null, "exam-choice-card");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "adaptive-exam-choice";
        input.value = choice.id || String.fromCharCode(65 + index);
        label.append(input, node("span", `${choice.label ? `${choice.label}. ` : `${index + 1}. `}${choice.text || ""}`));
        group.appendChild(label);
      });
      this.domExamQuestionStage.appendChild(group);
    } else if (question.format === "trace-input" || question.format === "coding-bridge") {
      const label = node("label", question.format === "coding-bridge" ? "Predicted sample output" : "Your answer");
      const input = document.createElement("input");
      input.type = "text";
      input.autocomplete = "off";
      input.className = "exam-answer-input";
      input.setAttribute("aria-label", question.format === "coding-bridge" ? "Predicted sample output" : "Your answer");
      input.placeholder = "Type your answer, then press Enter";
      label.appendChild(input);
      this.domExamQuestionStage.appendChild(label);
    } else if (question.format === "bug-line") {
      const group = node("fieldset", null, "exam-line-choice-list");
      group.appendChild(node("legend", "Select the first faulty line"));
      const lines = String(question.code || "").split("\n");
      (question.lineChoices || lines.map((_, index) => index + 1)).forEach((lineNumber, index) => {
        const line = lines.find((item) => Number(item.match(/^\s*(\d+)\s*\|/)?.[1]) === Number(lineNumber)) || lines[index] || "";
        const label = node("label", null, "exam-line-choice");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "adaptive-exam-line";
        input.value = String(lineNumber);
        const code = node("code", line.replace(/^\s*\d+\s*\|\s?/, ""));
        label.append(input, node("strong", `Line ${lineNumber}`), code);
        group.appendChild(label);
      });
      this.domExamQuestionStage.appendChild(group);
    } else if (question.format === "order-steps") {
      this.domExamQuestionStage.appendChild(node("p", "Use the Move Up and Move Down buttons to arrange the steps.", "exam-question-context"));
      const list = node("ol", null, "exam-order-list");
      list.id = "exam-order-items";
      this.domExamQuestionStage.appendChild(list);
      this.renderAdaptiveExamOrderList();
    } else if (question.format === "incident-decision") {
      this.domExamQuestionStage.appendChild(node("p", question.scenarioBrief || question.prompt || "", "exam-incident-brief"));
      if (Array.isArray(question.constraints) && question.constraints.length) {
        const list = node("ul", null, "exam-incident-constraints");
        question.constraints.forEach((item) => list.appendChild(node("li", item)));
        this.domExamQuestionStage.appendChild(list);
      }
      const choices = node("fieldset", null, "exam-choice-list");
      choices.appendChild(node("legend", "Choose a decision"));
      (question.decisionOptions || []).forEach((option) => {
        const label = node("label", null, "exam-incident-choice");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "adaptive-exam-decision";
        input.value = option.id;
        label.append(input, node("span", option.text));
        choices.appendChild(label);
      });
      this.domExamQuestionStage.appendChild(choices);
      if (Array.isArray(question.rubric) && question.rubric.length) {
        const rubric = node("fieldset", null, "exam-incident-rubric");
        rubric.appendChild(node("legend", "Select the safety and recovery factors your decision includes"));
        question.rubric.forEach((item) => {
          const label = node("label", null, "exam-incident-choice");
          const input = document.createElement("input");
          input.type = "checkbox";
          input.value = item.id;
          input.dataset.examFactor = "true";
          label.append(input, node("span", item.text));
          rubric.appendChild(label);
        });
        this.domExamQuestionStage.appendChild(rubric);
      }
    } else {
      this.domExamQuestionStage.appendChild(node("p", "This question format is not supported by the exam view.", "exam-empty-state"));
    }
    this.setAdaptiveExamQuestionDisabled(this.examPaused || this.examAnswered);
  }

  renderAdaptiveExamOrderList() {
    const list = this.domExamQuestionStage?.querySelector("#exam-order-items");
    const question = this.examCurrentQuestion;
    if (!list || !question) return;
    const byId = new Map((question.orderItems || []).map((item) => [item.id, item]));
    list.replaceChildren();
    this.examOrder.forEach((id, index) => {
      const item = document.createElement("li");
      item.className = "exam-order-item";
      item.appendChild(document.createElement("span"));
      item.firstChild.textContent = byId.get(id)?.text || String(id);
      const up = document.createElement("button");
      up.type = "button";
      up.dataset.examOrderMove = "up";
      up.dataset.examOrderIndex = String(index);
      up.textContent = "Move Up";
      up.setAttribute("aria-label", `Move step ${index + 1} up`);
      up.disabled = index === 0 || this.examAnswered || this.examPaused;
      const down = document.createElement("button");
      down.type = "button";
      down.dataset.examOrderMove = "down";
      down.dataset.examOrderIndex = String(index);
      down.textContent = "Move Down";
      down.setAttribute("aria-label", `Move step ${index + 1} down`);
      down.disabled = index === this.examOrder.length - 1 || this.examAnswered || this.examPaused;
      item.append(up, down);
      list.appendChild(item);
    });
  }

  adaptiveExamDisplay(value) {
    if (typeof value === "string") return value;
    try { return JSON.stringify(value); } catch { return String(value); }
  }

  setAdaptiveExamQuestionDisabled(disabled) {
    this.domExamQuestionStage?.querySelectorAll("input, textarea, button").forEach((control) => { control.disabled = Boolean(disabled); });
    this.domExamConfidence?.querySelectorAll("button").forEach((control) => { control.disabled = Boolean(disabled || this.examAnswered); });
    if (this.domExamHintButton && !this.domExamHintButton.hidden) {
      const hintCount = Array.isArray(this.examCurrentQuestion?.hints) ? Math.min(2, this.examCurrentQuestion.hints.length) : 0;
      this.domExamHintButton.disabled = Boolean(disabled || this.examHintsUsed >= hintCount);
    }
    this.updateAdaptiveExamSubmitState();
  }

  handleAdaptiveExamAnswerChange(event) {
    if (!this.examCurrentQuestion || this.examAnswered) return;
    const target = event.target;
    if (this.examCurrentQuestion.format === "trace-input" || this.examCurrentQuestion.format === "coding-bridge") {
      if (target.matches(".exam-answer-input")) this.examAnswer = target.value;
    } else if (this.examCurrentQuestion.format === "mcq" && target.name === "adaptive-exam-choice") {
      this.examAnswer = target.value;
    } else if (this.examCurrentQuestion.format === "bug-line" && target.name === "adaptive-exam-line") {
      this.examAnswer = Number(target.value);
    } else if (this.examCurrentQuestion.format === "incident-decision" && target.name === "adaptive-exam-decision") {
      this.examAnswer = target.value;
    }
    this.updateAdaptiveExamSubmitState();
  }

  handleAdaptiveExamQuestionClick(event) {
    const button = event.target.closest("[data-exam-order-move]");
    if (!button || this.examAnswered || this.examPaused) return;
    const index = Number(button.dataset.examOrderIndex);
    const nextIndex = index + (button.dataset.examOrderMove === "up" ? -1 : 1);
    if (!Number.isInteger(index) || nextIndex < 0 || nextIndex >= this.examOrder.length) return;
    [this.examOrder[index], this.examOrder[nextIndex]] = [this.examOrder[nextIndex], this.examOrder[index]];
    this.renderAdaptiveExamOrderList();
    this.domExamQuestionStage.querySelector(`[data-exam-order-index="${nextIndex}"][data-exam-order-move="${button.dataset.examOrderMove === "up" ? "up" : "down"}"]`)?.focus();
    this.updateAdaptiveExamSubmitState();
  }

  collectAdaptiveExamAnswer() {
    const question = this.examCurrentQuestion;
    if (!question) return null;
    if (question.format === "order-steps") return this.examOrder.slice();
    if (question.format === "incident-decision") {
      const decision = this.domExamQuestionStage.querySelector('[name="adaptive-exam-decision"]:checked')?.value || "";
      const factors = [...this.domExamQuestionStage.querySelectorAll('[data-exam-factor]:checked')].map((input) => input.value);
      return { decision, factors };
    }
    return this.examAnswer;
  }

  adaptiveExamAnswerReady() {
    const question = this.examCurrentQuestion;
    if (!question) return false;
    if (question.format === "trace-input" || question.format === "coding-bridge") return typeof this.examAnswer === "string" && this.examAnswer.trim().length > 0;
    if (question.format === "bug-line") return Number.isSafeInteger(this.examAnswer) && this.examAnswer > 0;
    if (question.format === "order-steps") return this.examOrder.length === question.orderItems?.length && this.examOrder.length > 0;
    if (question.format === "incident-decision") return Boolean(this.domExamQuestionStage.querySelector('[name="adaptive-exam-decision"]:checked'));
    if (question.format === "mcq") return typeof this.examAnswer === "string" && this.examAnswer.length > 0;
    return false;
  }

  updateAdaptiveExamSubmitState() {
    if (!this.domExamSubmitButton) return;
    this.domExamSubmitButton.disabled = !this.examCurrentQuestion || this.examAnswered || this.examPaused || this.examEnded ||
      !this.adaptiveExamAnswerReady() || !this.examConfidence;
  }

  handleAdaptiveExamKeydown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      this.closeModals();
      return;
    }
    if (event.key === "Tab") {
      const focusable = [...(this.domExamDialog?.querySelectorAll("button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])") || [])]
        .filter((item) => !item.hidden && item.getClientRects().length > 0);
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !this.domExamDialog.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !this.domExamDialog.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }
    const target = event.target;
    const typing = target.matches("input, textarea, select, [contenteditable='true']");
    if (event.key === "Enter" && this.examAnswered && !typing && !this.domExamNextButton.hidden && !this.domExamNextButton.disabled) {
      event.preventDefault();
      this.nextAdaptiveExamQuestion();
      return;
    }
    if (typing || event.altKey) return;
    if (!event.ctrlKey && !event.metaKey && this.examCurrentQuestion?.format === "mcq" && ["1", "2", "3", "4"].includes(event.key)) {
      const index = Number(event.key) - 1;
      const radio = this.domExamQuestionStage.querySelectorAll('[name="adaptive-exam-choice"]')[index];
      if (radio && !radio.disabled && !this.examAnswered) {
        event.preventDefault();
        radio.checked = true;
        radio.dispatchEvent(new Event("change", { bubbles: true }));
      }
      return;
    }
  }

  handleGlobalKeyboardShortcuts(event) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.key.toLowerCase() !== "k") return;
    const selection = window.getSelection?.().toString();
    const target = event.target;
    const inputSelection = typeof target.selectionStart === "number" && typeof target.selectionEnd === "number" && target.selectionStart !== target.selectionEnd;
    if (selection || inputSelection) return;
    event.preventDefault();
    this.openQuickJumpModal({ overlay: this.domModalExam?.classList.contains("active") || this.anyLearningModalOpen() });
  }

  anyLearningModalOpen() {
    return [...document.querySelectorAll(".cc-modal.active")].some((modal) => modal !== this.domModalQuickJump);
  }

  submitAdaptiveExamAnswer() {
    const question = this.examCurrentQuestion;
    if (!question || this.examAnswered || this.examPaused || this.examEnded || !this.adaptiveExamAnswerReady() || !this.examConfidence) return;
    const answer = this.collectAdaptiveExamAnswer();
    const confidenceScore = { guessing: 0.3, somewhat: 0.65, confident: 0.9 }[this.examConfidence];
    let result;
    try { result = this.adaptiveExam.evaluateAnswer(question, answer, confidenceScore, { hintsUsed: this.examHintsUsed }); }
    catch (error) {
      this.domExamSessionStatus.textContent = `The answer could not be checked: ${error.message || "engine error"}`;
      return;
    }
    this.examAnswered = true;
    this.examSessionStats.answered += 1;
    if (result.correct) this.examSessionStats.correct += 1;
    const confidenceStats = this.examSessionStats.confidence[this.examConfidence] || { correct: 0, wrong: 0 };
    confidenceStats[result.correct ? "correct" : "wrong"] += 1;
    this.examSessionStats.confidence[this.examConfidence] = confidenceStats;
    const records = this.getAdaptiveExamRecords();
    const previousRecord = records[question.courseId];
    const oldRating = previousRecord?.rating || question.ratingAtIssue || 1000;
    const record = this.recordAdaptiveExamOutcome(question, answer, result, this.examConfidence);
    if (!result.correct) {
      this.examStrikes += this.examSession?.mode === "gauntlet" ? 1 : 0;
      this.queueAdaptiveExamReview(question);
    } else {
      this.examStreakByTrack[question.courseId] = (this.examStreakByTrack[question.courseId] || 0) + 1;
    }
    if (!result.correct) this.examStreakByTrack[question.courseId] = 0;
    this.renderAdaptiveExamFeedback(question, answer, result, oldRating, record);
    this.setAdaptiveExamQuestionDisabled(true);
    this.domExamConfidence.querySelectorAll("button").forEach((button) => { button.disabled = true; });
    this.domExamNextButton.hidden = false;
    this.domExamSimilarButton.hidden = false;
    this.domExamNextButton.disabled = false;
    this.domExamSimilarButton.disabled = false;
    this.domExamFeedback.hidden = false;
    this.domExamHintButton.hidden = true;
    this.domExamPinMicroLesson.hidden = false;
    this.updateAdaptiveExamPinButtons();
    this.domExamVerdict.focus();
    this.updateExamStrikeDisplay();
    this.renderAdaptiveExamTelemetry(question.courseId);
    this.updateAdaptiveExamHeader();
    this.updateAdaptiveExamRelatedActions(question);
    if (this.examSession?.mode === "gauntlet" && this.domExamStrikeMode.value === "three-strikes" && this.examStrikes >= 3) {
      this.finishAdaptiveExamSession("Gauntlet ended after three misses. Your study results are saved.");
    }
  }

  recordAdaptiveExamOutcome(question, answer, result, confidence) {
    const records = this.getAdaptiveExamRecords();
    const now = new Date().toISOString();
    const courseId = question.courseId;
    const prior = records[courseId] || {
      rating: question.ratingAtIssue || 1000,
      tier: this.getAdaptiveExamTier(question.ratingAtIssue || 1000),
      answered: 0,
      correct: 0,
      bestStreak: 0,
      confidentMisses: 0,
      topics: Object.create(null),
      recentMistakes: [],
      pinnedConcepts: [],
      updatedAt: now
    };
    const topicId = String(question.topicId || "general").slice(0, 80);
    const previousTopic = prior.topics[topicId] || { seen: 0, correct: 0, confidentMisses: 0, lastMissedAt: null };
    const trackStreak = result.correct ? (this.examStreakByTrack[courseId] || 0) + 1 : 0;
    const topic = {
      seen: previousTopic.seen + 1,
      correct: previousTopic.correct + (result.correct ? 1 : 0),
      confidentMisses: previousTopic.confidentMisses + (!result.correct && confidence === "confident" ? 1 : 0),
      lastMissedAt: result.correct ? previousTopic.lastMissedAt : now
    };
    const topics = { ...prior.topics, [topicId]: topic };
    const recentMistakes = Array.isArray(prior.recentMistakes) ? prior.recentMistakes.slice() : [];
    if (!result.correct) {
      recentMistakes.unshift({
        questionId: String(question.id || "").slice(0, 200),
        topic: topicId,
        linkedSkillId: typeof question.linkedSkillId === "string" ? question.linkedSkillId.slice(0, 240) : null,
        prompt: String(question.prompt || "").slice(0, 500),
        answer: this.adaptiveExamDisplay(answer).slice(0, 500),
        expected: String(result.expectedDisplay || "").slice(0, 300),
        confidence,
        at: now
      });
    }
    const saved = {
      rating: result.nextRating,
      tier: this.getAdaptiveExamTier(result.nextRating),
      answered: prior.answered + 1,
      correct: prior.correct + (result.correct ? 1 : 0),
      bestStreak: Math.max(prior.bestStreak, trackStreak),
      confidentMisses: prior.confidentMisses + (!result.correct && confidence === "confident" ? 1 : 0),
      topics,
      recentMistakes: recentMistakes.slice(0, 20),
      pinnedConcepts: Array.isArray(prior.pinnedConcepts) ? prior.pinnedConcepts.slice(-25) : [],
      updatedAt: now
    };
    records[courseId] = saved;
    const serialized = JSON.stringify(records);
    if (!this.progressStorage.setItem("cc_adaptive_exam_v1", serialized)) {
      this.progressStorage.setStatus("Exam result could not be saved in browser storage.", true);
    }
    return saved;
  }

  queueAdaptiveExamReview(question) {
    const skillId = question?.linkedSkillId;
    if (typeof skillId !== "string" || !skillId || !this.courses[question.courseId]) return;
    const groups = this.getReviewSkillGroups(question.courseId);
    const group = groups.find((item) => item.skillId === skillId || item.questions.some((candidate) => candidate.id === skillId));
    if (!group?.questions?.length) return;
    const representative = group.questions[0];
    this.recordSpacedReview({ ...representative, id: question.id, skillId: group.skillId }, false, false);
  }

  getAdaptiveExamPinRecords(courseId) {
    const records = this.getAdaptiveExamRecords();
    return Array.isArray(records[courseId]?.pinnedConcepts) ? records[courseId].pinnedConcepts : [];
  }

  updateAdaptiveExamPinButtons() {
    const question = this.examCurrentQuestion;
    if (!question) {
      if (this.domExamPinQuestion) this.domExamPinQuestion.hidden = true;
      if (this.domExamPinMicroLesson) this.domExamPinMicroLesson.hidden = true;
      return;
    }
    const pinned = this.getAdaptiveExamPinRecords(question.courseId).some((pin) => pin.questionId === question.id);
    if (this.domExamPinQuestion) {
      this.domExamPinQuestion.hidden = false;
      this.domExamPinQuestion.setAttribute("aria-pressed", String(pinned));
      this.domExamPinQuestion.textContent = pinned ? "Pinned for review" : "Pin for review";
    }
    if (this.domExamPinMicroLesson) {
      this.domExamPinMicroLesson.hidden = !this.examAnswered;
      this.domExamPinMicroLesson.setAttribute("aria-pressed", String(pinned));
      this.domExamPinMicroLesson.textContent = pinned ? "Pinned micro-lesson" : "Pin this micro-lesson";
    }
  }

  toggleAdaptiveExamPin() {
    const question = this.examCurrentQuestion;
    if (!question || !this.courses[question.courseId]) return;
    const records = this.getAdaptiveExamRecords();
    const now = new Date().toISOString();
    const record = records[question.courseId] || {
      rating: question.ratingAtIssue || 1000,
      tier: this.getAdaptiveExamTier(question.ratingAtIssue || 1000),
      answered: 0,
      correct: 0,
      bestStreak: 0,
      confidentMisses: 0,
      topics: Object.create(null),
      recentMistakes: [],
      pinnedConcepts: [],
      updatedAt: now
    };
    const pins = Array.isArray(record.pinnedConcepts) ? record.pinnedConcepts.slice() : [];
    const existingIndex = pins.findIndex((pin) => pin.questionId === question.id);
    const pinned = existingIndex >= 0;
    if (pinned) pins.splice(existingIndex, 1);
    else {
      const label = String(question.topic || question.topicId || "Exam concept");
      pins.push({
        questionId: String(question.id || "").slice(0, 200),
        topicId: String(question.topicId || "general").slice(0, 80),
        topic: label.slice(0, 120),
        concept: String(question.prompt || question.title || label).slice(0, 500),
        lessonId: typeof question.relatedLessonId === "string" ? question.relatedLessonId.slice(0, 240) : null,
        pinnedAt: now
      });
      if (pins.length > 25) pins.splice(0, pins.length - 25);
    }
    records[question.courseId] = { ...record, pinnedConcepts: pins, updatedAt: now };
    if (!this.progressStorage.setItem("cc_adaptive_exam_v1", JSON.stringify(records))) {
      this.progressStorage.setStatus("Review pin could not be saved in browser storage.", true);
      return;
    }
    this.updateAdaptiveExamPinButtons();
    this.renderAdaptiveExamTelemetry(question.courseId);
    this.domExamSessionStatus.textContent = pinned ? "Removed from pinned review concepts." : "Pinned this question for review.";
  }

  revealAdaptiveExamHint() {
    const hints = Array.isArray(this.examCurrentQuestion?.hints) ? this.examCurrentQuestion.hints : [];
    if (this.examAnswered || this.examPaused || this.examEnded || this.examHintsUsed >= Math.min(2, hints.length)) return;
    this.examHintsUsed += 1;
    this.domExamHintOutput.textContent = `Hint ${this.examHintsUsed}: ${String(hints[this.examHintsUsed - 1])}`;
    this.domExamHintOutput.hidden = false;
    if (this.examHintsUsed >= Math.min(2, hints.length)) {
      this.domExamHintButton.disabled = true;
      this.domExamHintButton.textContent = "Hints revealed";
    } else this.domExamHintButton.textContent = "Need another hint? (2/2)";
  }

  renderAdaptiveExamTrace() {
    if (!this.domExamWorkedTrace) return;
    const steps = Array.isArray(this.examTraceSteps) ? this.examTraceSteps : [];
    this.domExamWorkedTrace.replaceChildren();
    const shown = this.examTraceShowAll ? steps : steps.slice(this.examTraceStepIndex, this.examTraceStepIndex + 1);
    shown.forEach((step, index) => {
      const item = document.createElement("li");
      item.value = this.examTraceShowAll ? index + 1 : this.examTraceStepIndex + 1;
      item.textContent = typeof step === "string" ? step : this.adaptiveExamDisplay(step);
      this.domExamWorkedTrace.appendChild(item);
    });
    if (this.domExamTracePosition) this.domExamTracePosition.textContent = !steps.length ? "No trace steps for this question." : this.examTraceShowAll ? `All ${steps.length} steps` : `Step ${this.examTraceStepIndex + 1} of ${steps.length}`;
    if (this.domExamTracePrev) this.domExamTracePrev.disabled = this.examTraceShowAll || this.examTraceStepIndex <= 0 || !steps.length;
    if (this.domExamTraceNext) this.domExamTraceNext.disabled = this.examTraceShowAll || this.examTraceStepIndex >= steps.length - 1 || !steps.length;
    if (this.domExamTraceAll) this.domExamTraceAll.disabled = this.examTraceShowAll || !steps.length;
  }

  stepAdaptiveExamTrace(delta) {
    if (this.examTraceShowAll || !this.examTraceSteps.length) return;
    this.examTraceStepIndex = Math.max(0, Math.min(this.examTraceSteps.length - 1, this.examTraceStepIndex + delta));
    this.renderAdaptiveExamTrace();
  }

  showAllAdaptiveExamTrace() {
    if (!this.examTraceSteps.length) return;
    this.examTraceShowAll = true;
    this.renderAdaptiveExamTrace();
  }

  getAdaptiveExamSessionMisses() {
    const misses = [];
    Object.entries(this.examSession?.topicStats || {}).forEach(([courseId, topics]) => {
      Object.entries(topics || {}).forEach(([topic, stats]) => {
        if (Number(stats?.misses) > 0 && this.courses[courseId]) misses.push({ courseId, topic });
      });
    });
    return misses;
  }

  replayAdaptiveExamMisses() {
    const topics = this.getAdaptiveExamSessionMisses();
    if (!topics.length) {
      this.domExamSessionStatus.textContent = "There are no missed concepts in this session to replay yet.";
      return;
    }
    this.startAdaptiveExam({ replayTopics: topics });
  }

  renderAdaptiveExamFeedback(question, answer, result, oldRating, record) {
    const micro = result.microLesson || {};
    this.domExamVerdict.textContent = result.correct ? "Correct — your reasoning matches the expected behavior." : "Not quite — use this trace to locate the mismatch.";
    this.domExamVerdict.classList.toggle("is-miss", !result.correct);
    this.domExamVerdict.tabIndex = -1;
    const confidenceLabel = { guessing: "Guessing", somewhat: "Somewhat sure", confident: "Confident" }[this.examConfidence];
    this.domExamConfidenceNote.textContent = !result.correct && this.examConfidence === "confident"
      ? `Overconfident miss: you felt confident, but this answer exposed a useful misconception. We have marked ${question.topic || "this topic"} as a priority for practice.`
      : `${confidenceLabel} before checking. ${result.correct ? "Compare that confidence with the evidence in the trace." : "Use the explanation to recalibrate before the next question."}`;
    const responseText = this.adaptiveExamDisplay(answer);
    this.domExamChosenExplanation.textContent = `${result.correct ? "Why your answer works" : "Why this answer missed"}: ${result.chosenFeedback || question.explanation || "Review the trace."}${!result.correct ? ` Expected answer: ${result.expectedDisplay || this.adaptiveExamDisplay(question.correctAnswer)}.` : ""} Your response: ${responseText}`;
    const oldTier = this.getAdaptiveExamTier(oldRating);
    const newTier = this.getAdaptiveExamTier(record.rating);
    const delta = record.rating - oldRating;
    const hintImpact = result.hintsUsed
      ? result.correct ? ` · ${result.hintsUsed} hint${result.hintsUsed === 1 ? "" : "s"} used; correct-answer gain reduced slightly` : ` · ${result.hintsUsed} hint${result.hintsUsed === 1 ? "" : "s"} used; miss adjustment unchanged`
      : "";
    this.domExamRatingChange.textContent = `${delta >= 0 ? "+" : ""}${delta} rating · ${oldTier} → ${newTier} · current ${record.rating}${hintImpact}`;
    this.domExamMentalModel.textContent = micro.mentalModel || question.mentalModel || "Trace the state changes one step at a time.";
    this.examTraceSteps = Array.isArray(micro.workedTrace) ? micro.workedTrace.slice() : Array.isArray(question.workedTrace) ? question.workedTrace.slice() : [];
    this.examTraceStepIndex = 0;
    this.examTraceShowAll = false;
    this.renderAdaptiveExamTrace();
    this.domExamEdgeRule.textContent = micro.edgeCaseRule || question.edgeCaseRule || "Check the boundary case before generalizing the result.";
  }

  updateAdaptiveExamRelatedActions(question) {
    const lessonExists = Boolean(question.relatedLessonId && this.courses[question.courseId]?.units.some((unit) => unit.lessons.some((lesson) => lesson.id === question.relatedLessonId)));
    const challengeExists = Boolean(question.relatedChallengeId && this.challengeCatalog.some((challenge) => challenge.id === question.relatedChallengeId && challenge.courseId === question.courseId));
    const runtime = this.runtimeInventory?.[question.courseId];
    const runnerTracks = this.adaptiveExam?.trackModes?.runner || [];
    const canRun = this.examSession?.mode !== "tech-stacks" && question.canRunLocally === true && runnerTracks.includes(question.courseId) && runtime?.available === true && typeof question.code === "string" && question.code.trim().length > 0;
    this.domExamRelatedLesson.hidden = !lessonExists;
    this.domExamRelatedLesson.textContent = `Open Related Lesson · ${this.courses[question.courseId]?.name || question.courseId}`;
    this.domExamRelatedChallenge.hidden = !challengeExists;
    this.domExamRelatedChallenge.textContent = "Open Related Challenge";
    this.domExamRunSnippet.hidden = !canRun;
    this.domExamRunnerResult.hidden = true;
    this.domExamRunnerResult.textContent = "";
  }

  canRunAdaptiveExamSnippet(question = this.examCurrentQuestion) {
    return Boolean(this.examSession?.mode !== "tech-stacks" && question && question.canRunLocally === true && this.adaptiveExam?.trackModes?.runner?.includes(question.courseId) &&
      this.runtimeInventory?.[question.courseId]?.available === true && typeof question.code === "string" && question.code.trim());
  }

  async runAdaptiveExamSnippet() {
    const question = this.examCurrentQuestion;
    if (!this.canRunAdaptiveExamSnippet(question)) return;
    const runtime = this.runtimeInventory[question.courseId];
    const course = this.courses[question.courseId];
    const extension = String(course?.extension || "txt").replace(/^\./, "").replace(/[^a-z0-9]/gi, "") || "txt";
    const payload = {
      language: question.courseId,
      code: String(question.code),
      filename: `adaptive-exam.${extension}`,
      stdin: typeof question.input === "string" ? question.input : question.input == null ? "" : this.adaptiveExamDisplay(question.input),
      harness: typeof question.harness === "string" ? question.harness : "",
      prefix: typeof question.prefix === "string" ? question.prefix : "",
      bindings: question.bindings ?? []
    };
    this.domExamRunnerResult.hidden = false;
    this.domExamRunnerResult.textContent = `Running ${runtime.label || question.courseId} locally with your user permissions. This is a read-only comparison; it does not grade or change your answer.\nRunning…`;
    this.domExamRunSnippet.disabled = true;
    try {
      const response = await fetch("/api/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await response.json();
      this.domExamRunnerResult.textContent = `Local output (not graded) · ${Number.isFinite(data.durationMs) ? `${Math.max(0, Math.trunc(data.durationMs))} ms` : "duration unavailable"}\n${data.stdout || ""}${data.stderr ? `\n${data.stderr}` : ""}${data.error ? `\n${data.error}` : ""}`;
    } catch (error) {
      this.domExamRunnerResult.textContent = `Local comparison unavailable: ${error.message || "request failed"}. Your answer and saved progress are unchanged.`;
    } finally {
      this.domExamRunSnippet.disabled = !this.canRunAdaptiveExamSnippet(question);
    }
  }

  openAdaptiveExamRelatedLesson() {
    const question = this.examCurrentQuestion;
    if (!question?.relatedLessonId) return;
    const lessons = this.getFlattenedLessons(this.courses[question.courseId]);
    const index = lessons.findIndex((lesson) => lesson.id === question.relatedLessonId);
    if (index < 0) return;
    this.modalReturnFocus = null;
    this.closeModals();
    this.loadCourse(question.courseId, index);
    this.domLessonHeadline.setAttribute("tabindex", "-1");
    this.domLessonHeadline.focus();
  }

  openAdaptiveExamRelatedChallenge() {
    const question = this.examCurrentQuestion;
    if (!question?.relatedChallengeId) return;
    const returnFocus = this.domBtnOpenExam;
    this.modalReturnFocus = null;
    this.closeModals();
    this.openChallengesModal(question.relatedChallengeId);
    this.challengeReturnFocus = returnFocus;
  }

  renderAdaptiveExamTelemetry(courseId = this.currentCourseId) {
    const track = this.courses[courseId];
    const record = this.getAdaptiveExamRecords()[courseId];
    const rating = Number.isSafeInteger(record?.rating) ? record.rating : 1000;
    const tier = this.getAdaptiveExamTier(rating);
    this.domExamTelemetryTrack.textContent = track?.name || courseId;
    this.domExamTelemetryTier.textContent = tier;
    this.domExamTelemetryRating.textContent = `Rating ${rating}`;
    this.domExamCurrentStreak.textContent = String(this.examStreakByTrack[courseId] || 0);
    this.domExamAccuracy.textContent = `${record?.correct || 0} / ${record?.answered || 0} (${record?.answered ? Math.round(record.correct / record.answered * 100) : 0}%)`;
    this.domExamConfidentMisses.textContent = String(record?.confidentMisses || 0);

    this.domExamTopicMastery.replaceChildren();
    const topics = Object.entries(record?.topics || {}).sort((left, right) => {
      const leftMisses = left[1].seen - left[1].correct;
      const rightMisses = right[1].seen - right[1].correct;
      return rightMisses - leftMisses || right[1].seen - left[1].seen;
    }).slice(0, 8);
    if (!topics.length) {
      const empty = document.createElement("p");
      empty.textContent = "Topic mastery appears after your first answer.";
      this.domExamTopicMastery.appendChild(empty);
    } else topics.forEach(([topic, stats]) => {
      const percent = stats.seen ? Math.round(stats.correct / stats.seen * 100) : 0;
      const row = document.createElement("div");
      row.className = "exam-topic-row";
      const title = document.createElement("strong");
      title.textContent = topic.replace(/[-_]/g, " ");
      const count = document.createElement("span");
      count.textContent = `${stats.correct}/${stats.seen} · ${percent}%`;
      const bar = document.createElement("div");
      bar.className = "exam-topic-bar";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", `${topic} accuracy`);
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");
      bar.setAttribute("aria-valuenow", String(percent));
      const fill = document.createElement("span");
      fill.style.width = `${percent}%`;
      bar.appendChild(fill);
      row.append(title, count, bar);
      this.domExamTopicMastery.appendChild(row);
    });
    if (this.domExamPinnedConcepts) {
      this.domExamPinnedConcepts.replaceChildren();
      const pins = Array.isArray(record?.pinnedConcepts) ? record.pinnedConcepts.slice(-25).reverse() : [];
      if (!pins.length) {
        const empty = document.createElement("li");
        empty.textContent = "Pin a question or micro-lesson to keep it here for review.";
        this.domExamPinnedConcepts.appendChild(empty);
      } else pins.forEach((pin) => {
        const item = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = pin.topic || pin.topicId || "Pinned concept";
        const concept = document.createElement("span");
        concept.textContent = pin.concept || "Saved exam question";
        item.append(title, concept);
        this.domExamPinnedConcepts.appendChild(item);
      });
    }
    const confidenceStats = this.examSessionStats.confidence || {};
    const confidenceLabels = { guessing: "Guessing", somewhat: "Somewhat sure", confident: "Confident" };
    const lines = Object.keys(confidenceLabels).map((key) => {
      const stats = confidenceStats[key] || { correct: 0, wrong: 0 };
      return `${confidenceLabels[key]}: ${stats.correct} correct, ${stats.wrong} missed`;
    });
    this.domExamConfidenceSummary.textContent = `This session — ${lines.join(" · ")}. Saved confident misses: ${record?.confidentMisses || 0}.`;
    const missedTopics = this.getAdaptiveExamSessionMisses();
    if (this.domExamReplayMissed) {
      this.domExamReplayMissed.hidden = missedTopics.length === 0;
      this.domExamReplayMissed.textContent = `Replay Missed Concepts (${missedTopics.length})`;
    }
    if (this.domExamReplayNote && !this.examReplayActive) this.domExamReplayNote.hidden = true;
  }

  updateExamStrikeDisplay() {
    if (!this.domExamStrikeDisplay) return;
    this.domExamStrikeDisplay.textContent = this.examSession?.mode === "gauntlet" && this.domExamStrikeMode.value === "three-strikes"
      ? `${this.examStrikes} / 3 misses`
      : this.examSession?.mode === "gauntlet" ? `${this.examStrikes} misses` : "";
  }

  formatAdaptiveExamTime(milliseconds) {
    const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }

  startAdaptiveExamTimer() {
    this.clearAdaptiveExamTimer();
    this.examTimerEndsAt = Date.now() + this.examTimerRemainingMs;
    const tick = () => {
      this.examTimerRemainingMs = Math.max(0, this.examTimerEndsAt - Date.now());
      this.domExamTimerDisplay.textContent = this.formatAdaptiveExamTime(this.examTimerRemainingMs);
      if (this.examTimerRemainingMs <= 0) this.finishAdaptiveExamSession("Time is up. Your answers and study results are saved.");
    };
    tick();
    if (!this.examEnded && this.examTimerRemainingMs > 0) this.examTimerId = window.setInterval(tick, 1000);
  }

  pauseAdaptiveExamTimer() {
    if (this.examTimerId !== null) window.clearInterval(this.examTimerId);
    this.examTimerId = null;
    if (this.examTimerEndsAt !== null) this.examTimerRemainingMs = Math.max(0, this.examTimerEndsAt - Date.now());
    this.examTimerEndsAt = null;
    if (this.domExamTimerDisplay) this.domExamTimerDisplay.textContent = this.formatAdaptiveExamTime(this.examTimerRemainingMs);
  }

  clearAdaptiveExamTimer() {
    if (this.examTimerId !== null) window.clearInterval(this.examTimerId);
    this.examTimerId = null;
    this.examTimerEndsAt = null;
  }

  toggleAdaptiveExamPause() {
    if (!this.examSession || this.examEnded) return;
    this.examPaused = !this.examPaused;
    if (this.examPaused) this.pauseAdaptiveExamTimer();
    else if (this.examSession.mode === "gauntlet" && this.examTimerRemainingMs > 0) this.startAdaptiveExamTimer();
    this.domExamPauseButton.textContent = this.examPaused ? "Resume" : "Pause";
    this.domExamPauseButton.setAttribute("aria-pressed", String(this.examPaused));
    this.domExamSessionStatus.textContent = this.examPaused ? "Session paused. Your current question is preserved." : "Session resumed.";
    this.setAdaptiveExamQuestionDisabled(this.examPaused || this.examAnswered);
  }

  finishAdaptiveExamSession(message) {
    if (this.examEnded) return;
    this.clearAdaptiveExamTimer();
    this.examEnded = true;
    this.examPaused = false;
    if (this.examSession) this.adaptiveExam?.endSession(this.examSession);
    this.domExamSessionStatus.textContent = message;
    this.domExamPauseButton.hidden = true;
    this.domExamNextButton.hidden = true;
    this.domExamSimilarButton.hidden = true;
    this.domExamStartButton.hidden = false;
    this.domExamStartButton.textContent = "Start a New Session";
    this.domExamTrackSelect.disabled = false;
    this.domExamModeSelect.disabled = false;
    this.domExamMixTrackList?.querySelectorAll("input").forEach((item) => { item.disabled = false; });
    if (this.domExamTechStackSelect) this.domExamTechStackSelect.disabled = false;
    this.setAdaptiveExamQuestionDisabled(true);
  }

  showSimilarAdaptiveExamQuestion() {
    if (!this.adaptiveExam || !this.examCurrentQuestion || this.examEnded || this.examPaused) return;
    try {
      const variant = this.adaptiveExam.generateSimilarVariant(this.examCurrentQuestion, this.examSession);
      this.examVariantSourceQuestion = this.examCurrentQuestion;
      this.examCurrentQuestion = variant;
      this.examAnswer = null;
      this.examOrder = (variant.orderItems || []).map((item) => item.id);
      this.examConfidence = null;
      this.examAnswered = false;
      this.examHintsUsed = 0;
      this.domExamHintOutput.textContent = "";
      this.domExamHintOutput.hidden = true;
      this.domExamHintButton.hidden = !Array.isArray(variant.hints) || variant.hints.length === 0;
      this.domExamHintButton.disabled = false;
      this.domExamHintButton.textContent = "Need a hint? (1/2)";
      this.domExamFeedback.hidden = true;
      this.domExamNextButton.hidden = true;
      this.domExamSimilarButton.hidden = true;
      this.domExamConfidence.hidden = false;
      this.domExamConfidence.querySelectorAll("[data-exam-confidence]").forEach((button) => { button.setAttribute("aria-pressed", "false"); button.disabled = false; });
      this.domExamQuestionMeta.textContent = `${variant.trackName || variant.courseId} · Similar transfer variant`;
      this.domExamSessionStatus.textContent = "Similar variant: solve the same kind of problem with changed details.";
      this.renderAdaptiveExamQuestion(variant);
      this.domExamRelatedLesson.hidden = true;
      this.domExamRelatedChallenge.hidden = true;
      this.domExamRunSnippet.hidden = true;
      this.updateAdaptiveExamSubmitState();
      this.updateAdaptiveExamPinButtons();
      this.domExamQuestionStage.querySelector("input:not(:disabled), button:not(:disabled), textarea:not(:disabled)")?.focus();
    } catch (error) {
      this.domExamSessionStatus.textContent = `Could not generate a similar variant: ${error.message || "engine error"}`;
    }
  }

  downloadAdaptiveExamDebrief() {
    const records = this.getAdaptiveExamRecords();
    const courseIds = this.examSession?.courseIds?.length ? this.examSession.courseIds : [this.domExamTrackSelect?.value || this.currentCourseId];
    const lines = ["# Teaching Exam Study Debrief", "", "Personal study notes generated in this browser. This report is not a certification.", ""];
    courseIds.forEach((courseId) => {
      const course = this.courses[courseId];
      const record = records[courseId];
      lines.push(`## ${course?.name || courseId}`);
      if (!record) {
        lines.push("No answered questions have been saved for this track.", "");
        return;
      }
      lines.push(`Rating: ${record.rating} (${record.tier})`, `Accuracy: ${record.correct} / ${record.answered}`, `Confident misses: ${record.confidentMisses}`, "", "### Topics to revisit");
      const weakTopics = Object.entries(record.topics || {}).sort((a, b) => (b[1].seen - b[1].correct) - (a[1].seen - a[1].correct)).slice(0, 8);
      if (!weakTopics.length) lines.push("- No topic results yet.");
      weakTopics.forEach(([topic, stat]) => lines.push(`- ${topic}: ${stat.correct}/${stat.seen} correct; ${stat.confidentMisses} confident miss(es)`));
      lines.push("", "### Recent mistakes");
      if (!record.recentMistakes.length) lines.push("- No recorded mistakes.");
      record.recentMistakes.slice(0, 10).forEach((mistake) => {
        lines.push(`- ${mistake.topic}: ${mistake.prompt.replace(/[\r\n]+/g, " ")}`, `  - Your answer: ${mistake.answer.replace(/[\r\n]+/g, " ")}`, `  - Expected: ${mistake.expected}`, `  - Confidence: ${mistake.confidence}`);
      });
      lines.push("");
    });
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `teaching-exam-study-debrief-${new Date().toISOString().slice(0, 10)}.md`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  buildQuickJumpItems() {
    const items = [];
    const add = (label, detail, searchText, action) => items.push({ label, labelLower: String(label).toLocaleLowerCase(), detail, searchText: `${label} ${detail} ${searchText || ""}`.toLocaleLowerCase(), action });
    const currentCourse = this.getCurrentCourse();
    add("Teaching Exam", `Start an adaptive session for ${currentCourse.name}`, "exam adaptive tutor gauntlet", () => this.openAdaptiveExamModal());
    add("Spaced Review", "Review due recall prompts", "review retention recall", () => this.openReviewModal());
    add("Coding Challenges", `Open problems for ${currentCourse.name}`, "challenge coding problems", () => this.openChallengesModal());
    add("Glossary", `Search terms for ${currentCourse.name}`, "glossary cheatsheet terms", () => this.openCheatsheetModal());
    Object.values(this.courses).forEach((course) => {
      add(course.name, "Language track", course.id, () => {
        this.loadCourse(course.id);
        this.domLessonHeadline.setAttribute("tabindex", "-1");
        this.domLessonHeadline.focus();
      });
    });
    Object.values(this.courses).forEach((course) => {
      this.getFlattenedLessons(course).forEach((lesson, index) => {
        add(lesson.title, `${course.name} · ${lesson.unitTitle}`, `${course.id} ${lesson.id}`, () => {
          this.loadCourse(course.id, index);
          this.domLessonHeadline.setAttribute("tabindex", "-1");
          this.domLessonHeadline.focus();
        });
      });
    });
    this.challengeCatalog.forEach((challenge) => {
      const course = this.courses[challenge.courseId];
      add(challenge.title, `Coding Challenge · ${course?.name || challenge.courseId} · ${challenge.difficulty}`, challenge.id, () => this.openChallengesModal(challenge.id));
    });
    (Array.isArray(this.glossary) ? this.glossary : Object.values(this.glossary || {})).forEach((term) => {
      const name = String(term.term || term.name || term.word || "").trim();
      if (!name) return;
      add(name, "Glossary term", `${term.def || ""} ${term.usedIn || ""}`, () => {
        this.openCheatsheetModal();
        this.domCheatsheetSearchInput.value = name;
        this.renderCheatsheet(name.toLowerCase());
        this.domCheatsheetSearchInput.focus();
      });
    });
    if (this.currentCourseId === "plc" && this.domPlcSimulator && !this.domPlcSimulator.hidden) {
      add("PLC Scan-Cycle Simulator", "Preset scenario simulator · walkthrough only", "PLC scan cycle interlock", () => {
        this.domPlcSimulator.open = true;
        this.domPlcSimulator.scrollIntoView({ block: "nearest" });
        this.domPlcSimulator.querySelector("summary")?.focus();
      });
    }
    return items;
  }

  openQuickJumpModal(options = {}) {
    if (!this.domModalQuickJump) return;
    const overlay = Boolean(options.overlay);
    if (!overlay) {
      const trigger = document.activeElement;
      this.closeModals();
      this.modalReturnFocus = trigger;
    } else {
      this.quickJumpReturnFocus = document.activeElement;
      this.quickJumpOverModal = true;
      if (this.domModalExam?.classList.contains("active") && this.examSession && !this.examEnded && !this.examPaused) {
        this.quickJumpResumeExam = true;
        this.toggleAdaptiveExamPause();
      }
    }
    this.domModalQuickJump.classList.add("active");
    this.domModalQuickJump.setAttribute("aria-hidden", "false");
    this.domQuickJumpSearch.value = "";
    this.quickJumpSelectedIndex = 0;
    this.quickJumpItems = this.buildQuickJumpItems();
    this.renderQuickJumpResults();
    this.domQuickJumpSearch.focus();
  }

  closeQuickJumpModal() {
    if (!this.domModalQuickJump?.classList.contains("active")) return;
    const wasOverlay = Boolean(this.quickJumpOverModal);
    const returnFocus = this.quickJumpReturnFocus;
    this.domModalQuickJump.classList.remove("active");
    this.domModalQuickJump.setAttribute("aria-hidden", "true");
    this.quickJumpOverModal = false;
    this.quickJumpReturnFocus = null;
    if (wasOverlay) {
      if (returnFocus?.isConnected) returnFocus.focus();
      if (this.quickJumpResumeExam && this.examSession && !this.examEnded && this.examPaused) this.toggleAdaptiveExamPause();
      this.quickJumpResumeExam = false;
      return;
    }
    this.closeModals();
  }

  renderQuickJumpResults() {
    if (!this.domQuickJumpResults) return;
    const query = String(this.domQuickJumpSearch?.value || "").trim().toLowerCase();
    const allItems = this.quickJumpItems || [];
    const topMatches = [];
    let matchCount = 0;
    allItems.forEach((item, index) => {
      if (query && !item.searchText.includes(query)) return;
      matchCount += 1;
      const candidate = { item, index, score: item.labelLower === query ? 2 : item.labelLower.startsWith(query) ? 1 : 0 };
      let position = topMatches.findIndex((current) => candidate.score > current.score || (candidate.score === current.score && candidate.index < current.index));
      if (position < 0) position = topMatches.length;
      if (position < 25) topMatches.splice(position, 0, candidate);
      if (topMatches.length > 25) topMatches.pop();
    });
    const filtered = topMatches.map((entry) => entry.item);
    this.quickJumpVisibleItems = filtered;
    this.quickJumpSelectedIndex = Math.max(0, Math.min(this.quickJumpSelectedIndex, filtered.length - 1));
    this.domQuickJumpResults.replaceChildren();
    if (this.domQuickJumpMatchStatus) this.domQuickJumpMatchStatus.textContent = matchCount > 25 ? `Showing the first 25 of ${matchCount} matches.` : `${matchCount} match${matchCount === 1 ? "" : "es"}.`;
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "exam-empty-state";
      empty.textContent = "No matching tracks, lessons, challenges, or tools.";
      this.domQuickJumpResults.appendChild(empty);
      this.domQuickJumpSearch.removeAttribute("aria-activedescendant");
      return;
    }
    filtered.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quick-jump-result";
      button.id = `quick-jump-result-${index}`;
      button.dataset.quickJumpIndex = String(index);
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", String(index === this.quickJumpSelectedIndex));
      const title = document.createElement("strong");
      title.textContent = item.label;
      const detail = document.createElement("span");
      detail.textContent = item.detail;
      button.append(title, detail);
      this.domQuickJumpResults.appendChild(button);
    });
    this.domQuickJumpSearch.setAttribute("aria-activedescendant", `quick-jump-result-${this.quickJumpSelectedIndex}`);
  }

  handleQuickJumpKeydown(event) {
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      this.closeQuickJumpModal();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const total = this.quickJumpVisibleItems?.length || 0;
      if (!total) return;
      const delta = event.key === "ArrowDown" ? 1 : -1;
      this.quickJumpSelectedIndex = (this.quickJumpSelectedIndex + delta + total) % total;
      this.renderQuickJumpResults();
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const focusedIndex = Number(event.target.closest?.("[data-quick-jump-index]")?.dataset.quickJumpIndex);
      this.activateQuickJumpItem(Number.isInteger(focusedIndex) && focusedIndex >= 0 ? focusedIndex : this.quickJumpSelectedIndex);
      return;
    }
    if (event.key === "Tab") {
      const focusable = [...(this.domQuickJumpDialog?.querySelectorAll("button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex='-1'])") || [])]
        .filter((item) => !item.hidden && item.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !this.domQuickJumpDialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !this.domQuickJumpDialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  activateQuickJumpItem(index) {
    const item = this.quickJumpVisibleItems?.[index];
    if (!item) return;
    const returnTarget = this.quickJumpOverModal
      ? (this.modalReturnFocus || this.domBtnOpenQuickJump)
      : (this.modalReturnFocus || this.quickJumpReturnFocus || this.domBtnOpenQuickJump);
    this.quickJumpOverModal = false;
    this.quickJumpResumeExam = false;
    this.quickJumpReturnFocus = null;
    this.modalReturnFocus = null;
    this.closeModals();
    item.action();
    const openedModal = [...document.querySelectorAll(".cc-modal.active")].find((modal) => modal !== this.domModalQuickJump);
    if (openedModal && !openedModal.contains(document.activeElement)) {
      const firstControl = openedModal.querySelector("button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])");
      firstControl?.focus();
    }
    this.modalReturnFocus = returnTarget;
    if (this.domModalChallenges?.classList.contains("active")) this.challengeReturnFocus = returnTarget;
  }

  closeModals() {
    this.pausePlcSimulatorAutoRun();
    const challengeWasOpen = Boolean(this.domModalChallenges?.classList.contains("active"));
    const examWasOpen = Boolean(this.domModalExam?.classList.contains("active"));
    const returnFocus = this.modalReturnFocus;
    this.modalReturnFocus = null;
    if (examWasOpen && this.examSession && !this.examEnded) this.finishAdaptiveExamSession("Session closed. Your answered questions and study results are saved.");
    else this.clearAdaptiveExamTimer();
    this.quickJumpOverModal = false;
    this.quickJumpResumeExam = false;
    this.quickJumpReturnFocus = null;
    this.domExamModalSetOpen(false);
    if (this.domModalQuickJump) {
      this.domModalQuickJump.classList.remove("active");
      this.domModalQuickJump.setAttribute("aria-hidden", "true");
    }
    if (this.domModalChallenges) {
      this.domModalChallenges.classList.remove("active");
      this.domModalChallenges.setAttribute("aria-hidden", "true");
    }
    this.domModalCourses.classList.remove("active");
    this.domModalSyllabus.classList.remove("active");
    this.domModalCheatsheet.classList.remove("active");
    if (this.domModalSocratic) {
      this.domModalSocratic.classList.remove("active");
      this.domModalSocratic.setAttribute("aria-hidden", "true");
    }
    if (this.domModalTranscript) this.domModalTranscript.classList.remove("active");
    if (this.domModalReview) {
      this.domModalReview.classList.remove("active");
      this.domModalReview.setAttribute("aria-hidden", "true");
    }
    if (this.domModalDiagnostic) {
      this.domModalDiagnostic.classList.remove("active");
      this.domModalDiagnostic.setAttribute("aria-hidden", "true");
    }
    if (challengeWasOpen) {
      const challengeReturnFocus = this.challengeReturnFocus;
      this.challengeReturnFocus = null;
      if (challengeReturnFocus?.isConnected && typeof challengeReturnFocus.focus === "function") challengeReturnFocus.focus();
    } else if (returnFocus?.isConnected && typeof returnFocus.focus === "function") {
      returnFocus.focus();
    }
  }
}

// Start the learning workspace on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.app = new PolyglotApp();
});
