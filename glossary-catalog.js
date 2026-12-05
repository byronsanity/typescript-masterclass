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
    java:["java"], php:["php"], laravel:["laravel","laravel 11"], cpp:["c++","cpp"], csharp:["c#","csharp","c sharp"],
    ruby:["ruby"], c:[" c ","language c"], html:["html"], css:["css"], bash:["bash","shell"],
    powershell:["powershell","power shell"], kotlin:["kotlin"], swift:["swift"], dart:["dart"],
    scala:["scala"], r:["language r"," r programming"], matlab:["matlab"], lua:["lua"],
    perl:["perl"], haskell:["haskell"], elixir:["elixir"], fsharp:["f#","fsharp","f sharp"],
    objectivec:["objective-c","objective c","objc"],
    plc:["plc","iec 61131-3","structured text","ladder logic"]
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
  const laravelTerms = [
    ["Laravel framework","A PHP web framework that organizes routing, middleware, validation, persistence, queues, and testing around an application lifecycle.","Laravel 11","Beginner","A framework supplies reusable application structure and services; PHP remains the language in which Laravel code is written.","HTTP request lifecycle"],
    ["Artisan CLI","Laravel's command-line interface for inspecting routes, generating code, running migrations, and invoking application tasks.","php artisan, Artisan command","Beginner","Artisan is a project command that boots Laravel; php itself is the language runtime.","HTTP request lifecycle"],
    ["Environment configuration","Per-environment settings are supplied outside code, commonly through .env locally and managed secrets in deployed environments.",".env, config","Intermediate","Read config values in application code; keep direct env() access inside config files for configuration caching.","HTTP request lifecycle"],
    ["Implicit route model binding","Laravel resolves a route parameter to a typed Eloquent model using route/model conventions.","route binding, model binding","Intermediate","A route name identifies a URL pattern; model binding resolves a parameter value to a record.","route model binding"],
    ["Named route","A stable route identifier used to generate a URL without hard-coding its path.","route name","Beginner","A route name is the identifier; the generated URL is the result for supplied parameters.","route model binding"],
    ["Blade","Laravel's server-rendered template engine for layouts, sections, components, slots, and output directives.","Blade template","Beginner","Blade directives organize rendering; they do not authorize access or make every output context safe.","Blade escaping"],
    ["Blade escaping","Double-curly Blade output escapes HTML-sensitive data for a text/attribute context; raw output bypasses that escaping.","HTML escaping, escaped output","Intermediate","Escaping is context-specific; HTML text escaping does not automatically make data safe inside JavaScript or a URL.","Blade escaping"],
    ["Cross-site scripting (XSS)","A vulnerability where untrusted data is interpreted as executable script in another user's browser.","XSS, script injection","Advanced","Input validation and HTML escaping address different boundaries; never render untrusted data as raw HTML.","Blade escaping"],
    ["Database migration","A versioned schema operation with an up change and a rollback path, usually expressed with Laravel's Schema Builder.","schema migration","Intermediate","A migration changes schema; a seeder inserts records.","database migration"],
    ["Foreign key and cascade","A relational constraint that requires a reference to a valid parent; cascade rules define how parent deletion affects children.","referential integrity","Intermediate","The database enforces referential rules even when writes come from another code path.","database migration"],
    ["Eloquent ORM","Laravel's object-relational mapper for model conventions, queries, persistence, relationships, and casts.","Eloquent, Active Record","Intermediate","An Eloquent model represents persistence; a Resource defines an API representation.","mass assignment"],
    ["Mass assignment","Setting model attributes from an array through fill/create, governed by fillable or guarded configuration.","fillable, guarded","Advanced","Mass-assignment protection does not validate input or authorize the operation.","mass assignment"],
    ["Eloquent relationship","A model method describing one-to-one, one-to-many, inverse, or many-to-many related records.","hasOne, hasMany, belongsTo, belongsToMany","Intermediate","A relationship method returns a query-capable relation; property access may lazy-load its result.","N+1 query"],
    ["Eager loading","Loading relations as part of a query plan, often with with(), to avoid repeated lazy-load queries.","with(), preload","Intermediate","Eager loading reduces query count but does not automatically load every nested relation.","N+1 query"],
    ["N+1 query problem","One query loads a collection and an additional query is issued for each item when a relation is lazy-loaded in a loop.","N+1, lazy-loading performance","Advanced","The query count grows with result size; measure and eager-load the relations the view actually needs.","N+1 query"],
    ["Model factory and seeder","A factory defines model attributes and relations for repeatable fixtures; a seeder coordinates intentional test, development, or reference data.","factory, seeder","Intermediate","Factories describe how records are built; seeders decide which records to insert and when.","model factory"],
    ["Form Request","A request class containing validation rules and request-level authorization, evaluated before its controller action.","custom request validation","Intermediate","Form Requests are useful for input contracts; Policies normally express authorization against a model.","Form Request"],
    ["Middleware and guard","Middleware wraps request processing; a guard defines how the current request's user is authenticated.","auth middleware, auth guard","Intermediate","Authentication identifies a principal; authorization decides what that principal can do.","middleware"],
    ["Cross-origin resource sharing (CORS)","A browser protocol that controls whether scripts from another origin may read a server response.","CORS, preflight","Advanced","CORS is not authentication, authorization, or a substitute for CSRF protection.","middleware"],
    ["Authorization Gate and Policy","A Gate is a named authorization rule; a Policy groups decisions for actions on a model.","Gate, Policy, permission check","Advanced","A hidden control is not access control; enforce the decision on the server-side action.","authorization policy"],
    ["Laravel Sanctum","Laravel's first-party SPA cookie authentication and personal access token package for API clients.","Sanctum, personal access token","Advanced","A first-party SPA commonly uses the cookie/session flow; personal access tokens suit other clients and require secure storage.","Sanctum personal access token"],
    ["Service container and dependency injection","The container resolves class dependencies and binds interfaces to implementations; constructor injection makes required collaborators explicit.","IoC container, DI","Professional","A container binding selects an implementation; dependency injection supplies it to a consumer.","service container"],
    ["Service provider","A Laravel bootstrap class used to register container bindings and initialize application services.","provider","Professional","Use register() for bindings and boot() for setup that needs the application services.","service container"],
    ["Domain event and queued listener","An event states that something happened; a listener reacts, and ShouldQueue can move that work to a worker.","event, queued listener, job","Professional","A queue can retry work; event handlers should tolerate duplicate attempts and use after-commit behavior when needed.","queued listener"],
    ["Idempotency","A property where repeating the same operation does not produce additional unintended effects.","deduplication, retry safety","Professional","Idempotency is needed because a worker may retry after the external effect succeeded but before it recorded success.","queued listener"],
    ["JSON Resource","A Laravel resource transforms a model or collection into an intentional public JSON shape.","API Resource, JsonResource","Advanced","A Resource controls fields and nesting; authentication and Policies control who may access the data.","API Resource"],
    ["Database transaction","A database unit of work that commits all its writes together or rolls them all back when it fails.","atomic transaction","Advanced","A database transaction does not automatically roll back a message sent to an external service.","database transaction"],
    ["Cache invalidation","The rule for expiring, replacing, or removing derived cached data after its source changes.","cache freshness, TTL","Professional","A cache is derived state; keys should include tenant and query inputs that change the result.","database transaction"],
    ["Feature test and TDD","A feature test checks application behavior across framework layers; test-driven development writes a failing behavior check before implementation.","integration test, red-green-refactor","Intermediate","A test double isolates external effects; a feature test still exercises routing and middleware.","feature test"],
    ["Rate limiting","A policy that bounds request attempts over time, usually keyed to a user, token, IP, or configured identity.","throttling, throttle","Advanced","A limiter key must not trust a client-controlled identity value without validation.","middleware"]
  ];
  laravelTerms.forEach(([term,def,aliases,level,distinction,lessonQuery]) => add({
    term, def, usedIn:"Laravel: Modern PHP Web Engineering", aliases:aliases.split(", "),
    languages:["laravel"], level, distinction, lessonLinks:linksFor(["laravel"], lessonQuery)
  }));
  const professionalTerms = {
    html:[
      ["html-advanced-1","Accessible name","The text or semantic label assistive technology uses to identify a control.","accessible label","Advanced","An accessible name identifies a control; visible text and aria-label are possible sources, but redundant or conflicting labels can confuse."],
      ["html-advanced-2","Contextual output encoding","Escaping data for the exact place it is inserted, such as HTML text, an attribute, a URL, or JavaScript.","context-aware escaping","Advanced","Validation decides whether input is acceptable; encoding makes accepted data safe for a particular output context."],
      ["html-professional-2","Data minimization","Collect and retain only the personal information required for a clear purpose.","privacy minimization","Professional","Minimization reduces exposure; it does not replace access controls, retention rules, or secure transport."],
      ["html-professional-3","Smoke test","A short release check that the published page, key route, and essential resource work.","release check","Professional","A smoke test detects obvious deployment failures; it does not prove accessibility, complete behavior, or security." ]
    ],
    css:[
      ["css-advanced-1","Design token","A named style value reused across components, often through a CSS custom property.","style token","Advanced","A token centralizes a decision; it does not guarantee that every use has sufficient contrast."],
      ["css-advanced-2","Reduced-motion preference","A user or system setting that asks interfaces to reduce nonessential motion.","prefers-reduced-motion","Advanced","Removing animation should preserve status and interaction feedback through another visible state."],
      ["css-professional-2","Cascade layer","A named group in the CSS cascade that establishes rule priority before selector specificity is compared.","@layer","Professional","Layers organize precedence; specificity still resolves competing rules within the relevant priority group."],
      ["css-advanced-3","Layout shift","Unexpected movement of visible content as a page loads or updates.","cumulative layout shift","Advanced","Reserving media space reduces movement; it does not guarantee the whole page has stable layout." ]
    ],
    bash:[
      ["bash-advanced-1","Exit trap","A Bash trap that runs cleanup commands when a shell exits.","EXIT trap","Advanced","A trap handles shell exit; it must quote and validate resource paths and cannot guarantee cleanup after every abrupt termination."],
      ["bash-advanced-2","Option injection","A risk where data beginning with a dash is interpreted by a command as an option.","option confusion","Advanced","The -- delimiter ends option parsing for supporting commands; it does not make arbitrary paths trustworthy."],
      ["bash-advanced-3","ShellCheck","A static analyzer that flags many shell quoting, portability, and correctness hazards.","shell linter","Advanced","Linting finds suspicious patterns; syntax checks and behavior tests still need to cover runtime outcomes."],
      ["bash-professional-1","Backup verification","Checks that an archive can be read and matches the intended recovery contract before relying on it.","restore validation","Professional","A successful archive listing is useful but does not prove a full restore is correct; rehearse recovery separately." ]
    ],
    powershell:[
      ["powershell-advanced-1","Object pipeline","A PowerShell pipeline that passes .NET objects between commands instead of only passing text.","pipeline object","Advanced","Formatting cmdlets turn objects into display-oriented output; keep objects intact until the final presentation step."],
      ["powershell-advanced-2","Canonical path","A normalized filesystem path used to compare the resolved target against an allowed root.","resolved path","Advanced","A prefix comparison must account for path separators, case rules, and filesystem links; string prefixes alone can be misleading."],
      ["powershell-advanced-3","Pester test double","A fake or mock dependency used by Pester tests to control inputs and observe interactions.","mock dependency","Advanced","A test double isolates a unit; integration tests are still needed for actual filesystem and platform behavior."],
      ["powershell-professional-3","Module manifest","A PowerShell metadata file describing module version, exported commands, and related package information.","PSD1 manifest","Professional","A manifest declares module metadata; it does not replace release signing, compatibility checks, or dependency review." ]
    ],
    kotlin:[
      ["kotlin-advanced-1","Coroutine suspension","A coroutine pauses without blocking its current thread and can later resume with its saved execution state.","suspend point","Advanced","Suspension frees a thread while waiting; a blocking call still occupies a thread."],
      ["kotlin-advanced-2","Structured concurrency","A parent-child coroutine lifetime model where parents wait for and coordinate cancellation of their children.","coroutine scope","Advanced","A dispatcher chooses execution context; a scope owns lifetime. These are related but distinct responsibilities."],
      ["kotlin-advanced-3","Platform type","A Java type whose nullability is not fully known to Kotlin's type checker at the interop boundary.","Java interop type","Advanced","A Kotlin nullable type is explicit; platform types may accept or return null unexpectedly."],
      ["kotlin-professional-2","Tail latency","The slow end of a request-time distribution, often summarized with a percentile such as p95 or p99.","p95 latency","Professional","Average latency can hide slow outliers; tail percentiles show a different part of the distribution." ]
    ],
    swift:[
      ["swift-advanced-1","Cooperative cancellation","A cancellation signal that asynchronous work must observe and propagate at appropriate suspension points.","Task cancellation","Advanced","Cancellation requests do not forcibly stop arbitrary synchronous work; code must respond to cancellation."],
      ["swift-advanced-2","Actor isolation","Swift's rule that access to an actor's mutable state is serialized through that actor.","actor-isolated state","Advanced","Actor isolation protects one actor's state; it does not make a sequence spanning awaits atomic."],
      ["swift-advanced-3","ARC retain cycle","A strong-reference cycle that prevents Automatic Reference Counting from releasing the involved objects.","reference cycle","Advanced","ARC releases unreachable acyclic ownership graphs; weak or unowned references express different lifetime contracts."],
      ["swift-professional-1","Sendable","A type-level concurrency contract indicating a value can safely cross concurrency domains.","@Sendable","Professional","Sendable communicates safe sharing; unchecked conformance disables compiler checking and transfers proof to the author." ]
    ],
    dart:[
      ["dart-advanced-1","Immutable widget configuration","A widget description that can be recreated freely because its fields do not change after construction.","const widget","Advanced","An immutable widget config is not the same as immutable application state or a rendered element."],
      ["dart-advanced-2","Isolate","A Dart execution unit with its own memory and event loop that communicates by messages.","worker isolate","Advanced","A Future represents eventual completion; an isolate is a separate execution and memory context."],
      ["dart-advanced-3","Fake dependency","A controlled implementation of an interface used to make tests deterministic.","test fake","Advanced","A fake isolates a consumer; it cannot prove the real adapter's network or storage behavior."],
      ["dart-professional-2","Frame budget","The time available to produce a frame before a display refresh deadline is missed.","frame time","Professional","A low average operation time may still cause dropped frames when work blocks the UI isolate." ]
    ],
    scala:[
      ["scala-advanced-1","Effect boundary","A module edge where the program performs input/output, state change, or another externally visible effect.","side-effect boundary","Advanced","A pure transformation can be reasoned about from inputs and outputs; an effectful operation interacts with the outside world."],
      ["scala-advanced-2","ExecutionContext","The scheduler on which Scala Future callbacks are executed.","EC","Advanced","A Future describes an asynchronous result; its ExecutionContext schedules callbacks and can be starved by blocking work."],
      ["scala-advanced-3","Type erasure","A JVM compilation behavior where generic type details are mostly removed at runtime.","erased generics","Advanced","Static generic checks help at compile time; runtime casts may not recover the original type argument."],
      ["scala-professional-2","Property-based test","A test that checks a general invariant across many generated inputs rather than one hand-picked example.","generative test","Professional","Generated cases broaden input coverage; a failing counterexample still needs to be understood and retained." ]
    ],
    r:[
      ["r-advanced-1","Model diagnostic","A check that evaluates whether a fitted model's assumptions and residual behavior are plausible.","residual diagnostic","Advanced","A model fitting without an error does not establish that its assumptions fit the data."],
      ["r-advanced-2","Reproducible analysis","An analysis whose inputs, code, dependencies, and relevant random state can be reconstructed.","reproducible workflow","Advanced","Setting a random seed helps repeat random draws; it does not pin data, packages, or the analysis environment."],
      ["r-advanced-3","testthat expectation","A testthat assertion that checks a result or property and reports a useful failure when it is false.","expectation","Advanced","One passing expectation covers its case; it does not prove every possible input is handled."],
      ["r-professional-3","renv lockfile","A file recording the R package versions used by a project environment.","renv.lock","Professional","A lockfile helps restore package versions; it does not capture external data, system libraries, or every environment detail." ]
    ],
    matlab:[
      ["matlab-advanced-1","Vectorization","Applying array operations to many values at once instead of writing scalar iteration for each value.","array operation","Advanced","Vectorization can use optimized kernels but may allocate large temporary arrays."],
      ["matlab-advanced-2","Relative residual","A scaled measure of how closely a computed solution satisfies the original system of equations.","residual norm","Advanced","A small residual checks the equation fit; an ill-conditioned problem can still have a large solution error."],
      ["matlab-professional-2","Condition number","A measure of how strongly small input changes can affect a problem's solution.","conditioning","Professional","Conditioning describes sensitivity of the problem; algorithm stability describes how accurately a method computes it."],
      ["matlab-advanced-3","Function-based test","A MATLAB test function that uses the testing framework to verify expected behavior.","functiontests","Advanced","A unit test checks a selected input and assertion; it does not guarantee numerical validity for all scales." ]
    ],
    lua:[
      ["lua-advanced-1","Host API boundary","The narrow set of host operations that an embedded script is allowed to call.","embedding interface","Advanced","A small API reduces exposure; it is not sufficient if globals, metatables, or native functions leak capabilities."],
      ["lua-advanced-2","Capability-based sandbox","A restricted script environment that receives only the specific values and operations it needs.","restricted _ENV","Advanced","Removing globals reduces authority; process isolation and resource limits may still be needed for hostile code."],
      ["lua-professional-1","Plugin contract","A versioned set of inputs, outputs, capabilities, limits, and error behavior promised by a plugin host.","extension API","Professional","A documented API describes expectations; validation and quotas enforce them at runtime."],
      ["lua-advanced-3","Test harness","A controlled setup that runs code with predictable dependencies and checks its results.","test fixture","Advanced","A harness reproduces selected cases; real host integration can still behave differently." ]
    ],
    perl:[
      ["perl-advanced-1","Lexical filehandle","A filehandle stored in a lexical variable, opened with an explicit mode and checked for errors.","three-argument open","Advanced","A lexical handle limits scope; streaming still requires checking read and close failures."],
      ["perl-advanced-2","Test::More assertion","A Test::More check comparing actual behavior with an expected result.","test assertion","Advanced","An assertion verifies one claim; a test plan should cover errors and boundary inputs too."],
      ["perl-advanced-3","Regex backtracking","A regular-expression matching process that may retry alternatives and consume far more time on certain inputs.","catastrophic backtracking","Advanced","A regex that is fast on typical strings can be very slow on adversarial near-matches."],
      ["perl-professional-1","Streaming parser","A parser that processes a bounded portion of input at a time instead of loading the full input into memory.","incremental parsing","Professional","Streaming limits memory growth; it still needs record-size limits and correct handling of partial input." ]
    ],
    haskell:[
      ["haskell-advanced-1","IO action","A value describing input/output work that the runtime executes when it is sequenced from main.","IO computation","Advanced","Constructing an IO action is not the same as performing the effect immediately."],
      ["haskell-advanced-2","Typeclass constraint","A signature condition requiring a type to provide specified operations or laws.","class constraint","Advanced","A typeclass dictionary supplies operations; a constraint does not make every instance obey its intended laws."],
      ["haskell-professional-1","Either error composition","Combining computations that return Either so a failure is propagated or handled explicitly.","monadic error handling","Professional","Either short-circuits at the first Left by default; accumulating multiple independent errors needs a different validation pattern."],
      ["haskell-professional-2","Space leak","Unexpected memory retention, often caused by lazy unevaluated thunks accumulating during a computation.","thunk buildup","Professional","Laziness delays work; strictness or a strict fold can avoid retention but may change evaluation cost." ]
    ],
    elixir:[
      ["elixir-advanced-1","BEAM process mailbox","A queue of messages awaiting delivery to one lightweight Erlang VM process.","message queue","Advanced","Messages isolate sender state; an unbounded mailbox can grow until memory pressure harms the node."],
      ["elixir-advanced-2","Supervision strategy","A rule such as one_for_one that defines which child processes restart after a child failure.","restart strategy","Advanced","A supervisor restarts processes; it does not restore their volatile state or guarantee an external side effect was undone."],
      ["elixir-advanced-3","Backpressure","A mechanism that limits or slows producers when downstream work cannot keep up.","load shedding","Advanced","Concurrency limits cap active work; queue or mailbox size still needs a bound or overload policy."],
      ["elixir-professional-2","Telemetry event","A structured measurement or event emitted by an application for handlers to observe.","instrumentation event","Professional","Telemetry records selected signals; avoid high-cardinality or sensitive values in event metadata." ]
    ],
    fsharp:[
      ["fsharp-advanced-1","Task computation expression","F# syntax that composes asynchronous .NET Task operations using let! and return.","task CE","Advanced","The expression awaits task completion without requiring a dedicated thread for the wait; blocking code can still occupy a thread."],
      ["fsharp-advanced-2","Adapter boundary","A small component that translates one system's types or failures into the application's domain contract.","anti-corruption layer","Advanced","An adapter isolates external conventions; it should preserve meaningful errors rather than erase them."],
      ["fsharp-professional-1","Result type","A discriminated union representing either a successful value or an expected error.","Result<'T,'Error>","Professional","Result models expected failure as data; exceptions still represent exceptional failures and cancellation needs separate handling."],
      ["fsharp-professional-2","Tail latency","The slow end of observed request or task duration, often summarized by percentiles.","p95 latency","Professional","Mean duration can hide a slow tail; percentile and load context explain different operational behavior." ]
    ],
    objectivec:[
      ["objectivec-advanced-1","Dynamic dispatch","Runtime method selection based on an Objective-C receiver and selector.","message dispatch","Advanced","Dynamic dispatch provides runtime flexibility; a protocol or static declaration still improves compile-time contracts."],
      ["objectivec-advanced-2","Serial dispatch queue","A Grand Central Dispatch queue that runs its submitted work items one at a time in order.","GCD serial queue","Advanced","A queue serializes its own work only; synchronous re-entry can deadlock and other queues may access the same state."],
      ["objectivec-professional-1","Nullability contract","Header annotations stating whether Objective-C pointers may be nil, including for Swift importers.","nullable API","Professional","Annotations guide callers and compilers; external input and runtime behavior still need validation."],
      ["objectivec-professional-2","Weak reference","A non-owning reference that becomes nil when its Objective-C object is deallocated.","__weak","Professional","Weak references can break retain cycles; they must not be used when the referent must outlive the operation." ]
    ],
    typescript:[
      ["blueprint-typescript-i-01","Type erasure","TypeScript checks types before execution and normally removes type-only syntax from emitted JavaScript; interfaces do not validate runtime data.","compile-time erasure","Intermediate","Erasure is a compiler step; runtime validation is executable code that inspects external values."],
      ["blueprint-typescript-i-01","Unknown boundary","A value typed unknown may be anything and must be narrowed or validated before use.","unknown input","Intermediate","unknown blocks unsafe operations; any disables checking and can pass unchecked assumptions through."],
      ["blueprint-typescript-i-02","Wire contract versioning","A versioned message format identifies how a client and service interpret fields and how older payloads remain supported.","schema version","Intermediate","A TypeScript interface is a compile-time shape; a wire contract also needs runtime validation and compatibility policy."],
      ["blueprint-typescript-i-02","Backward compatibility","A newer service continues to accept data created by an older supported client or release.","compatibility window","Intermediate","Backward compatibility preserves existing callers; it does not mean every future format can be parsed."],
      ["blueprint-typescript-a-01","Grapheme cluster","One or more Unicode code points that a user typically perceives as one character, such as a base letter plus combining mark.","visible character","Advanced","UTF-16 code units and Unicode code points are encoding units; a grapheme cluster is closer to a user-visible character."],
      ["blueprint-typescript-a-01","Unicode normalization","A text transformation that gives canonically equivalent sequences a consistent representation, such as NFC.","NFC, NFD","Advanced","Normalization can make equivalent text compare consistently; transliteration changes spelling and is a different operation."],
      ["blueprint-typescript-a-01","IANA time zone","A named rule set such as America/New_York used to convert instants to civil time with historical offset changes.","time zone database","Advanced","An offset such as -05:00 is a fixed difference; a named zone carries daylight-saving and historical rules."],
      ["blueprint-typescript-a-02","AbortSignal","A signal object passed to cooperative asynchronous APIs so a caller can request that pending work stop.","cancellation signal","Advanced","AbortSignal requests cancellation; it cannot undo a remote side effect that has already committed."],
      ["blueprint-typescript-a-02","Backpressure","Flow control that slows or bounds producers when downstream consumers cannot keep up.","bounded queue","Advanced","Cancellation stops a particular operation; backpressure controls the rate or amount of incoming work."],
      ["blueprint-typescript-a-02","Cooperative cancellation","A request for asynchronous work to stop at APIs or checkpoints that observe a cancellation signal.","abort","Advanced","Cancellation is not preemption: uncooperative or completed work may continue or have already changed state."],
      ["blueprint-typescript-a-03","Authentication","The process of establishing which user, service, or workload made a request.","identity verification","Advanced","Authentication identifies a principal; authorization decides what that principal may do."],
      ["blueprint-typescript-a-03","Authorization","A policy decision about whether an authenticated principal may perform a specific action on a specific resource.","access control","Advanced","A valid identity does not imply permission; the server must enforce resource and tenant scope."],
      ["blueprint-typescript-a-03","Secret redaction","Masking or removing credentials and sensitive values before logs, telemetry, or error reports are stored.","credential scrubbing","Advanced","Redaction protects observability output; secret rotation is needed if a credential was already exposed."],
      ["blueprint-typescript-a-03","Dependency lockfile","A generated record of exact dependency versions and resolution metadata used for repeatable installation.","package lock","Advanced","A lockfile improves reproducibility; it does not prove a dependency is safe or maintained."],
      ["blueprint-typescript-a-04","Microbenchmark","A small focused timing experiment comparing operations for a particular runtime, machine, and workload.","benchmark","Advanced","Big-O describes growth; a microbenchmark observes one implementation under specific conditions."],
      ["blueprint-typescript-a-04","Structured clone","The browser and Node mechanism for copying supported values across worker or message boundaries.","worker serialization","Advanced","Structured cloning copies supported values; transferables can move ownership of selected buffers to avoid a copy."],
      ["blueprint-typescript-p-01","Port and adapter","A port defines a capability the application needs; an adapter connects that capability to a database, HTTP client, or other technology.","hexagonal architecture","Professional","A port is an application-facing contract; an adapter is a concrete implementation of that contract."],
      ["blueprint-typescript-p-01","Dependency injection","Supplying a component's collaborators from outside instead of constructing hidden dependencies inside it.","DI, inversion of control","Professional","Injection is the act of supplying dependencies; a container is one possible mechanism, not a requirement."],
      ["blueprint-typescript-p-02","Structured logging","Writing named event fields in a machine-readable format so tools can filter, correlate, and aggregate behavior.","JSON logging","Professional","Structured logs preserve searchable fields; free-form text is harder to aggregate, and either form must avoid secrets."],
      ["blueprint-typescript-p-02","Readiness check","A signal that an instance can safely receive traffic, distinct from a process merely being alive.","readiness probe","Professional","Liveness asks whether a process should keep running; readiness asks whether it should receive work."],
      ["blueprint-typescript-p-02","Expand-and-contract migration","A rollout that adds compatible schema, migrates application use, then removes old schema after rollback is no longer needed.","backward-compatible migration","Professional","Expand-and-contract supports rolling deploys and rollback; a one-step destructive migration may break the previous artifact."]
    ],
    laravel:[
      ["laravel-professional-1","Container binding","A rule telling Laravel's service container which implementation to resolve for an abstraction.","interface binding","Professional","Binding chooses a concrete service; constructor injection makes the dependency visible to a consumer."],
      ["laravel-professional-2","After-commit dispatch","Deferring a queued job or event until the surrounding database transaction commits successfully.","afterCommit","Professional","After-commit avoids workers observing rolled-back rows; it does not make the database write and remote side effect one atomic transaction."],
      ["laravel-professional-4","Tenant-scoped cache key","A cache key that includes the tenant and relevant query inputs so one tenant cannot receive another tenant's cached result.","cache namespace","Professional","A tenant key isolates cached data; authorization and tenant-scoped database queries are still required."],
      ["laravel-professional-5","RefreshDatabase","A Laravel testing trait that keeps database state isolated, commonly by using transactions when the schema is current.","database refresh trait","Professional","Test isolation prevents fixture leakage; it does not prove production database-engine behavior or external queue delivery."],
      ["laravel-professional-6","Multi-tenant authorization boundary","A server-side check that the authenticated actor can access a resource belonging to the active tenant.","tenant isolation","Professional","A tenant identifier from the request is untrusted until checked against the authenticated actor and resource policy." ]
    ]
  };
  const plcTerms = [
    ["plc-beginner-1","Scan cycle","One scheduled PLC task execution that evaluates its program logic using the runtime's configured I/O and task rules.","cyclic scan","Beginner","A scan is an execution cycle; the physical input and output module update timing depends on the configured runtime."],
    ["plc-beginner-1","Process image","A runtime-managed snapshot or buffer of input/output values used to separate program evaluation from physical I/O updates.","I/O image","Beginner","The image is a program-visible value set, not the live electrical state at each source line."],
    ["plc-beginner-1","Watchdog timer","A runtime limit that detects when a task exceeds its allowed execution time and triggers configured fault handling.","task watchdog","Beginner","A watchdog detects an overrun; it does not make an unbounded loop safe or guarantee a particular safe state."],
    ["plc-beginner-2","Normally open contact","A contact represented open in its normal, unactuated state; the actual sensor wiring and tag meaning must be documented.","NO contact","Beginner","NO/NC describes the contact's normal electrical state, not a universal TRUE/FALSE meaning in PLC code."],
    ["plc-beginner-2","Normally closed contact","A contact represented closed in its normal, unactuated state; an open circuit can remove the healthy signal when wired and monitored appropriately.","NC contact","Beginner","NC wiring can make a wire break fail toward stop, but a normal PLC input is not a safety-rated E-stop."],
    ["plc-beginner-2","Seal-in latch","A feedback path that keeps a command active after a momentary Start signal ends, until a stop or reset condition clears it.","holding circuit","Beginner","A latch stores process-control intent; restart behavior and safety cutoff require separate design."],
    ["plc-beginner-2","Double-coil syndrome","An LD maintenance defect where multiple rungs or code locations write the same output coil and later execution may overwrite earlier logic.","duplicate output writer","Beginner","A single owner for each output makes the final command traceable; vendor execution order still matters."],
    ["plc-beginner-3","R_TRIG","A stateful function-block instance that reports a rising transition of CLK through Q for one execution.","rising-edge detector","Beginner","R_TRIG detects an edge, not debounce or a held TRUE level; call its instance consistently."],
    ["plc-beginner-3","F_TRIG","A stateful function-block instance that reports a falling transition of CLK through Q for one execution.","falling-edge detector","Beginner","F_TRIG detects a falling edge; it does not validate why the signal fell."],
    ["plc-beginner-4","Structured Text","The IEC 61131-3 textual language used for ordered assignments, expressions, conditionals, loops, and state logic.","ST","Beginner","ST is one notation in the IEC language family; a vendor may extend syntax and runtime behavior."],
    ["plc-beginner-4","Ladder Diagram","An IEC 61131-3 graphical notation that represents Boolean paths with contacts and coils, often familiar from relay logic.","LD","Beginner","LD improves visual review of discrete logic but does not itself prove safe wiring or eliminate scan-order effects."],
    ["plc-intermediate-1","TON","An on-delay timer function block that accumulates elapsed time while its input is true and asserts Q at the preset.","on-delay timer","Intermediate","TON updates when called; a conditional call that omits the false input may leave stale instance state."],
    ["plc-intermediate-1","TOF","An off-delay timer function block that delays deasserting its output after its input turns false.","off-delay timer","Intermediate","TOF models a delayed falling output; it is not equivalent to blocking the task for a fixed duration."],
    ["plc-intermediate-1","TP","A pulse timer function block that produces a configured pulse after its input event, with retrigger behavior defined by the implementation.","pulse timer","Intermediate","TP is stateful and non-blocking when scheduled; confirm retrigger behavior for the target."],
    ["plc-intermediate-2","CTU","An up-counter function block that counts rising edges and exposes current value, preset, and reached-preset state.","count up","Intermediate","A held TRUE input usually counts one edge; reset priority and numeric range still need explicit checks."],
    ["plc-intermediate-2","CTUD","A combined up/down counter function block with separate count directions and stored current value.","up/down counter","Intermediate","Simultaneous up/down requests need a documented policy; do not assume a vendor-specific priority without testing."],
    ["plc-intermediate-3","4–20 mA live zero","An analog signaling range where 4 mA represents the configured low engineering value and current near zero can indicate a loop fault.","live-zero current loop","Intermediate","The 4 mA offset distinguishes normal zero from near-zero fault, but alarm thresholds come from instrument/site specifications."],
    ["plc-intermediate-3","Hysteresis","A stateful threshold rule with different turn-on and turn-off points to avoid rapid switching near one boundary.","deadband","Intermediate","Hysteresis retains the previous state between limits; a single threshold does not."],
    ["plc-intermediate-4","Finite state machine","A model with named states and guarded transitions that defines which operating changes are legal.","CASE state machine","Intermediate","An enum names states; transition guards, output policy, initialization, and reset behavior complete the machine."],
    ["plc-advanced-1","Function block instance memory","The per-instance state stored by a FUNCTION_BLOCK between calls, such as a latch, timer history, or diagnostic value.","FB state","Advanced","Two instances of one block type have separate state unless they explicitly share caller data or globals."],
    ["plc-advanced-2","PID anti-windup","A controller policy that limits or corrects accumulated integral error while the actuator output is saturated.","integral clamping","Advanced","Output clamping alone does not stop integral accumulation; anti-windup must match the controller and plant."],
    ["plc-advanced-2","Bumpless transfer","A manual/automatic mode transition that aligns controller state and output to avoid an unintended actuator step.","smooth mode transfer","Advanced","Bumpless transfer addresses controller-state continuity; it does not guarantee stable tuning."],
    ["plc-advanced-3","Torn read","A cross-task observation that combines fields from different updates because a multi-field value was copied while another task was writing it.","inconsistent snapshot","Advanced","A sequence counter works only if its atomicity and ordering are guaranteed by the runtime; bounded retries protect the watchdog."],
    ["plc-advanced-4","Modbus / OPC UA address map","A documented mapping from protocol registers or nodes to typed engineering values, units, scale, signedness, and update policy.","register map","Advanced","A successful read does not define 0/1-based address display, word order, freshness, authorization, or safe behavior."],
    ["plc-advanced-4","Heartbeat watchdog","A local timeout that detects when a remote heartbeat has stopped changing or become too old.","comms-loss timeout","Advanced","A heartbeat supports communication fault detection; it is not a certified safety channel or proof of peer intent."],
    ["plc-advanced-5","Safety PLC and IEC 61508 / ISO 13849","A certified programmable safety controller and related functional-safety standards used within a risk-assessed, validated safety architecture.","safety controller","Advanced","A standard PLC is not an E-stop; selecting a safety device alone does not establish required SIL/PL or validate the whole machine."],
    ["plc-professional-1","First-out alarm","A latched record of the first detected fault that initiated a stop, with explicit priority for causes sampled in the same scan.","initiating alarm","Professional","One scan cannot establish sub-scan physical chronology; record timestamps and signal quality where needed."],
    ["plc-professional-2","Retentive memory (VAR RETAIN)","A variable class configured to preserve selected values across supported restart or power-loss conditions on a target.","retained variable","Professional","Retention depends on runtime, memory configuration, restart class, and hardware; it is not a universal durability guarantee."],
    ["plc-professional-3","I/O forcing","A commissioning/debug override that forces an input or output value instead of allowing normal physical/program behavior.","force table","Professional","A forgotten force can hide a failed sensor or drive an output; forces need visible ownership, audit, and removal checks."],
    ["plc-professional-3","Online edit and PLCopen XML version control","A change made to a running controller plus a portable interchange format for some IEC project content.","live edit, PLCopen XML","Professional","An online edit or XML export may omit vendor project metadata or hardware setup; retain a verified full-project backup and rollback plan."]
  ];
  professionalTerms.plc = plcTerms;
  professionalTerms.typescript.push(
    ["typescript-checkpoint-beginner","Boundary condition","An input at the edge of a rule, such as a score exactly equal to the pass mark.","edge case","Beginner","Boundary tests distinguish inclusive comparisons such as >= from exclusive comparisons such as >."],
    ["typescript-checkpoint-beginner","Inclusive comparison","A comparison such as >= that treats equality with the threshold as a match.","closed lower bound","Beginner","An inclusive bound contains the endpoint; a strict comparison like > excludes it."],
    ["typescript-checkpoint-intermediate","Runtime validation","Executable checks that inspect received values before the program treats them as trusted domain data.","input validation","Intermediate","A TypeScript annotation is erased during emit; runtime validation examines actual values."],
    ["typescript-checkpoint-intermediate","Discriminant field","A property whose finite values identify which variant of a union or versioned payload is present.","tag field","Intermediate","A discriminant selects a variant; it does not by itself validate all fields in that variant."],
    ["typescript-checkpoint-intermediate","Own-property check","A check that a key belongs directly to an object rather than being inherited from its prototype.","Object.hasOwn","Intermediate","The in operator also sees inherited properties; own-property validation is useful at untrusted object boundaries."],
    ["typescript-checkpoint-advanced","Package exports map","The package.json field that defines which package entry points consumers may import and which files provide them.","exports","Advanced","An exports map controls public runtime paths; the top-level main field is a legacy fallback and does not replace it."],
    ["typescript-checkpoint-advanced","Declaration file","A .d.ts file that describes a package's TypeScript API to the checker without containing its runtime implementation.","type declaration","Advanced","Declarations enable static checking; the matching JavaScript file still supplies runtime behavior."],
    ["typescript-checkpoint-advanced","Module resolution","The compiler and runtime process of mapping an import specifier to the correct declaration and executable module files.","package resolution","Advanced","TypeScript may resolve types through a types condition while Node resolves runtime code through an import condition."],
    ["typescript-checkpoint-expert","Mapped type","A type expression that iterates over keys in another type and creates related properties for each key.","keyed type transform","Expert","A mapped type transforms a static shape; it emits no runtime loop or input validator."],
    ["typescript-checkpoint-expert","keyof operator","A TypeScript type operator that produces the union of property keys of a type.","key union","Expert","keyof produces a compile-time union of names; Object.keys returns a runtime array of strings."],
    ["typescript-checkpoint-expert","Contextual typing","Type inference that uses the surrounding expected type to infer details such as an object callback's parameter type.","contextual inference","Expert","Contextual typing is a compile-time inference rule; JavaScript receives no parameter annotation at runtime."],
    ["typescript-checkpoint-mastery","Finite-state machine","A model with a limited set of named states and explicit rules for which events may move the system between them.","state machine","Mastery","A union can encode state shapes; the transition function must still enforce legal state changes at runtime."],
    ["typescript-checkpoint-mastery","State transition invariant","A condition that must remain true whenever a state machine accepts an event and produces its next state.","transition rule","Mastery","A discriminated union constrains possible shapes; a transition invariant constrains which shape changes are allowed."],
    ["typescript-checkpoint-mastery","Cooperative cancellation","A request for asynchronous work to stop at APIs or checkpoints that observe a cancellation signal.","abort signal","Mastery","Cancellation is cooperative and cannot undo a remote operation that already committed."],
    ["typescript-debugging-practice-review","Off-by-one error","A boundary defect where a loop or index visits one too few or one too many elements.","loop-boundary bug","Intermediate","An array of length n has indices 0 through n-1; the final index is excluded by a condition using index < n-1."],
    ["typescript-debugging-practice-review","Iterator protocol","The runtime contract that lets constructs such as for...of request successive values until an iterator is done.","iterable traversal","Intermediate","for...of traverses yielded values; an indexed loop is needed when positions or index updates matter."],
    ["typescript-testing-practice-review","Boundary-value analysis","A testing method that checks values at, just below, and just above an important input boundary.","edge testing","Intermediate","Boundary tests target policy edges; ordinary-value tests show typical behavior but may miss inclusive/exclusive mistakes."],
    ["typescript-testing-practice-review","Test oracle","The independent expected result used to decide whether an observed program result is correct.","expected value","Intermediate","An oracle records the requirement; copying the implementation expression can repeat the same bug in the test."],
    ["typescript-refactoring-practice-review","Behavior-preserving refactor","A change to internal structure that keeps the program's observable contract unchanged.","safe refactor","Intermediate","Refactoring preserves behavior; changing an output rule is a feature or bug fix and needs its own tests."],
    ["typescript-refactoring-practice-review","Short-circuiting method","An operation such as Array.some that stops visiting values as soon as its result is known.","early exit","Intermediate","some can stop early; filter visits all values and allocates a new result array."],
    ["typescript-algorithm-practice-review","Set membership","The operation that asks whether a value is already present in a JavaScript Set.","Set.has","Advanced","Set membership avoids a manual prefix scan; it uses SameValueZero for equality and consumes space for stored values."],
    ["typescript-algorithm-practice-review","Sentinel value","A special return value used to signal absence or a condition outside the main result domain.","absence marker","Advanced","A sentinel such as -1 is simple only when it cannot also be a valid result; undefined or a tagged union can avoid ambiguity."],
    ["typescript-algorithm-practice-review","SameValueZero","The equality rule used by Set and Map keys, where NaN equals NaN and +0 equals -0.","Set equality","Advanced","SameValueZero differs from === for NaN, while object keys still compare by reference identity."],
    ["typescript-graph-practice-review","Adjacency list","A graph representation that stores each vertex's outgoing neighbors in a collection.","neighbor list","Advanced","Adjacency lists use space proportional to vertices plus edges; an adjacency matrix uses space proportional to V squared."],
    ["typescript-graph-practice-review","Breadth-first search","A graph traversal that explores neighbors in FIFO layers and finds minimum edge counts in unweighted graphs.","BFS","Advanced","BFS is correct for equal-cost edges; weighted shortest paths require algorithms that account for edge costs."],
    ["typescript-graph-practice-review","Discovery-time marking","Marking a vertex visited when it is enqueued rather than waiting until it is removed from the BFS queue.","enqueue marking","Advanced","Marking at discovery prevents duplicate queue entries from cycles or multiple parent paths."],
    ["typescript-dynamic-programming-practice-review","Dynamic programming state","A precisely defined stored subproblem result, such as the minimum coin count for one target amount.","DP state","Advanced","A correct state contains enough information for transitions; a vague table entry definition leads to invalid recurrence logic."],
    ["typescript-dynamic-programming-practice-review","Bottom-up tabulation","A dynamic programming approach that fills a table in an order where every dependency has already been computed.","tabulation","Advanced","Tabulation uses explicit iteration; memoization uses recursive demand and a cache to avoid repeating solved states."],
    ["typescript-dynamic-programming-practice-review","Unreachable state","A subproblem for which no valid solution exists, often represented by Infinity or a tagged absence value.","impossible subproblem","Advanced","An unreachable state must remain distinct from a large but valid cost and must be handled before returning an answer."],
    ["typescript-dynamic-programming-practice-review","Predecessor table","Stored choices that record which prior state produced an optimum so the actual solution can later be reconstructed.","choice table","Advanced","An optimum-value table gives the score; predecessor information is needed to recover the selected items or path."]
  );

  Object.entries(professionalTerms).forEach(([courseId, entries]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return;
    const lessons = flatLessons(course);
    entries.forEach(([lessonId, term, def, aliases, level, distinction]) => {
      const lesson = lessons.find((candidate) => candidate.id === lessonId);
      add({
        term, def, aliases:[aliases], languages:[courseId], level, distinction,
        lessonLinks:lesson ? [{courseId,lessonId,courseName:languageName(course),lessonTitle:lesson.title}] : []
      });
    });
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
