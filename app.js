/**
 * TypeScript Masterclass - Core Interactive Application & Gamification Engine
 */

class TypeScriptAcademyApp {
  constructor() {
    this.state = {
      xp: parseInt(localStorage.getItem("ts_xp") || "0", 10),
      completedLessons: JSON.parse(localStorage.getItem("ts_completed_lessons") || "[]"),
      theme: localStorage.getItem("ts_theme") || "dark",
      soundEnabled: localStorage.getItem("ts_sound") !== "false",
      currentView: "lesson", // "lesson" | "quiz" | "boss" | "bughunt" | "flashcards" | "exam" | "cheatsheet" | "sandbox"
      currentLessonId: "m1-l1",
      currentBossIndex: 0,
      bossHp: 100,
      currentFlashcardIndex: 0,
      currentBugIndex: 0,
      examAnswers: {},
      examSubmitted: false
    };

    this.audioCtx = null;
    this.initAudio();
    this.initDOM();
    this.initConfetti();
    this.bindEvents();
    this.render();
  }

  // Audio synthesizer via Web Audio API (Zero external MP3 dependencies)
  initAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  }

  playSound(type) {
    if (!this.state.soundEnabled || !this.audioCtx) return;
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }

    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    if (type === "correct") {
      // Cheerful chime: C5 -> E5 -> G5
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
      // Low buzz: 160Hz sawtooth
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
      // Royal fanfare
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
    } else if (type === "hit") {
      // Boss damage hit
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.15);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    }
  }

  // Pure Canvas Confetti Burst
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
    this.particles.forEach((p, idx) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravity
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
    localStorage.setItem("ts_xp", this.state.xp.toString());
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
    if (xp < 250) return { level: 1, title: "TypeScript Novice", max: 250, pct: (xp / 250) * 100 };
    if (xp < 700) return { level: 2, title: "Syntax Apprentice", max: 700, pct: ((xp - 250) / 450) * 100 };
    if (xp < 1500) return { level: 3, title: "Generics Alchemist", max: 1500, pct: ((xp - 700) / 800) * 100 };
    if (xp < 2500) return { level: 4, title: "Type Weaver", max: 2500, pct: ((xp - 1500) / 1000) * 100 };
    return { level: 5, title: "Grand TypeScript Architect", max: 9999, pct: 100 };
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

    // Overall progress
    const totalLessons = COURSE_DATA.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    const completedCount = this.state.completedLessons.length;
    const overallPct = Math.round((completedCount / totalLessons) * 100);
    document.getElementById("header-progress-pct").textContent = `${overallPct}%`;
    document.getElementById("header-progress-fill").style.width = `${overallPct}%`;
  }

  bindEvents() {
    // Sound Toggle
    this.soundToggleBtn.addEventListener("click", () => {
      this.state.soundEnabled = !this.state.soundEnabled;
      localStorage.setItem("ts_sound", this.state.soundEnabled.toString());
      this.soundToggleBtn.textContent = this.state.soundEnabled ? "🔊" : "🔇";
      this.showToast(this.state.soundEnabled ? "Sound Effects ON" : "Sound Muted");
    });

    // Theme Toggle
    this.themeToggleBtn.addEventListener("click", () => {
      this.state.theme = this.state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("ts_theme", this.state.theme);
      document.documentElement.setAttribute("data-theme", this.state.theme);
      this.themeToggleBtn.textContent = this.state.theme === "dark" ? "🌙" : "☀️";
    });

    // Quick Search Input
    const searchInput = document.getElementById("global-search-input");
    searchInput.addEventListener("input", (e) => {
      this.handleSearch(e.target.value.toLowerCase().trim());
    });

    // Sidebar Mobile Toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    if (mobileBtn) {
      mobileBtn.addEventListener("click", () => {
        document.querySelector(".app-sidebar").classList.toggle("mobile-open");
      });
    }
  }

  handleSearch(query) {
    if (!query) return;
    for (const mod of COURSE_DATA.modules) {
      for (const lesson of mod.lessons) {
        if (lesson.title.toLowerCase().includes(query) || lesson.body.toLowerCase().includes(query)) {
          this.navigateToLesson(lesson.id);
          return;
        }
      }
    }
  }

  render() {
    this.renderSidebar();
    this.renderCurrentView();
  }

  renderSidebar() {
    let html = `
      <div class="sidebar-section-title">Tutorial Modules</div>
    `;

    COURSE_DATA.modules.forEach((mod, idx) => {
      const isCurrentModule = mod.lessons.some(l => l.id === this.state.currentLessonId);
      html += `
        <div class="module-group ${isCurrentModule ? "open" : ""}" id="mod-group-${mod.id}">
          <div class="module-header ${isCurrentModule ? "open" : ""}" onclick="app.toggleModuleAccordion('${mod.id}')">
            <span>${mod.title.split(":")[1] || mod.title}</span>
            <span class="module-badge">${mod.badge}</span>
          </div>
          <ul class="lesson-list">
            ${mod.lessons.map(lesson => {
              const isActive = this.state.currentView === "lesson" && this.state.currentLessonId === lesson.id;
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
              <span>🎯 Module Quiz</span>
              <span>⭐</span>
            </li>
          </ul>
        </div>
      `;
    });

    html += `
      <div class="sidebar-section-title" style="margin-top: 20px;">Gamified Arenas & Exam</div>
      <div class="nav-link-item ${this.state.currentView === "boss" ? "active" : ""}" onclick="app.navigateToBossArena()">
        <span>👾</span> <span>Boss Battle Arena</span>
      </div>
      <div class="nav-link-item ${this.state.currentView === "bughunt" ? "active" : ""}" onclick="app.navigateToBugHunt()">
        <span>⚡</span> <span>Type Bug Hunter</span>
      </div>
      <div class="nav-link-item ${this.state.currentView === "flashcards" ? "active" : ""}" onclick="app.navigateToFlashcards()">
        <span>🃏</span> <span>Interactive Flashcards</span>
      </div>
      <div class="nav-link-item ${this.state.currentView === "cheatsheet" ? "active" : ""}" onclick="app.navigateToCheatsheet()">
        <span>📖</span> <span>Reviewer & Cheatsheet</span>
      </div>
      <div class="nav-link-item ${this.state.currentView === "sandbox" ? "active" : ""}" onclick="app.navigateToSandbox()">
        <span>💻</span> <span>Interactive TS Playground</span>
      </div>
      <div class="nav-link-item ${this.state.currentView === "exam" ? "active" : ""}" onclick="app.navigateToExam()" style="color: var(--accent-yellow); font-weight: 700;">
        <span>🎓</span> <span>50-Q Master Exam & Certificate</span>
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
    this.state.currentLessonId = lessonId;
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToQuiz(modId) {
    this.state.currentView = "quiz";
    this.state.activeQuizModuleId = modId;
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToBossArena() {
    this.state.currentView = "boss";
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToBugHunt() {
    this.state.currentView = "bughunt";
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToFlashcards() {
    this.state.currentView = "flashcards";
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToCheatsheet() {
    this.state.currentView = "cheatsheet";
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToSandbox() {
    this.state.currentView = "sandbox";
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  navigateToExam() {
    this.state.currentView = "exam";
    this.render();
    document.querySelector(".app-main").scrollTop = 0;
  }

  markLessonComplete(lessonId, xp) {
    if (!this.state.completedLessons.includes(lessonId)) {
      this.state.completedLessons.push(lessonId);
      localStorage.setItem("ts_completed_lessons", JSON.stringify(this.state.completedLessons));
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
    } else if (this.state.currentView === "boss") {
      this.renderBossView();
    } else if (this.state.currentView === "bughunt") {
      this.renderBugHuntView();
    } else if (this.state.currentView === "flashcards") {
      this.renderFlashcardView();
    } else if (this.state.currentView === "cheatsheet") {
      this.renderCheatsheetView();
    } else if (this.state.currentView === "sandbox") {
      this.renderSandboxView();
    } else if (this.state.currentView === "exam") {
      this.renderExamView();
    }
  }

  // 1. LESSON VIEW
  renderLessonView() {
    let currentModule = null;
    let currentLesson = null;
    let prevLesson = null;
    let nextLesson = null;

    for (let m of COURSE_DATA.modules) {
      for (let i = 0; i < m.lessons.length; i++) {
        if (m.lessons[i].id === this.state.currentLessonId) {
          currentModule = m;
          currentLesson = m.lessons[i];
          prevLesson = m.lessons[i - 1] || null;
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
        <div>
          ${prevLesson ? `<button class="btn-nav" onclick="app.navigateToLesson('${prevLesson.id}')">&larr; Previous</button>` : ""}
        </div>
        <div style="display: flex; gap: 12px;">
          ${!isCompleted ? `<button class="btn-nav" style="border-color: var(--accent-green); color: var(--accent-green);" onclick="app.markLessonComplete('${currentLesson.id}', ${currentLesson.xp})">Mark as Complete (+${currentLesson.xp} XP)</button>` : ""}
          ${nextLesson ? `<button class="btn-nav primary" onclick="app.navigateToLesson('${nextLesson.id}')">Next Lesson &rarr;</button>` : `<button class="btn-nav primary" onclick="app.navigateToQuiz('${currentModule.id}')">Start Module Quiz &rarr;</button>`}
        </div>
      </div>
    `;
  }

  // 2. QUIZ VIEW
  renderQuizView() {
    const mod = COURSE_DATA.modules.find(m => m.id === this.state.activeQuizModuleId) || COURSE_DATA.modules[0];
    const quiz = mod.quiz || [];

    let html = `
      <div class="breadcrumb">
        <span>${mod.title}</span>
        <span>&rsaquo;</span>
        <span class="current">Diagnostic Practice Quiz</span>
      </div>

      <div class="lesson-header">
        <h1>🎯 ${mod.title} Diagnostic Quiz</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">Test what you've learned. Select an option to see instant feedback and technical explanations.</p>
      </div>

      <div class="quiz-container">
    `;

    quiz.forEach((qItem, qIdx) => {
      html += `
        <div class="question-card" id="quiz-q-${qIdx}">
          <div class="question-title">
            <span class="question-number">Q${qIdx + 1}.</span>
            <span>${qItem.q}</span>
          </div>
          <div class="options-grid">
            ${qItem.opts.map((opt, optIdx) => `
              <button class="option-btn" onclick="app.answerQuizQuestion(${qIdx}, ${optIdx}, ${qItem.ans})">
                <span>${String.fromCharCode(65 + optIdx)})</span>
                <span>${opt}</span>
              </button>
            `).join("")}
          </div>
          <div class="explanation-tray" id="quiz-exp-${qIdx}">
            <strong>Explanation:</strong> ${qItem.exp}
          </div>
        </div>
      `;
    });

    html += `
      </div>
      <div class="lesson-nav-footer">
        <button class="btn-nav" onclick="app.navigateToLesson('${mod.lessons[0].id}')">&larr; Back to Lessons</button>
        <button class="btn-nav primary" onclick="app.navigateToBossArena()">Enter Boss Arena &rarr;</button>
      </div>
    `;

    this.contentContainer.innerHTML = html;
  }

  answerQuizQuestion(qIdx, selectedOpt, correctOpt) {
    const card = document.getElementById(`quiz-q-${qIdx}`);
    const btns = card.querySelectorAll(".option-btn");
    const exp = document.getElementById(`quiz-exp-${qIdx}`);

    btns.forEach((b, idx) => {
      b.classList.add("locked");
      if (idx === correctOpt) {
        b.classList.add("correct");
      } else if (idx === selectedOpt) {
        b.classList.add("wrong");
      }
    });

    exp.classList.add("visible");

    if (selectedOpt === correctOpt) {
      this.playSound("correct");
      this.addXP(25, "Quiz Question Correct");
    } else {
      this.playSound("wrong");
    }
  }

  // 3. BOSS ARENA VIEW
  renderBossView() {
    const boss = COURSE_DATA.bossBattles[this.state.currentBossIndex] || COURSE_DATA.bossBattles[0];
    const currentQ = boss.questions[0];

    this.contentContainer.innerHTML = `
      <div class="breadcrumb">
        <span>Gamified Arenas</span>
        <span>&rsaquo;</span>
        <span class="current">Boss Battle Arena</span>
      </div>

      <div class="lesson-header">
        <h1>👾 TypeScript Type-Boss Arena</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">Defeat powerful Type-Beasts by answering rigorous type questions to inflict damage!</p>
      </div>

      <div class="boss-arena">
        <div class="boss-hud">
          <div class="boss-avatar-frame">
            <div class="boss-emoji">${boss.emoji}</div>
            <div class="boss-details">
              <h3>${boss.name}</h3>
              <p>${boss.title} (Stage ${this.state.currentBossIndex + 1} of ${COURSE_DATA.bossBattles.length})</p>
            </div>
          </div>
          <div>
            <div style="font-size: 12px; font-weight: 700; color: var(--accent-red); margin-bottom: 4px; text-align: right;">
              HP: <span id="boss-hp-val">${this.state.bossHp}</span> / ${boss.maxHp}
            </div>
            <div class="hp-bar-outer">
              <div class="hp-bar-inner" id="boss-hp-fill" style="width: ${(this.state.bossHp / boss.maxHp) * 100}%;"></div>
            </div>
          </div>
        </div>

        <div class="boss-dialogue-box">
          "${boss.dialogue}"
        </div>

        <div id="boss-battle-zone">
          <div class="question-prompt" style="font-size: 17px; margin-bottom: 16px;">
            <span>⚔️ Combat Challenge:</span> ${currentQ.q}
          </div>
          <div class="options-grid">
            ${currentQ.opts.map((opt, optIdx) => `
              <button class="option-btn" onclick="app.attackBoss(${optIdx}, ${currentQ.ans}, ${currentQ.damage})">
                <span>${String.fromCharCode(65 + optIdx)})</span>
                <span>${opt}</span>
              </button>
            `).join("")}
          </div>
          <div style="margin-top: 16px; font-size: 13px; color: var(--text-muted);">
            💡 Hint: ${currentQ.hint}
          </div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; margin-top: 24px;">
        <button class="btn-nav" onclick="app.switchBoss(-1)">Previous Boss</button>
        <button class="btn-nav primary" onclick="app.switchBoss(1)">Next Boss Stage &rarr;</button>
      </div>
    `;
  }

  attackBoss(selectedIdx, correctIdx, damage) {
    const boss = COURSE_DATA.bossBattles[this.state.currentBossIndex];
    if (selectedIdx === correctIdx) {
      this.playSound("hit");
      this.state.bossHp = Math.max(0, this.state.bossHp - damage);
      document.getElementById("boss-hp-val").textContent = this.state.bossHp;
      document.getElementById("boss-hp-fill").style.width = `${(this.state.bossHp / boss.maxHp) * 100}%`;

      if (this.state.bossHp <= 0) {
        this.playSound("levelup");
        this.triggerConfetti();
        this.addXP(250, `Defeated ${boss.name}!`);
        document.getElementById("boss-battle-zone").innerHTML = `
          <div style="text-align: center; padding: 24px;">
            <h2 style="color: var(--accent-green); font-size: 28px; margin-bottom: 12px;">🏆 VICTORY!</h2>
            <p>${boss.name} has been erased by the type checker! You gained +250 XP!</p>
            <button class="btn-nav primary" style="margin-top: 16px;" onclick="app.switchBoss(1)">Advance to Next Stage &rarr;</button>
          </div>
        `;
      } else {
        this.showToast(`💥 Direct Hit! ${boss.name} took ${damage} damage!`);
      }
    } else {
      this.playSound("wrong");
      this.showToast("🛡️ Boss Blocked Your Attack! Review the type rules.");
    }
  }

  switchBoss(delta) {
    const max = COURSE_DATA.bossBattles.length;
    this.state.currentBossIndex = (this.state.currentBossIndex + delta + max) % max;
    this.state.bossHp = COURSE_DATA.bossBattles[this.state.currentBossIndex].maxHp;
    this.renderBossView();
  }

  // 4. BUG HUNTER VIEW
  renderBugHuntView() {
    const bug = COURSE_DATA.bugChallenges[this.state.currentBugIndex] || COURSE_DATA.bugChallenges[0];

    this.contentContainer.innerHTML = `
      <div class="breadcrumb">
        <span>Gamified Arenas</span>
        <span>&rsaquo;</span>
        <span class="current">Type Bug Hunter</span>
      </div>

      <div class="lesson-header">
        <h1>⚡ Type Bug Hunter (Blitz Debugging)</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">Spot real compiler errors and pick the idiomatic TypeScript fix.</p>
      </div>

      <div class="bug-blitz-box">
        <div class="bug-header">
          <h3>Bug #${this.state.currentBugIndex + 1}: ${bug.title}</h3>
          <span class="badge-pill" style="border: 1px solid var(--accent-red); color: var(--accent-red); background: rgba(248, 113, 113, 0.1);">
            Compiler Error
          </span>
        </div>

        <div class="bug-code-display">
          <pre><code>${bug.code}</code></pre>
        </div>

        <div class="alert-box danger" style="margin-top: 0;">
          <div><strong>tsc error:</strong> ${bug.errorMsg}</div>
        </div>

        <div style="margin: 20px 0 12px; font-weight: 600;">Choose the correct fix:</div>
        <div class="options-grid">
          ${bug.opts.map((opt, optIdx) => `
            <button class="option-btn" onclick="app.resolveBug(${optIdx}, ${bug.ans})">
              <span>${String.fromCharCode(65 + optIdx)})</span>
              <code>${opt}</code>
            </button>
          `).join("")}
        </div>

        <div class="explanation-tray" id="bug-fix-exp">
          <strong>Engineering Fix:</strong> ${bug.fixExplanation}
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; margin-top: 24px;">
        <button class="btn-nav" onclick="app.switchBug(-1)">Previous Bug</button>
        <button class="btn-nav primary" onclick="app.switchBug(1)">Next Bug &rarr;</button>
      </div>
    `;
  }

  resolveBug(selectedIdx, correctIdx) {
    const exp = document.getElementById("bug-fix-exp");
    exp.classList.add("visible");

    if (selectedIdx === correctIdx) {
      this.playSound("correct");
      this.addXP(75, "Bug Squashed");
      this.showToast("🎯 Bug Resolved! Clean compilation achieved.");
    } else {
      this.playSound("wrong");
      this.showToast("❌ Incorrect fix. That still triggers compiler errors.");
    }
  }

  switchBug(delta) {
    const max = COURSE_DATA.bugChallenges.length;
    this.state.currentBugIndex = (this.state.currentBugIndex + delta + max) % max;
    this.renderBugHuntView();
  }

  // 5. FLASHCARDS VIEW
  renderFlashcardView() {
    const card = COURSE_DATA.flashcards[this.state.currentFlashcardIndex];

    this.contentContainer.innerHTML = `
      <div class="breadcrumb">
        <span>Gamified Arenas</span>
        <span>&rsaquo;</span>
        <span class="current">Interactive Flashcards</span>
      </div>

      <div class="lesson-header">
        <h1>🃏 Interactive TypeScript Flashcards</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">Click the card to flip it and test your mental recall for interview prep.</p>
      </div>

      <div class="flashcards-container">
        <div class="flashcard-wrapper" id="flashcard-card" onclick="this.classList.toggle('flipped')">
          <div class="flashcard-inner">
            <div class="flashcard-face flashcard-front">
              <span class="flashcard-tag">${card.category} (Card ${this.state.currentFlashcardIndex + 1} of ${COURSE_DATA.flashcards.length})</span>
              <div class="flashcard-prompt">${card.front}</div>
              <div class="flashcard-tip">Click card to reveal answer &rarr;</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <span class="flashcard-tag" style="color: var(--accent-green);">Answer</span>
              <div class="flashcard-answer">${card.back}</div>
              <div class="flashcard-tip">💡 Pro Tip: ${card.tip}</div>
            </div>
          </div>
        </div>

        <div class="flashcard-controls">
          <button class="btn-nav" onclick="app.switchFlashcard(-1)">&larr; Previous</button>
          <button class="btn-nav" onclick="app.shuffleFlashcard()">🎲 Random</button>
          <button class="btn-nav primary" onclick="app.switchFlashcard(1)">Next &rarr;</button>
        </div>
      </div>
    `;
  }

  switchFlashcard(delta) {
    const max = COURSE_DATA.flashcards.length;
    this.state.currentFlashcardIndex = (this.state.currentFlashcardIndex + delta + max) % max;
    this.renderFlashcardView();
  }

  shuffleFlashcard() {
    const max = COURSE_DATA.flashcards.length;
    this.state.currentFlashcardIndex = Math.floor(Math.random() * max);
    this.renderFlashcardView();
  }

  // 6. CHEATSHEET VIEW
  renderCheatsheetView() {
    let html = `
      <div class="breadcrumb">
        <span>Reference</span>
        <span>&rsaquo;</span>
        <span class="current">Complete Reviewer & Cheatsheet</span>
      </div>

      <div class="lesson-header">
        <h1>📖 Complete TypeScript Reviewer & Cheatsheet</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">High-yield formulas, utility matrices, and compiler rules at your fingertips.</p>
      </div>
    `;

    COURSE_DATA.cheatsheet.forEach(cat => {
      html += `
        <h2 style="font-size: 20px; color: var(--accent-blue); margin: 32px 0 16px;">${cat.category}</h2>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Construct / Flag</th>
                <th>Architectural Purpose & Rule</th>
              </tr>
            </thead>
            <tbody>
              ${cat.items.map(it => `
                <tr>
                  <td><code>${it.name}</code></td>
                  <td>${it.desc}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    });

    this.contentContainer.innerHTML = html;
  }

  // 7. INTERACTIVE SANDBOX VIEW
  renderSandboxView() {
    this.contentContainer.innerHTML = `
      <div class="breadcrumb">
        <span>Tools</span>
        <span>&rsaquo;</span>
        <span class="current">Interactive TypeScript Playground</span>
      </div>

      <div class="lesson-header">
        <h1>💻 Interactive TypeScript Sandbox</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">Write code and test type guards, assertions, and functions in real-time.</p>
      </div>

      <div class="playground-box">
        <div class="editor-pane">
          <div class="pane-header">
            <span>TypeScript Input</span>
            <button class="btn-nav" style="padding: 4px 12px; font-size: 12px;" onclick="app.runSandboxCode()">▶ Run</button>
          </div>
          <textarea class="editor-textarea" id="sandbox-input">
// Test Type Narrowing & Guards:
type Shape = 
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function getArea(s: Shape): number {
  if (s.kind === "circle") {
    return Math.PI * s.radius ** 2;
  }
  return s.side * s.side;
}

console.log("Circle Area:", getArea({ kind: "circle", radius: 5 }));
console.log("Square Area:", getArea({ kind: "square", side: 4 }));
          </textarea>
        </div>

        <div class="output-pane">
          <div class="pane-header">
            <span>Runtime Console Output</span>
            <button class="btn-copy" onclick="document.getElementById('sandbox-output').textContent = ''">Clear</button>
          </div>
          <div class="output-console" id="sandbox-output">Click 'Run' to execute code and view output...</div>
        </div>
      </div>
    `;
  }

  runSandboxCode() {
    const input = document.getElementById("sandbox-input").value;
    const output = document.getElementById("sandbox-output");
    output.textContent = "";

    const logs = [];
    const customConsole = {
      log: (...args) => logs.push(args.map(a => typeof a === "object" ? JSON.stringify(a, null, 2) : a).join(" ")),
      error: (...args) => logs.push("[ERROR] " + args.join(" ")),
      warn: (...args) => logs.push("[WARN] " + args.join(" "))
    };

    try {
      // Basic transpiler: strip basic TS types for browser execution
      const jsCode = input
        .replace(/type\s+[\w\s=|{}:;[\]<>,]+/g, "")
        .replace(/interface\s+[\w\s|{}:;[\]<>,]+/g, "")
        .replace(/:\s*[A-Za-z0-9_<>[\]|&]+/g, "");

      const runFn = new Function("console", jsCode);
      runFn(customConsole);
      output.textContent = logs.join("\n") || "Code executed successfully with no output.";
      this.playSound("correct");
    } catch (err) {
      output.textContent = "Execution Error: " + err.message;
      this.playSound("wrong");
    }
  }

  // 8. 50-QUESTION MASTER CERTIFICATION EXAM VIEW
  renderExamView() {
    const questions = COURSE_DATA.examQuestions;
    const answeredCount = Object.keys(this.state.examAnswers).length;

    let html = `
      <div class="breadcrumb">
        <span>Certification</span>
        <span>&rsaquo;</span>
        <span class="current">50-Question Master Exam</span>
      </div>

      <div class="lesson-header">
        <h1>🎓 50-Question TypeScript Master Certification Exam</h1>
        <p style="color: var(--text-muted); margin-top: 8px;">
          Comprehensive assessment covering Beginner, Intermediate, Advanced, and Expert architectural tiers.
        </p>
      </div>

      <div style="background: var(--bg-card); padding: 16px 24px; border-radius: var(--radius-md); border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <div>
          <strong>Progress:</strong> <span id="exam-answered-count">${answeredCount}</span> of 50 Answered
        </div>
        <button class="btn-nav primary" onclick="app.submitExam()">Submit & Generate Certificate</button>
      </div>

      <div class="exam-list">
    `;

    questions.forEach((q) => {
      const selected = this.state.examAnswers[q.id];
      const isSubmitted = this.state.examSubmitted;

      html += `
        <div class="question-item" id="exam-q-${q.id}">
          <div class="question-prompt">
            <span class="question-number">Q${q.id}.</span>
            <span>[${q.cat}] ${q.q}</span>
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
                <button class="${classes}" onclick="app.recordExamAnswer(${q.id}, ${optIdx})">
                  <span>${String.fromCharCode(65 + optIdx)})</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${isSubmitted ? `
            <div class="explanation-card open">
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
          Submit Exam & Unlock Certificate
        </button>
      </div>
    `;

    this.contentContainer.innerHTML = html;
  }

  recordExamAnswer(qId, optIdx) {
    if (this.state.examSubmitted) return;
    this.state.examAnswers[qId] = optIdx;
    const item = document.getElementById(`exam-q-${qId}`);
    const btns = item.querySelectorAll(".option-pill");
    btns.forEach((b, idx) => {
      if (idx === optIdx) b.classList.add("selected");
      else b.classList.remove("selected");
    });
    document.getElementById("exam-answered-count").textContent = Object.keys(this.state.examAnswers).length;
    this.playSound("correct");
  }

  submitExam() {
    this.state.examSubmitted = true;
    let correctCount = 0;
    COURSE_DATA.examQuestions.forEach(q => {
      if (this.state.examAnswers[q.id] === q.ans) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / 50) * 100);
    this.addXP(500, "Completed Master Exam");
    this.playSound("levelup");
    this.triggerConfetti();

    this.renderExamView();

    // Show Certificate Modal
    this.showCertificateModal(scorePct, correctCount);
  }

  showCertificateModal(scorePct, correctCount) {
    let modal = document.getElementById("cert-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "cert-modal";
      modal.className = "cert-modal";
      document.body.appendChild(modal);
    }

    const userName = prompt("Enter your full name for your TypeScript Certification:", "Byron Del Rosario") || "TypeScript Master";

    let rankTitle = "TypeScript Senior Engineer";
    if (scorePct >= 90) rankTitle = "Grand TypeScript Architect";
    else if (scorePct >= 75) rankTitle = "Advanced Type Systems Engineer";

    modal.innerHTML = `
      <div class="certificate-sheet">
        <div class="cert-title">Certificate of Mastery</div>
        <div class="cert-subtitle">TypeScript Language & Advanced Type Systems</div>
        <p>This certifies that</p>
        <div class="cert-recipient">${userName}</div>
        <div class="cert-desc">
          has successfully demonstrated complete proficiency in static typing, generics, conditional type metaprogramming, and architecture, scoring <strong>${scorePct}% (${correctCount}/50)</strong> on the Master Certification Examination.
        </div>
        <div>
          <span class="badge-rank">${rankTitle}</span>
        </div>
        <div class="cert-footer">
          <div>Verified: 100% Complete Curriculum</div>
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
}

// Global copy helper
function copyCode(btn) {
  const pre = btn.closest(".code-container").querySelector("pre code");
  navigator.clipboard.writeText(pre.innerText).then(() => {
    const orig = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = orig; }, 2000);
  });
}

// Global instance initiation
let app;
window.addEventListener("DOMContentLoaded", () => {
  app = new TypeScriptAcademyApp();
});

