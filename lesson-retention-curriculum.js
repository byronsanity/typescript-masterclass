/*
 * Lesson-level retrieval descriptors for every registered learner-facing course
 * record. This module decorates existing lesson data; it does not change lesson
 * IDs, task IDs, course registration, or saved progress keys.
 *
 * Load after curriculum-paths.js and socratic-practice-content.js. Generated
 * free-response variants are appended to the existing SOCRATIC_PRACTICE bank,
 * so cc_spaced_reviews remains the only scheduled-recall system.
 */
(() => {
  const courses = typeof CODECADEMY_COURSES === "undefined" ? {} : CODECADEMY_COURSES;
  const questionBank = typeof SOCRATIC_PRACTICE === "undefined" ? null : SOCRATIC_PRACTICE;
  const decodeEntities = (value) => String(value ?? "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, "\"")
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&")
    .replace(/&#(\d+);/g, (_match, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_match, code) => String.fromCodePoint(parseInt(code, 16)));
  const safeText = (value) => decodeEntities(String(value ?? "")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/(?:p|li|h[1-6]|div|section|pre|tr)>/gi, "\n")
    .replace(/<[^>]*>/g, " "))
    .replace(/[ \t\r\n]+/g, " ")
    .trim();
  const nonEmpty = (value) => typeof value === "string" && value.trim().length > 0;
  const reviewedStatus = (value) => {
    const status = typeof value === "string" ? value : value?.status;
    return ["reviewed", "verified"].includes(status);
  };
  const compact = (value, limit = 680) => {
    const text = safeText(value);
    return text.length <= limit ? text : `${text.slice(0, limit - 1).trimEnd()}…`;
  };
  const unique = (items) => [...new Set(items.filter((item) => typeof item === "string" && item))];
  const titleForLanguage = (course) => String(course?.name || course?.id || "Selected language")
    .replace(/^Learn\s+/i, "")
    .replace(/:\s*Beginner to (?:Advanced|Mastery)$/i, "")
    .trim();
  const levelFor = (lesson, unit) => {
    const label = `${unit?.title || ""} ${lesson?.badge || ""}`.toLowerCase();
    if (/professional|capstone|mastery/.test(label)) return "Mastery";
    if (/expert|advanced/.test(label)) return "Advanced";
    if (/intermediate|core skills/.test(label)) return "Intermediate";
    return "Beginner";
  };
  const kindFor = (lesson, unit) => {
    if (lesson?.projectCheckpoint) return "project-checkpoint";
    if (lesson?.assessmentOnly) return "assessment-only";
    if (unit?.supplemental === true || lesson?.supplemental === true) return "supplemental";
    return "instructional";
  };
  const narrativeMarkers = (html) => {
    const source = String(html || "");
    const headings = [...source.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi)]
      .map((match) => ({
        index: match.index,
        end: match.index + match[0].length,
        label: safeText(match[2]).replace(/\s*:\s*$/, ""),
        inlineContent: ""
      }));
    const labeledParagraphs = [...source.matchAll(/<p\b[^>]*>\s*<strong\b[^>]*>([\s\S]*?)<\/strong>([\s\S]*?)<\/p>/gi)]
      .map((match) => ({
        index: match.index,
        end: match.index + match[0].length,
        label: safeText(match[1]).replace(/\s*:\s*$/, ""),
        inlineContent: match[2]
      }));
    return [...headings, ...labeledParagraphs].sort((left, right) => left.index - right.index);
  };
  const headingBlocks = (html, matcher) => {
    const source = String(html || "");
    const markers = narrativeMarkers(source);
    return markers.flatMap((marker, index) => {
      if (!matcher.test(marker.label)) return [];
      const next = markers[index + 1]?.index ?? source.length;
      const block = compact(`${marker.inlineContent || ""} ${source.slice(marker.end, next)}`, 1300);
      return nonEmpty(block) ? [block] : [];
    });
  };
  const headingBlock = (html, matcher) => headingBlocks(html, matcher)[0] || "";
  const codeBlockValue = (rawCode) => decodeEntities(String(rawCode || "").replace(/<[^>]*>/g, ""))
    .replace(/\r\n?/g, "\n");
  const codeExample = (html) => {
    const source = String(html || "");
    const markers = narrativeMarkers(source);
    const blocks = [...source.matchAll(/<pre\b[^>]*>\s*<code\b[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi)]
      .map((match) => ({ index: match.index, code: codeBlockValue(match[1]) }));
    const findUnderLabel = (matcher) => {
      for (let index = markers.length - 1; index >= 0; index -= 1) {
        const marker = markers[index];
        if (!matcher.test(marker.label)) continue;
        const next = markers[index + 1]?.index ?? source.length;
        const block = blocks.find((candidate) => candidate.index >= marker.end && candidate.index < next);
        if (block && nonEmpty(block.code)) return { code: block.code, label: marker.label };
      }
      return null;
    };
    return findUnderLabel(/^boundary-aware worked (?:version|example)$/i)
      || findUnderLabel(/^(?:annotated example|worked example)$/i)
      || { code: "", label: "" };
  };
  const explanatoryParagraph = (html) => {
    const paragraphs = [...String(html || "").matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((match) => safeText(match[1]))
      .filter((text) => text && !/^(?:learning (?:goal|outcome)|project checkpoint|starter code|hints?|acceptance|execution|try before you run|worked example|annotated example)\s*:?$/i.test(text));
    return compact(paragraphs.find((text) => text.length > 28) || paragraphs[0] || "", 900);
  };
  const cleanLearningGoals = (lesson) => unique((Array.isArray(lesson?.learningTopics) ? lesson.learningTopics : [])
    .map((item) => safeText(item))
    .filter(Boolean));
  const tasksFor = (lesson) => (Array.isArray(lesson?.tasks) ? lesson.tasks : [])
    .filter((task) => task && typeof task.id === "string" && nonEmpty(safeText(task.text)));
  const assessmentFor = (lesson) => (Array.isArray(lesson?.assessment) ? lesson.assessment : [])
    .find((item) => item && nonEmpty(safeText(item.prompt)) && Array.isArray(item.choices) && Number.isInteger(item.answer));
  const goalFor = (lesson, tasks) => {
    const goals = cleanLearningGoals(lesson);
    return compact(goals[0] || safeText(lesson?.practiceTask) || safeText(tasks[0]?.text) || lesson?.title || "Recall the key idea", 600);
  };
  const traceCorrections = {
    "html-beginner-3": {
      answer: "The h1 and h2 are sibling elements in the document; HTML does not nest the h2 inside the h1. Their heading levels communicate an outline relationship to browsers and assistive technology. The ol contains two li items in order: Check weather, then Bring water.",
      reviewStatus: "walkthrough-reviewed",
      reviewNote: "Language example reviewer approved the corrected heading and list trace."
    },
    "c-topic-beginner-03": {
      answer: "The snippet reserves 32 bytes for name, then calls fgets with that capacity. If the input is Ada followed by a newline, fgets stores the text and newline plus a terminating null byte; puts prints that string and adds another newline, so the output has a blank line after Ada. If fgets returns NULL, the if body is skipped and this snippet prints no fallback message. This shown snippet does not call strcspn, enforce a 30-byte limit, or use printf.",
      reviewStatus: "walkthrough-reviewed",
      reviewNote: "Language example reviewer approved the trace against the exact displayed C snippet."
    },
    "objectivec-beginner-2": {
      answer: "This snippet declares a Learner class interface and a copy property named name. It shows no string value, instance creation, assignment, or mutation, so a Sam-to-Pat copy behavior cannot be traced from the displayed code. The copy rule can be tested only after code assigns a mutable string to an instance.",
      reviewStatus: "walkthrough-reviewed",
      reviewNote: "Language example reviewer approved the corrected trace against the displayed Objective-C interface."
    },
    "objectivec-intermediate-1": {
      answer: "The first line declares a local weak variable named delegate; the second assigns controller to self.delegate. The snippet does not connect the local variable to that property, show the property's ownership attribute, or show a strong owner or release event. It therefore cannot establish whether the property is weak or when controller would be deallocated.",
      reviewStatus: "walkthrough-reviewed",
      reviewNote: "Language example reviewer approved the corrected trace against the displayed Objective-C ownership snippet."
    },
    "r-intermediate-1": {
      answer: "For x = c(2, 4, 6), mean(x) is 4 and the function subtracts 4 from each element, returning c(-2, 0, 2). This centers the values; it does not divide by standard deviation, so it is not z-score standardization despite the function name. With an NA value, mean(x) is NA by default and the subtraction propagates NA.",
      reviewStatus: "walkthrough-reviewed",
      reviewNote: "Language example reviewer approved the correction distinguishing centering from standardization."
    }
  };
  const paragraphFromLesson = (lesson) => {
    const narrative = lesson?.narrative || "";
    return headingBlock(narrative, /^(?:core mental model|mental model|understand the idea|syntax in context)$/i)
      || explanatoryParagraph(narrative);
  };
  const taskText = (task) => compact(task?.text || "", 420);
  const taskHint = (task) => compact(task?.hint || "", 360);
  const recordSource = (lesson, goal, tasks) => {
    const coreExplanation = paragraphFromLesson(lesson);
    const workedExample = codeExample(lesson?.narrative);
    const code = workedExample.code;
    const authoredTrace = headingBlock(lesson?.narrative, /^(?:trace it step by step|worked trace|worked input-to-output trace|walkthrough|execution walkthrough)$/i);
    const correction = traceCorrections[lesson.id] || null;
    const trace = correction?.answer || authoredTrace;
    const mentalModel = headingBlock(lesson?.narrative, /^(?:core mental model|mental model|understand the idea)$/i);
    const tradeoffs = headingBlock(lesson?.narrative, /^(?:why use this approach|why use it|why use it and trade-offs|why this exists|trade-offs|tradeoffs)$/i);
    const boundaries = headingBlocks(lesson?.narrative, /^(?:misconceptions and boundaries|misconception to avoid|boundary, safety, or performance note|common mistakes|edge cases|failure modes)$/i).join(" ");
    const narrative = String(lesson?.narrative || "");
    const reviewed = lesson?.depthReview?.status === "deep-reviewed";
    const scope = Array.isArray(lesson?.depthReview?.scope) ? lesson.depthReview.scope.join(" ") : "";
    const hasExampleLabel = Boolean(workedExample.label);
    const hasTraceContent = nonEmpty(trace) && /trace|walkthrough|worked/i.test(scope + narrative);
    const hasBoundaryContent = Boolean(boundaries) && /misconception|boundary|edge case/i.test(scope + narrative);
    const hasTradeoffContent = Boolean(tradeoffs) && /trade.?off|why/i.test(scope + narrative);
    const reviewValue = lesson?.exampleReview ?? lesson?.depthReview?.exampleReview;
    const exampleReview = typeof reviewValue === "string" ? { status: reviewValue } : (reviewValue || {});
    const exampleReviewed = ["reviewed", "verified"].includes(exampleReview.status);
    const traceCorrectionReviewed = Boolean(correction && ["walkthrough-reviewed", "runtime-executed"].includes(correction.reviewStatus));
    const transferReview = lesson?.depthReview?.transferReview || {};
    const transferExample = typeof transferReview.alternateExample === "string" ? transferReview.alternateExample.trim() : "";
    const transferRubric = Array.isArray(transferReview.rubric)
      ? transferReview.rubric.filter((item) => typeof item === "string" && item.trim()).map((item) => item.trim())
      : (nonEmpty(transferReview.rubric) ? [transferReview.rubric.trim()] : []);
    const transferExampleReviewed = nonEmpty(transferExample)
      && reviewedStatus(transferReview.exampleReview || transferReview.exampleReviewStatus || transferReview.status);
    const transferRubricReviewed = transferRubric.length > 0
      && reviewedStatus(transferReview.rubricReview || transferReview.rubricReviewStatus || transferReview.status);
    const traceScopeReviewed = /trace|walkthrough/i.test(scope);
    const traceVerified = reviewed && exampleReviewed && traceScopeReviewed && nonEmpty(trace) && nonEmpty(code) && (!correction || traceCorrectionReviewed);
    const recallAnswer = reviewed && exampleReviewed ? (mentalModel || coreExplanation) : "";
    const recallAnswerVerified = nonEmpty(recallAnswer);
    return {
      goal,
      code,
      codeLabel: workedExample.label,
      coreExplanation,
      mentalModel,
      trace,
      authoredTrace,
      traceVerified,
      traceScopeReviewed,
      traceCorrectionReason: correction && !traceCorrectionReviewed ? (correction.reason || "This corrected trace is awaiting language-example review.") : "",
      traceCorrectionReviewStatus: correction ? correction.reviewStatus || "pending" : "not-corrected",
      traceCorrectionReviewNote: correction?.reviewNote || "",
      tradeoffs,
      boundaries,
      recallAnswer,
      recallAnswerVerified,
      reviewed,
      exampleReview,
      exampleReviewed,
      transferReview,
      transferExample,
      transferRubric,
      transferExampleReviewed,
      transferRubricReviewed,
      evidence: {
        explanation: reviewed && nonEmpty(coreExplanation),
        mentalModel: reviewed && nonEmpty(mentalModel),
        workedExample: reviewed && exampleReviewed && hasExampleLabel && nonEmpty(code) && Boolean(workedExample.label),
        trace: reviewed && hasTraceContent && traceVerified,
        edgeCases: reviewed && hasBoundaryContent,
        tradeoffs: reviewed && hasTradeoffContent,
        practice: tasks.length > 0 && tasks.every((task) => nonEmpty(safeText(task.text))),
        exampleAccuracyReviewed: exampleReviewed
      }
    };
  };

  const registeredCourses = Object.values(courses).filter((course) => course && Array.isArray(course.units));
  const recordRows = [];
  registeredCourses.forEach((course) => {
    const language = titleForLanguage(course);
    const rows = course.units.flatMap((unit) => (Array.isArray(unit.lessons) ? unit.lessons : [])
      .filter((lesson) => lesson && typeof lesson.id === "string")
      .map((lesson) => ({ course, unit, lesson, language, kind: kindFor(lesson, unit) })));
    const byId = new Map(rows.map((row) => [row.lesson.id, row]));
    const instructional = rows.filter((row) => row.kind === "instructional");
    const sequenceIndex = new Map(instructional.map((row, index) => [row.lesson.id, index]));
    const checkpoints = Array.isArray(course.coverageMap?.checkpoints) ? course.coverageMap.checkpoints : [];
    const cpRecords = rows.filter((row) => row.kind === "project-checkpoint");
    rows.forEach((row) => {
      const { lesson, unit, kind } = row;
      const tasks = tasksFor(lesson);
      const assessment = assessmentFor(lesson);
      const goals = cleanLearningGoals(lesson);
      const goal = goalFor(lesson, tasks);
      const source = recordSource(lesson, goal, tasks);
      const currentIndex = sequenceIndex.get(lesson.id);
      const previous = currentIndex > 0 ? instructional[currentIndex - 1] : null;
      const next = Number.isInteger(currentIndex) ? instructional.slice(currentIndex + 1, currentIndex + 3) : [];
      const explicitRelated = unique([
        ...(Array.isArray(lesson.relatedLessonIds) ? lesson.relatedLessonIds : []),
        lesson.projectPredecessorId
      ]).filter((id) => byId.has(id));
      const prereqs = explicitRelated.length ? explicitRelated : previous ? [previous.lesson.id] : [];
      const projectCheckpointIds = unique([
        ...(lesson.projectCheckpoint ? [lesson.id] : []),
        ...checkpoints.filter((checkpoint) => checkpoint.relatedLessonIds?.includes(lesson.id)).map((checkpoint) => checkpoint.id),
        ...cpRecords.filter((item) => item.lesson.relatedLessonIds?.includes(lesson.id) || item.lesson.projectPredecessorId === lesson.id).map((item) => item.lesson.id)
      ]).filter((id) => byId.has(id));
      const capstoneLessonId = course.projectPath?.capstoneLessonId
        || rows.find((item) => item.lesson.projectFinal || item.lesson.capstone)?.lesson.id
        || null;
      const taskIds = tasks.map((task) => task.id);
      const linkedLesson = explicitRelated.map((id) => byId.get(id)).find((item) => item && tasksFor(item.lesson).length > 0);
      const linkedTasks = linkedLesson ? tasksFor(linkedLesson.lesson) : [];
      const practiceTasks = tasks.length ? tasks : linkedTasks;
      const practiceTaskIds = practiceTasks.map((task) => task.id);
      const practiceText = compact(practiceTasks.map(taskText).filter(Boolean).join(" "), 900);
      const practiceHint = taskHint(practiceTasks[0]);
      const directPrompt = assessment
        ? `Before opening the explanation or answer choices, answer from memory: ${safeText(assessment.prompt)}`
        : kind === "assessment-only"
          ? `Recall one idea this ${language} foundation check reviews. What does “${safeText(lesson.title)}” mean, and why is it useful?`
          : `Without opening the explanation, explain “${safeText(lesson.title)}” in ${language}. What does it mean, when is it useful, and what boundary should you remember?`;
      const directModel = source.recallAnswerVerified
        ? source.recallAnswer
        : kind === "assessment-only"
          ? `A lesson-specific model answer has not been authored for this assessment-only record. Try the recall prompt first, then review its explanation or a linked ${language} lesson if one is available.`
          : `A reviewed ${language}-specific model answer is not available for this lesson yet. Reopen the lesson explanation, write your own explanation, and retry after it has been reviewed.`;
      const directModelStatus = source.recallAnswerVerified ? "content-backed" : "incomplete";
      const recallId = `retention-${lesson.id}-recall`;
      const traceId = `retention-${lesson.id}-trace`;
      const transferId = `retention-${lesson.id}-transfer`;
      const relationLabels = prereqs.map((id) => byId.get(id)?.lesson.title).filter(Boolean);
      const priorLabel = relationLabels[0] || "an earlier course idea";
      const tracePrompt = source.code
        ? `Choose a meaningful input for this ${language} example, then trace the example from its first operation to its result. What changes at each step, and what boundary case should you check?`
        : `Trace a small ${language} scenario for “${safeText(lesson.title)}”: name its starting information, the rule or decision applied, and the result. What boundary case could change the result?`;
      const traceModel = source.trace
        || (source.code
          ? "A reviewed step-by-step trace has not been authored for this lesson yet. Use the displayed example: name its initial value, follow each statement or operation in order, then state the resulting value and one boundary case."
          : "This record does not yet contain a reviewed worked-example trace. Reopen its explanation and trace a concrete input through each step; state the result and a boundary case before treating the idea as mastered.");
      const traceModelStatus = source.traceCorrectionReason
        ? "corrected-pending-review"
        : source.traceVerified ? "content-backed" : "guidance-only";
      const transferPrompt = relationLabels.length
        ? `Create a second ${language} example for “${safeText(lesson.title)}” using a different input. Explain how “${priorLabel}” helps you solve the task, then name one edge case to test.`
        : practiceText
          ? `Apply “${safeText(lesson.title)}” to a new ${language} input while completing this practice: ${practiceText}. Explain what you would change from the shown example and how you would check a boundary.`
          : `Use a new everyday example to explain “${safeText(lesson.title)}” in the ${language} course. What would an applied ${language} exercise need to check?`;
      const transferReady = source.transferExampleReviewed && source.transferRubricReviewed;
      const transferModel = transferReady
        ? `Reviewed alternate ${language} example:\n${source.transferExample}\n\nReviewed transfer rubric:\n${source.transferRubric.map((item) => `- ${item}`).join("\n")}`
        : relationLabels.length && practiceText
          ? `The earlier idea, “${priorLabel}”, is a prerequisite for the current outcome: ${goal}. Apply it to this practice requirement: ${practiceText}. The available task hint is: ${practiceHint || "re-read the lesson example and check one boundary input"}. This record still needs a fully reviewed alternate worked example and rubric.`
          : practiceText
            ? `The practice requirement is: ${practiceText}. Use a different input than the lesson example, preserve the concept in the current goal (${goal}), and verify a normal case plus a relevant boundary. ${practiceHint ? `Hint: ${practiceHint}` : ""} A reviewer-authored alternate worked example and rubric are still needed.`
            : `This record has no linked language-specific coding task. Its available learning statement is: ${goal}. A concrete ${language} application task and a reviewed alternate example with rubric still need to be authored.`;
      const transferModelStatus = transferReady ? "content-backed" : "guidance-only";
      const ownWordsPrompt = kind === "project-checkpoint"
        ? `Explain how checkpoint ${lesson.projectNumber || ""} reuses its prerequisite lesson(s) and how your ${language} project will demonstrate the new requirement.`
        : kind === "assessment-only"
          ? `In your own words, explain one idea from this supplemental foundation review and how it connects to a concrete ${language} lesson.`
          : kind === "supplemental"
            ? `Explain the shared idea in your own words, then give one example of how it appears in your selected ${language} course.`
            : `In your own words, explain “${safeText(lesson.title)}” in ${language}. Include when you would use it and one edge case, failure mode, or trade-off.`;
      const reviewSkillId = `retention:lesson:${lesson.id}`;
      const baseTopic = safeText(lesson.title) || goal || lesson.id;
      const taskQuestionHints = [
        `Start with the learning goal: ${goal}`,
        practiceHint || "Trace a concrete input through the example one operation at a time.",
        "Name one boundary or failure case, then connect it to an earlier lesson if one is linked."
      ];
      const questions = [
        {
          id: recallId, course: course.id, lessonId: lesson.id, lessonQuery: lesson.title,
          level: levelFor(lesson, unit), type: "design", topic: baseTopic,
          skillId: reviewSkillId, skillName: `${language} · ${baseTopic}`, title: `Recall: ${baseTopic}`,
          prompt: directPrompt, responseMode: "free-response", modelAnswer: directModel,
          explanation: directModel, hints: taskQuestionHints, retentionOnly: true,
          modelAnswerStatus: directModelStatus
        },
        {
          id: traceId, course: course.id, lessonId: lesson.id, lessonQuery: lesson.title,
          level: levelFor(lesson, unit), type: "prediction", topic: baseTopic,
          skillId: reviewSkillId, skillName: `${language} · ${baseTopic}`, title: `Trace: ${baseTopic}`,
          prompt: tracePrompt, code: source.code || undefined, responseMode: "free-response",
          modelAnswer: traceModel, explanation: traceModel,
          hints: ["Write the input or starting state first.", "Track each statement, branch, or transformation in order.", "State the result and one boundary case."],
          retentionOnly: true, modelAnswerStatus: traceModelStatus
        },
        {
          id: transferId, course: course.id, lessonId: lesson.id, lessonQuery: lesson.title,
          level: levelFor(lesson, unit), type: "design", topic: baseTopic,
          skillId: reviewSkillId, skillName: `${language} · ${baseTopic}`, title: `Transfer: ${baseTopic}`,
          prompt: transferPrompt, responseMode: "free-response", modelAnswer: transferModel,
          explanation: transferModel,
          hints: [relationLabels.length ? `Recall the prerequisite: ${priorLabel}.` : `Start with the ${language} practice requirement for this lesson.`,
            practiceHint || "Change one input or condition from the lesson example.",
            "Check a normal case and one boundary before trusting the result."],
          retentionOnly: true, modelAnswerStatus: transferModelStatus
        }
      ];
      recordRows.push({ ...row, tasks, assessment, goals, goal, source, prereqs, next, projectCheckpointIds, capstoneLessonId, practiceTasks, practiceTaskIds, linkedLesson, practiceText, practiceHint, questions, ownWordsPrompt, directPrompt, directModel, directModelStatus, traceModelStatus, transferModelStatus, transferReady, recallId, traceId, transferId, reviewSkillId, relationLabels });
    });
  });

  const knownQuestionIds = new Set(Array.isArray(questionBank) ? questionBank.map((question) => question?.id).filter(Boolean) : []);
  let appendedQuestionCount = 0;
  if (Array.isArray(questionBank)) {
    recordRows.forEach((row) => row.questions.forEach((question) => {
      if (knownQuestionIds.has(question.id)) return;
      questionBank.push(question);
      knownQuestionIds.add(question.id);
      appendedQuestionCount += 1;
    }));
  }

  const lessonsById = {};
  const byKind = { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 };
  const recallReadyByKind = { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 };
  const readyByKind = { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 };
  const needsWorkByKind = { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 };
  const coreNeedsWorkByKind = { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 };
  const missingTransferReviewByKind = { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 };
  const byTrack = {};
  let supplementalFlagCount = 0;
  let deepReviewedInstructionalCount = 0;
  let recordsWithoutPracticeCount = 0;
  let duplicateLessonIdCount = 0;

  recordRows.forEach((row) => {
    const { course, unit, lesson, language, kind, tasks, assessment, goals, goal, source } = row;
    const supplementalFlag = unit?.supplemental === true || lesson?.supplemental === true;
    if (supplementalFlag) supplementalFlagCount += 1;
    if (kind === "instructional" && source.reviewed) deepReviewedInstructionalCount += 1;
    byKind[kind] += 1;
    const questionRegistered = Array.isArray(questionBank) && row.questions.every((question) => knownQuestionIds.has(question.id));
    const evidence = {
      ...source.evidence,
      preRecall: Boolean(row.directPrompt && source.recallAnswerVerified),
      recallAnswerVerified: source.recallAnswerVerified,
      traceAnswerVerified: source.traceVerified,
      teachBack: Boolean(row.ownWordsPrompt),
      scheduledRecall: questionRegistered && row.questions.length === 3,
      relatedPrerequisite: row.prereqs.length > 0,
      exampleAccuracyReviewed: source.exampleReviewed,
      transferExampleReviewed: source.transferExampleReviewed,
      transferRubricReviewed: source.transferRubricReviewed
    };
    const requiredEvidence = [
      evidence.explanation, evidence.mentalModel, evidence.workedExample, evidence.trace,
      evidence.edgeCases, evidence.tradeoffs, evidence.practice, evidence.preRecall,
      evidence.teachBack, evidence.scheduledRecall, evidence.exampleAccuracyReviewed
    ];
    const eligibleTeachingRecord = kind === "instructional" || kind === "project-checkpoint";
    const recallReady = eligibleTeachingRecord && requiredEvidence.every(Boolean);
    const transferReviewComplete = evidence.transferExampleReviewed && evidence.transferRubricReviewed;
    const retentionReady = recallReady && transferReviewComplete;
    const coreNeedsWork = !recallReady;
    const missingTransferReview = eligibleTeachingRecord && recallReady && !transferReviewComplete;
    const gaps = [];
    if (kind === "assessment-only") {
      gaps.push("This is an assessment-only supplemental foundation record; it has recall questions but no standalone language-specific explanation, worked trace, or applied coding task.");
    } else if (kind === "project-checkpoint") {
      if (!source.reviewed || !source.mentalModel) gaps.push("The checkpoint needs its own reviewed mental model and explanation; its acceptance criteria alone do not teach the concept.");
      if (!source.trace || !source.code) gaps.push("The checkpoint needs an annotated worked example with a step-by-step trace.");
      if (!source.boundaries) gaps.push("The checkpoint needs explicit failure or boundary cases and trade-offs.");
      if (!row.practiceTaskIds.length) gaps.push("No real coding task is linked to this checkpoint.");
    } else if (kind === "supplemental") {
      gaps.push("This supplemental record must remain optional support and needs a concrete exercise in the selected language before it can be retention-ready.");
    } else {
      if (!evidence.explanation || !evidence.mentalModel) gaps.push("Needs a reviewed plain-language explanation and mental model for this language-specific concept.");
      if (!evidence.workedExample) gaps.push("Needs an annotated language-specific worked example.");
      if (!evidence.trace) gaps.push("Needs a step-by-step trace that states how the example evaluates and what result it produces.");
      if (!evidence.edgeCases) gaps.push("Needs a misconception, failure mode, or meaningful boundary case.");
      if (!evidence.tradeoffs) gaps.push("Needs guidance on when this approach is useful and its trade-offs.");
      if (!evidence.practice) gaps.push("Needs a real language-specific applied coding practice task with a check.");
      if (!evidence.exampleAccuracyReviewed) gaps.push("The language-specific example still needs reviewer confirmation; execution availability is tracked separately.");
      if (!evidence.preRecall) gaps.push("Needs a reviewed, lesson-specific model answer for the pre-explanation recall; assessment answer choices are not used as a substitute.");
      if (!evidence.teachBack || !evidence.scheduledRecall) gaps.push("Needs an own-words prompt and registered spaced-review variants.");
    }
    if (eligibleTeachingRecord && !transferReviewComplete) {
      gaps.push("Needs an authored, language-specific alternate transfer example and reviewer-confirmed rubric before this record can be retention-ready.");
    }
    if (source.traceCorrectionReason) gaps.push(source.traceCorrectionReason);
    if (!row.practiceTaskIds.length && kind === "assessment-only") {
      gaps.push("No linked lesson practice task is recorded for this assessment; add an explicit relation before showing a practice link.");
    }
    if (!row.practiceTaskIds.length && kind === "supplemental") {
      gaps.push("No language-specific practice task is recorded for this supplemental entry.");
    }
    if (!row.practiceTaskIds.length) recordsWithoutPracticeCount += 1;
    if (recallReady) recallReadyByKind[kind] += 1;
    if (retentionReady) readyByKind[kind] += 1;
    if (!retentionReady) needsWorkByKind[kind] += 1;
    if (coreNeedsWork) coreNeedsWorkByKind[kind] += 1;
    if (missingTransferReview) missingTransferReviewByKind[kind] += 1;

    const extraLearningGoals = goals.filter((item) => item !== goal);
    const descriptor = {
      lessonId: lesson.id,
      trackId: course.id,
      trackName: course.name,
      title: lesson.title,
      kind,
      isSupplemental: supplementalFlag,
      level: levelFor(lesson, unit),
      learningGoal: goal,
      additionalLearningGoals: extraLearningGoals,
      relations: {
        prerequisiteLessonIds: row.prereqs,
        nextLessonIds: row.next.map((item) => item.lesson.id),
        projectCheckpointIds: row.projectCheckpointIds,
        capstoneLessonId: row.capstoneLessonId,
        explicitlyLinkedPracticeLessonId: !row.tasks.length && row.linkedLesson ? row.linkedLesson.lesson.id : null
      },
      recallBefore: {
        questionId: row.recallId,
        prompt: row.directPrompt,
        answer: row.directModel,
        answerStatus: row.directModelStatus,
        revealLabel: "Show a model answer"
      },
      teachBack: {
        prompt: row.ownWordsPrompt,
        notebookKey: "explanation"
      },
      practice: {
        taskIds: row.practiceTaskIds,
        prompt: row.practiceText || "No linked language-specific coding practice is recorded for this lesson.",
        hint: row.practiceHint || "Open a linked lesson only when an explicit curriculum relation is shown.",
        check: row.practiceTasks.length
          ? "Complete the referenced lesson task checks. Use the configured local runner only when that lesson explicitly supports it; otherwise follow its external-tool walkthrough."
          : "No code execution or coding task is claimed for this record.",
        runnerMode: row.practiceTasks.length ? (lesson.runnerMode || (course.catalog?.executionMode === "walkthrough" ? "guided" : "native")) : "unavailable",
        relatedLessonId: !row.tasks.length && row.linkedLesson ? row.linkedLesson.lesson.id : null,
        relatedTaskIds: !row.tasks.length && row.linkedLesson ? tasksFor(row.linkedLesson.lesson).map((task) => task.id) : []
      },
      scheduledReview: {
        skillId: row.reviewSkillId,
        questionIds: row.questions.map((question) => question.id),
        alternateQuestionIds: [row.traceId, row.transferId],
        usesExistingScheduler: Array.isArray(questionBank)
      },
      evidence,
      status: retentionReady ? "retention-ready" : recallReady ? "recall-ready" : "needs-work",
      gaps: unique(gaps),
      reviewEvidence: {
        depthReviewStatus: lesson.depthReview?.status || "needs-review",
        exampleReviewStatus: source.exampleReview.status || "pending",
        exampleReviewMethod: source.exampleReview.verification || null,
        workedExampleLabel: source.codeLabel || null,
        traceAnswerStatus: row.traceModelStatus,
        traceCorrectionReviewStatus: source.traceCorrectionReviewStatus,
        traceCorrectionReviewNote: source.traceCorrectionReviewNote || null,
        teachingDepthBatch: lesson.depthReview?.batch || null,
        transferReviewStatus: source.transferExampleReviewed && source.transferRubricReviewed
          ? "reviewed"
          : source.transferReview.status || "not-authored"
      }
    };
    if (Object.prototype.hasOwnProperty.call(lessonsById, lesson.id)) duplicateLessonIdCount += 1;
    lessonsById[lesson.id] = descriptor;

    if (!byTrack[course.id]) byTrack[course.id] = {
      trackName: course.name,
      totalRecords: 0,
      byKind: { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 },
      recallReadyCount: 0,
      retentionReadyCount: 0,
      coreNeedsWorkCount: 0,
      needsWorkCount: 0,
      missingTransferReviewCount: 0,
      recallReadyByKind: { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 },
      retentionReadyByKind: { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 },
      coreNeedsWorkByKind: { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 },
      missingTransferReviewByKind: { instructional: 0, "assessment-only": 0, "project-checkpoint": 0, supplemental: 0 },
      deepReviewedInstructionalCount: 0,
      missingPracticeCount: 0
    };
    byTrack[course.id].totalRecords += 1;
    byTrack[course.id].byKind[kind] += 1;
    byTrack[course.id].recallReadyCount += Number(recallReady);
    byTrack[course.id].retentionReadyCount += Number(retentionReady);
    byTrack[course.id].coreNeedsWorkCount += Number(coreNeedsWork);
    byTrack[course.id].needsWorkCount += Number(!retentionReady);
    byTrack[course.id].missingTransferReviewCount += Number(missingTransferReview);
    byTrack[course.id].recallReadyByKind[kind] += Number(recallReady);
    byTrack[course.id].retentionReadyByKind[kind] += Number(retentionReady);
    byTrack[course.id].coreNeedsWorkByKind[kind] += Number(coreNeedsWork);
    byTrack[course.id].missingTransferReviewByKind[kind] += Number(missingTransferReview);
    byTrack[course.id].deepReviewedInstructionalCount += Number(kind === "instructional" && source.reviewed);
    byTrack[course.id].missingPracticeCount += Number(row.practiceTaskIds.length === 0);
  });

  Object.values(byTrack).forEach((track) => {
    track.supplementalCount = recordRows.filter((row) => row.course.id === Object.keys(byTrack).find((id) => byTrack[id] === track)
      && (row.unit?.supplemental === true || row.lesson?.supplemental === true)).length;
  });
  const totalRecords = recordRows.length;
  const recallReadyCount = Object.values(recallReadyByKind).reduce((sum, count) => sum + count, 0);
  const retentionReadyCount = Object.values(readyByKind).reduce((sum, count) => sum + count, 0);
  const needsWorkCount = totalRecords - retentionReadyCount;
  const coreNeedsWorkCount = totalRecords - recallReadyCount;
  const missingTransferReviewCount = Object.values(missingTransferReviewByKind).reduce((sum, count) => sum + count, 0);
  const recordsWithoutQuestionSet = recordRows.filter((row) => !Array.isArray(questionBank) || !row.questions.every((question) => knownQuestionIds.has(question.id))).length;
  const expectedQuestionCount = totalRecords * 3;

  window.POLYGLOT_LESSON_RETENTION = {
    schemaVersion: 1,
    summary: {
      totalRecords,
      registeredTrackCount: registeredCourses.length,
      trackIds: registeredCourses.map((course) => course.id),
      byKind,
      supplementalCount: supplementalFlagCount,
      recallReadyCount,
      retentionReadyCount,
      needsWorkCount,
      coreNeedsWorkCount,
      missingTransferReviewCount,
      recallReadyByKind,
      retentionReadyByKind: readyByKind,
      coreNeedsWorkByKind,
      missingTransferReviewByKind,
      readyByKind,
      needsWorkByKind,
      deepReviewedInstructionalCount,
      recordsWithoutPracticeCount,
      recordsWithoutQuestionSet,
      expectedQuestionCount,
      appendedQuestionCount,
      scheduledSkillCount: totalRecords,
      duplicateLessonIdCount,
      byTrack
    },
    lessonsById
  };
})();
