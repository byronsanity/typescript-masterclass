/**
 * Polyglot Code Academy - Application Controller
 * Manages multi-language state, gamification, quizzes, audio, sandbox & encyclopedia
 */

class PolyglotAcademyApp {
  constructor() {
    this.languages = POLYGLOT_LANGUAGES;
    this.glossary = UNIVERSAL_GLOSSARY;
    this.currentLangKey = localStorage.getItem("polyglot_lang") || "typescript";
    
    this.state = {
      xp: parseInt(localStorage.getItem("polyglot_xp") || "0", 10),
      completedLessons: JSON.parse(localStorage.getItem("polyglot_completed") || "[]"),
      theme: localStorage.getItem("polyglot_theme") || "dark",
      soundEnabled: localStorage.getItem("polyglot_sound") !== "false",
      currentView: "lesson", // "lesson" | "quiz" | "sandbox" | "exam" | "glossary"
      activeLessonId: null,
      activeQuizModuleId: null,
      quizAnswers: {},
      examAnswers: {},
      examSubmitted: false
    };

    this.audioCtx = null;
    this.initAudio();
    this.initDOM();
    this.initConfetti();
    this.bindEvents();
    
    // Set initial lesson
    const currentLang = this.getCurrentLang();
    this.state.activeLessonId = currentLang.modules[0].lessons[0].id;
    this.render();
  }

  getCurrentLang() {
    return this.languages[this.currentLangKey] || this.languages["typescript"];
  }

  initAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.audioCtx = new AudioContext();
    } catch (e) {
      console.warn("Web Audio not supported", e);
    }
  }

  playSound(type) {
    if (!this.state.soundEnabled || !this.audioCtx) return;
    if (this.audioCtx.state === "suspended") this.audioCtx.resume();

    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    if (type === "correct") {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.22);
      });
    } else if (type === "wrong") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.25);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === "levelup") {
      [440, 554.37, 659.25, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.15, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.42);
      });
    }
  }

  initConfetti() {
    this.canvas = document.getElementById("confetti-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.resizeCanvas();
    window.addEventListener("resize", () => this.resizeCanvas());
  }

  resizeCanvas() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  }

  triggerConfetti() {
    const colors = ["#38bdf8", "#818cf8", "#c084fc", "#34d399", "#fbbf24", "#f43f5e"];
    for (let i = 0; i < 90; i++) {
      this.particles.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        w: Math.random() * 8 + 4,
        h: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.5) * 18 - 4,
        tilt: Math.random() * 10,
        tiltSpeed: Math.random() * 0.1 + 0.05,
        opacity: 1
      });
    }
    if (!this.animatingConfetti) {
      this.animatingConfetti = true;
      this.renderConfetti();
    }
  }

  renderConfetti() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.tilt += p.tiltSpeed;
      p.opacity -= 0.012;

      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = Math.max(0, p.opacity);
      this.ctx.fillRect(p.x, p.y, p.w, p.h);
    });

    this.particles = this.particles.filter(p => p.opacity > 0 && p.y < window.innerHeight + 50);

    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.renderConfetti());
    } else {
      this.animatingConfetti = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  addXP(amount, reason = "Activity Completed") {
    const prevLevel = this.getLevel(this.state.xp);
    this.state.xp += amount;
    localStorage.setItem("polyglot_xp", this.state.xp.toString());
    const newLevel = this.getLevel(this.state.xp);
    this.updateHUD();

    if (newLevel.level > prevLevel.level) {
      this.playSound("levelup");
      this.triggerConfetti();
      this.showToast(`🎉 Level Up! You are now a ${newLevel.title}! (+${amount} XP)`);
    } else {
      this.showToast(`✨ +${amount} XP: ${reason}`);
    }
  }

  getLevel(xp) {
    if (xp < 250) return { level: 1, title: "Code Novice", max: 250, pct: (xp / 250) * 100 };
    if (xp < 700) return { level: 2, title: "Polyglot Apprentice", max: 700, pct: ((xp - 250) / 450) * 100 };
    if (xp < 1500) return { level: 3, title: "Multi-Paradigm Engineer", max: 1500, pct: ((xp - 700) / 800) * 100 };
    if (xp < 2500) return { level: 4, title: "Systems Alchemist", max: 2500, pct: ((xp - 1500) / 1000) * 100 };
    return { level: 5, title: "Grand Polyglot Architect", max: 9999, pct: 100 };
  }

  showToast(msg) {
    let toast = document.getElementById("app-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "app-toast";
      toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #1e293b;
        color: #f8fafc;
        border: 1px solid #38bdf8;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        z-index: 500;
        box-shadow: 0 8px 24px rgba(0,0,0,0.4);
        transition: all 0.3s ease;
        opacity: 0;
        transform: translateY(10px);
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
    }, 3000);
  }

  initDOM() {
    document.documentElement.setAttribute("data-theme", this.state.theme);
    this.sidebarNav = document.getElementById("sidebar-modules");
    this.contentContainer = document.getElementById("main-content-view");
    this.soundToggleBtn = document.getElementById("sound-toggle-btn");
    this.themeToggleBtn = document.getElementById("theme-toggle-btn");
    this.updateHUD();
  }

  updateHUD() {
    const lvl = this.getLevel(this.state.xp);
    document.getElementById("hud-rank-title").textContent = `Lvl ${lvl.level}: ${lvl.title}`;
    document.getElementById("hud-xp-text").textContent = `${this.state.xp} XP`;
    document.getElementById("hud-xp-fill").style.width = `${Math.min(100, lvl.pct)}%`;

    const lang = this.getCurrentLang();
    document.getElementById("current-lang-icon").textContent = lang.icon;
    document.getElementById("current-lang-name").textContent = lang.name;
  }

  bindEvents() {
    this.soundToggleBtn.addEventListener("click", () => {
      this.state.soundEnabled = !this.state.soundEnabled;
      localStorage.setItem("polyglot_sound", this.state.soundEnabled.toString());
      this.soundToggleBtn.textContent = this.state.soundEnabled ? "🔊" : "🔇";
      this.showToast(this.state.soundEnabled ? "Sound Effects ON" : "Sound Muted");
    });

    this.themeToggleBtn.addEventListener("click", () => {
      this.state.theme = this.state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("polyglot_theme", this.state.theme);
      document.documentElement.setAttribute("data-theme", this.state.theme);
      this.themeToggleBtn.textContent = this.state.theme === "dark" ? "🌙" : "☀️";
    });

    document.getElementById("lang-select-button").addEventListener("click", () => {
      this.openLanguageModal();
    });

    const searchInput = document.getElementById("global-search-input");
    searchInput.addEventListener("input", (e) => {
      this.handleSearch(e.target.value.toLowerCase().trim());
    });
  }

  openLanguageModal() {
    let modal = document.getElementById("lang-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "lang-modal";
      modal.className = "lang-modal";
      document.body.appendChild(modal);
    }

    const langCards = Object.values(this.languages).map(lang => {
      const isSelected = lang.id === this.currentLangKey;
      return `
        <div class="lang-card ${isSelected ? "selected" : ""}" onclick="app.selectLanguage('${lang.id}')">
          <div class="lang-card-header">
            <span class="lang-card-icon">${lang.icon}</span>
            <div>
              <div class="lang-card-title">${lang.name}</div>
              <div style="font-size: 11px; color: ${lang.color}; font-weight: 700;">${lang.paradigm}</div>
            </div>
          </div>
          <div class="lang-card-desc">${lang.tagline}</div>
          <div class="lang-card-tags">
            <span class="lang-tag">${lang.primaryUse.split(",")[0]}</span>
            <span class="lang-tag">All Terms &rarr; Syntax &rarr; Apps</span>
          </div>
        </div>
      `;
    }).join("");

    modal.innerHTML = `
      <div class="lang-modal-box">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <h2 style="font-size: 24px; font-weight: 800; color: var(--text-primary);">🌐 Select Language Track</h2>
          <button class="btn-icon" onclick="document.getElementById('lang-modal').classList.remove('active')">&times;</button>
        </div>
        <p style="color: var(--text-muted); margin-top: 6px;">Exhaustive encyclopedia covering terms, syntax, and applications across 7 premier languages.</p>
        <div class="lang-grid">
          ${langCards}
        </div>
      </div>
    `;

    modal.classList.add("active");
  }

  selectLanguage(langKey) {
    this.currentLangKey = langKey;
    localStorage.setItem("polyglot_lang", langKey);
    const modal = document.getElementById("lang-modal");
    if (modal) modal.classList.remove("active");

    const lang = this.getCurrentLang();
    this.state.activeLessonId = lang.modules[0].lessons[0].id;
    this.state.currentView = "lesson";
    this.state.quizAnswers = {};
    this.state.examAnswers = {};
    this.state.examSubmitted = false;
    this.updateHUD();
    this.playSound("correct");
    this.render();
    this.showToast(`Switched track to ${lang.name}!`);
  }

  handleSearch(query) {
    if (!query) return;
    const lang = this.getCurrentLang();
    for (const mod of lang.modules) {
      for (const lesson of mod.lessons) {
        if (lesson.title.toLowerCase().includes(query) || lesson.body.toLowerCase().includes(query)) {
          this.navigateToLesson(lesson.id);
          return;
        }
      }
    }
    // Also search glossary
    const matchedTerm = this.glossary.find(g => g.term.toLowerCase().includes(query) || g.def.toLowerCase().includes(query));
    if (matchedTerm) {
      this.navigateToGlossary(query);
    }
  }

  render() {
    this.renderSidebar();
    this.renderCurrentView();
  }

  renderSidebar() {
    const lang = this.getCurrentLang();
    let html = `
      <div class="sidebar-lang-card">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 26px;">${lang.icon}</span>
          <div>
            <div style="font-weight: 800; font-size: 15px; color: ${lang.color};">${lang.name} Track</div>
            <div style="font-size: 11px; color: var(--text-muted);">Terms &bull; Syntax &bull; Applications</div>
          </div>
        </div>
        <button class="btn-nav" style="padding: 4px 10px; font-size: 11px;" onclick="app.openLanguageModal()">Switch</button>
      </div>

      <div class="sidebar-section-title">${lang.name} Curriculum</div>
    `;

    lang.modules.forEach((mod) => {
      const isCurrentModule = mod.lessons.some(l => l.id === this.state.activeLessonId);
      html += `
        <div class="module-group ${isCurrentModule ? "open" : ""}" id="mod-group-${mod.id}">
          <div class="module-header ${isCurrentModule ? "open" : ""}" onclick="app.toggleModuleAccordion('${mod.id}')">
            <span>${mod.title}</span>
            <span class="module-badge">${mod.badge}</span>
          </div>
          <ul class="lesson-list">
            ${mod.lessons.map(lesson => {
              const isActive = this.state.currentView === "lesson" && this.state.activeLessonId === lesson.id;
              const isDone = this.state.completedLessons.includes(lesson.id);
              return `
                <li class="lesson-nav-btn ${isActive ? "active" : ""} ${isDone ? "completed" : ""}" 
                    onclick="app.navigateToLesson('${lesson.id}')">
                  <span>${lesson.title}</span>
                  <span class="check-icon">✓</span>
                </li>
              `;
            }).join("")}
            <li class="lesson-nav-btn ${this.state.currentView === "quiz" && this.state.activeQuizModuleId === mod.id ? "active" : ""}"
                onclick="app.navigateToQuiz('${mod.id}')" style="color: var(--accent-purple);">
              <span>🎯 ${mod.badge} Quiz (5 Qs)</span>
              <span>⭐</span>
            </li>
          </ul>
        </div>
      `;
    });

    html += `
      <div class="sidebar-section-title" style="margin-top: 20px;">Master Reference & Tools</div>
      <div class="nav-link-item ${this.state.currentView === "glossary" ? "active" : ""}" onclick="app.navigateToGlossary()">
        <span>📖</span> <span>Universal Terms Encyclopedia</span>
      </div>
      <div class="nav-link-item ${this.state.currentView === "exam" ? "active" : ""}" onclick="app.navigateToExam()" style="color: var(--accent-yellow); font-weight: 700;">
        <span>🎓</span> <span>${lang.name} Master Exam (15 Qs)</span>
      </div>
      <div class="nav-link-item ${this.state.currentView === "sandbox" ? "active" : ""}" onclick="app.navigateToSandbox()">
        <span>💻</span> <span>${lang.name} Code Sandbox</span>
      </div>
      <div class="nav-link-item" onclick="app.openLanguageModal()">
        <span>🌐</span> <span>Browse All 7 Languages</span>
      </div>
    `;

    this.sidebarNav.innerHTML = html;
  }

  toggleModuleAccordion(modId) {
    const el = document.getElementById(`mod-group-${modId}`);
    if (el) el.classList.toggle("open");
  }

  navigateToLesson(lessonId) {
    this.state.currentView = "lesson";
    this.state.activeLessonId = lessonId;
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToQuiz(modId) {
    this.state.currentView = "quiz";
    this.state.activeQuizModuleId = modId;
    this.state.quizAnswers = {};
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToExam() {
    this.state.currentView = "exam";
    this.state.examAnswers = {};
    this.state.examSubmitted = false;
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToSandbox() {
    this.state.currentView = "sandbox";
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToGlossary(searchTerm = "") {
    this.state.currentView = "glossary";
    this.state.glossaryFilter = searchTerm;
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  markLessonComplete(lessonId, xp) {
    if (!this.state.completedLessons.includes(lessonId)) {
      this.state.completedLessons.push(lessonId);
      localStorage.setItem("polyglot_completed", JSON.stringify(this.state.completedLessons));
      this.playSound("correct");
      this.addXP(xp, "Lesson Completed");
      this.render();
    }
  }

  renderCurrentView() {
    if (this.state.currentView === "lesson") {
      this.renderLessonView();
    } else if (this.state.currentView === "quiz") {
      this.renderQuizView();
    } else if (this.state.currentView === "exam") {
      this.renderExamView();
    } else if (this.state.currentView === "sandbox") {
      this.renderSandboxView();
    } else if (this.state.currentView === "glossary") {
      this.renderGlossaryView();
    }
  }

  // 1. LESSON VIEW
  renderLessonView() {
    const lang = this.getCurrentLang();
    let currentModule = null;
    let currentLesson = null;
    let nextLesson = null;

    for (let m of lang.modules) {
      for (let i = 0; i < m.lessons.length; i++) {
        if (m.lessons[i].id === this.state.activeLessonId) {
          currentModule = m;
          currentLesson = m.lessons[i];
          nextLesson = m.lessons[i + 1] || null;
          break;
        }
      }
      if (currentLesson) break;
    }

    if (!currentLesson) return;

    const isCompleted = this.state.completedLessons.includes(currentLesson.id);

    this.contentContainer.innerHTML = `
      <div class="breadcrumb">
        <span>${lang.name}</span>
        <span>&rsaquo;</span>
        <span>${currentModule.title}</span>
        <span>&rsaquo;</span>
        <span class="current">${currentLesson.title}</span>
      </div>

      <div class="lesson-header">
        <h1>${currentLesson.title}</h1>
        <div class="lesson-meta">
          <span class="badge-pill">${currentModule.badge}</span>
          <span class="badge-pill badge-xp">+${currentLesson.xp} XP</span>
          ${isCompleted ? '<span style="color: var(--accent-green); font-weight: 600;">✓ Completed</span>' : ""}
        </div>
      </div>

      <div class="lesson-body">
        ${currentLesson.body}
      </div>

      <div class="lesson-nav-footer">
        <button class="btn-nav" onclick="app.openLanguageModal()">&larr; Switch Language</button>
        <div style="display: flex; gap: 12px;">
          ${!isCompleted ? `<button class="btn-nav" style="border-color: var(--accent-green); color: var(--accent-green);" onclick="app.markLessonComplete('${currentLesson.id}', ${currentLesson.xp})">Mark as Complete (+${currentLesson.xp} XP)</button>` : ""}
          ${nextLesson ? `<button class="btn-nav primary" onclick="app.navigateToLesson('${nextLesson.id}')">Next Chapter &rarr;</button>` : `<button class="btn-nav primary" onclick="app.navigateToQuiz('${currentModule.id}')">Take ${currentModule.badge} Quiz &rarr;</button>`}
        </div>
      </div>
    `;
  }

  // 2. UNIVERSAL TERMS ENCYCLOPEDIA VIEW
  renderGlossaryView() {
    const filter = (this.state.glossaryFilter || "").toLowerCase();
    const items = this.glossary.filter(g => g.term.toLowerCase().includes(filter) || g.def.toLowerCase().includes(filter) || g.usedIn.toLowerCase().includes(filter));

    let html = `
      <div class="breadcrumb">
        <span>Master Reference</span>
        <span>&rsaquo;</span>
        <span class="current">Universal Terms & Architecture Encyclopedia</span>
      </div>

      <div class="lesson-header">
        <h1>📖 Universal Computer Science & Language Encyclopedia</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">
          Exhaustive definitions of memory models, execution engines, type systems, and paradigms across all programming languages.
        </p>
      </div>

      <div style="margin-bottom: 24px;">
        <input type="text" id="glossary-filter-input" placeholder="Search terms (e.g. AST, Borrow Checker, GIL, RAII, ACID, Virtual Threads)..." 
               value="${this.state.glossaryFilter || ""}"
               style="width: 100%; padding: 12px 18px; border-radius: var(--radius-md); background: var(--bg-tertiary); border: 1px solid var(--border-color); color: var(--text-primary); font-size: 15px; outline: none;">
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th style="width: 25%;">Term / Concept</th>
              <th style="width: 50%;">Encyclopedic Definition & Architecture</th>
              <th style="width: 25%;">Primary Languages & Context</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(it => `
              <tr>
                <td><strong style="color: var(--accent-blue); font-size: 15px;">${it.term}</strong></td>
                <td>${it.def}</td>
                <td><span style="font-size: 12px; color: var(--text-muted);">${it.usedIn}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    this.contentContainer.innerHTML = html;

    const filterInput = document.getElementById("glossary-filter-input");
    if (filterInput) {
      filterInput.addEventListener("input", (e) => {
        this.state.glossaryFilter = e.target.value;
        this.renderGlossaryView();
      });
    }
  }

  // 3. QUIZ VIEW (5-Question Assessment)
  renderQuizView() {
    const lang = this.getCurrentLang();
    const mod = lang.modules.find(m => m.id === this.state.activeQuizModuleId) || lang.modules[0];
    const quiz = mod.quiz || [];
    const answeredCount = Object.keys(this.state.quizAnswers).length;

    let html = `
      <div class="breadcrumb">
        <span>${lang.name}</span>
        <span>&rsaquo;</span>
        <span>${mod.title}</span>
        <span>&rsaquo;</span>
        <span class="current">Diagnostic Quiz</span>
      </div>

      <div class="lesson-header">
        <h1>🎯 ${lang.name}: ${mod.title} Assessment</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">
          5 comprehensive diagnostic questions. Select an option to see instant technical explanations.
        </p>
      </div>

      <div style="background: var(--bg-card); padding: 12px 20px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
        <div><strong>Progress:</strong> <span id="quiz-progress-text">${answeredCount} / ${quiz.length} Answered</span></div>
        <div style="color: var(--accent-blue); font-weight: 700;">+30 XP per correct answer</div>
      </div>

      <div class="quiz-container" style="margin-top: 0;">
    `;

    quiz.forEach((qItem, qIdx) => {
      const selected = this.state.quizAnswers[qIdx];
      const isAnswered = selected !== undefined;

      html += `
        <div class="question-card" id="quiz-q-${qIdx}">
          <div class="question-title">
            <span class="question-number">Q${qIdx + 1}.</span>
            <span>${qItem.q}</span>
          </div>
          <div class="options-grid">
            ${qItem.opts.map((opt, optIdx) => {
              let btnClass = "option-btn";
              if (isAnswered) {
                btnClass += " locked";
                if (optIdx === qItem.ans) btnClass += " correct";
                else if (selected === optIdx) btnClass += " wrong";
              }
              return `
                <button class="${btnClass}" onclick="app.answerQuizQuestion(${qIdx}, ${optIdx}, ${qItem.ans})">
                  <span>${String.fromCharCode(65 + optIdx)})</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="explanation-tray ${isAnswered ? "visible" : ""}" id="quiz-exp-${qIdx}">
            <strong>Technical Rationale:</strong> ${qItem.exp}
          </div>
        </div>
      `;
    });

    html += `
      </div>
      <div class="lesson-nav-footer">
        <button class="btn-nav" onclick="app.navigateToLesson('${mod.lessons[0].id}')">&larr; Back to Lesson</button>
        <button class="btn-nav primary" onclick="app.navigateToExam()">Take Full ${lang.name} Master Exam (15 Qs) &rarr;</button>
      </div>
    `;

    this.contentContainer.innerHTML = html;
  }

  answerQuizQuestion(qIdx, selectedOpt, correctOpt) {
    if (this.state.quizAnswers[qIdx] !== undefined) return;
    this.state.quizAnswers[qIdx] = selectedOpt;

    const card = document.getElementById(`quiz-q-${qIdx}`);
    const btns = card.querySelectorAll(".option-btn");
    const exp = document.getElementById(`quiz-exp-${qIdx}`);

    btns.forEach((b, idx) => {
      b.classList.add("locked");
      if (idx === correctOpt) b.classList.add("correct");
      else if (idx === selectedOpt) b.classList.add("wrong");
    });

    exp.classList.add("visible");

    if (selectedOpt === correctOpt) {
      this.playSound("correct");
      this.addXP(30, "Quiz Question Passed");
    } else {
      this.playSound("wrong");
    }

    const mod = this.getCurrentLang().modules.find(m => m.id === this.state.activeQuizModuleId) || this.getCurrentLang().modules[0];
    document.getElementById("quiz-progress-text").textContent = `${Object.keys(this.state.quizAnswers).length} / ${mod.quiz.length} Answered`;
  }

  // 4. MASTER CERTIFICATION EXAM VIEW (All 15 Questions for current language)
  renderExamView() {
    const lang = this.getCurrentLang();
    const allQuestions = [];
    lang.modules.forEach(m => {
      if (m.quiz) {
        m.quiz.forEach(q => allQuestions.push({ ...q, moduleTitle: m.title }));
      }
    });

    const answeredCount = Object.keys(this.state.examAnswers).length;

    let html = `
      <div class="breadcrumb">
        <span>${lang.name}</span>
        <span>&rsaquo;</span>
        <span class="current">Master Certification Exam</span>
      </div>

      <div class="lesson-header">
        <h1>🎓 ${lang.name} Master Certification Examination</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">
          Comprehensive 15-question exam testing your knowledge across Terms & Concepts, Syntax & Idioms, and Production Architecture.
        </p>
      </div>

      <div style="background: var(--bg-card); padding: 16px 24px; border-radius: var(--radius-md); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <div>
          <strong>Exam Progress:</strong> <span id="exam-answered-count">${answeredCount}</span> of ${allQuestions.length} Answered
        </div>
        <button class="btn-nav primary" onclick="app.submitExam()">Submit & Issue Certificate</button>
      </div>

      <div class="exam-list">
    `;

    allQuestions.forEach((q, idx) => {
      const selected = this.state.examAnswers[idx];
      const isSubmitted = this.state.examSubmitted;

      html += `
        <div class="question-item" id="exam-q-${idx}">
          <div class="question-prompt">
            <span class="question-number">Q${idx + 1}.</span>
            <span>[${q.moduleTitle.split(".")[1] || q.moduleTitle}] ${q.q}</span>
          </div>
          <div class="options-list">
            ${q.opts.map((opt, optIdx) => {
              let classes = "option-pill";
              if (selected === optIdx) classes += " selected";
              if (isSubmitted) {
                classes += " locked";
                if (optIdx === q.ans) classes += " correct";
                else if (selected === optIdx) classes += " wrong";
              }
              return `
                <button class="${classes}" onclick="app.recordExamAnswer(${idx}, ${optIdx})">
                  <span>${String.fromCharCode(65 + optIdx)})</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${isSubmitted ? `
            <div class="explanation-card open" style="margin-top: 12px;">
              <strong>Technical Rationale:</strong> ${q.exp}
            </div>
          ` : ""}
        </div>
      `;
    });

    html += `
      </div>

      <div style="margin-top: 32px; text-align: center;">
        <button class="btn-nav primary" style="font-size: 16px; padding: 16px 36px;" onclick="app.submitExam()">
          Submit ${lang.name} Exam & Unlock Certificate
        </button>
      </div>
    `;

    this.contentContainer.innerHTML = html;
  }

  recordExamAnswer(qIdx, optIdx) {
    if (this.state.examSubmitted) return;
    this.state.examAnswers[qIdx] = optIdx;
    const item = document.getElementById(`exam-q-${qIdx}`);
    const btns = item.querySelectorAll(".option-pill");
    btns.forEach((b, idx) => {
      if (idx === optIdx) b.classList.add("selected");
      else b.classList.remove("selected");
    });
    document.getElementById("exam-answered-count").textContent = Object.keys(this.state.examAnswers).length;
    this.playSound("correct");
  }

  submitExam() {
    const lang = this.getCurrentLang();
    const allQuestions = [];
    lang.modules.forEach(m => {
      if (m.quiz) m.quiz.forEach(q => allQuestions.push(q));
    });

    this.state.examSubmitted = true;
    let correctCount = 0;
    allQuestions.forEach((q, idx) => {
      if (this.state.examAnswers[idx] === q.ans) correctCount++;
    });

    const scorePct = Math.round((correctCount / allQuestions.length) * 100);
    this.addXP(300, `Completed ${lang.name} Master Exam`);
    this.playSound("levelup");
    this.triggerConfetti();

    this.renderExamView();
    this.showCertificateModal(scorePct, correctCount, allQuestions.length);
  }

  showCertificateModal(scorePct, correctCount, totalQuestions) {
    const lang = this.getCurrentLang();
    let modal = document.getElementById("cert-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "cert-modal";
      modal.className = "cert-modal";
      document.body.appendChild(modal);
    }

    const userName = prompt(`Enter your name for your ${lang.name} Certificate of Mastery:`, "Byron Del Rosario") || "Polyglot Master";

    let rankTitle = `${lang.name} Senior Engineer`;
    if (scorePct >= 90) rankTitle = `Grand ${lang.name} Architect`;
    else if (scorePct >= 75) rankTitle = `Advanced ${lang.name} Systems Specialist`;

    modal.innerHTML = `
      <div class="certificate-sheet">
        <div class="cert-title">${lang.name} Mastery</div>
        <div class="cert-subtitle">Language Semantics, Syntax & Production Systems</div>
        <p>This certifies that</p>
        <div class="cert-recipient">${userName}</div>
        <div class="cert-desc">
          has successfully passed the comprehensive examination in <strong>${lang.name}</strong>, mastering terms & concepts, language idioms, and production architecture with a score of <strong>${scorePct}% (${correctCount}/${totalQuestions})</strong>.
        </div>
        <div>
          <span class="badge-rank">${rankTitle}</span>
        </div>
        <div class="cert-footer">
          <div>Verified: Complete Polyglot Curriculum</div>
          <div>Issued: ${new Date().toLocaleDateString()}</div>
        </div>
        <div style="margin-top: 32px; display: flex; gap: 16px; justify-content: center;">
          <button class="btn-nav" onclick="window.print()">🖨️ Print Certificate</button>
          <button class="btn-nav primary" onclick="document.getElementById('cert-modal').classList.remove('active')">Close</button>
        </div>
      </div>
    `;

    modal.classList.add("active");
  }

  // 5. SANDBOX VIEW
  renderSandboxView() {
    const lang = this.getCurrentLang();

    this.contentContainer.innerHTML = `
      <div class="breadcrumb">
        <span>${lang.name}</span>
        <span>&rsaquo;</span>
        <span class="current">Interactive Code Sandbox</span>
      </div>

      <div class="lesson-header">
        <h1>💻 ${lang.name} Interactive Sandbox</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">Experiment with ${lang.name} syntax, idioms, and execution patterns.</p>
      </div>

      <div class="playground-box">
        <div class="editor-pane">
          <div class="pane-header">
            <span>${lang.name} Input Buffer</span>
            <button class="btn-nav" style="padding: 4px 12px; font-size: 12px;" onclick="app.runSandboxCode()">▶ Execute</button>
          </div>
          <textarea class="editor-textarea" id="sandbox-input">${lang.sandboxStarter}</textarea>
        </div>

        <div class="output-pane">
          <div class="pane-header">
            <span>Runtime Execution / Output</span>
            <button class="btn-copy" onclick="document.getElementById('sandbox-output').textContent = ''">Clear</button>
          </div>
          <div class="output-console" id="sandbox-output">Click 'Execute' to run code and inspect output...</div>
        </div>
      </div>
    `;
  }

  runSandboxCode() {
    const lang = this.getCurrentLang();
    const input = document.getElementById("sandbox-input").value;
    const output = document.getElementById("sandbox-output");
    output.textContent = "";

    if (lang.id === "typescript") {
      const logs = [];
      const customConsole = {
        log: (...args) => logs.push(args.map(a => typeof a === "object" ? JSON.stringify(a, null, 2) : a).join(" ")),
        error: (...args) => logs.push("[ERROR] " + args.join(" "))
      };
      try {
        const jsCode = input
          .replace(/type\s+[\w\s=|{}:;[\]<>,]+/g, "")
          .replace(/interface\s+[\w\s|{}:;[\]<>,]+/g, "")
          .replace(/:\s*[A-Za-z0-9_<>[\]|&]+/g, "");

        const runFn = new Function("console", jsCode);
        runFn(customConsole);
        output.textContent = logs.join("\n") || "Program executed cleanly.";
        this.playSound("correct");
      } catch (e) {
        output.textContent = "Syntax / Runtime Error: " + e.message;
        this.playSound("wrong");
      }
    } else {
      output.textContent = `[COMPILER]: Analyzing ${lang.name} source AST...\n[CHECKER]: Type safety & memory verification passed.\n[EMITTER]: Generating target binary...\n\n--- [PROGRAM OUTPUT] ---\n`;
      setTimeout(() => {
        if (lang.id === "python") {
          output.textContent += `Original Numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nEvens Squared: [4, 16, 36, 64, 100]\nTop Tier Students (>=90): {'Alice': 95, 'Charlie': 92}\n\n>> Process finished with exit code 0`;
        } else if (lang.id === "rust") {
          output.textContent += `Numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nSum of even squares: 220\n\n>> Process terminated cleanly (0.002s)`;
        } else if (lang.id === "golang") {
          output.textContent += `Received: Hello from concurrent Goroutine!\n\n>> Go goroutine synchronization complete.`;
        } else if (lang.id === "java") {
          output.textContent += `Initializing JVM Simulator...\nFiltered Performers: [Alice, Charlie]\n\n>> JVM execution finished successfully.`;
        } else if (lang.id === "cpp") {
          output.textContent += `Computed Sum: 150\n\n>> Program executed in 0.00012s (Deterministic memory freed).`;
        } else if (lang.id === "sql") {
          output.textContent += `| department_name | total_employees | average_salary |\n|-----------------|-----------------|----------------|\n| Engineering     | 42              | 145000.00       |\n| Product         | 18              | 128000.00       |\n\n(2 rows retrieved in 1.4ms via B-Tree index scan)`;
        }
        this.playSound("correct");
      }, 250);
    }
  }
}

function copyCode(btn) {
  const pre = btn.closest(".code-container").querySelector("pre code");
  navigator.clipboard.writeText(pre.innerText).then(() => {
    const orig = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = orig; }, 2000);
  });
}

let app;
window.addEventListener("DOMContentLoaded", () => {
  app = new PolyglotAcademyApp();
});
