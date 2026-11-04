/* Normalize the legacy vocabulary and attach searchable, navigable lesson references. */
(() => {
  const courses = Object.values(CODECADEMY_COURSES);
  const normalize = (value) => String(value || "").toLowerCase();
  const normalizeLevel = (value) => {
    const level = normalize(value);
    if (level.includes("professional") || level.includes("capstone")) return "Professional";
    if (level.includes("advanced") || level.includes("expert") || level.includes("mastery")) return "Advanced";
    if (level.includes("intermediate")) return "Intermediate";
    return "Beginner";
  };
  const names = {
    typescript:["typescript","ts"], python:["python","python 3"], sql:["sql","sqlite","database"],
    rust:["rust"], go:["go","golang"], javascript:["javascript","js","node.js"],
    java:["java"], php:["php"], cpp:["c++","cpp"], csharp:["c#","csharp","c sharp"],
    ruby:["ruby"], c:[" c ","language c"], html:["html"], css:["css"], bash:["bash","shell"],
    powershell:["powershell","power shell"], kotlin:["kotlin"], swift:["swift"], dart:["dart"],
    scala:["scala"], r:["language r"," r programming"], matlab:["matlab"], lua:["lua"],
    perl:["perl"], haskell:["haskell"], elixir:["elixir"], fsharp:["f#","fsharp","f sharp"],
    objectivec:["objective-c","objective c","objc"]
  };
  const languageName = (course) => course.name.replace(/^Learn /, "").replace(/: Beginner to Advanced$/, "");
  const flatLessons = (course) => course.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({id:lesson.id, title:lesson.title, topics:lesson.learningTopics || [], terms:lesson.glossaryTerms || []}))
  );
  const legacyLanguages = (usedIn) => {
    const text = " " + normalize(usedIn) + " ";
    return courses.filter((course) => {
      const options = names[course.id] || [normalize(languageName(course))];
      return options.some((name) => text.includes(name));
    }).map((course) => course.id);
  };
  const findLink = (course, phrase) => {
    const words = normalize(phrase).split(/[^a-z0-9+#]+/).filter((word) => word.length > 2);
    const lessons = flatLessons(course);
    let best = null;
    let bestScore = 0;
    lessons.forEach((lesson) => {
      const text = normalize([lesson.title, ...lesson.topics, ...lesson.terms.map((term) => term.term)].join(" "));
      const score = words.reduce((total, word) => total + (text.includes(word) ? 1 : 0), 0);
      if (score > bestScore) { best = lesson; bestScore = score; }
    });
    return best || lessons.find((lesson) => lesson.id.includes("-foundation-programs-are-instructions")) ||
      lessons.find((lesson) => lesson.id.includes("-foundation-"));
  };
  const linksFor = (courseIds, phrase) => courseIds.map((id) => {
    const course = CODECADEMY_COURSES[id];
    if (!course) return null;
    const lesson = findLink(course, phrase);
    return lesson ? {courseId:id, lessonId:lesson.id, courseName:languageName(course), lessonTitle:lesson.title} : null;
  }).filter(Boolean);
  const levels = (entry) => {
    const source = normalize(entry.term + " " + entry.def);
    if (/zero|program|variable|input|output|type/.test(source)) return "Beginner";
    if (/architecture|distributed|linearization|monomorph|internals|invariant|amortized|deadlock|garbage collection/.test(source)) return "Advanced";
    return "Intermediate";
  };
  const metadata = new Map();
  const add = (entry) => {
    const term = String(entry.term || "").trim();
    if (!term) return;
    const languages = Array.from(new Set(entry.languages || []));
    const links = entry.lessonLinks?.length ? entry.lessonLinks : linksFor(languages.length ? languages : courses.map((course) => course.id), term);
    const key = normalize(term) + "|" + (languages.length ? languages.join(",") : "shared");
    const prior = metadata.get(key);
    if (prior) {
      prior.lessonLinks = Array.from(new Map(prior.lessonLinks.concat(links).map((link) => [link.courseId + "|" + link.lessonId, link])).values());
      return;
    }
    metadata.set(key, {
      term, def:String(entry.def || ""), usedIn:String(entry.usedIn || (languages.length ? languages.map((id) => languageName(CODECADEMY_COURSES[id])).join(", ") : "Shared programming foundations")),
      aliases:Array.from(new Set((entry.aliases || []).filter(Boolean))),
      languages, level:normalizeLevel(entry.level || "Intermediate"), distinction:String(entry.distinction || ""),
      lessonLinks:links
    });
  };
  const aliasMap = {
    "Abstract Syntax Tree (AST)":["AST"],"Common Table Expression (CTE)":["CTE","WITH query"],
    "Closure & Lexical Environment":["closure"],"Memory Topography: Stack vs. Heap":["stack","heap"],
    "Garbage Collection: Tri-Color Marking & Generational GC":["GC","garbage collector"],
    "Multi-Version Concurrency Control (MVCC)":["MVCC"],"RAII (Resource Acquisition Is Initialization)":["RAII"],
    "Conditional Types & Distributive Law":["conditional type"],"Discriminated Unions (Tagged Unions / Sum Types)":["tagged union","sum type"]
  };
  const distinctionMap = {
    "Function":"A method is a function associated with a type or object; the word varies by language.",
    "Variable":"A variable name may refer to a value; mutability describes whether the binding or the value can change.",
    "Array":"An array is one sequence structure; list and vector are other collection types with different guarantees.",
    "Compiler":"A compiler translates or analyzes source; an interpreter executes instructions through a runtime. Many toolchains combine both.",
    "SQL":"SQL queries relational data; it is not a general-purpose programming language.",
    "HTML":"HTML is a markup language for document structure, not a general-purpose programming language.",
    "CSS":"CSS is a styling language for presentation, not a general-purpose programming language."
  };

  (UNIVERSAL_GLOSSARY || []).forEach((item) => add({
    ...item, aliases:aliasMap[item.term] || [], languages:legacyLanguages(item.usedIn),
    level:levels(item), distinction:distinctionMap[item.term] || ""
  }));
  const shared = [
    ["Algorithm","A finite sequence of steps that solves a defined problem.","procedure, method","Beginner","An algorithm is the solution idea; a program expresses it in a language.","plan-before-code"],
    ["Argument and parameter","A parameter names a function input in its definition; an argument is the value supplied at a call.","input value","Beginner","The parameter is the slot; the argument is the supplied value.","first-coding-language"],
    ["Array and list","A collection stores multiple values; arrays and lists differ in size, layout, and update guarantees by language.","collection, sequence","Beginner","A sequence is ordered; a set usually focuses on uniqueness.","first-coding-language"],
    ["Compiler and interpreter","A compiler analyzes or translates source; an interpreter executes work through a runtime. Modern toolchains may combine both.","compiler, runtime","Beginner","Compilation and interpretation describe toolchain steps, not necessarily exclusive language categories.","syntax-and-meaning"],
    ["Condition and loop","A condition chooses a path; a loop repeats work while a rule or collection supplies the next step.","branch, iteration","Beginner","A condition makes a decision; a loop controls repetition.","read-code-top-to-bottom"],
    ["Function and method","A function packages reusable behavior; a method is a function associated with an object or type in languages that use that term.","procedure, routine","Beginner","Not every language uses method to mean the same kind of callable.","first-coding-language"],
    ["Mutable and immutable","Mutable state can change after creation; immutable values or bindings cannot be changed in the relevant sense.","modifiable, read-only","Beginner","An immutable binding does not always make the object it points to immutable.","syntax-and-meaning"],
    ["Runtime and compile time","Compile time is when tools analyze or translate source; runtime is when the program executes.","build time, execution time","Intermediate","An error may be found statically or only when a path runs.","first-editor-and-file"],
    ["Test case and assertion","A test case supplies a scenario; an assertion states an expected result or behavior.","check, expectation","Beginner","A passing example does not prove every input is correct.","first-tests-and-boundaries"],
    ["Debugging","Debugging reproduces a problem, gathers evidence, narrows its cause, and verifies a fix.","troubleshooting","Beginner","Debugging finds a cause; testing checks behavior before and after a change.","debug-with-evidence"],
    ["Version control","Version control records changes so a team can review, compare, branch, and restore work.","Git, source control","Intermediate","A commit is a recorded change; a branch is a movable line of work.","learn-without-copying"],
    ["Deployment","Deployment moves a built or configured application into an environment where it can be used.","release, delivery","Advanced","A build artifact is output; deployment installs or activates it.","learn-without-copying"],
    ["Input validation and output encoding","Validation checks that input meets a rule; encoding makes data safe for a particular output context.","sanitization, escaping","Advanced","Validation decides what data is acceptable; encoding protects the context where data is rendered.","syntax-and-meaning"]
  ];
  shared.forEach(([term,def,aliases,level,distinction,lessonSlug]) => add({
    term, def, usedIn:"Shared programming foundations",
    aliases:aliases.split(", "), level, distinction,
    lessonLinks:linksFor(courses.map((course) => course.id), lessonSlug)
  }));
  courses.forEach((course) => {
    course.units.forEach((unit, unitIndex) => unit.lessons.forEach((lesson) => {
      const level = lesson.badge || ["Beginner","Intermediate","Advanced","Professional"][Math.min(unitIndex,3)];
      (lesson.glossaryTerms || []).forEach((term) => add({
        term:term.term, def:term.def, aliases:String(term.aliases || "").split(/[;,]/).map((alias) => alias.trim()).filter(Boolean),
        distinction:term.distinction, languages:[course.id], level,
        lessonLinks:[{courseId:course.id, lessonId:lesson.id, courseName:languageName(course), lessonTitle:lesson.title}]
      }));
    }));
  });
  const catalog = Array.from(metadata.values()).map((entry) => ({
    ...entry, lessonLinks:entry.lessonLinks.map((link) => ({
      ...link, level:levelByIdSafe(link.courseId, link.lessonId)
    }))
  }));
  function levelByIdSafe(courseId, lessonId) {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return "Beginner";
    for (const unit of course.units) for (const lesson of unit.lessons) if (lesson.id === lessonId) {
      const found = String(lesson.badge || "").toLowerCase();
      if (found.includes("professional") || lesson.capstone) return "Professional";
      if (found.includes("advanced") || found.includes("expert") || found.includes("mastery")) return "Advanced";
      if (found.includes("intermediate")) return "Intermediate";
      return "Beginner";
    }
    return "Beginner";
  }
  window.POLYGLOT_GLOSSARY = catalog;
  UNIVERSAL_GLOSSARY.splice(0, UNIVERSAL_GLOSSARY.length, ...catalog);
  courses.forEach((course) => {
    const name = languageName(course);
    if (course.id === "html") course.catalog = {...course.catalog, category:"Markup language", explanation:"HTML is a markup language that describes document structure and meaning."};
    if (course.id === "css") course.catalog = {...course.catalog, category:"Styling language", explanation:"CSS is a styling language that controls document presentation."};
    if (course.id === "sql") course.catalog = {...course.catalog, category:"Query language", explanation:"SQL is a query language for relational data."};
    if (!course.catalog) course.catalog = {};
    if (!course.catalog.category) course.catalog.category = "Programming language";
    course.catalog.displayName = name;
  });
})();
