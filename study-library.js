/* Cross-language lessons for the ideas programmers use beyond syntax. */
(() => {
  const topics = [
    {
      id: "problem-solving", level: "Beginner", area: "Thinking skills", title: "Think like a programmer",
      summary: "Turn a vague request into small, testable steps before choosing a language feature.",
      why: "The same problem-solving method works in Python, Java, C++, SQL, and languages you have not learned yet.",
      terms: [["Input", "The information or values a program receives."], ["Output", "The result a program must produce."], ["Constraint", "A rule that limits valid inputs, outputs, or solutions."], ["Trace", "A step-by-step record of how values change while instructions run."]],
      steps: ["Restate the goal in one sentence.", "Write down the inputs, expected output, and rules.", "Work through one ordinary example by hand.", "Check an edge case such as empty input, zero, or the smallest allowed value.", "Write pseudocode, then turn one step at a time into code."],
      exampleLabel: "Pseudocode: total the passing scores",
      example: "total ← 0\nFOR EACH score IN scores\n  IF score ≥ passingScore\n    total ← total + score\nRETURN total",
      trace: "For scores [55, 80, 95] and passingScore 60: start at 0; skip 55; add 80 to get 80; add 95 to get 175; return 175.",
      watchFor: "Starting to code before deciding what should happen for empty input or a score exactly at the boundary.",
      practice: "Trace the pseudocode by hand using [60, 59, 70]. What total should it return?",
      challenge: "Write pseudocode that returns the largest number in a list. Decide what an empty list should do.",
      question: "Why work through a small example before coding?",
      answer: "It makes the expected behavior concrete and reveals missing rules before syntax gets in the way."
    },
    {
      id: "how-code-runs", level: "Beginner", area: "Computer foundations", title: "What happens when a program runs",
      summary: "Learn the path from source code to a running program, and recognize compile-time and run-time errors.",
      why: "Knowing which part of the system is responsible for a failure helps you choose the right next step instead of guessing.",
      terms: [["Source code", "Instructions written by a programmer in a language."], ["Compiler", "A tool that translates or checks source code before execution."], ["Runtime", "The environment and period in which a program executes."], ["Process", "A running instance of a program with its own resources and state."]],
      steps: ["You edit source files and save them in a project folder.", "A compiler or interpreter checks or translates the program.", "The operating system starts a process and provides memory and other resources.", "The program reads input, performs work, and produces output or an error.", "You edit, run, observe, and repeat."],
      exampleLabel: "A useful mental model",
      example: "source files → compiler / interpreter → running process → input → work → output",
      trace: "A missing closing brace is usually caught before the program starts. Dividing by zero or opening a missing file may fail only after execution reaches that operation.",
      watchFor: "Treating every error as a problem with your algorithm. The issue may instead be a typo, a missing tool, a wrong file path, or unexpected input.",
      practice: "Classify these: unknown variable name; file not found while running; program returns the wrong total.",
      challenge: "Run one lesson from the terminal. Identify the source file, the command that starts it, and where its output appears.",
      question: "How does a compile-time error differ from a run-time error?",
      answer: "A compile-time error is reported while code is checked or translated; a run-time error happens while the program is executing."
    },
    {
      id: "values-types-memory", level: "Beginner", area: "Data and state", title: "Values, types, variables, and state",
      summary: "Understand names, values, types, conversion, missing data, and how program state changes.",
      why: "Many bugs come from confusing the name that refers to data with the data itself, or from assuming a value has the type you intended.",
      terms: [["Value", "A piece of information such as 12, true, or \"hello\"."], ["Type", "A category that determines which values and operations are valid."], ["State", "The information a program currently remembers."], ["Conversion", "Changing a value from one representation or type to another."]],
      steps: ["Give important values names that describe their purpose.", "Know whether a value is text, a number, a Boolean, a collection, or a missing value.", "Convert input deliberately; text that looks like a number may still be text.", "Decide when a value may change and when it should stay constant.", "Check whether missing data is valid and handle it explicitly."],
      exampleLabel: "Input begins as text",
      example: "inputText = \"42\"\ncount = convertToInteger(inputText)\nIF conversion failed\n  report a useful input error",
      trace: "The keyboard provides the characters 4 and 2. Conversion makes the numeric value forty-two. Adding 1 to the text and adding 1 to the number can mean different things in different languages.",
      watchFor: "Assuming that a value from a form, file, or network already has the type a function expects.",
      practice: "List two differences between the text \"7\" and the number 7. What should happen if the text is \"seven\"?",
      challenge: "Write a small function in your current language that accepts text, converts a whole number safely, and reports invalid input.",
      question: "Why validate or convert input at the point where it enters a program?",
      answer: "External input can be missing or malformed. Checking it at the boundary prevents unsafe assumptions from spreading through the program."
    },
    {
      id: "control-functions", level: "Beginner", area: "Program structure", title: "Decisions, loops, and functions",
      summary: "Follow how a program chooses a path, repeats work, and packages a useful operation.",
      why: "These structures are the foundation of nearly every language. They let you express rules without duplicating instructions.",
      terms: [["Condition", "An expression evaluated as true or false."], ["Loop", "A structure that repeats instructions while a rule or collection says to continue."], ["Function", "A named operation that can receive inputs and return a result."], ["Side effect", "A change outside a function's returned result, such as writing a file."]],
      steps: ["Use a decision when behavior depends on a rule.", "Use a loop when the same operation applies to several items or steps.", "Choose a stopping condition and check that it eventually becomes false.", "Move a coherent operation into a function with clear inputs and output.", "Keep each function focused enough to explain in a sentence."],
      exampleLabel: "Filter and transform a collection",
      example: "passing = []\nFOR EACH score IN scores\n  IF score ≥ 60\n    ADD score TO passing\nRETURN passing",
      trace: "The loop visits each score once. The condition decides whether to add it. The function's result is the new list; the original list does not need to change.",
      watchFor: "A loop that never reaches its stopping condition, or a function that silently changes shared data in addition to returning a result.",
      practice: "How many times does the loop visit a list of five scores? What happens if the list is empty?",
      challenge: "Write a function that counts words longer than five characters. Add examples for an empty list and a word exactly five characters long.",
      question: "What makes a function easier to reuse and test?",
      answer: "Clear inputs, one understandable responsibility, and a predictable result or documented side effect."
    },
    {
      id: "terminal-git", level: "Beginner", area: "Tools and workflow", title: "Use the terminal and Git with confidence",
      summary: "Navigate files, run programs, save checkpoints, and experiment without losing working code.",
      why: "Most real projects use command-line tools and version control, even when you write code in a graphical editor.",
      terms: [["Working directory", "The folder a terminal command uses as its current location."], ["Repository", "A project folder whose changes are tracked by Git."], ["Commit", "A named snapshot of selected project changes."], ["Branch", "An independent line of work that can later be combined with another branch."]],
      steps: ["Use pwd (or the shell's equivalent) to see your current folder.", "Use ls or dir to inspect files; run a program from the project that owns it.", "Use git status to see changed files before saving a checkpoint.", "Make a small, descriptive commit after a coherent change.", "Use a branch for an experiment and review differences before merging."],
      exampleLabel: "A small Git checkpoint",
      example: "git status\ngit add app.js\ngit commit -m \"Add input validation\"\ngit log --oneline",
      trace: "status shows what changed; add selects a file for the next snapshot; commit records the staged change; log lets you find earlier checkpoints.",
      watchFor: "Committing generated secrets, passwords, private keys, or local configuration files. Review staged files before every commit.",
      practice: "Explain the difference between saving a file and creating a Git commit.",
      challenge: "Create a branch, make one small change, inspect the diff, commit it, and return to your main branch.",
      question: "Why commit small, understandable changes?",
      answer: "Small checkpoints are easier to review, locate, explain, and undo when a change causes a problem."
    },
    {
      id: "data-structures", level: "Intermediate", area: "Algorithms and data", title: "Choose data structures and reason about algorithms",
      summary: "Choose a collection based on the operations your program needs, then estimate how work grows as input grows.",
      why: "A good representation can make code clearer and avoid slow repeated work. You do not need advanced mathematics to compare common patterns.",
      terms: [["Array / list", "An ordered sequence; useful for iteration and positional access."], ["Set", "A collection that represents unique values and membership."], ["Map / dictionary", "A collection that associates keys with values."], ["Big O", "A way to describe how resource use grows as input size grows."]],
      steps: ["Name the operations you need: preserve order, look up by key, test membership, or remove duplicates.", "Choose a structure that directly supports those operations.", "Count repeated work: a loop inside a loop often grows faster than one pass.", "Measure with representative data when performance matters.", "Keep the simpler design until evidence shows it needs to change."],
      exampleLabel: "Avoid repeatedly searching the same list",
      example: "seen = SET(values)\nFOR EACH requestedId IN requests\n  IF requestedId IS IN seen\n    process(requestedId)",
      trace: "Building a set uses extra memory, but repeated membership checks are typically much faster than scanning the full list each time. The best choice depends on how many lookups the program makes.",
      watchFor: "Claiming a solution is always fast or slow based only on one tiny timing. Input size, data shape, runtime, and actual workload matter.",
      practice: "Which structure best describes a phone book lookup: a sequence of all entries, a unique set of names, or a key-to-number map? Why?",
      challenge: "Implement the same membership task with a list and with a set in your course language. Compare how many comparisons each approach needs as the input grows.",
      question: "What does O(n) say about an algorithm?",
      answer: "Its work grows roughly in proportion to the number of input items n, ignoring constant factors and smaller terms."
    },
    {
      id: "testing", level: "Intermediate", area: "Quality and testing", title: "Test behavior, edge cases, and failure paths",
      summary: "Write checks that describe what a program promises, from one function to a full running system.",
      why: "Tests let you change code with evidence that important behavior still works. A successful run on one example is not enough.",
      terms: [["Unit test", "Checks one small unit, usually with dependencies controlled."], ["Integration test", "Checks that parts work together, such as a service and a database."], ["End-to-end test", "Checks an important user journey through the complete application."], ["Regression", "A behavior that used to work but breaks after a change."]],
      steps: ["Write the expected behavior in plain language first.", "Test a normal case and the exact boundary of each rule.", "Test empty, invalid, missing, and failing dependency cases.", "Keep a failing test small enough to explain and reproduce.", "Run relevant tests after a change, and keep useful tests in the project."],
      exampleLabel: "Test a score boundary",
      example: "assert(isPassing(60) == true)\nassert(isPassing(59) == false)\nassert(isPassing(0) == false)",
      trace: "Testing 60 and 59 checks both sides of the cutoff. Testing 0 adds another ordinary low value. You would also decide what should happen for impossible inputs such as a negative score.",
      watchFor: "Treating a high code-coverage percentage as proof of correctness. Tests must check meaningful outcomes, not just execute lines.",
      practice: "A function accepts a list and returns its average. Name four cases the tests should cover.",
      challenge: "Add unit tests to a course function for a normal case, an empty input, a boundary value, and an invalid value.",
      question: "Why are boundary tests useful?",
      answer: "Rules often fail at their edges because of off-by-one errors, empty values, or assumptions about minimum and maximum inputs."
    },
    {
      id: "debugging", level: "Intermediate", area: "Quality and testing", title: "Debug systematically instead of guessing",
      summary: "Reproduce a failure, narrow down where it begins, inspect evidence, and verify the fix.",
      why: "Professional programmers spend time understanding existing behavior and diagnosing failures, not only writing new code.",
      terms: [["Reproduction", "A reliable set of steps that makes a bug happen."], ["Stack trace", "A report of the calls that led to an error."], ["Log", "A recorded event or value that helps explain program behavior."], ["Hypothesis", "A testable explanation for why the bug happens."]],
      steps: ["Make the failure happen more than once with the same input.", "Read the full error and locate the first relevant line in your own code.", "Inspect inputs and intermediate values near that point.", "Change one thing at a time to test your hypothesis.", "Add a regression test and remove temporary debugging output."],
      exampleLabel: "Narrow a wrong result",
      example: "Expected: 175\nActual:   120\nInspect:  passingScore = 60\nTrace:    55 skipped, 80 added, 95 missing\nHypothesis: loop stops before the final item",
      trace: "The values suggest the first item was handled, but the last item was not. Inspecting the loop condition or collection bounds is now more useful than rewriting the whole function.",
      watchFor: "Changing several lines at once or deleting the failing input before you understand what it reveals.",
      practice: "A crash happens only when a file has no rows. What small reproduction and inspected value would you start with?",
      challenge: "Introduce a small bug into a lesson, write down a hypothesis, find it using a debugger or targeted logging, then add a case that would catch it again.",
      question: "What should you do before trying to fix a bug?",
      answer: "Reproduce it reliably and gather evidence about the failing input and the point where behavior first differs from expectations."
    },
    {
      id: "modules-dependencies", level: "Intermediate", area: "Tools and workflow", title: "Organize projects into modules and dependencies",
      summary: "Split a program into understandable files and use outside packages without losing control of what your project needs.",
      why: "As a project grows, useful boundaries make code easier to find, test, and change. Dependencies can save time but also add maintenance and security responsibilities.",
      terms: [["Module", "A named unit of code that exposes selected operations."], ["Package", "A reusable collection of code distributed for projects to install."], ["Dependency", "A library or tool another project relies on."], ["Lock file", "A record that helps reproduce the exact dependency versions installed."]],
      steps: ["Group code by the responsibility it serves, not just its file type.", "Expose a small interface and keep internal details private.", "Read package documentation and check who maintains a dependency.", "Pin and review dependency versions with the package manager.", "Update deliberately and run tests after changing dependencies."],
      exampleLabel: "A maintainable project boundary",
      example: "orders/\n  model        # Order and validation rules\n  service      # Application actions\n  storage      # Database implementation\n  tests        # Observable behavior",
      trace: "The service can depend on a storage interface. A test can provide a fake implementation, so it can check order rules without a live database.",
      watchFor: "Creating an abstraction for every tiny operation, or installing a package without checking whether the language already provides the needed behavior.",
      practice: "If a program has user-interface code, business rules, and database queries in one large file, name a responsibility that could become a module.",
      challenge: "Split one course project into two modules with a clear boundary. Test one module without using the real external dependency.",
      question: "Why should you review a new dependency before installing it?",
      answer: "It becomes part of your supply chain; its maintenance, license, security, size, and update behavior affect your project."
    },
    {
      id: "http-apis", level: "Intermediate", area: "Web and data systems", title: "Understand HTTP, APIs, and data contracts",
      summary: "See how applications exchange requests and responses, and design clear rules for the data they send.",
      why: "Web and mobile programs often depend on services outside their process. Clear contracts make these boundaries easier to use and safer to change.",
      terms: [["HTTP", "A request-and-response protocol used by the web."], ["Endpoint", "An address and operation that an API offers."], ["Status code", "A number that summarizes whether a request succeeded or what went wrong."], ["Contract", "The agreed input, output, and failure behavior between components."]],
      steps: ["Choose an HTTP method that describes the action.", "Validate the request before changing data.", "Return a status code and a predictable response shape.", "Treat network timeouts, malformed data, and server errors as normal possibilities.", "Document how clients can authenticate and handle failures."],
      exampleLabel: "A request has more than a URL",
      example: "POST /api/tasks\nContent-Type: application/json\nAuthorization: Bearer …\n\n{ \"title\": \"Study testing\" }\n\n→ 201 Created\n{ \"id\": 42, \"title\": \"Study testing\" }",
      trace: "The client sends a method, path, headers, and body. The server validates and authorizes the request, creates the task, and returns a status plus data. Any of those steps can fail.",
      watchFor: "Returning a success status when validation failed, or exposing internal stack traces and secrets in an error response.",
      practice: "Which response is clearer when a task does not exist: a success response with an empty object or a not-found response? Explain the client behavior each supports.",
      challenge: "Design a small API contract for listing and creating tasks. Write one success response and two failure responses.",
      question: "Why is the response format part of an API contract?",
      answer: "Clients rely on the documented shape and status to decide what to display, retry, or ask the user to correct."
    },
    {
      id: "database-transactions", level: "Advanced", area: "Web and data systems", title: "Model data and use transactions safely",
      summary: "Design related data, protect consistency rules, and use transactions when several changes must succeed together.",
      why: "Applications need durable facts that can be queried and updated by many operations without silently becoming inconsistent.",
      terms: [["Schema", "The structure and constraints that define valid stored data."], ["Primary key", "A value that uniquely identifies a row."], ["Index", "An additional structure that can speed up selected lookups."], ["Transaction", "A group of database operations handled as one logical unit."]],
      steps: ["Identify the real entities and relationships in the problem.", "Give each row a stable key and enforce important rules with constraints.", "Use transactions when multiple writes must succeed or fail together.", "Use parameterized queries so data is not mistaken for SQL instructions.", "Add indexes for measured query patterns and account for their write and storage cost."],
      exampleLabel: "Transfer with all-or-nothing behavior",
      example: "BEGIN TRANSACTION\nsubtract amount from sender\nadd amount to recipient\nif both updates succeeded: COMMIT\notherwise: ROLLBACK",
      trace: "If the sender update succeeds but the recipient update fails, rollback prevents the database from keeping only half the transfer.",
      watchFor: "Building SQL by concatenating user input, or assuming a transaction prevents every possible concurrency and business-rule problem.",
      practice: "Why should a bank transfer update both balances in one transaction? What should happen if the second update fails?",
      challenge: "Extend the SQL track's sample schema with a related table, a foreign key, and a transaction that performs two connected changes.",
      question: "What does rollback do?",
      answer: "It abandons the transaction's uncommitted changes so the database does not retain only part of the intended operation."
    },
    {
      id: "security", level: "Advanced", area: "Security and reliability", title: "Build secure input and access boundaries",
      summary: "Treat outside data as untrusted, protect credentials, and check whether each caller is allowed to perform an action.",
      why: "Security bugs can expose private data or let an attacker change it. Good boundaries are easier to build in than to retrofit after an incident.",
      terms: [["Validation", "Checking that input has an allowed shape and satisfies domain rules."], ["Authentication", "Checking who a user or service is."], ["Authorization", "Checking what that authenticated identity may do."], ["Least privilege", "Giving each user or process only the access it needs."]],
      steps: ["Validate untrusted data on the server, even if the user interface also checks it.", "Use parameterized database queries and context-aware output encoding.", "Authenticate the caller, then authorize each protected action.", "Store secrets outside source code and rotate them when exposed.", "Log security-relevant events without recording passwords or secret tokens."],
      exampleLabel: "Separate identity from permission",
      example: "user = authenticate(credentials)\nIF user is missing\n  deny request\nIF NOT canEdit(user, document)\n  deny request\nvalidate(newDocumentText)\nsave(document)",
      trace: "A valid login proves identity but does not prove the person owns every document. The permission check is specific to the requested resource and action.",
      watchFor: "Trusting hidden form fields, client-side validation, or a user id sent by the browser as proof that an action is allowed.",
      practice: "Give an example where a logged-in user should still be denied an operation.",
      challenge: "Add server-side validation and an authorization check to a course project. Test unauthenticated, unauthorized, and valid requests.",
      question: "How are authentication and authorization different?",
      answer: "Authentication checks identity; authorization checks whether that identity has permission for a particular action or resource."
    },
    {
      id: "concurrency", level: "Advanced", area: "Security and reliability", title: "Reason about asynchronous and concurrent work",
      summary: "Separate waiting from computation, coordinate tasks, and prevent unsafe access to shared state.",
      why: "Programs use networks, files, timers, and multiple processors. These operations can finish later or in an order you did not expect.",
      terms: [["Asynchronous", "Work can pause while a result arrives, allowing other work to continue."], ["Concurrency", "Several tasks make progress during overlapping periods."], ["Race condition", "A result depends on the timing or order of operations that share state."], ["Cancellation", "A request for work to stop when it is no longer useful."]],
      steps: ["Mark operations that wait on I/O, such as a network call.", "Run independent work concurrently and await each result before using it.", "Keep shared mutable state small and protected by suitable synchronization.", "Define timeout and cancellation behavior.", "Test failure and ordering cases, not only a fast successful response."],
      exampleLabel: "Parallelize independent requests",
      example: "profileTask = requestProfile()\nalertsTask = requestAlerts()\nprofile, alerts = await BOTH(profileTask, alertsTask)\nreturn dashboard(profile, alerts)",
      trace: "Both requests begin before the program waits. If each takes one second, waiting for them together may take about one second plus overhead, instead of roughly two seconds in sequence.",
      watchFor: "Starting tasks without observing their errors, or assuming that a cancellation request forcibly stops code that does not check for it.",
      practice: "Which two operations can run together: fetch a profile then use its id to fetch settings, or fetch that profile and a separate news feed?",
      challenge: "Use the language's async tools to request two independent resources, handle one failure, and set a timeout or cancellation rule.",
      question: "What is the difference between concurrent work and parallel work?",
      answer: "Concurrent tasks overlap in progress; parallel tasks execute at the same time. A concurrent program may run on one processor by switching between tasks."
    },
    {
      id: "architecture", level: "Advanced", area: "System design", title: "Design modules and system boundaries",
      summary: "Separate responsibilities, keep dependencies pointing in useful directions, and choose simple designs that can change.",
      why: "A project is easier to maintain when each part has a clear job and changes do not require editing unrelated areas.",
      terms: [["Cohesion", "How strongly the responsibilities within one module belong together."], ["Coupling", "How much one module depends on the internal details of another."], ["Interface", "A defined way for one component to use another."], ["Composition", "Building behavior by connecting smaller cooperating parts."]],
      steps: ["Start from an important use case and list the work it requires.", "Group rules that change together; separate unrelated responsibilities.", "Depend on clear interfaces instead of concrete implementation details where that helps testing or replacement.", "Prefer the smallest design that handles current requirements and likely changes.", "Write down trade-offs, failure behavior, and what the system deliberately does not support."],
      exampleLabel: "Keep a service independent of storage details",
      example: "TaskService → TaskRepository interface ← SqlTaskRepository\n                              ← InMemoryTaskRepository for tests",
      trace: "The service asks for a repository capability. Production can connect it to SQL; a test can supply memory storage without changing task rules.",
      watchFor: "Adding layers and patterns because they sound advanced, even when the project has no need for the extra indirection.",
      practice: "Name a reason to place payment rules outside a web route handler.",
      challenge: "Draw the modules in your capstone and show which direction data and dependencies move. Mark one boundary you can test independently.",
      question: "What is one sign that two modules are too tightly coupled?",
      answer: "A change to one module repeatedly forces changes in another because callers rely on its internal details."
    },
    {
      id: "performance", level: "Advanced", area: "System design", title: "Measure performance before optimizing",
      summary: "Use complexity to form a hypothesis, a profiler to find real costs, and benchmarks to check whether a change helped.",
      why: "Premature optimization can make code harder to read without improving the user's experience. Measurements help focus effort.",
      terms: [["Latency", "The time one operation takes to complete."], ["Throughput", "The amount of work completed per unit of time."], ["Profiler", "A tool that reports where a program spends time or memory."], ["Benchmark", "A repeatable measurement of a defined workload."]],
      steps: ["Describe the slow behavior users observe.", "Choose representative data and a repeatable workload.", "Profile to locate the expensive operation.", "Change one bottleneck and benchmark before and after.", "Run correctness tests and watch memory, latency, and throughput together."],
      exampleLabel: "A disciplined optimization loop",
      example: "measure baseline → profile → identify bottleneck → change one thing → test correctness → measure again",
      trace: "If a set reduces lookup time but greatly increases memory for the actual workload, you have a trade-off to evaluate rather than a universally correct answer.",
      watchFor: "Comparing measurements from different input sizes or machines, and trusting a microbenchmark that does not resemble real use.",
      practice: "A page loads slowly because one database query takes 1.8 seconds. What should you inspect before rewriting its user interface?",
      challenge: "Benchmark two approaches to a repeated lookup with several input sizes. Record the hardware, data size, and result so another person can repeat it.",
      question: "What does profiling add beyond a complexity estimate?",
      answer: "It shows where this specific program spends time or memory under a particular workload."
    },
    {
      id: "production", level: "Expert", area: "Delivery and operations", title: "Ship, observe, and recover a program",
      summary: "Package software, configure it for each environment, watch its health, and plan how to recover from a bad release.",
      why: "A feature is not complete just because it works on one developer's computer. It also needs a reliable path to users and a way to diagnose problems.",
      terms: [["Build artifact", "The compiled or packaged output that is deployed."], ["CI/CD", "Automated checks and delivery steps that run as code changes move toward release."], ["Observability", "Evidence from logs, metrics, and traces that helps explain a running system."], ["Rollback", "Returning a deployment to a previously known version when needed."]],
      steps: ["Automate formatting, static checks, and tests in a repeatable build.", "Keep configuration and secrets outside the application source.", "Deploy a versioned artifact through a documented process.", "Monitor service health and meaningful user outcomes.", "Practice a rollback and preserve enough evidence to investigate a failure."],
      exampleLabel: "A basic delivery path",
      example: "commit → automated checks → build artifact → staging → review → production → monitor → rollback if needed",
      trace: "If a new release causes error rates to rise, monitoring should help detect the change. A versioned prior artifact gives the team a known option while they investigate.",
      watchFor: "Deploying without a backup or recovery plan, or logging sensitive information that creates a security incident of its own.",
      practice: "Name one log, one metric, and one alert that would help operate a task API.",
      challenge: "Write a release checklist for your capstone: automated checks, configuration, deployment steps, health signals, and rollback plan.",
      question: "Why should a project have a rollback plan before deployment?",
      answer: "It reduces the time users experience a harmful release and gives the team a known recovery path while the issue is investigated."
    },
    {
      id: "mastery-habits", level: "Expert", area: "Professional practice", title: "Learn unfamiliar systems and explain trade-offs",
      summary: "Use documentation, small experiments, review, and written reasoning to keep learning after the course ends.",
      why: "No course can contain every library and system. Experienced programmers keep learning by checking primary documentation and verifying assumptions.",
      terms: [["Specification", "A description of what a language, protocol, or tool promises."], ["Experiment", "A small, controlled test of an assumption."], ["Trade-off", "A benefit gained by accepting a cost or limitation."], ["Code review", "A structured review of a change for correctness, clarity, and risk."]],
      steps: ["Read the official documentation for the version you are using.", "Reduce an unfamiliar behavior to a small experiment.", "Compare the result with the documented promise and note assumptions.", "Ask for review with context, tests, and the trade-offs you considered.", "Explain what you learned so a teammate can reproduce the reasoning."],
      exampleLabel: "A useful engineering note",
      example: "Question: Does this operation preserve order?\nSource: language documentation for the installed version\nExperiment: try empty, one-item, repeated, and shuffled input\nResult: record behavior and add a regression test",
      trace: "Small controlled examples separate facts from guesses. Checking documentation for the actual installed version avoids applying advice written for a different release.",
      watchFor: "Treating a blog post or an AI-generated answer as the final authority when the official tool documentation is available.",
      practice: "Choose a feature you have not used before. What question would you ask, where would you verify it, and what small experiment could confirm your understanding?",
      challenge: "Complete a capstone without following a tutorial line by line. Submit a short design note with one decision, one alternative, one test for failure behavior, and one source you consulted.",
      question: "What does it mean to explain a technical trade-off?",
      answer: "State the options, the benefit and cost of each, which requirement matters most, and why you chose one for this situation."
    }
  ];

  if (Array.isArray(window.POLYGLOT_STUDY_LIBRARY_EXTRA)) {
    topics.push(...window.POLYGLOT_STUDY_LIBRARY_EXTRA);
  }

  window.POLYGLOT_STUDY_LIBRARY_TOPICS = topics;

  const levels = ["All levels", "Beginner", "Intermediate", "Advanced", "Expert"];
  const levelFilter = document.getElementById("study-library-filters");
  const grid = document.getElementById("study-library-grid");
  const search = document.getElementById("study-library-search");
  const modal = document.getElementById("modal-study-library");
  const openButton = document.getElementById("btn-open-study-library");
  const closeButton = document.getElementById("btn-close-study-library");
  const progressLabel = document.getElementById("study-library-progress-label");
  const progressFill = document.getElementById("study-library-progress-fill");
  const progressTrack = document.querySelector(".study-library-progress-track");
  const courseContext = document.getElementById("study-library-course-context");
  const testingPathButton = document.getElementById("study-library-testing-path-toggle");
  const testingPathProgress = document.getElementById("testing-path-progress");
  const aiTutorPathButton = document.getElementById("study-library-ai-tutor-path-toggle");
  const aiTutorPathProgress = document.getElementById("ai-tutor-path-progress");
  const gitMasteryPathButton = document.getElementById("study-library-git-mastery-path-toggle");
  const gitMasteryPathProgress = document.getElementById("git-mastery-path-progress");
  const secureSoftwarePathButton = document.getElementById("study-library-secure-software-path-toggle");
  const secureSoftwarePathProgress = document.getElementById("secure-software-path-progress");
  if (!levelFilter || !grid || !search || !modal || !openButton || !closeButton) return;

  const storageKey = "cc_study_topics";
  const legacyStorageKey = "polyglot_study_topics_v1";
  const progressStorage = window.POLYGLOT_PROGRESS_STORAGE;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
  const safeReferenceUrl = (value) => {
    try {
      const url = new URL(value);
      const trustedHosts = ["cheatsheetseries.owasp.org", "owasp.org", "asvs.owasp.org", "wstg.owasp.org", "www.nist.gov"];
      return url.protocol === "https:" && trustedHosts.includes(url.hostname) ? url.href : "";
    } catch (_error) {
      return "";
    }
  };
  const readStudied = () => {
    const parseSavedTopics = (key, raw) => {
      if (raw === null) return null;
      try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          progressStorage.markProblem(key, "study topics must be stored as a JSON array");
          return null;
        }
        const valid = parsed.filter((id) => typeof id === "string" && id.length <= 240);
        if (valid.length !== parsed.length) progressStorage.markProblem(key, "some study topic entries were not valid text");
        return new Set(valid.filter((id) => topics.some((topic) => topic.id === id)));
      } catch (_error) {
        progressStorage.markProblem(key, "saved study topics could not be parsed");
        return null;
      }
    };

    const currentRaw = progressStorage.getItem(storageKey);
    const current = parseSavedTopics(storageKey, currentRaw);
    if (current) return current;

    const legacyRaw = progressStorage.getItem(legacyStorageKey);
    const legacy = parseSavedTopics(legacyStorageKey, legacyRaw);
    if (legacy && currentRaw === null) progressStorage.setItem(storageKey, JSON.stringify([...legacy]));
    return legacy || new Set();
  };
  let studied = readStudied();
  let activeLevel = "All levels";
  let activePath = null;
  let expanded = new Set();

  function updateProgress() {
    const count = studied.size;
    const testingPath = topics.filter((topic) => topic.learningPath === "testing-verification");
    const testingPathStudied = testingPath.filter((topic) => studied.has(topic.id)).length;
    const aiTutorPath = topics.filter((topic) => topic.learningPath === "ai-programming-practice");
    const aiTutorPathStudied = aiTutorPath.filter((topic) => studied.has(topic.id)).length;
    const gitMasteryPath = topics.filter((topic) => topic.learningPath === "git-mastery");
    const gitMasteryPathStudied = gitMasteryPath.filter((topic) => studied.has(topic.id)).length;
    const secureSoftwarePath = topics.filter((topic) => topic.learningPath === "secure-software");
    const secureSoftwarePathStudied = secureSoftwarePath.filter((topic) => studied.has(topic.id)).length;
    if (progressLabel) progressLabel.textContent = `${count} of ${topics.length} topics studied`;
    if (progressFill) progressFill.style.width = `${(count / topics.length) * 100}%`;
    if (progressTrack) {
      progressTrack.setAttribute("aria-valuemax", String(topics.length));
      progressTrack.setAttribute("aria-valuenow", String(count));
    }
    if (courseContext) {
      const selectedCourse = progressStorage.getItem("cc_course") || "";
      const selectedName = selectedCourse && typeof CODECADEMY_COURSES !== "undefined"
        ? CODECADEMY_COURSES[selectedCourse]?.name
        : "";
      courseContext.textContent = selectedName
        ? `Supplemental topics to connect with your ${selectedName} lessons`
        : "Supplemental topics across language tracks";
    }
    if (testingPathProgress) testingPathProgress.textContent = `${testingPathStudied} of ${testingPath.length} path topics studied`;
    if (testingPathButton) {
      testingPathButton.textContent = activePath === "testing-verification" ? "Show all topics" : "Explore the path";
      testingPathButton.setAttribute("aria-pressed", String(activePath === "testing-verification"));
    }
    if (aiTutorPathProgress) aiTutorPathProgress.textContent = `${aiTutorPathStudied} of ${aiTutorPath.length} path topics studied`;
    if (aiTutorPathButton) {
      aiTutorPathButton.textContent = activePath === "ai-programming-practice" ? "Show all topics" : "Explore the path";
      aiTutorPathButton.setAttribute("aria-pressed", String(activePath === "ai-programming-practice"));
    }
    if (gitMasteryPathProgress) gitMasteryPathProgress.textContent = `${gitMasteryPathStudied} of ${gitMasteryPath.length} path topics studied`;
    if (gitMasteryPathButton) {
      gitMasteryPathButton.textContent = activePath === "git-mastery" ? "Show all topics" : "Explore the path";
      gitMasteryPathButton.setAttribute("aria-pressed", String(activePath === "git-mastery"));
    }
    if (secureSoftwarePathProgress) secureSoftwarePathProgress.textContent = `${secureSoftwarePathStudied} of ${secureSoftwarePath.length} path topics studied`;
    if (secureSoftwarePathButton) {
      secureSoftwarePathButton.textContent = activePath === "secure-software" ? "Show all topics" : "Explore the path";
      secureSoftwarePathButton.setAttribute("aria-pressed", String(activePath === "secure-software"));
    }
  }

  function renderFilters() {
    levelFilter.innerHTML = levels.map((level) =>
      `<button class="study-filter ${activeLevel === level ? "active" : ""}" type="button" data-study-level="${escapeHtml(level)}" aria-pressed="${activeLevel === level}">${escapeHtml(level)}</button>`
    ).join("");
  }

  function renderList() {
    const query = search.value.trim().toLowerCase();
    const visibleTopics = topics.filter((topic) => {
      const matchesLevel = activeLevel === "All levels" || topic.level === activeLevel;
      const matchesPath = !activePath || topic.learningPath === activePath;
      const references = (topic.references || []).map(([label]) => label);
      const searchable = [topic.title, topic.summary, topic.area, topic.why, topic.practice, topic.challenge, ...topic.terms.flat(), ...references].join(" ").toLowerCase();
      return matchesLevel && matchesPath && (!query || searchable.includes(query));
    }).sort((left, right) => {
      if (activePath) return (left.pathStep || 0) - (right.pathStep || 0);
      const levelOrder = { Beginner: 0, Intermediate: 1, Advanced: 2, Expert: 3 };
      return levelOrder[left.level] - levelOrder[right.level];
    });
    if (!visibleTopics.length) {
      grid.innerHTML = `<div class="study-library-empty"><strong>No topics found.</strong><span>Try another term or choose a different level.</span></div>`;
      return;
    }

    grid.innerHTML = visibleTopics.map((topic) => {
      const isStudied = studied.has(topic.id);
      const termRows = topic.terms.map(([term, definition]) => `<li><strong>${escapeHtml(term)}:</strong> ${escapeHtml(definition)}</li>`).join("");
      const steps = topic.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
      const pathLength = topic.learningPath ? topics.filter((entry) => entry.learningPath === topic.learningPath).length : 0;
      const pathStep = topic.learningPath ? `<span class="study-path-step">Path ${topic.pathStep} of ${pathLength}</span>` : "";
      const referenceRows = (topic.references || []).map(([label, href]) => {
        const safeHref = safeReferenceUrl(href);
        return safeHref ? `<li><a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></li>` : "";
      }).join("");
      const referenceSection = referenceRows ? `<section class="study-topic-references"><h4>Trusted references</h4><ul>${referenceRows}</ul></section>` : "";
      return `<article class="study-topic-card ${isStudied ? "is-studied" : ""}">
        <div class="study-topic-heading">
          <div><span class="study-level-badge level-${topic.level.toLowerCase()}">${escapeHtml(topic.level)}</span><span class="study-topic-area">${escapeHtml(topic.area)}</span>${pathStep}</div>
          <span class="study-topic-status">${isStudied ? "Studied" : "Ready to learn"}</span>
        </div>
        <h3>${escapeHtml(topic.title)}</h3>
        <p class="study-topic-summary">${escapeHtml(topic.summary)}</p>
        <details class="study-topic-details" data-study-detail="${escapeHtml(topic.id)}" ${expanded.has(topic.id) ? "open" : ""}>
          <summary>Open the lesson</summary>
          <div class="study-topic-body">
            <section><h4>Why it matters</h4><p>${escapeHtml(topic.why)}</p></section>
            <section><h4>Key words</h4><ul class="study-term-list">${termRows}</ul></section>
            <section><h4>Learn it step by step</h4><ol>${steps}</ol></section>
            <section><h4>${escapeHtml(topic.exampleLabel)}</h4><pre><code>${escapeHtml(topic.example)}</code></pre><p class="study-trace"><strong>Follow the idea:</strong> ${escapeHtml(topic.trace)}</p></section>
            <aside class="study-misconception"><strong>Watch for:</strong> ${escapeHtml(topic.watchFor)}</aside>
            <section class="study-practice"><h4>Practice from memory</h4><p>${escapeHtml(topic.practice)}</p><details class="study-answer"><summary>Show a self-check question</summary><div><strong>${escapeHtml(topic.question)}</strong><p>${escapeHtml(topic.answer)}</p></div></details></section>
            <section class="study-challenge"><h4>Stretch challenge</h4><p>${escapeHtml(topic.challenge)}</p><p class="study-translate">Try it in your current language track, then explain your design without reading the example.</p></section>
            ${referenceSection}
            <button class="btn-cc study-mark-button" type="button" data-mark-studied="${escapeHtml(topic.id)}" aria-pressed="${isStudied}">${isStudied ? "Mark for another review" : "Mark as studied"}</button>
          </div>
        </details>
      </article>`;
    }).join("");
  }

  function render() {
    renderFilters();
    renderList();
    updateProgress();
  }

  function openLibrary() {
    render();
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("study-library-modal-visible");
    window.setTimeout(() => search.focus(), 0);
  }

  function closeLibrary() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("study-library-modal-visible");
    openButton.focus();
  }

  openButton.addEventListener("click", openLibrary);
  closeButton.addEventListener("click", closeLibrary);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeLibrary();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) closeLibrary();
  });
  search.addEventListener("input", renderList);
  testingPathButton?.addEventListener("click", () => {
    activePath = activePath === "testing-verification" ? null : "testing-verification";
    activeLevel = "All levels";
    search.value = "";
    render();
  });
  aiTutorPathButton?.addEventListener("click", () => {
    activePath = activePath === "ai-programming-practice" ? null : "ai-programming-practice";
    activeLevel = "All levels";
    search.value = "";
    render();
  });
  gitMasteryPathButton?.addEventListener("click", () => {
    activePath = activePath === "git-mastery" ? null : "git-mastery";
    activeLevel = "All levels";
    search.value = "";
    render();
  });
  secureSoftwarePathButton?.addEventListener("click", () => {
    activePath = activePath === "secure-software" ? null : "secure-software";
    activeLevel = "All levels";
    search.value = "";
    render();
  });
  levelFilter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-study-level]");
    if (!button) return;
    activeLevel = button.dataset.studyLevel;
    render();
  });
  grid.addEventListener("toggle", (event) => {
    if (!event.target.matches("details[data-study-detail]")) return;
    const id = event.target.dataset.studyDetail;
    if (event.target.open) expanded.add(id);
    else expanded.delete(id);
  }, true);
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-mark-studied]");
    if (!button) return;
    const id = button.dataset.markStudied;
    if (studied.has(id)) studied.delete(id);
    else studied.add(id);
    expanded.add(id);
    progressStorage.setItem(storageKey, JSON.stringify([...studied]));
    render();
  });

  window.addEventListener("polyglot-progress-restored", () => {
    studied = readStudied();
    render();
  });

  render();
})();
