/*
 * Safe rendering and accessible catalog controls layered onto the existing app.
 * Kept separate from the curriculum data so language modules stay independent.
 */
(() => {
  if (typeof PolyglotApp === "undefined") return;
  const proto = PolyglotApp.prototype;
  const htmlEscape = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"
  })[c]);

  proto.sanitizeLessonMarkup = function (markup) {
    const source = document.createElement("template");
    source.innerHTML = String(markup ?? "");
    const allowed = new Set(["p","div","section","article","aside","header","footer","strong","em","b","i","small","span","ul","ol","li","dl","dt","dd","pre","code","kbd","samp","var","h2","h3","h4","h5","h6","blockquote","details","summary","br","hr","table","thead","tbody","tr","th","td","figure","figcaption","a"]);
    const blocked = new Set(["script","style","iframe","object","embed","svg","math","form","input","button","img","video","audio"]);
    const safeNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent || "");
      if (node.nodeType !== Node.ELEMENT_NODE) return document.createDocumentFragment();
      const tag = node.tagName.toLowerCase();
      if (blocked.has(tag)) return document.createDocumentFragment();
      if (!allowed.has(tag)) {
        const fragment = document.createDocumentFragment();
        Array.from(node.childNodes).forEach((child) => fragment.appendChild(safeNode(child)));
        return fragment;
      }
      const safe = document.createElement(tag);
      const className = node.getAttribute("class");
      if (className && /^[a-zA-Z0-9 _-]{1,180}$/.test(className)) safe.className = className;
      if (tag === "a") {
        const href = node.getAttribute("href") || "";
        if (/^(https:\/\/|http:\/\/|\/|\.\/|\.\.\/|#)/i.test(href)) safe.setAttribute("href", href);
        safe.setAttribute("rel", "noopener noreferrer");
        if (node.getAttribute("target") === "_blank") safe.setAttribute("target", "_blank");
      }
      Array.from(node.childNodes).forEach((child) => safe.appendChild(safeNode(child)));
      return safe;
    };
    const output = document.createElement("div");
    Array.from(source.content.childNodes).forEach((child) => output.appendChild(safeNode(child)));
    return output.innerHTML;
  };

  const renderLesson = proto.renderCurrentLesson;
  proto.renderCurrentLesson = function () {
    const lesson = this.getCurrentLesson();
    const originalNarrative = lesson?.narrative;
    if (lesson && originalNarrative) lesson.narrative = this.sanitizeLessonMarkup(originalNarrative);
    try {
      renderLesson.call(this);
    } finally {
      if (lesson && originalNarrative !== undefined) lesson.narrative = originalNarrative;
    }
    const course = this.getCurrentCourse();
    if (lesson?.walkthroughOnly || course.catalog?.executionMode === "walkthrough") {
      this.domBtnRunCode.disabled = true;
      this.domTerminalPrompt.textContent = "Walkthrough only";
    }
    if (lesson?.externalPractice) this.renderExternalPracticeVerification(lesson);
  };

  proto.renderExternalPracticeVerification = function (lesson) {
    const host = this.domTaskChecklist;
    if (!host || !lesson?.externalPractice) return;
    if (!this.externalPracticeInputBound) {
      this.domCodeEditor.addEventListener("input", () => this.updateExternalPracticeVerification());
      this.externalPracticeInputBound = true;
    }
    const section = document.createElement("section");
    section.className = "external-practice-verification";
    const heading = document.createElement("h4");
    heading.textContent = "Run and verify with the language's own tools";
    const instructions = document.createElement("p");
    instructions.textContent = lesson.externalPractice.instructions || "Run this work with the documented external language toolchain.";
    const criteria = document.createElement("ul");
    (lesson.externalPractice.acceptance || []).forEach((requirement) => {
      const item = document.createElement("li");
      item.textContent = requirement;
      criteria.appendChild(item);
    });
    const status = document.createElement("p");
    status.className = "external-practice-status";
    status.id = "external-practice-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn-cc primary";
    button.id = "external-practice-confirm";
    button.addEventListener("click", () => this.confirmExternalPractice(lesson));
    section.append(heading, instructions, criteria, button, status);
    host.appendChild(section);
    this.updateExternalPracticeVerification(lesson);
  };

  proto.updateExternalPracticeVerification = function (lesson = this.getCurrentLesson()) {
    if (!lesson?.externalPractice) return;
    const button = document.getElementById("external-practice-confirm");
    const status = document.getElementById("external-practice-status");
    if (!button || !status) return;
    const code = String(this.domCodeEditor.value || "");
    const unchanged = code.trim() === String(lesson.starterCode || "").trim();
    const saved = this.readLocalJSON("cc_external_practice", {});
    const record = saved && typeof saved === "object" && !Array.isArray(saved) ? saved[lesson.id] : null;
    const current = Boolean(record?.verifiedAt && record.codeFingerprint === this.getCodeFingerprint(code));
    button.disabled = unchanged || current;
    button.textContent = current ? "Verification saved for this code" : unchanged ? "Edit the starter before verifying" : "I ran it and checked these requirements";
    status.textContent = current
      ? `Learner-reported external verification saved ${new Date(record.verifiedAt).toLocaleString()}. The course runner did not execute this code.`
      : record
        ? "The saved code changed after verification. Run the edited version with the language tool and verify the acceptance list again."
        : "After saving the code, run it with the documented language tool and check every item above. This confirmation is self-reported; this app does not execute the code.";
  };

  proto.confirmExternalPractice = function (lesson) {
    if (!lesson?.externalPractice) return;
    const code = String(this.domCodeEditor.value || "");
    if (!code.trim() || code.trim() === String(lesson.starterCode || "").trim()) {
      this.updateExternalPracticeVerification(lesson);
      const status = document.getElementById("external-practice-status");
      if (status) status.textContent = "Change the starter code and save your own implementation before recording external verification.";
      return;
    }
    const saved = this.readLocalJSON("cc_external_practice", {});
    const external = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    external[lesson.id] = { codeFingerprint:this.getCodeFingerprint(code), verifiedAt:new Date().toISOString(), mode:"learner-reported-external-run" };
    if (!this.progressStorage.setItem("cc_external_practice", JSON.stringify(external))) {
      const status = document.getElementById("external-practice-status");
      if (status) status.textContent = "Verification could not be saved on this device. Keep this session open and try again.";
      return;
    }
    this.setPassedTasks(lesson.id, (lesson.tasks || []).map((task) => task.id));
    this.completedLessons = Array.from(new Set(this.completedLessons.concat(lesson.id)));
    this.progressStorage.setItem("cc_completed_lessons", JSON.stringify(this.completedLessons));
    this.renderTasks(lesson);
    this.renderExternalPracticeVerification(lesson);
    this.completeLesson(lesson, "External practice recorded.");
  };

  const runCourseCode = proto.runCourseCode;
  proto.runCourseCode = function () {
    const lesson = this.getCurrentLesson();
    const course = this.getCurrentCourse();
    if (lesson?.walkthroughOnly || course.catalog?.executionMode === "walkthrough") {
      this.domBtnRunCode.disabled = true;
      this.appendTerminalLine("system", "Walkthrough only: " + course.name + " is not configured in this local runner. Follow the lesson setup guide to run it with its own toolchain.");
      return;
    }
    return runCourseCode.call(this);
  };

  const updateRunnerNote = proto.updateRunnerMethodNote;
  proto.updateRunnerMethodNote = function () {
    updateRunnerNote.call(this);
    const course = this.getCurrentCourse();
    const lesson = this.getCurrentLesson();
    if (lesson?.walkthroughOnly || course.catalog?.executionMode === "walkthrough") {
      this.domBtnRunCode.disabled = true;
      this.domTerminalPrompt.textContent = "Walkthrough only";
      this.domRunnerMethodNote.textContent = course.catalog.category + " course. " + course.catalog.setupGuide;
    }
  };

  const renderTasks = proto.renderTasks;
  proto.renderTasks = function (lesson) {
    const original = lesson.tasks.map((task) => ({text:task.text, hint:task.hint}));
    lesson.tasks.forEach((task) => {
      task.text = htmlEscape(task.text);
      task.hint = htmlEscape(task.hint);
    });
    try { return renderTasks.call(this, lesson); }
    finally {
      lesson.tasks.forEach((task, index) => Object.assign(task, original[index]));
    }
  };

  const renderHint = proto.renderHint;
  proto.renderHint = function (lesson) {
    const original = lesson.tasks.map((task) => task.hint);
    lesson.tasks.forEach((task) => { task.hint = htmlEscape(task.hint); });
    try { return renderHint.call(this, lesson); }
    finally { lesson.tasks.forEach((task, index) => { task.hint = original[index]; }); }
  };

  const availablePrompts = typeof SOCRATIC_PRACTICE !== "undefined" ? SOCRATIC_PRACTICE : [];
  const practiceTracks = new Set(availablePrompts.map((prompt) => prompt.course));
  proto.populateSocraticLanguageFilter = function (selectedLanguage = this.currentCourseId) {
    const select = this.domSocraticLanguageFilter;
    select.replaceChildren(new Option("All tracks (supplemental comparison)", "all"));
    Object.values(this.courses).filter((course) => practiceTracks.has(course.id)).forEach((course) => {
      select.add(new Option(course.name, course.id));
    });
    select.value = practiceTracks.has(selectedLanguage) ? selectedLanguage : "all";
  };
  const openPractice = proto.openSocraticModal;
  proto.openSocraticModal = function () {
    openPractice.call(this);
    if (!practiceTracks.has(this.currentCourseId)) {
      this.domSocraticLanguageFilter.value = "all";
      this.resetSocraticQuestion();
    }
  };

  proto.openCoursesModal = function () {
    this.domCourseListGrid.replaceChildren();
    Object.values(this.courses).forEach((course) => {
      const lessons = this.getFlattenedLessons(course);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "lang-card-item " + (course.id === this.currentCourseId ? "active" : "");
      card.setAttribute("aria-pressed", String(course.id === this.currentCourseId));
      const header = document.createElement("span");
      header.className = "lang-card-header";
      const icon = document.createElement("span");
      icon.className = "lang-card-icon";
      icon.textContent = course.icon || "⌘";
      const name = document.createElement("span");
      name.textContent = course.name;
      header.append(icon, name);
      const summary = document.createElement("span");
      summary.className = "lang-card-desc";
      summary.textContent = course.tagline || "";
      const category = document.createElement("span");
      category.className = "lang-card-category";
      category.textContent = course.catalog?.category || "Programming language";
      const runtime = document.createElement("span");
      runtime.className = "lang-card-runtime";
      runtime.textContent = course.catalog?.executionMode === "walkthrough"
        ? "Walkthrough only · use the documented toolchain"
        : "Local runner configured · optional toolchain availability varies";
      const detail = document.createElement("span");
      detail.className = "lang-card-count";
      detail.textContent = course.units.length + " stages · " + lessons.length + " lessons";
      if (course.units.some((unit) => unit.supplemental)) {
        const stageCount = course.units.filter((unit) => !unit.supplemental).length;
        detail.textContent = stageCount + " language stages · " + lessons.length + " lessons · shared foundations supplemental";
      }
      card.append(header, summary, category, runtime, detail);
      card.addEventListener("click", () => {
        this.closeModals();
        this.loadCourse(course.id);
      });
      this.domCourseListGrid.appendChild(card);
    });
    this.domModalCourses.classList.add("active");
    this.domCourseListGrid.querySelector("button")?.focus();
  };

  proto.openSyllabusModal = function () {
    const course = this.getCurrentCourse();
    document.getElementById("syllabus-modal-title").textContent = course.name + " Syllabus";
    this.domSyllabusUnitsContainer.replaceChildren();
    const savedEvidence = this.readLocalJSON("cc_coding_evidence", {});
    let flatIndex = 0;
    course.units.forEach((unit) => {
      const unitEl = document.createElement("section");
      unitEl.className = "syllabus-unit";
      const heading = document.createElement("div");
      heading.className = "syllabus-unit-title";
      const title = document.createElement("span");
      title.textContent = unit.title;
      const completed = unit.lessons.filter((lesson) => this.getCourseLessonMapStatus(lesson, savedEvidence) === "complete").length;
      const count = document.createElement("span");
      count.className = "syllabus-unit-count";
      count.textContent = completed + " / " + unit.lessons.length + " completed";
      heading.append(title, count);
      const grid = document.createElement("div");
      grid.className = "syllabus-lesson-grid";
      unit.lessons.forEach((lesson) => {
        const thisIndex = flatIndex++;
        const isDone = this.getCourseLessonMapStatus(lesson, savedEvidence) === "complete";
        const isCurrent = thisIndex === this.currentLessonIndex;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "syllabus-lesson-item" + (isCurrent ? " active" : "") + (isDone ? " completed" : "");
        if (isCurrent) button.setAttribute("aria-current", "step");
        const status = document.createElement("span");
        status.className = "syllabus-status-icon";
        status.textContent = isDone ? "✓" : String(thisIndex + 1);
        const info = document.createElement("span");
        info.className = "syllabus-lesson-info";
        const label = document.createElement("span");
        label.className = "syllabus-lesson-title";
        label.textContent = lesson.title;
        const detail = document.createElement("span");
        detail.className = "syllabus-lesson-tasks";
        detail.textContent = lesson.externalPractice
          ? "Coding practice · run externally and record verification"
          : lesson.projectCheckpoint
            ? `${lesson.tasks?.length || 0} project acceptance checks`
            : lesson.capstone
              ? `${lesson.tasks?.length || 0} capstone checks + final reflection`
              : lesson.knowledgeTopic && lesson.tasks?.length
                ? `${lesson.tasks.length} language coding checks + recall check`
                : lesson.knowledgeTopic ? "Recall check · optional scratchpad" : lesson.assessmentOnly ? "Knowledge review" : (lesson.tasks?.length || 0) + " guided checks";
        info.append(label, detail);
        button.append(status, info);
        button.addEventListener("click", () => {
          this.closeModals();
          this.loadCourse(course.id, thisIndex);
        });
        grid.appendChild(button);
      });
      unitEl.append(heading, grid);
      this.domSyllabusUnitsContainer.appendChild(unitEl);
    });
    this.domModalSyllabus.classList.add("active");
    this.domSyllabusUnitsContainer.querySelector("button")?.focus();
  };

  const renderDiagnosticWelcome = proto.renderDiagnosticWelcome;
  proto.renderDiagnosticWelcome = function () {
    renderDiagnosticWelcome.call(this);
    const course = this.courses[this.domDiagnosticLanguageFilter.value || this.currentCourseId];
    const exerciseButton = this.domDiagnosticContent.querySelector('[data-diagnostic-action="coding"]');
    if (exerciseButton && course?.catalog?.executionMode === "walkthrough") {
      exerciseButton.textContent = "View language-specific exercises";
    }
  };

  const renderCodingDiagnostic = proto.renderCodingDiagnostic;
  proto.renderCodingDiagnostic = function () {
    const courseId = this.domDiagnosticLanguageFilter.value || this.currentCourseId;
    const course = this.courses[courseId];
    if (course?.catalog?.executionMode !== "walkthrough") return renderCodingDiagnostic.call(this);

    const lessons = this.getFlattenedLessons(course);
    const stages = course.units.filter((unit) => !unit.supplemental);
    const challenges = stages.map((unit, stageIndex) => {
      const lesson = unit.lessons.find((item) => item.practiceTask);
      if (!lesson) return null;
      const lessonIndex = lessons.findIndex((item) => item.id === lesson.id);
      return lessonIndex < 0 ? null : { unit, lesson, lessonIndex, stageIndex };
    }).filter(Boolean);
    if (!challenges.length) return renderCodingDiagnostic.call(this);

    const cards = challenges.map(({ unit, lesson, lessonIndex, stageIndex }) => {
      const recallPassed = this.completedLessons.includes(lesson.id);
      return `<article class="diagnostic-code-card ${recallPassed ? "passed" : ""}">
        <div class="diagnostic-recommendation-meta"><span>${this.escapeHtml(["Beginner", "Intermediate", "Advanced", "Professional"][stageIndex] || "Course")}</span><span>${this.escapeHtml(unit.title)}</span><span>${recallPassed ? "Recall check passed" : "Recall check not completed"}</span><span>External exercise</span></div>
        <h4>${this.escapeHtml(lesson.title)}</h4>
        <p><strong>Language-specific exercise:</strong> ${this.escapeHtml(lesson.practiceTask)}</p>
        <p><strong>Debugging practice:</strong> ${this.escapeHtml(lesson.debuggingPractice || "Change one assumption, inspect the first incorrect result, and check the edge case below.")}</p>
        <p><strong>Boundary to check:</strong> ${this.escapeHtml(lesson.edgeCase || "Try a typical input and a boundary input.")}</p>
        <button type="button" class="btn-cc primary" data-diagnostic-action="coding-lesson" data-course-id="${this.escapeHtml(courseId)}" data-lesson-index="${lessonIndex}">Open lesson and exercise</button>
      </article>`;
    }).join("");

    this.domDiagnosticContent.innerHTML = `<section class="diagnostic-coding">
      <div class="diagnostic-coding-heading"><div><h3>${this.escapeHtml(course.name)} exercise plan</h3><p>These are exercises written for this language, including a professional capstone brief.</p></div><strong>${challenges.length} stage exercises</strong></div>
      <p class="diagnostic-storage-note">This track is walkthrough-only in this project. Its Run button is disabled; use the official setup guide and language tools in each lesson. Exercise work done in those tools is not automatically scored or saved here. The recall status above records only the lesson knowledge check.</p>
      <div class="diagnostic-code-grid">${cards}</div>
      <button type="button" class="btn-cc" data-diagnostic-action="back">Back to study plan</button>
    </section>`;
  };

  proto.populateGlossaryLanguageFilter = function () {
    const select = this.domCheatsheetLanguageFilter;
    if (!select) return;
    select.replaceChildren(new Option("All track terms (supplemental)", "all"));
    Object.values(this.courses).forEach((course) => select.add(new Option(course.name + " + shared concepts", course.id)));
    select.value = this.currentCourseId;
  };

  proto.renderCheatsheet = function (query = "") {
    const container = this.domCheatsheetCardsContainer;
    const languageFilter = this.domCheatsheetLanguageFilter?.value || "all";
    const levelFilter = (this.domCheatsheetLevelFilter?.value || "all").toLowerCase();
    const needle = String(query || "").toLowerCase();
    const filtered = this.glossary.filter((entry) => {
      const entryLanguages = entry.languages || [];
      if (languageFilter !== "all" && entryLanguages.length && !entryLanguages.includes(languageFilter)) return false;
      if (levelFilter !== "all" && String(entry.level || "").toLowerCase() !== levelFilter) return false;
      const visibleLinks = (entry.lessonLinks || []).filter((link) => languageFilter === "all" || link.courseId === languageFilter);
      const linkedText = visibleLinks.map((link) => link.courseName + " " + link.lessonTitle).join(" ");
      const names = (entry.languages || []).map((id) => this.courses[id]?.name || id).join(" ");
      const text = [entry.term, entry.def, entry.usedIn, entry.level, names, linkedText, ...(entry.aliases || [])].join(" ").toLowerCase();
      return !needle || text.includes(needle);
    });
    container.replaceChildren();
    if (this.domGlossaryResultCount) this.domGlossaryResultCount.textContent = filtered.length + " of " + this.glossary.length + " terms";
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "glossary-empty";
      empty.textContent = "No glossary terms match these filters.";
      container.appendChild(empty);
      return;
    }
    filtered.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "cheatsheet-item";
      const term = document.createElement("h3");
      term.className = "cheatsheet-term";
      term.textContent = entry.term;
      const definition = document.createElement("p");
      definition.className = "cheatsheet-def";
      definition.textContent = entry.def;
      card.append(term, definition);
      if (entry.aliases?.length) {
        const aliases = document.createElement("p");
        aliases.className = "cheatsheet-meta";
        aliases.textContent = "Also called: " + entry.aliases.join(", ");
        card.appendChild(aliases);
      }
      const meta = document.createElement("p");
      meta.className = "cheatsheet-meta";
      meta.textContent = (entry.level || "Intermediate") + " · " + (entry.usedIn || "Shared programming");
      card.appendChild(meta);
      if (entry.distinction) {
        const distinction = document.createElement("p");
        distinction.className = "cheatsheet-distinction";
        distinction.textContent = entry.distinction;
        card.appendChild(distinction);
      }
      const links = document.createElement("div");
      links.className = "glossary-lesson-links";
      const visibleLinks = (entry.lessonLinks || []).filter((link) => languageFilter === "all" || link.courseId === languageFilter);
      visibleLinks.forEach((link) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "glossary-lesson-link";
        button.dataset.glossaryCourse = link.courseId;
        button.dataset.glossaryLesson = link.lessonId;
        button.textContent = link.courseName + ": " + link.lessonTitle;
        links.appendChild(button);
      });
      if (links.childElementCount) card.appendChild(links);
      container.appendChild(card);
    });
  };

  const bindDOM = proto.bindDOM;
  proto.bindDOM = function () {
    bindDOM.call(this);
    this.domCheatsheetLanguageFilter = document.getElementById("cheatsheet-language-filter");
    this.domCheatsheetLevelFilter = document.getElementById("cheatsheet-level-filter");
    this.domGlossaryResultCount = document.getElementById("glossary-result-count");
    [this.domModalCourses, this.domModalSyllabus].forEach((modal) => {
      modal.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          this.closeModals();
          return;
        }
        if (event.key !== "Tab") return;
        const focusable = Array.from(modal.querySelectorAll("button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]"))
          .filter((element) => !element.hidden);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
    });
    this.domCheatsheetLanguageFilter?.addEventListener("change", () => this.renderCheatsheet(this.domCheatsheetSearchInput.value.trim().toLowerCase()));
    this.domCheatsheetLevelFilter?.addEventListener("change", () => this.renderCheatsheet(this.domCheatsheetSearchInput.value.trim().toLowerCase()));
    this.domCheatsheetCardsContainer.addEventListener("click", (event) => {
      const button = event.target.closest("[data-glossary-course][data-glossary-lesson]");
      if (!button) return;
      const course = this.courses[button.dataset.glossaryCourse];
      if (!course) return;
      const index = this.getFlattenedLessons(course).findIndex((lesson) => lesson.id === button.dataset.glossaryLesson);
      if (index < 0) return;
      this.closeModals();
      this.loadCourse(course.id, index);
    });
    this.domModalCheatsheet.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.closeModals();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(this.domModalCheatsheet.querySelectorAll("button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]"))
        .filter((element) => !element.hidden);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    this.populateGlossaryLanguageFilter();
  };

  const openGlossary = proto.openCheatsheetModal;
  proto.openCheatsheetModal = function () {
    openGlossary.call(this);
    this.populateGlossaryLanguageFilter();
    document.getElementById("cheatsheet-modal-title").textContent = this.getCurrentCourse().name + " Glossary";
    this.renderCheatsheet("");
    this.domCheatsheetSearchInput.focus();
  };
})();
