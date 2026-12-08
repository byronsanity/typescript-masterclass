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
    plc:["plc","iec 61131-3","structured text","ladder logic"],
    zig:["zig","zig language"], assembly:["assembly","x86-64","arm64","aarch64","assembly language"],
    verilog:["verilog","systemverilog","system verilog","hdl"], vhdl:["vhdl","very high speed integrated circuit hardware description language","hdl"],
    ada:["ada","ada language","spark ada"], nim:["nim","nim language"],
    julia:["julia","julia language"], fortran:["fortran","fortran 2008","fortran 2018"],
    clojure:["clojure","clj","clojure lisp"], erlang:["erlang","beam","erlang otp"],
    ocaml:["ocaml","objective caml"], groovy:["groovy","groovy language"],
    vbnet:["vb.net","vbnet","visual basic .net","visual basic dotnet"],
    cobol:["cobol","cobol language","gnucobol"], solidity:["solidity","solidity smart contracts"],
    gdscript:["gdscript","godot script","godot 4"], graphql:["graphql","graph ql","graphql sdl"],
    nix:["nix","nix language","nix flakes"], crystal:["crystal","crystal language"]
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
  const extendedTerms = {
    julia:[
      ["julia-beginner-2","One-based indexing","Julia arrays commonly begin at index 1; `firstindex` and `lastindex` express the actual valid range.","array index","Beginner","An index belongs to an array's index domain; it is not always an offset from zero."],
      ["julia-beginner-3","Multiple dispatch","Julia selects a method using the types of all positional arguments.","method dispatch","Beginner","Dispatch is based on argument types, unlike a class-only virtual method lookup."],
      ["julia-intermediate-1","Broadcasting","Dotted calls and operators apply elementwise across compatible array axes.","dot syntax","Intermediate","Broadcasting is elementwise evaluation; a view describes aliasing and storage."],
      ["julia-intermediate-1","Array view","A view accesses selected source array storage without making an independent copy.","@view","Intermediate","A view can reduce allocation but mutations can be visible in the original array."],
      ["julia-intermediate-2","Immutable struct","A Julia struct prevents field rebinding by default, though referenced mutable objects may still change.","composite type","Intermediate","Immutable is shallow when a field refers to mutable storage."],
      ["julia-intermediate-3","Project environment","Project.toml declares direct dependencies; a manifest records resolved package versions for an environment.","Pkg environment","Intermediate","A lockfile improves repeatability but cannot pin every external system library or CPU behavior."],
      ["julia-advanced-1","Type stability","A function is type-stable when its result type is predictable from its inputs, helping inference and optimization.","inference stability","Advanced","Type stability is not itself a speed guarantee; allocations and algorithms still matter."],
      ["julia-professional-1","Numerical convergence","A numerical method converges when its iteration satisfies a stated stopping/error condition, not merely when it returns a value.","stopping criterion","Professional","A residual bound and a root-error bound differ when the problem is poorly conditioned."]
    ],
    fortran:[
      ["fortran-beginner-1","implicit none","Requires declarations for variable names so misspellings do not become implicitly typed variables.","declaration discipline","Beginner","It does not initialize variables or validate external data."],
      ["fortran-beginner-2","Kind parameter","A kind selects a numeric representation/precision supported by the compiler and target.","real64","Beginner","Precision selection does not by itself establish numerical stability or physical units."],
      ["fortran-beginner-3","INTENT attribute","INTENT(in/out/inout) documents and constrains how a dummy argument is used by a procedure.","parameter mode","Beginner","An `out` dummy does not preserve an incoming value; intent is not a full ownership model."],
      ["fortran-intermediate-1","Array section","A section selects an inclusive range and optional stride from an array.","slice","Intermediate","Bounds and stride are part of the selection; Fortran sections are not Python slices."],
      ["fortran-intermediate-2","Module interface","A module groups declarations and supplies explicit procedure interfaces to its users.","module API","Intermediate","An interface is compile-time information and does not validate file input."],
      ["fortran-intermediate-3","do concurrent","A construct that asserts loop iterations are independent; it does not mandate a specific parallel runtime.","independent loop","Advanced","Loop-carried dependencies violate the independence assumption; OpenMP is a separate mechanism."],
      ["fortran-advanced-1","Assumed-shape array","A dummy array with deferred bounds that receives shape metadata through an explicit interface.","x(:)","Advanced","Do not assume the lower bound is always one when a caller may pass another bound."],
      ["fortran-professional-1","Numerical solver contract","A solver contract states domain, precision, convergence tolerance, iteration cap, and non-convergence behavior.","convergence status","Professional","A converged result still needs independent validation against the modeled problem."]
    ],
    clojure:[
      ["clojure-beginner-1","S-expression","A parenthesized form whose first element commonly names a function or special form.","list form","Beginner","A list can be code when evaluated; quoting preserves a form as data."],
      ["clojure-beginner-2","Destructuring","A binding form that extracts values from a collection or map into local names.","map destructuring","Beginner","Destructuring is not schema validation and does not prove required keys exist."],
      ["clojure-beginner-3","Persistent collection","An immutable collection that preserves prior values while sharing unchanged internal structure.","structural sharing","Beginner","Persistent means prior values remain usable; it does not mean every update has zero cost."],
      ["clojure-intermediate-1","Lazy sequence","A sequence whose values are computed when consumed, potentially delaying work or retaining its source.","deferred sequence","Intermediate","Lazy evaluation can avoid unused work but an unbounded source must be consumed with limits."],
      ["clojure-intermediate-2","Threading macro","A macro that inserts an expression into successive function calls, with `->>` using the final argument position.","->, ->>","Intermediate","Threading improves flow but can obscure argument order if used mechanically."],
      ["clojure-intermediate-3","clojure.spec","A library for describing and checking predicates and data shapes when validation is invoked.","spec.alpha","Intermediate","A spec definition does not validate a value until a conformance/validation operation runs."],
      ["clojure-advanced-1","Atom","A reference type for synchronous atomic updates to one value; swap functions may be retried.","swap!","Advanced","Keep external side effects out of a retryable swap function."],
      ["clojure-professional-1","Idempotency key","A durable identifier used to recognize repeated delivery of the same business operation.","dedupe key","Professional","An in-memory key is lost on restart and does not make a database effect atomic by itself."]
    ],
    erlang:[
      ["erlang-beginner-1","Single assignment","An Erlang variable binds once in a function scope; later uses match against the bound term.","immutable binding","Beginner","A mismatch raises badmatch rather than overwriting the binding."],
      ["erlang-beginner-2","Guard","A restricted boolean condition that refines whether a function clause or branch matches.","when clause","Beginner","Guards support guard-safe operations, not arbitrary side-effecting functions."],
      ["erlang-beginner-3","Tail recursion","Recursion where the recursive call is the final computation, allowing bounded stack use in BEAM execution.","tail call","Beginner","Tail recursion reduces stack growth but not traversal complexity."],
      ["erlang-intermediate-1","Selective receive","A receive expression scans a process mailbox for a matching message and may wait with a timeout.","mailbox receive","Intermediate","Unmatched messages remain queued and may grow memory usage."],
      ["erlang-intermediate-3","gen_server","An OTP behavior that structures a process loop around stateful calls, casts, and messages.","OTP server","Intermediate","A slow callback blocks its process mailbox; a gen_server is not a database transaction."],
      ["erlang-advanced-1","Supervisor strategy","A policy defining which child processes restart after failure and within what intensity limits.","one_for_one","Advanced","Restart creates a process; it does not restore volatile state or reverse external effects."],
      ["erlang-advanced-3","Mailbox backpressure","A strategy for preventing queued messages from growing without bound when production outruns consumption.","admission control","Advanced","Monitoring queue length observes load; backpressure changes load admission."],
      ["erlang-professional-1","Durable idempotency","A retry-safety rule that persists request identity together with the business result/effect.","replay safety","Professional","A process-local cache cannot provide deduplication across restart."]
    ],
    ocaml:[
      ["ocaml-beginner-1","Hindley–Milner inference","A static type inference system that derives many expression types from use and unification constraints.","type inference","Beginner","Inference checks types, not the validity of untrusted input values."],
      ["ocaml-beginner-2","Pattern matching","A control form that deconstructs values and chooses a branch, with compiler warnings for uncovered cases.","match expression","Beginner","A wildcard branch can conceal a future variant that needs explicit handling."],
      ["ocaml-beginner-3","Result type","A standard variant representing either a successful value or an error payload.","Ok/Error","Beginner","A result models expected failure; option models presence or absence without a reason."],
      ["ocaml-intermediate-1","Record update","An immutable-style expression that produces a record value based on an existing record and changed fields.","with update","Intermediate","Nested mutable fields are not deeply copied by a record update."],
      ["ocaml-intermediate-2","Module signature","A public module interface exposing chosen types and values while hiding implementation details.","module type","Intermediate","An abstract type limits representation access but cannot validate external input by itself."],
      ["ocaml-intermediate-3","Dune target","A build/test target declared in Dune configuration and assembled from project modules and dependencies.","dune runtest","Intermediate","A local package cache can conceal a missing dependency declaration."],
      ["ocaml-advanced-1","Tail-call optimization","Runtime/compiler reuse of a call frame for eligible tail-position recursive calls.","tail recursion","Advanced","A recursive call followed by arithmetic is not in tail position."],
      ["ocaml-professional-1","Exhaustive error handling","A type-directed practice where each public error constructor is deliberately handled by callers.","total match","Professional","A wildcard can turn a new failure category into a generic fallback and hide behavior changes."]
    ],
    groovy:[
      ["groovy-beginner-1","GString","A double-quoted Groovy string that can interpolate expressions at runtime.","interpolated string","Beginner","Single quotes preserve dollar text; interpolation is not SQL parameter binding."],
      ["groovy-beginner-3","Closure","A callable value that can capture lexical variables and be passed to collection or API methods.","lambda-like block","Beginner","Captured mutable state can make invocation order observable."],
      ["groovy-intermediate-1","Elvis operator","An operator that returns its left operand when Groovy considers it truthy, otherwise a fallback.","?:","Intermediate","Empty strings, zero, and false may trigger fallback as well as null."],
      ["groovy-intermediate-2","@CompileStatic","An annotation enabling compile-time checking and static dispatch for supported Groovy code.","static compilation","Intermediate","It is not a sandbox and can limit dynamic metaprogramming assumptions."],
      ["groovy-intermediate-3","Gradle DSL","Groovy/Kotlin build configuration that describes plugins, dependencies, and tasks for Gradle.","build script","Intermediate","A DSL declaration does not replace dependency locking or supply-chain review."],
      ["groovy-advanced-1","Resource-safe reader","A reader pattern that closes the underlying file resource when a scoped closure exits.","withReader","Advanced","Resource cleanup does not validate path permissions or protect logged file contents."],
      ["groovy-advanced-2","Spock specification","A JVM test specification using given/when/then blocks, interactions, and data tables.","Spock test","Advanced","Mock interaction checks do not verify real database query behavior."],
      ["groovy-professional-1","Dependency injection","Supplying a service's collaborators from outside its implementation, often through constructor parameters.","constructor injection","Professional","Injection improves boundaries but does not itself authorize access or manage secret lifetimes."]
    ],
    vbnet:[
      ["vbnet-beginner-1","Option Strict","A compiler option that rejects many implicit late-bound or narrowing conversions in Visual Basic.","strict typing","Beginner","Strict conversion checks do not validate business input or runtime nullability."],
      ["vbnet-beginner-2","ByRef parameter","A parameter mode that allows a procedure to modify the caller's variable rather than only receive a value.","reference argument","Beginner","ByRef mutation can create hidden coupling; ByVal is often a clearer default."],
      ["vbnet-beginner-3","AndAlso","A short-circuiting logical operator that skips the right side when the left already determines the result.","short circuit","Beginner","And evaluates both sides; do not use it to guard nullable dereferences."],
      ["vbnet-intermediate-1","Nothing","The default/null representation for reference types and nullable value types in VB.NET.","null value","Intermediate","Nothing differs from an empty collection and can also mean a default value for value types."],
      ["vbnet-intermediate-3","Deferred LINQ execution","Evaluation behavior where a query may run only when a returned sequence is enumerated.","lazy query","Intermediate","Repeated enumeration can repeat expensive or stateful source work."],
      ["vbnet-advanced-1","CancellationToken","A cooperative signal passed through async operations so an owner can request cancellation.","async cancellation","Advanced","Cancellation is cooperative and cannot undo a remote operation already committed."],
      ["vbnet-advanced-2","JSON domain validation","Validation performed after decoding JSON to ensure required values, ranges, and invariants are acceptable.","boundary validation","Advanced","Valid JSON syntax does not guarantee a valid application object."],
      ["vbnet-professional-3","Release pipeline","A repeatable build/test/publish process that records SDK, dependencies, secrets, and artifact evidence.","CI/CD","Professional","A successful pipeline is evidence for its checks, not a blanket security or availability guarantee."]
    ],
    cobol:[
      ["cobol-beginner-1","COBOL division","A top-level program section that separates identification, data description, and executable procedure statements.","IDENTIFICATION, DATA, PROCEDURE","Beginner","Divisions organize source; source-format/compiler options affect column parsing."],
      ["cobol-beginner-2","PIC clause","A picture description specifying the characters, digits, sign, and implied decimal scale of a COBOL data item.","picture string","Beginner","A PIC layout does not choose a financial rounding policy."],
      ["cobol-beginner-3","88-level condition name","A named condition that tests values of its parent data item without allocating separate storage.","condition name","Beginner","It is a predicate over parent storage, not an independent Boolean variable."],
      ["cobol-intermediate-1","PERFORM VARYING","A structured loop form with explicit starting value, increment, and termination condition.","structured loop","Intermediate","Inclusive bounds and test ordering create off-by-one risks."],
      ["cobol-intermediate-2","OCCURS","A declaration of repeated table entries with a fixed or variable occurrence count and explicit capacity.","table declaration","Intermediate","An active count cannot safely exceed declared capacity."],
      ["cobol-intermediate-3","FILE STATUS","A status field updated by file operations to report conditions such as successful open or missing file.","I/O status","Intermediate","A file assignment is an external path boundary that still requires access control."],
      ["cobol-advanced-1","COMP-3 packed decimal","A packed-decimal representation that stores decimal digits and sign for business arithmetic.","packed decimal","Advanced","Packed decimal avoids binary floating representation error but still has finite precision/overflow."],
      ["cobol-professional-1","Batch idempotency","A durable rule ensuring a restarted batch does not apply a transaction more than once.","restart safety","Professional","A last-record comparison is not sufficient for non-adjacent duplicates or restart across files."]
    ],
    solidity:[
      ["solidity-beginner-1","Checked arithmetic","Solidity 0.8 and later revert on arithmetic overflow/underflow outside unchecked blocks.","overflow checks","Beginner","Unchecked arithmetic changes the rule and requires a proven range invariant."],
      ["solidity-beginner-2","Visibility","A function visibility keyword controls where a function can be called, not which caller is authorized.","external, public","Beginner","Visibility is separate from access control."],
      ["solidity-beginner-3","Event","An event records selected transaction data for off-chain consumers and indexers.","log","Beginner","Contract code cannot query past event logs as on-chain storage."],
      ["solidity-intermediate-1","Data location","A location keyword describes whether reference data uses persistent storage, temporary memory, or read-only external calldata.","storage, memory, calldata","Intermediate","Storage references can mutate contract state; calldata is read-only input."],
      ["solidity-intermediate-2","Checks-Effects-Interactions","A pattern ordering validation, internal state changes, and external calls to reduce reentrancy risk.","CEI","Advanced","CEI is not a complete proof when invariants cross contracts or callbacks."],
      ["solidity-intermediate-3","Least-privilege role","An authorization design that grants each address only the contract operations it needs.","role-based access","Intermediate","An owner modifier still needs safe initialization, transfer, revocation, and recovery policy."],
      ["solidity-advanced-2","Gas-bounded loop","A loop whose worst-case iteration count and cost are capped so it can complete within transaction gas limits.","batch cap","Advanced","A chosen cap must be measured for worst-case storage and target chain conditions."],
      ["solidity-professional-1","Invariant testing","Testing a property across generated transaction sequences rather than checking only isolated examples.","Foundry invariant","Professional","The harness explores only the states/actions it can reach and is not a formal guarantee."]
    ],
    gdscript:[
      ["gdscript-beginner-1","Static type hint","A GDScript annotation that tells the editor/compiler the expected value or return type.","var x: int, -> void","Beginner","Static hints catch some mismatches but do not validate arbitrary dynamic values."],
      ["gdscript-beginner-3","Resource","A Godot object designed to hold reusable data and be saved as a project resource asset.",".tres, .res","Beginner","A shared Resource reference may expose mutation across multiple scene consumers."],
      ["gdscript-intermediate-1","@onready","An annotation that resolves a member initializer after the node enters the scene tree, before ready logic runs.","node path lookup","Intermediate","It does not guarantee the referenced node remains alive after initialization."],
      ["gdscript-intermediate-2","Signal","A named event mechanism that lets one node notify connected listeners without knowing their implementation.","observer event","Intermediate","A signal connection does not validate payload trust or guarantee listener lifecycle."],
      ["gdscript-intermediate-3","Physics process","A fixed-tick callback for physics-related state updates, distinct from rendered-frame processing.","_physics_process","Intermediate","Fixed tick does not automatically guarantee deterministic multiplayer simulation."],
      ["gdscript-advanced-1","Input Map action","A named input intent mapped to one or more physical input events in project settings.","action mapping","Advanced","Input focus, pause state, and authorization still control whether an action should be handled."],
      ["gdscript-advanced-2","Object pool","A reuse strategy that keeps previously created nodes/objects for later acquisition.","pooling","Advanced","Pooling adds reset and lifecycle risks and should be justified by profiling."],
      ["gdscript-professional-1","Client authority boundary","A design distinction between local game presentation and state the trusted server must validate.","server authority","Professional","A local save or typed client object cannot authorize multiplayer rewards."]
    ],
    graphql:[
      ["graphql-beginner-1","Schema Definition Language","GraphQL syntax for declaring object, scalar, interface, union, and operation-root types.","SDL","Beginner","SDL describes a query/schema API; it is not a general-purpose application implementation."],
      ["graphql-beginner-2","GraphQL variable","A typed operation input value supplied separately from the query document.","operation variable","Beginner","Variables separate data from syntax but remain untrusted inputs."],
      ["graphql-beginner-3","Non-null field","A field marked `!` that promises not to resolve to null in a successful parent result.","null propagation","Beginner","A non-null violation propagates failure to a nullable parent boundary."],
      ["graphql-intermediate-1","Idempotency key","A client-supplied operation identifier used by resolver/service logic to safely handle repeated mutations.","mutation key","Intermediate","GraphQL input shape alone does not enforce idempotency or authorization."],
      ["graphql-intermediate-3","Cursor pagination","A continuation approach using an opaque cursor and stable ordering rather than increasing offsets.","keyset pagination","Intermediate","A non-unique ordering key can produce duplicates or omissions between pages."],
      ["graphql-advanced-1","DataLoader batching","A request-scoped batching/caching pattern that combines related resolver lookups by key.","N+1 mitigation","Advanced","A global cache can leak across requests or tenants; scope loaders carefully."],
      ["graphql-advanced-2","Field authorization","A server-side permission check applied to access a protected object or field for the current principal.","resolver authorization","Advanced","Root-only access checks can miss nested paths and alternate resolver entry points."],
      ["graphql-advanced-3","Query complexity limit","A weighted server policy that bounds depth, breadth, list multipliers, and resolver work for an operation.","query cost budget","Advanced","A depth cap alone misses expensive shallow or highly aliased queries."]
    ],
    nix:[
      ["nix-beginner-1","Let-in expression","A lexical binding expression whose `in` body evaluates to the result value.","lexical scope","Beginner","Nix bindings are immutable and may be evaluated lazily."],
      ["nix-beginner-2","Attribute set","An immutable mapping from attribute names to Nix values.","attrset","Beginner","An attribute set stores configuration data; it is not a mutable object."],
      ["nix-beginner-3","Nix function","An expression that accepts an argument, often an attribute set with required and defaulted fields.","lambda","Beginner","Defaults may hide a necessary production decision if chosen without review."],
      ["nix-intermediate-1","Lazy evaluation","A strategy that evaluates expressions only when their values are needed.","call by need","Intermediate","Errors can appear far from declarations when a value is finally forced."],
      ["nix-intermediate-2","Derivation","A declared build action with inputs, builder, and output identity that Nix can realize in the store.","build recipe","Intermediate","Undeclared network or host dependencies undermine reproducibility."],
      ["nix-intermediate-3","flake.lock","A file recording resolved flake input revisions and metadata for repeatable input selection.","locked input","Intermediate","Pinned source identity does not establish that upstream code is safe."],
      ["nix-advanced-2","Nix store secret exposure","A risk where secret bytes in a derivation or output may be copied to an inspectable immutable store path.","store leakage","Advanced","Use controlled runtime secret injection rather than build-time secrets."],
      ["nix-advanced-3","Binary cache trust","A policy defining which signing keys and builders may supply prebuilt store outputs.","cache key","Advanced","A valid signature proves configured publisher identity, not source correctness."]
    ],
    crystal:[
      ["crystal-beginner-1","Static type inference","Crystal's compiler derives types from expressions and checks calls before native code generation.","compile-time typing","Beginner","Ruby-like syntax does not mean runtime-dynamic method creation."],
      ["crystal-beginner-2","Union type","A type representing values that may belong to one of several statically known types.","type union","Beginner","Every union branch needs deliberate handling as the type evolves."],
      ["crystal-beginner-3","Nilable type","A type written `T?` representing either a T value or Nil.","T or Nil","Beginner","Nil indicates absence; a result type can preserve a specific error reason."],
      ["crystal-intermediate-1","Block iterator","A collection operation that calls a block for each value to select, transform, or aggregate data.","block","Intermediate","Multiple materialized transformations can allocate intermediate collections."],
      ["crystal-intermediate-2","Struct value semantics","A Crystal struct is value-oriented and differs from a class reference in identity/copy behavior.","value type","Intermediate","Nested references can still share mutable objects."],
      ["crystal-intermediate-3","Shard lock","A lock file recording resolved Crystal dependency versions for a project.","shard.lock","Intermediate","Native system libraries and C toolchain inputs can remain outside the shard lock."],
      ["crystal-advanced-1","Fiber","A lightweight cooperative task that can yield during supported scheduling operations.","cooperative concurrency","Advanced","A fiber does not automatically parallelize CPU-bound work across cores."],
      ["crystal-professional-1","Process-level CLI test","A test that invokes the built command and checks arguments, streams, exit status, and filesystem effects.","executable test","Professional","Unit tests of helpers do not cover the process contract or target OS behavior."]
    ]
  };
  for (const [courseId, entries] of Object.entries(extendedTerms)) {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) throw new Error("Missing extended glossary course: " + courseId);
    for (const [lessonId, term, def, aliases, level, distinction] of entries) {
      const lesson = flatLessons(course).find((item) => item.id === lessonId);
      if (!lesson) throw new Error("Missing extended glossary lesson link: " + courseId + "/" + lessonId);
      add({
        term, def, aliases:aliases.split(", "), languages:[courseId], level, distinction,
        lessonLinks:[{courseId, lessonId, courseName:languageName(course), lessonTitle:lesson.title}]
      });
    }
  }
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
