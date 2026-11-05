/*
 * Track-level completion rules, progressive project milestones, and coverage map.
 * This module decorates the registered curriculum without replacing lesson IDs,
 * so saved lesson drafts and completions remain addressable.
 */
(() => {
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"
  })[character]);
  const flat = (course) => course.units.flatMap((unit) => unit.lessons.map((lesson) => ({ lesson, unit })));
  const clean = (value) => String(value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const termList = (lesson) => (lesson.glossaryTerms || []).map((entry) => typeof entry === "string" ? entry : entry?.term).filter(Boolean);

  const externalTask = (trackName, lesson, prompt, acceptance, suffix = "practice") => {
    const starter = String(lesson.starterCode || "");
    const taskId = `${lesson.id}-${suffix}`;
    lesson.externalPractice = {
      taskId,
      instructions: `Write and run this ${trackName} work with the toolchain named in the lesson setup. The course runner does not execute this track.`,
      acceptance: acceptance.filter(Boolean),
      selfReported: true
    };
    lesson.tasks = [{
      id: taskId,
      text: `In ${trackName}, implement: ${prompt} Then run it with the documented local tool and verify: ${acceptance.filter(Boolean).join("; ")}`,
      hint: lesson.hint || lesson.debuggingPractice || `Start from the annotated example. Use the ${trackName} syntax shown in this lesson, then test the listed boundary input.`,
      test: (source) => String(source || "").trim() !== starter.trim()
    }];
    lesson.walkthroughOnly = true;
    lesson.runnerMode = "guided";
    lesson.sourceCheckOnly = true;
    lesson.behavioralTests = [];
    lesson.filename = lesson.filename || `practice.${lesson.extension || "txt"}`;
    lesson.practiceTask = prompt;
  };

  const levelFor = (lesson, unitTitle) => {
    const text = `${unitTitle} ${lesson.badge || ""}`.toLowerCase();
    if (/professional|capstone/.test(text)) return "Professional";
    if (/expert|mastery|advanced/.test(text)) return "Advanced";
    if (/intermediate|core skills/.test(text)) return "Intermediate";
    return "Beginner";
  };

  const setOutcome = (lesson, languageName) => {
    if (!Array.isArray(lesson.learningTopics)) lesson.learningTopics = [];
    if (!lesson.learningTopics.length) {
      const assessmentOutcomes = (lesson.assessment || []).map((item) => item.prompt).filter(Boolean);
      lesson.learningTopics = assessmentOutcomes.length ? assessmentOutcomes : [lesson.title.replace(/^Review:\s*/i, "")];
    }
    const outcomeVerb = /^(?:apply|analy[sz]e|build|choose|compare|configure|create|debug|define|deploy|describe|design|distinguish|document|explain|identify|implement|inspect|integrate|model|organize|package|parse|plan|predict|profile|query|read|refactor|review|secure|select|test|trace|transform|use|validate|write)\b/i;
    const titleTopic = clean(lesson.title.replace(/^Review:\s*/i, "")).toLowerCase();
    lesson.learningTopics = [...new Set(lesson.learningTopics.map((topic) => clean(topic)).filter(Boolean).map((topic) => {
      const isTitleLabel = topic.toLowerCase() === titleTopic;
      const isNounOrCommandDescription = /^(?:package\.json\b|select(?:,|\s+where\b))/i.test(topic);
      return outcomeVerb.test(topic) && !isTitleLabel && !isNounOrCommandDescription
        ? topic
        : `Use ${languageName} ${topic} to write a small language example and explain its behavior.`;
    }))];
  };

  const copyTasks = (source, targetId, projectName) => (source.tasks || []).map((task, index) => ({
    ...task,
    id: `${targetId}-acceptance-${index + 1}`,
    text: `Project acceptance: ${task.text}`,
    hint: task.hint || `Apply the ${projectName} requirements and the preceding lesson example.`
  }));

  const trackData = (course) => {
    const all = flat(course);
    const supplements = all.filter(({ unit }) => unit.supplemental === true);
    const instructional = all.filter(({ unit }) => unit.supplemental !== true);
    const walkthrough = course.catalog?.executionMode === "walkthrough";
    const name = course.name.replace(/^Learn /, "").replace(/: Beginner to (?:Advanced|Mastery)$/, "");

    // Preserve both supported historical lesson orders for the app's index migration.
    const languageFirst = all.map(({ lesson }) => lesson.id);
    const oldZeroStartFirst = supplements.map(({ lesson }) => lesson.id)
      .concat(instructional.map(({ lesson }) => lesson.id));
    window.POLYGLOT_LEGACY_LESSON_ORDERS = window.POLYGLOT_LEGACY_LESSON_ORDERS || {};
    window.POLYGLOT_LEGACY_LESSON_ORDERS[course.id] = {
      "language-first-v1": languageFirst,
      "legacy-default": oldZeroStartFirst
    };

    // Existing review-only units remain, but their ideas now include a real code task.
    for (const entry of instructional) setOutcome(entry.lesson, name);
    instructional.forEach(({ lesson }, index) => {
      lesson.tasks = Array.isArray(lesson.tasks) ? lesson.tasks : [];
      if (walkthrough && !lesson.tasks.length) {
        externalTask(name, lesson, lesson.practiceTask || `Use ${lesson.title} in a small ${name} example`, [
          lesson.edgeCase || lesson.debuggingPractice || `Run the example with a normal input and the boundary described in the lesson.`,
          "Compare the actual result with the lesson's expected behavior and save a short note about the result."
        ]);
        return;
      }
      if (lesson.tasks.length) return;
      const source = [...instructional.slice(0, index)].reverse().find(({ lesson: prior }) => prior.tasks?.length)?.lesson
        || instructional.slice(index + 1).find(({ lesson: next }) => next.tasks?.length)?.lesson;
      if (!source) return;
      lesson.assessmentOnly = false;
      if (lesson.assessment?.length) lesson.knowledgeTopic = true;
      lesson.runnerMode = source.runnerMode || "native";
      lesson.sourceCheckOnly = Boolean(source.sourceCheckOnly);
      lesson.filename = source.filename;
      lesson.command = source.command;
      lesson.starterCode = source.starterCode;
      lesson.solutionCode = source.solutionCode || "";
      lesson.behavioralTests = source.behavioralTests || [];
      lesson.tasks = copyTasks(source, lesson.id, course.name).slice(0, 3);
      lesson.practiceLinkLessonId = source.id;
      lesson.narrative = `${lesson.narrative || ""}<section><h4>Apply this review in ${escapeHtml(name)}</h4><p>Use the editor to rework the linked language example. Complete the task checks as well as the recall questions; this is a coding lesson, not a quiz-only stop.</p></section>`;
    });

    let finalEntry;
    if (walkthrough) {
      // Keep the authored language-specific capstone brief and move it to the end.
      // Later professional-practice lessons remain in the teaching path before it.
      const firstBrief = all.find(({ lesson }) => lesson.capstone || lesson.badge === "PORTFOLIO CAPSTONE");
      if (firstBrief) {
        finalEntry = { lesson: firstBrief.lesson, unit: firstBrief.unit };
        const projectTitle = firstBrief.lesson.title.replace(/^Capstone:\s*/i, "");
        firstBrief.lesson.capstone = true;
        firstBrief.lesson.badge = "PORTFOLIO CAPSTONE";
        firstBrief.lesson.title = `Capstone: ${projectTitle}`;
        firstBrief.lesson.knowledgeTopic = true;
        firstBrief.lesson.assessmentOnly = false;
        firstBrief.lesson.learningTopics = [...new Set([
          ...(firstBrief.lesson.learningTopics || []),
          "Integrate the earlier project brief, language concepts, edge cases, and delivery plan."
        ])];
        firstBrief.lesson.practiceTask = `Complete ${projectTitle} from its language-specific starter, use course examples as reviewed building blocks, and run its tests and delivery checklist with the documented ${name} tools.`;
        firstBrief.lesson.narrative = `${firstBrief.lesson.narrative || ""}<section><h4>Final capstone delivery</h4><p>Bring the project brief, the intervening lessons, and the project checkpoints together. Build the complete ${escapeHtml(projectTitle)} in ${escapeHtml(name)}. Use the language-specific starter above, then run the project's acceptance checks with the documented external toolchain. Record normal and boundary behavior, and prepare setup, security, performance, and release notes.</p><p><strong>Acceptance:</strong> complete every requirement in the project brief; verify the edge cases named in the lessons; document the tool and version used; record one failure and its fix in the notebook. The local runner does not execute this track.</p></section>`;
      }
    } else {
      finalEntry = [...instructional].reverse().find(({ lesson }) => lesson.capstone || lesson.badge === "PORTFOLIO CAPSTONE");
      if (finalEntry) {
        for (const entry of instructional) {
          if (entry.lesson === finalEntry.lesson) continue;
          if (entry.lesson.capstone || entry.lesson.badge === "PORTFOLIO CAPSTONE") {
            entry.lesson.capstone = false;
            entry.lesson.badge = "MASTERY PROJECT";
          }
        }
        if (!/^\s*(?:portfolio|capstone):/i.test(finalEntry.lesson.title)) {
          finalEntry.lesson.title = `Capstone: ${finalEntry.lesson.title}`;
        }
      }
    }

    if (!finalEntry) {
      const fallback = [...instructional].reverse().find(({ lesson }) => !lesson.assessmentOnly);
      if (fallback) {
        finalEntry = fallback;
        fallback.lesson.capstone = true;
        fallback.lesson.badge = "PORTFOLIO CAPSTONE";
      }
    }

    const finalLesson = finalEntry?.lesson;
    if (finalLesson) {
      finalLesson.capstone = true;
      finalLesson.badge = "PORTFOLIO CAPSTONE";
      finalLesson.projectFinal = true;
      setOutcome(finalLesson, name);
      if (walkthrough) {
        const capstonePrompt = finalLesson.practiceTask || `Finish the ${name} project and verify it with the documented external tools.`;
        externalTask(name, finalLesson, capstonePrompt, [
          "The submitted project builds or previews with the documented tool.",
          "Normal, empty or boundary, and invalid-input behavior are checked and recorded.",
          "Setup, tool version, one design decision, and release notes are written down."
        ], "capstone-acceptance");
      }
      finalLesson.narrative = `${finalLesson.narrative || ""}<section><h4>Progressive project capstone</h4><p>Use the saved work from each checkpoint as an earlier iteration. The final project is ${escapeHtml(finalLesson.title.replace(/^PORTFOLIO CAPSTONE:\s*/i, ""))}. Bring together the mapped outcomes and key terms, add tests for successful and rejected inputs, and document a repeatable setup and release.</p><p><strong>Final requirements:</strong> all project acceptance tasks pass; the required external verification or configured runtime evidence is saved for this code; the self-review rubric reaches 10/12 with correctness and testing above zero; design-decision, failure-evidence, and next-step reflections are written.</p></section>`;
    }

    const projectTitle = finalLesson?.title.replace(/^(?:Portfolio|Capstone):\s*/i, "") || `${name} learning project`;
    const preFinalEntries = [];
    let teachingCount = 0;
    let checkpointNumber = 0;
    let priorProjectId = null;
    const rebuiltUnits = [];
    const supplementalUnits = [];
    for (const unit of course.units) {
      if (unit.supplemental === true) {
        supplementalUnits.push(unit);
        continue;
      }
      const kept = [];
      for (const lesson of unit.lessons) {
        if (lesson === finalLesson) continue;
        kept.push(lesson);
        preFinalEntries.push({ lesson, unit });
        if (!lesson.assessmentOnly) teachingCount += 1;
        if (lesson.assessmentOnly || teachingCount === 0 || teachingCount % 2 !== 0) continue;
        const priorTeaching = preFinalEntries.filter((entry) => !entry.lesson.assessmentOnly).slice(-2);
        if (priorTeaching.length < 2) continue;
        checkpointNumber += 1;
        const sourceLesson = priorTeaching[1].lesson;
        const taskSource = sourceLesson.tasks?.length
          ? sourceLesson
          : [...preFinalEntries].reverse().find((entry) => entry.lesson.tasks?.length)?.lesson;
        const id = `${course.id}-project-checkpoint-${String(checkpointNumber).padStart(2, "0")}`;
        const topics = priorTeaching.flatMap((entry) => entry.lesson.learningTopics || []);
        const focusA = topics[0] || priorTeaching[0].lesson.title;
        const focusB = topics.at(-1) || priorTeaching[1].lesson.title;
        const prompt = `Extend ${projectTitle} with the idea from “${priorTeaching[0].lesson.title}” and the newer skill “${priorTeaching[1].lesson.title}”. Apply ${focusA} and ${focusB} to one cohesive feature; carry forward the project's saved code, test the named boundary, and explain how this increment fits the final deliverable.`;
        const acceptance = [
          `The project includes the feature described by ${priorTeaching[1].lesson.title}.`,
          `The implementation uses the mapped outcome “${focusA}" and the newer outcome “${focusB}" in ${name} syntax.`,
          "The preceding project's saved code is continued, and a normal plus boundary case is checked."
        ];
        const checkpoint = {
          id, title:`Project checkpoint ${checkpointNumber}: ${priorTeaching[1].lesson.title}`,
          badge:"PROJECT CHECKPOINT", projectCheckpoint:true, requiredForCompletion:true,
          projectNumber:checkpointNumber, projectName:projectTitle,
          projectPredecessorId:priorProjectId || sourceLesson.id,
          relatedLessonIds:priorTeaching.map((entry) => entry.lesson.id),
          learningTopics:[...new Set([...topics, `Apply these outcomes to the continuing ${projectTitle} project.`])],
          filename:sourceLesson.filename || finalLesson?.filename || "project.txt",
          command:sourceLesson.command || finalLesson?.command || "Use the documented language toolchain",
          runnerMode:walkthrough ? "guided" : (taskSource?.runnerMode || sourceLesson.runnerMode || "native"),
          sourceCheckOnly:walkthrough || Boolean(taskSource?.sourceCheckOnly),
          walkthroughOnly:walkthrough,
          knowledgeTopic:false,
          capstone:false,
          starterCode:taskSource?.starterCode || sourceLesson.starterCode || finalLesson?.starterCode || "",
          solutionCode:taskSource?.solutionCode || "",
          behavioralTests:walkthrough ? [] : (taskSource?.behavioralTests || []),
          projectAcceptance:acceptance,
          practiceTask:prompt,
          tasks:walkthrough ? [] : copyTasks(taskSource, id, projectTitle).slice(0, 3),
          narrative:`<p><strong>Learning outcome:</strong> extend ${escapeHtml(projectTitle)} using the last two course lessons, “${escapeHtml(priorTeaching[0].lesson.title)}” and “${escapeHtml(priorTeaching[1].lesson.title)}”.</p><p><strong>Project checkpoint:</strong> ${escapeHtml(prompt)}</p><p><strong>Starter code:</strong> continue from the preceding checkpoint's saved editor draft. If there is no draft yet, begin with the language example in the editor and add the project feature.</p><p><strong>Hints:</strong> first list the input and expected output; reuse the earlier lesson's representation; add the newer lesson's behavior in a small function or query; check a boundary before polishing.</p><p><strong>Acceptance:</strong></p><ul>${acceptance.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>${walkthrough ? `<p><strong>Execution:</strong> this track has no configured runner. Copy the code to the documented ${escapeHtml(name)} tool, run the acceptance checks yourself, then record the external verification below. This app does not claim to have executed it.</p>` : `<p><strong>Execution:</strong> use the ${escapeHtml(name)} runner when it is installed. Source and behavioral checks are shown separately.</p>`}`
        };
        if (walkthrough) externalTask(name, checkpoint, prompt, acceptance, "external-acceptance");
        if (!checkpoint.tasks.length && !walkthrough && taskSource?.tasks?.length) checkpoint.tasks = copyTasks(taskSource, id, projectTitle).slice(0, 3);
        kept.push(checkpoint);
        priorProjectId = id;
      }
      if (kept.length) rebuiltUnits.push({ ...unit, lessons:kept });
    }

    if (finalLesson) {
      finalLesson.projectPredecessorId = priorProjectId || null;
      rebuiltUnits.push({
        id:`${course.id}-final-capstone`, title:`Final capstone · ${projectTitle}`,
        lessons:[finalLesson]
      });
    }
    rebuiltUnits.push(...supplementalUnits);
    course.units = rebuiltUnits;
    course.projectPath = {
      projectName:projectTitle,
      capstoneLessonId:finalLesson?.id || null,
      checkpointIds:flat(course).map(({ lesson }) => lesson).filter((lesson) => lesson.projectCheckpoint).map((lesson) => lesson.id),
      checkpointCount:checkpointNumber,
      completionRule:"All required lessons and their coding practice, every project checkpoint, and the final capstone code plus reflection requirements must be complete."
    };
  };

  const requiredOutcomes = (course) => {
    const kind = String(course.catalog?.category || "Programming language").toLowerCase();
    if (kind.includes("markup")) return [
      ["Document syntax and structure", /element|tag|document|doctype|heading|attribute|markup/],
      ["Semantic content, links, and forms", /semantic|landmark|form|label|link|navigation|content/],
      ["Accessibility and validation", /accessib|label|keyboard|valid|aria|alt|contrast/],
      ["Safe content and delivery", /safe|security|privacy|metadata|resource|deploy|publish|smoke|release/],
      ["Capstone", /capstone/]
    ];
    if (kind.includes("styling")) return [
      ["Selectors, declarations, and cascade", /selector|declaration|cascade|specificity|layer/],
      ["Values, box model, and layout", /box|dimension|value|flex|grid|layout|custom propert/],
      ["Responsive and accessible styles", /responsive|viewport|accessib|motion|contrast|focus/],
      ["Performance, tooling, and delivery", /performance|render|layout shift|tool|test|visual|ship|publish/],
      ["Capstone", /capstone/]
    ];
    if (kind.includes("query")) return [
      ["Query syntax and filtering", /select|where|query|syntax|filter/],
      ["Relational data, joins, and aggregation", /table|relat|join|group|aggregate|normaliz/],
      ["Transactions and integrity", /transaction|constraint|integrity|foreign key|isolation|concurren/],
      ["Security, query plans, and deployment", /security|parameter|index|plan|performance|migration|deploy|backup/],
      ["Capstone", /capstone|portfolio/]
    ];
    if (kind.includes("shell") || kind.includes("scripting")) return [
      ["Commands, syntax, and quoting", /command|argument|quot|syntax|parameter/],
      ["Values, control flow, functions, and data", /variable|expansion|branch|loop|function|array|object|pipeline/],
      ["Files, errors, and safe automation", /file|error|status|safe|security|path|cleanup|trap/],
      ["Testing, tools, and delivery", /test|debug|lint|tool|module|package|release|deploy|runbook/],
      ["Capstone", /capstone/]
    ];
    return [
      ["Syntax and foundational values/types", /syntax|program|expression|variable|value|type|literal/],
      ["Control flow and functions", /control|flow|condition|loop|branch|match|function|method|procedure|closure/],
      ["Data structures and language idioms", /array|list|collection|table|map|struct|class|record|object|iterator|idiom/],
      ["Errors, modules, tools, and debugging", /error|exception|failure|module|package|crate|tool|build|debug|diagnostic/],
      ["Testing, security, performance, and architecture", /test|secure|security|performance|profile|architecture|design|concurren|memory/],
      ["Collaboration and release practice", /collaborat|review|document|git|version control|release|deploy|publish|ci|rollback/],
      ["Capstone", /capstone|portfolio/]
    ];
  };

  const buildCoverage = (course) => {
    const entries = flat(course).filter(({ unit }) => unit.supplemental !== true);
    const capstone = entries.find(({ lesson }) => lesson.id === course.projectPath.capstoneLessonId)?.lesson;
    const checkpoints = entries.filter(({ lesson }) => lesson.projectCheckpoint).map(({ lesson }) => lesson);
    const outcomeMap = entries.flatMap(({ lesson, unit }) => (lesson.learningTopics || []).map((text, index) => {
      const checkpoint = checkpoints.find((item) => item.relatedLessonIds?.includes(lesson.id));
      return {
        id:`${lesson.id}-outcome-${index + 1}`, outcome:text, level:levelFor(lesson, unit.title),
        lessonId:lesson.id, lessonTitle:lesson.title,
        practiceLessonId:lesson.tasks?.length ? lesson.id : null,
        practiceTaskIds:(lesson.tasks || []).map((task) => task.id),
        checkpointId:checkpoint?.id || null, capstoneLessonId:capstone?.id || null,
        status:lesson.tasks?.length ? "mapped" : "missing coding practice"
      };
    }));
    const keyTerms = new Map();
    entries.forEach(({ lesson, unit }) => termList(lesson).forEach((term) => {
      const key = String(term).toLowerCase();
      if (!keyTerms.has(key)) keyTerms.set(key, { term, level:levelFor(lesson, unit.title), lessonIds:[], practiceTaskIds:[] });
      const item = keyTerms.get(key);
      if (!item.lessonIds.includes(lesson.id)) item.lessonIds.push(lesson.id);
      item.practiceTaskIds.push(...(lesson.tasks || []).map((task) => task.id));
    }));
    (window.POLYGLOT_GLOSSARY || []).forEach((entry) => {
      const links = (entry.lessonLinks || []).filter((link) => link.courseId === course.id && entries.some(({ lesson }) => lesson.id === link.lessonId));
      const appliesToTrack = (entry.languages || []).includes(course.id) || links.length > 0;
      if (!appliesToTrack || !links.length) return;
      const key = String(entry.term || "").toLowerCase();
      if (!key) return;
      const item = keyTerms.get(key) || {
        term:entry.term, aliases:entry.aliases || [], definition:entry.def || "", level:entry.level || "Intermediate", lessonIds:[], practiceTaskIds:[]
      };
      item.aliases = item.aliases || entry.aliases || [];
      item.definition = item.definition || entry.def || "";
      links.forEach((link) => {
        if (!item.lessonIds.includes(link.lessonId)) item.lessonIds.push(link.lessonId);
        const lesson = entries.find(({ lesson: candidate }) => candidate.id === link.lessonId)?.lesson;
        item.practiceTaskIds.push(...(lesson?.tasks || []).map((task) => task.id));
      });
      keyTerms.set(key, item);
    });
    const corpus = entries.map(({ lesson }) => `${lesson.title} ${(lesson.learningTopics || []).join(" ")} ${termList(lesson).join(" ")} ${clean(lesson.narrative)}`).join(" ").toLowerCase();
    const domains = requiredOutcomes(course).map(([name, pattern]) => ({
      name,
      lessonIds:entries.filter(({ lesson }) => pattern.test(`${lesson.title} ${(lesson.learningTopics || []).join(" ")} ${termList(lesson).join(" ")} ${clean(lesson.narrative)}`.toLowerCase())).map(({ lesson }) => lesson.id),
      mapped:pattern.test(corpus)
    }));
    const missingLessons = entries.filter(({ lesson }) => !lesson.learningTopics?.length || !lesson.tasks?.length).map(({ lesson }) => ({ id:lesson.id, title:lesson.title, reason:!lesson.learningTopics?.length ? "Missing named outcome" : "Missing coding practice" }));
    const missingDomains = domains.filter((domain) => !domain.mapped).map((domain) => domain.name);
    const depthEntries = entries.filter(({ lesson }) => !lesson.assessmentOnly && !lesson.projectCheckpoint);
    const depthReviewed = depthEntries.filter(({ lesson }) => lesson.depthReview?.status === "deep-reviewed");
    const exampleReview = (lesson) => {
      const review = lesson.exampleReview ?? lesson.depthReview?.exampleReview;
      return typeof review === "string" ? {status:review} : (review || {});
    };
    const exampleReviewed = depthReviewed.filter(({ lesson }) => ["reviewed","verified"].includes(exampleReview(lesson).status));
    const runtimeExecutedExamples = exampleReviewed.filter(({ lesson }) => exampleReview(lesson).verification === "runtime-executed");
    const walkthroughReviewedExamples = exampleReviewed.filter(({ lesson }) => exampleReview(lesson).verification === "walkthrough-reviewed");
    const exampleNeedsFollowup = depthReviewed.filter(({ lesson }) => !["reviewed","verified"].includes(exampleReview(lesson).status));
    const depthRemaining = depthEntries.filter(({ lesson }) => lesson.depthReview?.status !== "deep-reviewed");
    return {
      languageId:course.id, languageName:course.name,
      lessonCount:entries.filter(({ lesson }) => !lesson.projectCheckpoint).length,
      practiceLessonCount:entries.filter(({ lesson }) => !lesson.projectCheckpoint && lesson.tasks?.length).length,
      checkpointCount:checkpoints.length,
      depthReview:{
        requiredLessonCount:depthEntries.length,
        reviewedLessonCount:depthReviewed.length,
        remainingLessonCount:depthRemaining.length,
        reviewedLessons:depthReviewed.map(({ lesson }) => ({ id:lesson.id, title:lesson.title, batch:lesson.depthReview.batch || "unspecified" })),
        remainingLessonIds:depthRemaining.map(({ lesson }) => lesson.id),
        exampleReviewedCount:exampleReviewed.length,
        runtimeExecutedExampleCount:runtimeExecutedExamples.length,
        walkthroughReviewedExampleCount:walkthroughReviewedExamples.length,
        exampleReviewFollowupIds:exampleNeedsFollowup.map(({ lesson }) => lesson.id)
      },
      capstone:capstone ? { lessonId:capstone.id, title:capstone.title, taskIds:(capstone.tasks || []).map((task) => task.id) } : null,
      outcomes:outcomeMap,
      keyTerms:[...keyTerms.values()],
      domains,
      gaps:{ lessons:missingLessons, requiredOutcomes:missingDomains, missingCapstone:!capstone },
      checkpoints:checkpoints.map((lesson) => ({
        id:lesson.id, title:lesson.title, relatedLessonIds:lesson.relatedLessonIds,
        outcomeIds:outcomeMap.filter((outcome) => lesson.relatedLessonIds.includes(outcome.lessonId)).map((outcome) => outcome.id),
        practiceTaskIds:(lesson.tasks || []).map((task) => task.id),
        capstoneLessonId:capstone?.id || null
      }))
    };
  };

  for (const course of Object.values(CODECADEMY_COURSES)) {
    trackData(course);
    course.coverageMap = buildCoverage(course);
  }
  window.POLYGLOT_CURRICULUM_COVERAGE = Object.fromEntries(Object.values(CODECADEMY_COURSES).map((course) => [course.id, course.coverageMap]));

  const registerTrack = window.POLYGLOT_REGISTER_LANGUAGE_TRACK;
  if (typeof registerTrack === "function") {
    window.POLYGLOT_REGISTER_LANGUAGE_TRACK = (track) => {
      const course = registerTrack(track);
      trackData(course);
      course.coverageMap = buildCoverage(course);
      window.POLYGLOT_CURRICULUM_COVERAGE[course.id] = course.coverageMap;
      return course;
    };
  }
})();
