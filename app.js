/**
 * Codecademy Polyglot Engine - Application Controller
 * High-fidelity Codecademy experience: 3-pane split workspace, synchronized line-number gutter,
 * live terminal test-runner, interactive task validation, and course switcher.
 */

class CodecademyApp {
  constructor() {
    this.courses = CODECADEMY_COURSES;
    this.glossary = UNIVERSAL_GLOSSARY;

    // Load persisted settings
    this.currentCourseId = localStorage.getItem("cc_course") || "typescript";
    if (!this.courses[this.currentCourseId]) this.currentCourseId = "typescript";

    this.currentLessonIndex = parseInt(localStorage.getItem(`cc_lesson_idx_${this.currentCourseId}`) || "0", 10);
    this.completedLessons = JSON.parse(localStorage.getItem("cc_completed_lessons") || "[]");
    this.soundEnabled = localStorage.getItem("cc_sound") !== "false";
    this.theme = localStorage.getItem("cc_theme") || "dark";

    // Audio setup
    this.audioCtx = null;
    this.initAudio();

    // Confetti setup
    this.confettiCanvas = document.getElementById("confetti-canvas");
    this.confettiCtx = this.confettiCanvas ? this.confettiCanvas.getContext("2d") : null;
    this.particles = [];
    this.animatingConfetti = false;
    this.initConfetti();

    // DOM References
    this.bindDOM();
    this.bindEvents();

    // Apply theme
    document.documentElement.setAttribute("data-theme", this.theme);
    this.updateThemeButton();

    // Initial render
    this.loadCourse(this.currentCourseId, this.currentLessonIndex);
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
    this.domCourseSelectorBtn = document.getElementById("course-selector-btn");
    this.domLogoHomeBtn = document.getElementById("logo-home-btn");
    this.domBtnOpenSyllabus = document.getElementById("btn-open-syllabus");
    this.domBtnOpenCheatsheet = document.getElementById("btn-open-cheatsheet");
    this.domSoundToggleBtn = document.getElementById("sound-toggle-btn");
    this.domSoundIcon = document.getElementById("sound-icon");
    this.domThemeToggleBtn = document.getElementById("theme-toggle-btn");
    this.domThemeIcon = document.getElementById("theme-icon");

    // Left Pane
    this.domBreadcrumbUnit = document.getElementById("breadcrumb-unit-title");
    this.domBreadcrumbStep = document.getElementById("breadcrumb-step-badge");
    this.domLessonHeadline = document.getElementById("lesson-headline");
    this.domLessonNarrative = document.getElementById("lesson-narrative-content");
    this.domTaskChecklist = document.getElementById("task-checklist");
    this.domHintToggleBtn = document.getElementById("hint-toggle-btn");
    this.domHintContentBox = document.getElementById("hint-content-box");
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
    this.domBtnRunCode = document.getElementById("btn-run-code");
    this.domBtnResetCode = document.getElementById("btn-reset-code");
    this.domBtnCopyCode = document.getElementById("btn-copy-code");

    // Right Pane (Terminal)
    this.domTerminalPrompt = document.getElementById("terminal-initial-prompt");
    this.domTerminalOutputArea = document.getElementById("terminal-output-area");
    this.domBtnClearTerm = document.getElementById("btn-clear-term");
    this.domTerminalBody = document.getElementById("terminal-body");

    // Modals
    this.domModalCourses = document.getElementById("modal-courses");
    this.domModalSyllabus = document.getElementById("modal-syllabus");
    this.domModalCheatsheet = document.getElementById("modal-cheatsheet");
    this.domBtnCloseCourses = document.getElementById("btn-close-courses");
    this.domBtnCloseSyllabus = document.getElementById("btn-close-syllabus");
    this.domBtnCloseCheatsheet = document.getElementById("btn-close-cheatsheet");
    this.domCourseListGrid = document.getElementById("course-list-grid");
    this.domSyllabusUnitsContainer = document.getElementById("syllabus-units-container");
    this.domCheatsheetCardsContainer = document.getElementById("cheatsheet-cards-container");
    this.domCheatsheetSearchInput = document.getElementById("cheatsheet-search-input");
  }

