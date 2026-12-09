(function (root) {
  "use strict";

  function courseRegistry() {
    try {
      if (typeof CODECADEMY_COURSES !== "undefined") return CODECADEMY_COURSES;
    } catch (_error) {
      // The global lexical binding is not initialized in hosts that expose only a window property.
    }
    return root.CODECADEMY_COURSES || {};
  }

  const courses = courseRegistry();
  const challenges = Array.isArray(root.POLYGLOT_CODING_CHALLENGES)
    ? root.POLYGLOT_CODING_CHALLENGES
    : [];
  const atlas = root.POLYGLOT_SKILL_ATLAS;
  if (!atlas || typeof atlas.registerSkillEntries !== "function" || !Array.isArray(atlas.skills)) {
    throw new Error("Load skill-atlas-catalog.js after the course and challenge data, before skill-atlas-walkthrough.js.");
  }

  // Discover runnable courses from the live course metadata and challenge execution modes.
  const runnerCourseIds = new Set(
    challenges
      .filter((challenge) => challenge.executionMode === "runner")
      .map((challenge) => challenge.courseId)
  );
  for (const [courseId, course] of Object.entries(courses)) {
    if (course.catalog && course.catalog.executionMode === "runner") runnerCourseIds.add(courseId);
  }
  const walkthroughCourseIds = Object.keys(courses).filter((courseId) => !runnerCourseIds.has(courseId));
  const skills = atlas.skills;
  const skillById = new Map(skills.map((skill) => [skill.id, skill]));

  const TOOL_NOTES = {
    assembly: "Walkthrough-only. The track covers x86-64 System V AMD64 and AArch64 AAPCS64; each snippet's exact architecture and ABI follow its linked lesson annotation, with GNU assembler syntax where shown. Verify register use, stack alignment, and syscalls against the selected assembler and OS; no assembler was run.",
    verilog: "Walkthrough-only. Examples use SystemVerilog IEEE 1800-2017 syntax; simulation and synthesis are separate tool flows, and the exact simulator, synthesis tool, FPGA/ASIC target, and timing constraints must be selected by the project. No HDL tool was run.",
    vhdl: "Walkthrough-only. Examples use VHDL-2008 with IEEE std_logic_1164 and numeric_std conventions. Simulator, synthesizer, target device, and timing constraints are project-specific; no HDL tool was run.",
    plc: "Walkthrough-only. Examples follow IEC 61131-3 3rd-edition Structured Text / PLCopen conventions; task scheduling, function-block libraries, and dialect details vary by vendor. This is not a PLC compiler or certified safety controller, and standard PLC logic does not replace certified safety hardware. No PLC tool was run.",
    cobol: "Walkthrough-only. Examples target GnuCOBOL with free source format where indicated; compiler dialect, decimal storage, file layout, and runtime behavior must be checked against the pinned compiler version. No COBOL compiler was run.",
    solidity: "Walkthrough-only. Examples target Solidity 0.8.x with a pinned compiler, optimizer configuration, and EVM target. Use a declared Foundry or Hardhat version and local-chain tests; nothing here is deployed, audited, or executed.",
    gdscript: "Walkthrough-only. Examples target GDScript in Godot 4.4+; scene lifecycle and physics behavior must be checked in the exact Godot project version. No Godot project or script was run."
  };

  const KEYWORD_ADDITIONS = {
    "functions-closures": ["subroutine", "procedure", "lambda", "callable", "first-class function", "function block"],
    security: ["reentrancy", "least privilege", "trust boundary", "untrusted", "access control", "authorization", "input validation", "secret handling", "injection"],
    "data-modeling-persistence": ["record layout", "picture clause", "field definition", "entity relationship", "schema constraint"]
  };

  const NOT_APPLICABLE = {
    assembly: {
      "functions-closures": "Assembly supports subroutine calls at the ABI level, but has no language-level first-class closures or lexical capture."
    },
    verilog: {
      "functions-closures": "SystemVerilog functions and tasks describe hardware procedures; the language does not provide ordinary first-class lexical closures."
    },
    vhdl: {
      "functions-closures": "VHDL subprograms are declared in design units or processes; they are not first-class closures with captured lexical environments."
    },
    cobol: {
      "functions-closures": "COBOL paragraphs, sections, and CALL interfaces do not provide first-class functions or lexical closures.",
      security: "The available COBOL examples cover record validation, file status, idempotency, and audit data, but do not provide a direct security-control idiom; host authorization and deployment controls must be handled separately."
    },
    solidity: {
      "functions-closures": "Solidity functions and external function references are not first-class closures and cannot capture a lexical environment."
    },
    gdscript: {
      security: "The linked Godot lesson writes save data but does not demonstrate validation or authorization; persistence alone is not a security control."
    },
    plc: {
      security: "The PLC readiness and interlock examples concern operational safety state, not cybersecurity authentication or authorization; no security equivalence is claimed."
    }
  };

  const COMMENT_PREFIX = {
    html: "<!--",
    css: "/*",
    bash: "#",
    powershell: "#",
    kotlin: "//",
    swift: "//",
    dart: "//",
    scala: "//",
    r: "#",
    matlab: "%",
    lua: "--",
    perl: "#",
    haskell: "--",
    elixir: "#",
    fsharp: "//",
    objectivec: "//",
    laravel: "//",
    plc: "(*",
    zig: "//",
    assembly: "#",
    verilog: "//",
    vhdl: "--",
    ada: "--",
    nim: "#",
    julia: "#",
    fortran: "!",
    clojure: ";;",
    erlang: "%",
    ocaml: "(*",
    groovy: "//",
    vbnet: "'",
    cobol: "*>",
    solidity: "//",
    gdscript: "#",
    graphql: "#",
    nix: "#",
    crystal: "#"
  };

  // These lightweight recognizers keep prose, shell commands, and another language's
  // examples from being mislabeled as the selected track's code.
  const TARGET_SYNTAX = {
    html: /<\/?[a-z][^>]*>/i,
    css: /(?:^|\n)\s*(?:[.#*:[a-z][\w-]*|@media|@supports)[^{]*\{[\s\S]*?:[\s\S]*?\}/i,
    bash: /(?:^|\n)\s*(?:printf|echo|read|if\b|for\b|while\b|function\b|[A-Za-z_][\w-]*=|#\!)/i,
    powershell: /(?:^|\n)\s*(?:function\b|param\s*\(|\$[\w:]+\s*=|Get-[A-Za-z]+|Set-[A-Za-z]+|ForEach-Object\b|try\s*\{)/i,
    kotlin: /(?:^|\n)\s*(?:package\b|import\b|fun\b|val\b|var\b|data class\b|sealed\b|when\b|suspend\b)/i,
    swift: /(?:^|\n)\s*(?:import\b|func\b|let\b|var\b|struct\b|enum\b|actor\b|guard\b|switch\b|Task\b)/i,
    dart: /(?:^|\n)\s*(?:import\b|class\b|void\b|final\b|const\b|var\b|Future\b|Stream\b|List<|if\s*\()/i,
    scala: /(?:^|\n)\s*(?:object\b|class\b|case class\b|enum\b|val\b|var\b|def\b|trait\b|match\b|given\b)/i,
    r: /(?:^|\n)\s*(?:[A-Za-z.][\w.]*\s*<-|function\s*\(|data\.frame\s*\(|if\s*\(|for\s*\(|is\.na\s*\()/i,
    matlab: /(?:^|\n)\s*(?:function\b|if\b|for\b|while\b|[A-Za-z]\w*\s*=\s*(?:zeros|ones|table|readtable)\s*\()/i,
    lua: /(?:^|\n)\s*(?:local\b|function\b|return\b|if\b|for\b|while\b|require\s*\()/i,
    perl: /(?:^|\n)\s*(?:use strict\b|use warnings\b|my\s+[$@%]|sub\b|open\s*\(|if\s*\()/i,
    haskell: /(?:^|\n)\s*(?:module\b|import\b|[A-Za-z_]\w*\s*::|data\b|newtype\b|case\b|do\b|let\b)/i,
    elixir: /(?:^|\n)\s*(?:defmodule\b|defp?\b|case\b|cond\b|Enum\.|%\{|receive\b|use\s+GenServer)/i,
    fsharp: /(?:^|\n)\s*(?:module\b|namespace\b|let\b|type\b|match\b|Result<|Option<|async\s*\{|open\b)/i,
    objectivec: /(?:^|\n)\s*(?:@interface\b|@implementation\b|@property\b|@autoreleasepool\b|NSString\b|NSArray\b|NS[A-Z]\w*)/i,
    laravel: /(?:<\?php|Route::|use Illuminate\\|namespace\s+App\\|class\s+\w+|function\s+\w+|\$\w+\s*=|->)/i,
    plc: /(?:\bPROGRAM\b|\bFUNCTION_BLOCK\b|\bVAR_INPUT\b|\bVAR_OUTPUT\b|\bEND_VAR\b|:=|\bTON\s*\(|\bR_TRIG\s*\(|\bCASE\b)/i,
    zig: /(?:^|\n)\s*(?:const\b|var\b|pub\s+fn\b|fn\b|try\b|defer\b|errdefer\b|comptime\b|allocator\.)/i,
    assembly: /(?:^|\n)\s*#\s*(?:x86-64|AArch64)\b[\s\S]*(?:\b(?:mov|add|sub|cmp|test|ldr|str|bl|ret)[bwlx]?\b)/i,
    verilog: /(?:\bmodule\b|\bendmodule\b|\blogic\b|\balways_comb\b|\balways_ff\b|\bassign\b|\btypedef\s+enum\b)/i,
    vhdl: /(?:\blibrary\s+ieee\b|\bentity\b|\barchitecture\b|\bprocess\b|\bstd_logic\b|\bnumeric_std\b|\brising_edge\b)/i,
    ada: /(?:^|\n)\s*(?:with\b|procedure\b|function\b|package\b|subtype\b|pragma\b|begin\b|end\s+\w+)/i,
    nim: /(?:^|\n)\s*(?:import\b|proc\b|func\b|let\b|var\b|type\b|defer\b|seq\[|when\s+isMainModule)/i,
    julia: /(?:^|\n)\s*(?:function\b|struct\b|mutable\s+struct\b|using\b|import\b|let\b|where\b|missing\b)/i,
    fortran: /(?:\bprogram\b|\bimplicit\s+none\b|\bsubroutine\b|\bfunction\b|\bintent\s*\(|\bdo\s+\w+\s*=|\bmodule\b)/i,
    clojure: /(?:\(\s*(?:defn?|let|fn|ns|->|map|filter)\b|\[\s*[^\]]+\]|\{\s*:[\w-]+)/i,
    erlang: /(?:^-module\b|^-export\b|^-record\b|\breceive\b|\bcase\b|\bwhen\b|\bfuns?\b)/im,
    ocaml: /(?:^|\n)\s*(?:let\b|type\b|module\b|match\b|Some\b|None\b|Ok\b|Error\b|fun\b)/i,
    groovy: /(?:^|\n)\s*(?:package\b|import\b|class\b|def\b|@CompileStatic\b|assert\b|try\s*\{|return\b)/i,
    vbnet: /(?:^|\n)\s*(?:Option Strict\b|Option Explicit\b|Imports\b|Dim\b|Public Function\b|Private Sub\b|Select Case\b|If\b)/i,
    cobol: /(?:\bidentification\s+division\b|\bdata\s+division\b|\bworking-storage\s+section\b|\bpic\s+[\w()v+-]+\b|\bperform\b|\bmove\b|\badd\b|\bevaluate\b)/i,
    solidity: /(?:\bpragma\s+solidity\b|\bcontract\b|\bfunction\b|\buint\d*\b|\baddress\b|\bmapping\s*\(|\bmodifier\b|\bevent\b)/i,
    gdscript: /(?:^|\n)\s*(?:extends\b|class_name\b|func\b|var\b|const\b|@onready\b|signal\b|await\b|@export\b)/i,
    graphql: /(?:^|\n)\s*(?:type\b|query\b|mutation\b|input\b|interface\b|union\b|enum\b|fragment\b|scalar\b|schema\b)/i,
    nix: /(?:^|\n)\s*(?:let\b|in\b|\{\s*(?:pkgs|lib|config|description|secretFile)|builtins\.|pkgs\.[\w-]+|derivation\s*\{)/i,
    crystal: /(?:^|\n)\s*(?:require\b|module\b|class\b|struct\b|def\b|lib\b|enum\b|spawn\b|select\b)/i
  };

  function lineCount(code) {
    return String(code).split(/\r\n|\r|\n/).length;
  }

  function decodeEntities(text) {
    return String(text)
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, "\"")
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&");
  }

  function flattenLessons(course) {
    if (!course || !Array.isArray(course.units)) return [];
    return course.units.flatMap((unit) => Array.isArray(unit.lessons) ? unit.lessons : []);
  }

  function searchableText(lesson) {
    return [
      lesson.title,
      lesson.learningTopics,
      lesson.glossaryTerms,
      lesson.practiceTask,
      lesson.narrative
    ].flat().filter(Boolean).join(" ").replace(/<[^>]*>/g, " ").toLowerCase();
  }

  function scoreLesson(lesson, skill) {
    const title = String(lesson.title || "").toLowerCase();
    const body = searchableText(lesson);
    let score = 0;
    const keywords = [...(skill.keywords || []), ...(KEYWORD_ADDITIONS[skill.id] || [])];
    for (const keyword of keywords) {
      const term = String(keyword).toLowerCase().trim();
      if (!term) continue;
      if (title.includes(term)) score += 12;
      else if (body.includes(term)) score += 1;
    }
    const skillWords = String(skill.title || "").toLowerCase().split(/\W+/).filter((word) => word.length > 4);
    for (const word of skillWords) {
      if (title.includes(word)) score += 2;
      else if (body.includes(word)) score += 1;
    }
    return score;
  }

  function codeSupportsSkill(courseId, skill, code, lesson) {
    if (skill.id !== "security") return true;
    const executableLines = String(code).split(/\r\n|\r|\n/).filter((line) =>
      !/^\s*(?:\/\/|#|--|%|;|\*>|<!--|\/\*|\(\*)/.test(line)
    );
    const securityCode = /(?:reentrancy|untrusted|authorization|authorize|permission|validate|validation|sanitize|escape|revert|secret|prepared statement|deny|allowlist|input validation|bounds check|onlyowner|role check|injection|nonreentrant|external call|isallowed|haspermission)/i;
    const title = String(lesson && lesson.title || "");
    const securityTitle = /(?:security|injection|authorization|least privilege|secret|untrusted|validate paths|trust boundary|safely display)/i;
    if (isAdaptedTrack(courses[courseId]) && securityTitle.test(title)) return true;
    return securityCode.test(executableLines.join("\n")) || securityTitle.test(title);
  }

  function codeBlocks(courseId, lesson) {
    const narrative = String(lesson.narrative || "");
    const matches = narrative.matchAll(/<pre[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi);
    const recognizer = TARGET_SYNTAX[courseId];
    const result = [];
    for (const match of matches) {
      const code = decodeEntities(match[1].replace(/<[^>]*>/g, "")).trim();
      if (code && lineCount(code) <= 12 && recognizer && recognizer.test(code)) result.push(code);
    }
    return result;
  }

  function findLessonAndSnippet(course, skill) {
    const escapedId = course.id.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
    const stageLessonPattern = new RegExp("^" + escapedId + "-(?:beginner|intermediate|advanced|professional)-");
    const lessons = flattenLessons(course).filter((lesson) => stageLessonPattern.test(String(lesson.id || "")));
    const ranked = lessons
      .map((lesson, order) => ({ lesson: lesson, score: scoreLesson(lesson, skill), order: order }))
      .sort((left, right) => right.score - left.score || left.order - right.order);
    const meaningful = ranked.find((item) => item.score > 0);
    const coded = ranked.find((item) =>
      item.score > 0 &&
      codeBlocks(course.id, item.lesson).some((code) => codeSupportsSkill(course.id, skill, code, item.lesson))
    );
    const chosen = coded || meaningful;
    if (!chosen) return { lesson: null, score: 0, code: "" };
    const narrativeCode = codeBlocks(course.id, chosen.lesson).find((code) => codeSupportsSkill(course.id, skill, code, chosen.lesson));
    const starter = String(chosen.lesson.starterCode || "").trim();
    const recognizer = TARGET_SYNTAX[course.id];
    const starterCode = starter && lineCount(starter) <= 12 && !/\bTODO\b/i.test(starter) && recognizer && recognizer.test(starter) ? starter : "";
    const code = narrativeCode || starterCode;
    return { lesson: chosen.lesson, score: chosen.score, code: code };
  }

  function isAdaptedTrack(course) {
    const category = String(course.catalog && course.catalog.category || "").toLowerCase();
    return /markup|styling|query|schema|framework|industrial control|build.*configuration/.test(category);
  }

  function adaptedMeaning(course, skill, lesson) {
    const category = String(course.catalog && course.catalog.category || "").toLowerCase();
    const context = lesson ? "The linked lesson expresses this idea through " + lesson.title + "." : "No direct runtime equivalent is asserted.";
    if (/markup/.test(category)) {
      return "HTML defines document structure and semantics; this entry maps " + skill.title + " only to the document feature shown. HTML does not implement general-purpose execution, ownership, or application control flow. " + context;
    }
    if (/styling/.test(category)) {
      return "CSS describes presentation, cascade, and layout behavior; this entry maps " + skill.title + " only to a rendering or styling constraint. CSS is not a general-purpose runtime and does not provide the equivalent program behavior. " + context;
    }
    if (/query|schema/.test(category)) {
      return course.name + " describes typed queries or data shape rather than ordinary imperative execution. " + skill.title + " is mapped only to the schema/query behavior shown; resolver, storage, and runtime guarantees belong to the host service. " + context;
    }
    if (/build.*configuration/.test(category)) {
      return course.name + " is a declarative build/configuration language. " + skill.title + " is mapped to expression evaluation, derivations, or configuration boundaries where the lesson supports it, not to a general-purpose application runtime. " + context;
    }
    if (/framework/.test(category)) {
      return course.name + " is a PHP framework, not a separate programming language. This entry shows how PHP's " + skill.title + " appears at a Laravel 11 framework boundary; it does not imply the framework changes PHP runtime semantics. " + context;
    }
    if (/industrial control/.test(category)) {
      return "PLC Structured Text executes within cyclic controller tasks and process-image rules. " + skill.title + " is mapped to that scan-cycle model, not to ordinary desktop/server execution; the example is not safety certification. " + context;
    }
    return course.name + " has a specialized execution model. " + skill.title + " is mapped only to the behavior visible in the linked lesson, not treated as interchangeable with a general-purpose runtime. " + context;
  }

  function fallbackComment(courseId, skillTitle) {
    const prefix = COMMENT_PREFIX[courseId] || "//";
    const suffix = prefix === "<!--" ? " -->" : prefix === "/*" ? " */" : prefix === "(*" ? " *)" : "";
    if (suffix) return prefix + " No direct lesson-backed idiom for " + skillTitle + "." + suffix;
    return prefix + " No direct lesson-backed idiom for " + skillTitle + ".";
  }

  function versionNote(courseId, course) {
    const catalog = course.catalog || {};
    const supplied = String(catalog.setupGuide || "Use the official documentation for the installed compiler, interpreter, framework, or toolchain.");
    const special = TOOL_NOTES[courseId];
    if (special) return special + " " + supplied + " Atlas verification is pending; no snippet was executed.";
    return "Walkthrough-only. " + supplied + " Atlas verification is pending; no snippet was executed.";
  }

  function relatedChallenges(courseId, lessonIds) {
    if (!lessonIds.length) return [];
    return challenges
      .filter((challenge) =>
        challenge.courseId === courseId &&
        Array.isArray(challenge.relatedLessonIds) &&
        challenge.relatedLessonIds.some((lessonId) => lessonIds.includes(lessonId))
      )
      .map((challenge) => challenge.id);
  }

  function buildEntries() {
    const result = [];
    for (const courseId of walkthroughCourseIds) {
      const course = courses[courseId];
      const categoryIsAdapted = isAdaptedTrack(course);
      const courseVersion = versionNote(courseId, course);
      for (const skill of skills) {
        const selected = findLessonAndSnippet(course, skill);
        const forcedReason = (NOT_APPLICABLE[courseId] || {})[skill.id];
        const lessonIds = !forcedReason && selected.lesson && selected.score > 0 && selected.code ? [selected.lesson.id] : [];
        const adapted = categoryIsAdapted && lessonIds.length > 0;
        const applicable = !forcedReason && lessonIds.length > 0 && selected.code
          ? (adapted ? "adapted" : "native")
          : "not-applicable";
        const reason = forcedReason || ("The registered " + course.name + " lessons do not provide a short, target-language example for " + skill.title + "; no equivalent is being invented.");
        const code = applicable === "not-applicable" ? fallbackComment(courseId, skill.title) : selected.code;
        const meaning = adapted ? adaptedMeaning(course, skill, selected.lesson) : "";
        const linkedLesson = applicable !== "not-applicable" ? selected.lesson : null;
        const linkedTopic = linkedLesson
          ? (Array.isArray(linkedLesson.learningTopics) && linkedLesson.learningTopics[0]) || linkedLesson.title
          : skill.summary;
        result.push({
          id: courseId + ":" + skill.id,
          skillId: skill.id,
          courseId: courseId,
          applicability: applicable,
          ...(adapted ? { adaptedMeaning: meaning } : {}),
          ...(applicable === "not-applicable" ? { notApplicableReason: reason } : {}),
          idiom: {
            code: code,
            caption: linkedLesson
              ? linkedLesson.title + " — " + course.name + " (walkthrough example)."
              : "No direct " + course.name + " idiom is claimed for this skill."
          },
          whyItWorks: linkedTopic + (adapted ? " This is a language-specific connection, not an equivalent runtime feature." : " Use the linked lesson to trace the construct and its stated boundaries."),
          pitfall: adapted
            ? "Do not treat this adaptation as an interchangeable implementation of " + skill.title + ". " + meaning
            : "Do not assume syntax alone supplies a runtime guarantee. Check the version note, edge cases, and execution model described by the lesson.",
          versionNote: courseVersion,
          lessonIds: lessonIds,
          challengeIds: relatedChallenges(courseId, lessonIds),
          verification: "pending"
        });
      }
    }
    return result;
  }

  const entries = buildEntries();
  atlas.registerSkillEntries(entries);
})(typeof window !== "undefined" ? window : globalThis);