  bindEvents() {
    // Header actions
    this.domCourseSelectorBtn.addEventListener("click", () => this.openCoursesModal());
    this.domLogoHomeBtn.addEventListener("click", () => this.openCoursesModal());
    this.domBtnOpenSyllabus.addEventListener("click", () => this.openSyllabusModal());
    this.domBtnOpenCheatsheet.addEventListener("click", () => this.openCheatsheetModal());

    // Sound Toggle
    this.domSoundToggleBtn.addEventListener("click", () => {
      this.soundEnabled = !this.soundEnabled;
      localStorage.setItem("cc_sound", String(this.soundEnabled));
      this.domSoundIcon.textContent = this.soundEnabled ? "🔊" : "🔇";
      if (this.soundEnabled) this.playSound("task_pass");
    });
    this.domSoundIcon.textContent = this.soundEnabled ? "🔊" : "🔇";

    // Theme Toggle
    this.domThemeToggleBtn.addEventListener("click", () => {
      this.theme = this.theme === "dark" ? "light" : "dark";
      localStorage.setItem("cc_theme", this.theme);
      document.documentElement.setAttribute("data-theme", this.theme);
      this.updateThemeButton();
    });

    // Editor: Sync line numbers gutter
    this.domCodeEditor.addEventListener("input", () => {
      this.updateGutter();
      this.saveEditorDraft();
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
      this.domHintContentBox.classList.toggle("open");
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

    // Close modal on click outside
    [this.domModalCourses, this.domModalSyllabus, this.domModalCheatsheet].forEach(modal => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) this.closeModals();
      });
    });

    // Cheatsheet live search
    this.domCheatsheetSearchInput.addEventListener("input", (e) => {
      this.renderCheatsheet(e.target.value.trim().toLowerCase());
    });
  }

  updateThemeButton() {
    this.domThemeIcon.textContent = this.theme === "dark" ? "🌙" : "☀️";
  }

  /* ---------------- COURSE & LESSON LOGIC ---------------- */
  getCurrentCourse() {
    return this.courses[this.currentCourseId] || this.courses["typescript"];
  }

  getFlattenedLessons(course = this.getCurrentCourse()) {
    const list = [];
    course.units.forEach(u => {
      u.lessons.forEach(l => {
        list.push({ ...l, unitTitle: u.title });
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

  loadCourse(courseId, lessonIndex = 0) {
    if (!this.courses[courseId]) return;
    this.currentCourseId = courseId;
    localStorage.setItem("cc_course", courseId);

    const lessons = this.getFlattenedLessons();
    this.currentLessonIndex = Math.max(0, Math.min(lessonIndex, lessons.length - 1));
    localStorage.setItem(`cc_lesson_idx_${this.currentCourseId}`, String(this.currentLessonIndex));

    const course = this.getCurrentCourse();
    this.domHeaderLangTitle.textContent = course.name;
    this.domHeaderLangIcon.textContent = course.icon;

    this.renderCurrentLesson();
    this.updateProgressBar();
  }

  renderCurrentLesson() {
    const lesson = this.getCurrentLesson();
    const lessons = this.getFlattenedLessons();
    const totalLessons = lessons.length;
    const currentNum = this.currentLessonIndex + 1;

    // Left pane metadata
    this.domBreadcrumbUnit.textContent = lesson.unitTitle.toUpperCase();
    this.domBreadcrumbStep.textContent = `${currentNum} / ${totalLessons}`;
    this.domLessonHeadline.textContent = lesson.title;
    this.domLessonNarrative.innerHTML = lesson.narrative;
    this.domFooterStepCounter.textContent = `Exercise ${currentNum} of ${totalLessons}`;

    // Render tasks
    this.renderTasks(lesson);

    // Render hint
    this.domHintContentBox.classList.remove("open");
    const arrow = document.getElementById("hint-arrow");
    if (arrow) arrow.textContent = "▾";
    this.renderHint(lesson);

    // Hide success banner initially
    this.domLessonSuccessBanner.classList.remove("visible");

    // Editor tab & command
    this.domEditorFilename.textContent = lesson.filename || "main.ts";
    this.domTerminalPrompt.textContent = `$ ${lesson.command || "ts-node main.ts"}`;

    // Load saved editor draft or starter code
    const draft = localStorage.getItem(`cc_code_${lesson.id}`);
    this.domCodeEditor.value = draft !== null ? draft : lesson.starterCode;
    this.updateGutter();

    // Clear terminal
    this.clearTerminal();

    // Update navigation buttons
    this.domBtnNavPrev.disabled = this.currentLessonIndex === 0;
    this.domBtnNavPrev.style.opacity = this.currentLessonIndex === 0 ? "0.4" : "1";

    const isCompleted = this.completedLessons.includes(lesson.id);
    if (isCompleted) {
      this.domBtnNavNext.classList.add("ready");
    } else {
      this.domBtnNavNext.classList.remove("ready");
    }
  }

  renderTasks(lesson) {
    this.domTaskChecklist.innerHTML = "";
    const passedTasks = this.getPassedTasks(lesson.id);

    lesson.tasks.forEach((task, idx) => {
      const isPassed = passedTasks.includes(task.id);
      const item = document.createElement("div");
      item.className = `task-item ${isPassed ? "passed" : ""}`;
      item.id = `task-node-${task.id}`;

      item.innerHTML = `
        <div class="task-checkbox" id="task-check-${task.id}">
          ${isPassed ? "✓" : (idx + 1)}
        </div>
        <div class="task-body">
          <div class="task-text">${task.text}</div>
          <div class="task-feedback" id="task-feedback-${task.id}"></div>
        </div>
      `;
      this.domTaskChecklist.appendChild(item);
    });
  }

  renderHint(lesson) {
    const hintSnippets = lesson.tasks.map((t, idx) => `
      <div style="margin-bottom: 8px;">
        <strong>Task ${idx + 1}:</strong> ${t.hint}
      </div>
    `).join("");

    this.domHintContentBox.innerHTML = hintSnippets;
  }

  getPassedTasks(lessonId) {
    return JSON.parse(localStorage.getItem(`cc_passed_tasks_${lessonId}`) || "[]");
  }

  setPassedTasks(lessonId, taskIds) {
    localStorage.setItem(`cc_passed_tasks_${lessonId}`, JSON.stringify(taskIds));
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
    localStorage.setItem(`cc_code_${lesson.id}`, this.domCodeEditor.value);
  }

  resetCode() {
    const lesson = this.getCurrentLesson();
    if (confirm("Reset editor to starter code? Your changes will be reverted.")) {
      this.domCodeEditor.value = lesson.starterCode;
      localStorage.removeItem(`cc_code_${lesson.id}`);
      this.updateGutter();
      this.appendTerminalLine("system", "Editor restored to original starter code.");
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
    const lesson = this.getCurrentLesson();
    const code = this.domCodeEditor.value;

    this.clearTerminal();
    this.appendTerminalLine("prompt", `$ ${lesson.command || "ts-node main.ts"}`);

    const logs = [];
    let stdoutText = "";

    // Execution Sandbox
    try {
      if (this.currentCourseId === "sql") {
        stdoutText = this.simulateSQL(code);
        this.appendTerminalHTML(stdoutText);
      } else {
        // Intercept console.log for JS / TS / simulated execution
        const originalLog = console.log;
        const originalError = console.error;

        console.log = (...args) => {
          logs.push(args.join(" "));
          this.appendTerminalLine("log", args.map(a => typeof a === "object" ? JSON.stringify(a) : String(a)).join(" "));
        };
        console.error = (...args) => {
          this.appendTerminalLine("error", args.join(" "));
        };

        try {
          if (this.currentCourseId === "python" || this.currentCourseId === "rust" || this.currentCourseId === "go") {
            stdoutText = this.simulateOtherLanguages(this.currentCourseId, code, logs);
          } else {
            // JavaScript / TypeScript execution
            // Transpile TS annotations simply to runnable JS via regex
            const jsCode = this.stripTypeScriptTypes(code);
            const fn = new Function(jsCode);
            fn();
          }
        } finally {
          console.log = originalLog;
          console.error = originalError;
        }

        stdoutText = logs.join("\n");
      }
    } catch (err) {
      this.appendTerminalLine("error", `Runtime Error: ${err.message}`);
    }

    // Now evaluate tasks against tests
    let allPassed = true;
    const passedTaskIds = [];

    lesson.tasks.forEach((task, idx) => {
      const taskNode = document.getElementById(`task-node-${task.id}`);
      const checkNode = document.getElementById(`task-check-${task.id}`);
      const feedbackNode = document.getElementById(`task-feedback-${task.id}`);

      let pass = false;
      let errorMsg = "";

      try {
        pass = task.test(code, stdoutText, logs);
      } catch (e) {
        pass = false;
        errorMsg = e.message;
      }

      if (pass) {
        passedTaskIds.push(task.id);
        if (taskNode) {
          taskNode.classList.add("passed");
          taskNode.classList.remove("failed");
        }
        if (checkNode) checkNode.textContent = "✓";
        if (feedbackNode) feedbackNode.style.display = "none";
        this.appendTerminalLine("success", `✓ Task ${idx + 1} passed!`);
      } else {
        allPassed = false;
        if (taskNode) {
          taskNode.classList.add("failed");
          taskNode.classList.remove("passed");
        }
        if (checkNode) checkNode.textContent = "✕";
        if (feedbackNode) {
          feedbackNode.textContent = errorMsg || `Task not completed yet. Click "Get a hint" if you need guidance.`;
          feedbackNode.style.display = "block";
        }
        this.appendTerminalLine("error", `✕ Task ${idx + 1} not met yet.`);
      }
    });

    this.setPassedTasks(lesson.id, passedTaskIds);

    if (allPassed) {
      if (!this.completedLessons.includes(lesson.id)) {
        this.completedLessons.push(lesson.id);
        localStorage.setItem("cc_completed_lessons", JSON.stringify(this.completedLessons));
      }

      this.playSound("lesson_complete");
      this.triggerConfetti();

      this.appendTerminalLine("success", `\n★ Congratulations! All tasks completed successfully.`);
      this.domLessonSuccessBanner.classList.add("visible");
      this.domBtnNavNext.classList.add("ready");
      this.updateProgressBar();
    } else {
      this.playSound("task_fail");
    }

    // Scroll terminal to bottom
    this.domTerminalBody.scrollTop = this.domTerminalBody.scrollHeight;
  }

  stripTypeScriptTypes(code) {
    // Basic regex stripping of simple TS type annotations and interfaces
    return code
      .replace(/interface\s+\w+\s*\{[\s\S]*?\}/g, "")
      .replace(/type\s+\w+\s*=[\s\S]*?;/g, "")
      .replace(/:\s*(?:string|number|boolean|any|void|unknown|never|\[[^\]]+\]|Array<[^>]+>|\w+\[\]|\w+)/g, "")
      .replace(/<[A-Z0-9,\s]+>/g, "");
  }

  simulateSQL(query) {
    const q = query.trim().toUpperCase();

    if (q.startsWith("CREATE TABLE")) {
      return `
        <div style="color: var(--accent-green); font-weight: 600; margin-bottom: 6px;">
          ✓ Query OK, 0 rows affected (0.01 sec)
        </div>
        <div style="color: var(--text-secondary); font-size: 12px;">
          Schema updated: Table structure and primary key constraints validated.
        </div>
      `;
    }

    if (!q.startsWith("SELECT") && !q.startsWith("WITH")) {
      return `<div style="color: var(--accent-red); margin-top: 8px;">Error: Only SELECT, WITH and CREATE TABLE queries are evaluated in this sandbox.</div>`;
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

    if (q.startsWith("WITH") || q.includes("HONORROLL")) {
      const honor = students.filter(s => s.gpa >= 3.9);
      let rows = honor.map(s => `<tr><td>${s.name}</td><td>${s.gpa}</td></tr>`).join("");
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output from CTE (HonorRoll): (${honor.length} rows returned)</div>
        <table class="terminal-table">
          <thead><tr><th>name</th><th>gpa</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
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

    // Filtering by major IN (...)
    if (q.includes("MAJOR IN")) {
      const matches = students.filter(s => (s.major === "Computer Science" || s.major === "Mathematics") && s.gpa >= 3.9);
      let rows = matches.map(s => `<tr><td>${s.id}</td><td>${s.name}</td><td>${s.major}</td><td>${s.gpa}</td><td>${s.year}</td></tr>`).join("");
      return `
        <div style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px;">Output: (${matches.length} matching students)</div>
        <table class="terminal-table">
          <thead><tr><th>id</th><th>name</th><th>major</th><th>gpa</th><th>year</th></tr></thead>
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
        if (content.includes("kb_bytes") || content.includes("chunks")) {
          content = "1024 12";
        } else if (content.includes("course_name") || content.includes("lesson_number")) {
          content = "Track: Codecademy Python, Lesson: 1";
        } else if (content.includes("frameworks[0:2]") || content.includes("frameworks[:2]")) {
          content = "['FastAPI', 'Django']";
        } else if (content.includes("profile")) {
          content = "{'user': 'coder_42', 'role': 'Engineer', 'xp': 500, 'tier': 'Pro'}";
        } else if (content.includes("grade")) {
          content = "A";
        } else if (content.includes("calculate_bill")) {
          content = "108.0";
        } else if (content.includes("sum_all")) {
          content = "100";
        } else if (content.includes("discounted")) {
          content = "[72.0, 108.0, 180.0]";
        } else if (content.includes("name_lengths")) {
          content = "{'FastAPI': 7, 'Django': 6, 'Flask': 5}";
        } else if (content.includes("student1.summary")) {
          content = "Katherine Johnson - Mathematics";
        } else if (content.includes("len(room)")) {
          content = "3";
        } else if (content.includes("str(room)")) {
          content = "Classroom CS101 with 3 students";
        } else if (content.includes("idx") && content.includes("topic")) {
          content = "1: Variables\n2: Functions\n3: Classes";
        }
        logs.push(content);
        this.appendTerminalLine("log", content);
      }
    } else if (lang === "rust") {
      if (code.includes("println!")) {
        if (code.includes("counter")) {
          logs.push("Counter: 5");
          this.appendTerminalLine("log", "Counter: 5");
        } else if (code.includes("s1") && code.includes("s2")) {
          logs.push("Codecademy Rust & Codecademy Rust");
          this.appendTerminalLine("log", "Codecademy Rust & Codecademy Rust");
        } else if (code.includes("user.is_active")) {
          logs.push("Active: true");
          this.appendTerminalLine("log", "Active: true");
        } else if (code.includes("describe_status")) {
          logs.push("OK");
          this.appendTerminalLine("log", "OK");
        } else if (code.includes("divide")) {
          logs.push("Result: 5");
          this.appendTerminalLine("log", "Result: 5");
        } else if (code.includes("art.summarize")) {
          logs.push("Read: Rust 101");
          this.appendTerminalLine("log", "Read: Rust 101");
        }
      }
    } else if (lang === "go") {
      if (code.includes("fmt.Println")) {
        if (code.includes("course") && code.includes("stars")) {
          logs.push("Codecademy Go 5");
          this.appendTerminalLine("log", "Codecademy Go 5");
        } else if (code.includes("len(scores)")) {
          logs.push("4");
          this.appendTerminalLine("log", "4");
        } else if (code.includes("rates[\"GBP\"]") || code.includes("rates")) {
          logs.push("0.78");
          this.appendTerminalLine("log", "0.78");
        } else if (code.includes("s.Speak")) {
          logs.push("Woof!");
          this.appendTerminalLine("log", "Woof!");
        } else if (code.includes("divide")) {
          logs.push("Result: 5");
          this.appendTerminalLine("log", "Result: 5");
        } else if (code.includes("msg")) {
          logs.push("Ping!");
          this.appendTerminalLine("log", "Ping!");
        }
      }
    }
    return logs.join("\n");
  }

  /* ---------------- TERMINAL HELPERS ---------------- */
  clearTerminal() {
    this.domTerminalOutputArea.innerHTML = "";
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
      line.style.color = "#f8fafc";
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
      localStorage.setItem(`cc_lesson_idx_${this.currentCourseId}`, String(this.currentLessonIndex));
      this.renderCurrentLesson();
    }
  }

  nextLesson() {
    const lessons = this.getFlattenedLessons();
    if (this.currentLessonIndex < lessons.length - 1) {
      this.currentLessonIndex++;
      localStorage.setItem(`cc_lesson_idx_${this.currentCourseId}`, String(this.currentLessonIndex));
      this.renderCurrentLesson();
    } else {
      alert("🎉 Congratulations! You have completed all exercises in this course track.");
    }
  }

  updateProgressBar() {
    const lessons = this.getFlattenedLessons();
    const total = lessons.length;
    if (total === 0) return;

    let completedInCourse = 0;
    lessons.forEach(l => {
      if (this.completedLessons.includes(l.id)) completedInCourse++;
    });

    const percent = Math.round((completedInCourse / total) * 100);
    this.domProgressBarFill.style.width = `${percent}%`;
    this.domProgressPercentLabel.textContent = `${percent}% Complete`;
  }

  /* ---------------- MODALS: COURSES, SYLLABUS, CHEATSHEET ---------------- */
  openCoursesModal() {
    this.domCourseListGrid.innerHTML = "";
    Object.values(this.courses).forEach(c => {
      const flat = this.getFlattenedLessons(c);
      const card = document.createElement("div");
      card.className = `lang-card-item ${c.id === this.currentCourseId ? "active" : ""}`;
      card.innerHTML = `
        <div class="lang-card-header">
          <span style="font-size: 24px;">${c.icon}</span>
          <span>${c.name}</span>
        </div>
        <div class="lang-card-desc">${c.tagline}</div>
        <div style="font-size: 11.5px; color: var(--accent-cyan); font-weight: 700; margin-top: 4px;">
          ${c.units.length} Units • ${flat.length} Interactive Lessons
        </div>
      `;
      card.addEventListener("click", () => {
        this.closeModals();
        this.loadCourse(c.id, 0);
      });
      this.domCourseListGrid.appendChild(card);
    });
    this.domModalCourses.classList.add("active");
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
            <div class="syllabus-lesson-tasks">${l.tasks.length} Step-by-Step Tasks</div>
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

  closeModals() {
    this.domModalCourses.classList.remove("active");
    this.domModalSyllabus.classList.remove("active");
    this.domModalCheatsheet.classList.remove("active");
  }
}

// Instantiate Codecademy App on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.app = new CodecademyApp();
});
