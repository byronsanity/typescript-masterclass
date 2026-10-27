/* A final, deliberately harder stage for every language track. */
(() => {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);

  const modules = [
    {
      course: "typescript", slug: "type-level-route-contracts", title: "Build type-level contracts for a route API",
      filename: "routes.ts", topics: [
        "Use template literal types to describe structured strings such as route paths.",
        "Use conditional types and infer to extract parts of a type and map them to a result.",
        "Keep runtime validation at the boundary: compile-time types cannot validate a URL received over the network.",
        "Add type-level tests so a clever type remains understandable and stable."
      ],
      concept: "Template literal and conditional types can derive caller-facing types from a route pattern. They are useful for small, repeatable contracts, but complicated type puzzles can make errors and editor feedback difficult to understand. Keep the public API simple and still validate real input at runtime.",
      example: "type RouteParams<Path extends string> =\n  Path extends `/accounts/${infer Id}` ? { accountId: Id } :\n  Path extends `/reports/${infer Name}` ? { reportName: Name } :\n  never;\ntype Expect<T extends true> = T;\ntype AccountCase = Expect<\n  RouteParams<\"/accounts/42\"> extends { accountId: \"42\" } ? true : false\n>;",
      goal: "Write a conditional route type for account and report paths, then add a type-level assertion for one route.",
      starter: "type RouteParams<Path extends string> =\n  // Match /accounts/{id} and return { accountId: id }.\n  // Match /reports/{name} and return { reportName: name }.\n  never;\n\ntype AccountParams = RouteParams<\"/accounts/42\">;\n// Add a type-level assertion that accountId is the literal \"42\".",
      solution: "type RouteParams<Path extends string> =\n  Path extends `/accounts/${infer Id}` ? { accountId: Id } :\n  Path extends `/reports/${infer Name}` ? { reportName: Name } :\n  never;\ntype Expect<T extends true> = T;\ntype AccountParams = RouteParams<\"/accounts/42\">;\ntype AccountCase = Expect<AccountParams extends { accountId: \"42\" } ? true : false>;",
      checks: [
        ["Define a generic RouteParams type.", /type\s+RouteParams\s*<\s*Path\s+extends\s+string\s*>/],
        ["Use conditional types to match route patterns.", /Path\s+extends[\s\S]*\?[\s\S]*:/],
        ["Infer route segments instead of widening them to string.", /infer\s+(?:Id|Name)/],
        ["Return different parameter objects for the two routes.", /accountId[\s\S]*reportName/],
        ["Add a compile-time assertion for the account route.", /Expect\s*<[\s\S]*AccountParams[\s\S]*accountId/]
      ],
      assessment: [
        { prompt: "What does infer do inside a conditional type?", correct: "It captures a matching part of a type so the branch can use it.", wrong: ["It checks a network value at runtime.", "It disables type checking for the branch.", "It converts a string type into a number at runtime."], explanation: "infer introduces a type variable while matching a conditional type." },
        { prompt: "Why must an API still validate an incoming route at runtime?", correct: "TypeScript types are erased and do not inspect external input.", wrong: ["Template literal types only work in JavaScript files.", "Conditional types run after the HTTP request completes.", "The compiler automatically changes invalid URLs into valid ones."], explanation: "Compile-time types do not prove that untrusted runtime data matches the declared type." },
        { prompt: "When should a complex type-level transformation be simplified?", correct: "When callers cannot understand it or compiler errors become hard to act on.", wrong: ["Whenever it uses a generic parameter.", "Only after the package has been published.", "Never; more type-level logic always improves safety."], explanation: "A public contract should help users. Excessive type complexity can make it harder to use safely." },
        { prompt: "What is the purpose of a type-level assertion in this lesson?", correct: "It makes the compiler check that a derived type has the expected shape.", wrong: ["It changes a URL while the application runs.", "It replaces runtime tests for the route handler.", "It forces the compiler to accept every type."], explanation: "Type tests catch accidental changes to compile-time API behavior." }
      ]
    },
    {
      course: "python", slug: "structured-async-work", title: "Coordinate async work with TaskGroup",
      filename: "main.py", topics: [
        "Use asyncio.TaskGroup to give related tasks one lexical owner and one completion point.",
        "A failing child task cancels sibling work and is reported when the group exits.",
        "Use semaphores or a bounded queue when untrusted input could create too many concurrent tasks.",
        "Propagate cancellation and deadlines instead of swallowing CancelledError."
      ],
      concept: "Structured concurrency keeps child tasks inside the lifetime of the operation that started them. Python 3.11 and later provide asyncio.TaskGroup. When a child fails, the group cancels its siblings and reports failures as an exception group, so callers have one clear point to handle completion.",
      example: "import asyncio\n\nasync def load_one(name: str) -> str:\n    await asyncio.sleep(0)\n    return name.upper()\n\nasync def load_all(names: list[str]) -> list[str]:\n    async with asyncio.TaskGroup() as group:\n        tasks = [group.create_task(load_one(name)) for name in names]\n    return [task.result() for task in tasks]",
      goal: "Run related coroutines in a TaskGroup, collect their results after the group closes, and preserve cancellation behavior.",
      starter: "import asyncio\n\nasync def load_one(name: str) -> str:\n    await asyncio.sleep(0)\n    return name.upper()\n\nasync def load_all(names: list[str]) -> list[str]:\n    # Create one TaskGroup and keep each child task in it.\n    # Return the results after the group has finished.\n    raise NotImplementedError",
      solution: "import asyncio\n\nasync def load_one(name: str) -> str:\n    await asyncio.sleep(0)\n    return name.upper()\n\nasync def load_all(names: list[str]) -> list[str]:\n    async with asyncio.TaskGroup() as group:\n        tasks = [group.create_task(load_one(name)) for name in names]\n    return [task.result() for task in tasks]\n\nasync def main() -> None:\n    try:\n        print(await load_all([\"alpha\", \"beta\"]))\n    except* OSError as errors:\n        print(f\"some input could not be loaded: {errors.exceptions}\")",
      checks: [
        ["Use an async function for the group operation.", /async\s+def\s+load_all/],
        ["Use asyncio.TaskGroup as a context manager.", /async\s+with\s+asyncio\.TaskGroup\s*\(\s*\)/],
        ["Create child tasks through the group.", /group\.create_task\s*\(/],
        ["Read task results after the TaskGroup exits.", /async\s+with[\s\S]*return\s*\[\s*task\.result\(\)/],
        ["Handle grouped I/O failures with except* while leaving cancellation alone.", /except\*\s+OSError/]
      ],
      assessment: [
        { prompt: "What does a TaskGroup give a parent operation?", correct: "A clear scope that waits for its child tasks and handles their failures together.", wrong: ["A separate operating-system process for every coroutine.", "A guarantee that every task succeeds.", "A way to ignore all child exceptions."], explanation: "The group owns child task lifetime and reports failures when its context exits." },
        { prompt: "What should a service do when it creates an unbounded number of tasks from user input?", correct: "Limit concurrency with a semaphore, worker pool, or bounded queue.", wrong: ["Remove every await so tasks finish faster.", "Catch all exceptions and continue without a limit.", "Increase the event loop's recursion depth."], explanation: "Unbounded fan-out can exhaust memory, sockets, or remote service capacity." },
        { prompt: "Why should cancellation usually be allowed to propagate?", correct: "It lets the caller stop work and release resources when the operation is no longer needed.", wrong: ["It guarantees that a remote server never received a request.", "It automatically retries the coroutine.", "It turns cancellation into a successful result."], explanation: "Cancellation is part of task lifetime and should not be silently swallowed." },
        { prompt: "When are TaskGroup and asyncio.TaskGroup available?", correct: "Python 3.11 and later.", wrong: ["Every Python 2 release.", "Only in a browser runtime.", "Only when a third-party framework is installed."], explanation: "TaskGroup is part of the asyncio standard library starting in Python 3.11." }
      ]
    },
    {
      course: "sql", slug: "query-plan-index-design", title: "Design an index from a query plan",
      filename: "practice.sql", topics: [
        "Use EXPLAIN QUERY PLAN to inspect how SQLite intends to access rows.",
        "Design composite indexes around filter and ordering patterns, considering the leftmost-prefix rule.",
        "An index speeds some reads while adding storage and write-maintenance cost.",
        "Measure representative queries and verify semantics before changing a production schema."
      ],
      concept: "Index design starts with a real query shape. In a composite index, column order matters: an index beginning with customer_id can support lookups by customer_id and then created_at, while the reverse order may not serve the same filter. A query plan is evidence about one engine and data distribution, not a universal performance guarantee.",
      example: "CREATE INDEX idx_orders_customer_created\nON orders(customer_id, created_at DESC);\n\nEXPLAIN QUERY PLAN\nSELECT id, created_at, total\nFROM orders\nWHERE customer_id = ? AND created_at >= ?\nORDER BY created_at DESC;",
      goal: "Add a composite index that matches a parameterized customer-and-date query, then inspect its SQLite query plan.",
      starter: "-- Create a composite index for customer_id followed by created_at.\n-- Inspect a query that filters by both columns and sorts by created_at.\n-- Keep the customer and date values parameterized.\n",
      solution: "CREATE INDEX idx_orders_customer_created\nON orders(customer_id, created_at DESC);\n\nEXPLAIN QUERY PLAN\nSELECT id, created_at, total\nFROM orders\nWHERE customer_id = ? AND created_at >= ?\nORDER BY created_at DESC;",
      checks: [
        ["Create a named index on orders.", /CREATE\s+INDEX\s+idx_orders_customer_created\s+ON\s+orders/i],
        ["Put customer_id first in the composite index.", /ON\s+orders\s*\(\s*customer_id\s*,\s*created_at/i],
        ["Inspect the plan with EXPLAIN QUERY PLAN.", /EXPLAIN\s+QUERY\s+PLAN\s+SELECT/i],
        ["Filter by customer and a date boundary.", /WHERE\s+customer_id\s*=\s*\?\s+AND\s+created_at\s*>=\s*\?/i],
        ["Keep results ordered by the indexed timestamp.", /ORDER\s+BY\s+created_at\s+DESC/i]
      ],
      assessment: [
        { prompt: "Why is customer_id first in this composite index?", correct: "The query filters by customer_id and then narrows or orders rows by created_at.", wrong: ["SQLite always requires text columns to come first.", "The first column is ignored by the query planner.", "Index order never affects which predicates an index can support."], explanation: "Composite index order should reflect common filtering and ordering prefixes." },
        { prompt: "What does EXPLAIN QUERY PLAN tell you?", correct: "How the selected database engine plans to access rows for that query.", wrong: ["A guaranteed runtime on every database and dataset.", "Whether the SQL result is logically correct.", "How to remove all write costs from an index."], explanation: "A plan is engine-specific evidence and should be evaluated with representative data." },
        { prompt: "What is a common cost of adding an index?", correct: "More storage and additional work when indexed rows are inserted or changed.", wrong: ["The table becomes unable to return rows in order.", "All transactions stop being atomic.", "The database no longer needs constraints."], explanation: "Indexes trade storage and write maintenance for potential read improvements." },
        { prompt: "Why use parameters for customer and date values?", correct: "They keep data separate from SQL syntax and allow safe value binding.", wrong: ["Parameters force the query to use every index.", "Parameters automatically choose a transaction isolation level.", "They prevent the query planner from seeing the predicates."], explanation: "Bound parameters help prevent injection and represent values safely." }
      ]
    },
    {
      course: "rust", slug: "send-sync-boundaries", title: "Design thread-safe APIs with Send and Sync",
      filename: "main.rs", topics: [
        "Send means ownership of a value may move safely to another thread.",
        "Sync means shared references to a value may be used safely from multiple threads.",
        "Arc provides shared ownership; it does not make an unsafe inner type thread-safe by itself.",
        "Use compiler-enforced bounds at API boundaries instead of undocumented thread-safety assumptions."
      ],
      concept: "Rust's Send and Sync marker traits express thread-safety properties in types. A value can move to a worker when it is Send. Shared access through Arc<T> across threads needs T: Send + Sync. These bounds let a reusable API state its concurrency contract and let the compiler reject unsafe combinations.",
      example: "use std::sync::Arc;\nuse std::thread;\n\nfn spawn_reader<T: Send + Sync + 'static>(value: Arc<T>) -> thread::JoinHandle<()> {\n    thread::spawn(move || {\n        let _shared_reference = &*value;\n    })\n}\n\nfn main() {\n    let handle = spawn_reader(Arc::new(String::from(\"shared\")));\n    handle.join().expect(\"worker panicked\");\n}",
      goal: "Write a reusable worker API whose generic bounds state when shared data can cross a thread boundary.",
      starter: "use std::sync::Arc;\nuse std::thread;\n\nfn spawn_reader<T>(value: Arc<T>) -> thread::JoinHandle<()> {\n    // Add the bounds required to move and share T across a thread.\n    thread::spawn(move || {\n        let _shared_reference = &*value;\n    })\n}\n",
      solution: "use std::sync::Arc;\nuse std::thread;\n\nfn spawn_reader<T: Send + Sync + 'static>(value: Arc<T>) -> thread::JoinHandle<()> {\n    thread::spawn(move || {\n        let _shared_reference = &*value;\n    })\n}\n",
      checks: [
        ["Use Arc to express shared ownership.", /Arc\s*<\s*T\s*>/],
        ["Require Send for moving the value to a worker.", /T\s*:\s*[^\{]+\bSend\b/],
        ["Require Sync for shared references across threads.", /T\s*:[^\{]+\bSync\b/],
        ["Move the Arc into the thread closure.", /thread::spawn\s*\(\s*move\s*\|\|/],
        ["Return a JoinHandle so the caller can observe completion.", /thread::JoinHandle\s*</]
      ],
      assessment: [
        { prompt: "What does Send describe?", correct: "A value can be transferred to another thread safely.", wrong: ["A value can be mutated through any shared reference.", "A value is automatically cloned for every worker.", "A thread has finished executing."], explanation: "Send is the marker trait for safe ownership transfer between threads." },
        { prompt: "When is Sync relevant?", correct: "When shared references to a value may be used safely from multiple threads.", wrong: ["When a value can be sent over an HTTP request.", "When a thread panics during join.", "When an Arc is guaranteed to make every inner type safe."], explanation: "Sync concerns safe concurrent access through shared references." },
        { prompt: "What guarantee does Arc provide by itself?", correct: "Thread-safe shared ownership of its reference count, subject to the inner type's bounds.", wrong: ["It makes every mutation of T race-free.", "It makes non-Send and non-Sync types safe to share.", "It prevents worker panics."], explanation: "Arc manages shared ownership, but the inner type must still satisfy thread-safety requirements." },
        { prompt: "Why return a JoinHandle?", correct: "The caller can wait for worker completion and observe a panic result.", wrong: ["It proves the worker never blocks.", "It converts a thread into an async task.", "It removes the need to define Send or Sync bounds."], explanation: "A handle lets the caller coordinate with the spawned thread." }
      ]
    },
    {
      course: "go", slug: "graceful-service-shutdown", title: "Shut down a Go service gracefully",
      filename: "main.go", topics: [
        "Treat shutdown as a lifecycle operation with a signal, cancellation, and deadline.",
        "Use http.Server.Shutdown to stop accepting new requests and wait for active handlers.",
        "Pass context into workers and database operations so they can stop cooperatively.",
        "Set a bounded shutdown timeout and define what happens when work exceeds it."
      ],
      concept: "A production service should stop accepting new work and give active requests a bounded opportunity to finish. A signal-derived context can initiate shutdown; http.Server.Shutdown performs graceful draining until its context expires. Background workers also need cancellation signals and a clear join or drain policy.",
      example: "ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)\ndefer stop()\n\nserver := &http.Server{Addr: \":8080\", Handler: mux}\ngo server.ListenAndServe()\n<-ctx.Done()\n\nshutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)\ndefer cancel()\nif err := server.Shutdown(shutdownCtx); err != nil {\n    log.Printf(\"shutdown deadline reached: %v\", err)\n}",
      goal: "Start shutdown from a signal context, apply a deadline, and ask the HTTP server to drain active requests.",
      starter: "ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)\ndefer stop()\n\nserver := &http.Server{Addr: \":8080\", Handler: mux}\n// Start ListenAndServe in a goroutine.\n// Wait for ctx cancellation.\n// Call Shutdown with a bounded context and report failure.\n",
      solution: "ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)\ndefer stop()\n\nserver := &http.Server{Addr: \":8080\", Handler: mux}\ngo func() {\n    if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {\n        log.Printf(\"server error: %v\", err)\n    }\n}()\n<-ctx.Done()\n\nshutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)\ndefer cancel()\nif err := server.Shutdown(shutdownCtx); err != nil {\n    log.Printf(\"shutdown deadline reached: %v\", err)\n}",
      checks: [
        ["Derive cancellation from an operating-system signal.", /signal\.NotifyContext\s*\(/],
        ["Start ListenAndServe without blocking shutdown coordination.", /go\s+func\s*\([\s\S]*ListenAndServe\s*\(/],
        ["Wait for the signal context to end.", /<-\s*ctx\.Done\s*\(\s*\)/],
        ["Bound shutdown with context.WithTimeout.", /context\.WithTimeout\s*\(/],
        ["Drain the server with Shutdown and handle its error.", /server\.Shutdown\s*\(\s*shutdownCtx\s*\)/]
      ],
      assessment: [
        { prompt: "What does graceful HTTP shutdown try to do?", correct: "Stop accepting new requests and allow active handlers to finish within a deadline.", wrong: ["Immediately terminate every goroutine without cancellation.", "Retry every request after the server exits.", "Guarantee that all external services remain available."], explanation: "Shutdown coordinates a bounded drain; handlers still need their own cancellation-aware work." },
        { prompt: "Why set a shutdown deadline?", correct: "A stuck handler must not keep the process alive forever.", wrong: ["A deadline makes every request succeed.", "It changes HTTP into a concurrent protocol.", "It guarantees the kernel has flushed every remote client."], explanation: "A bounded context lets the program stop waiting after a defined period." },
        { prompt: "How should background workers learn to stop?", correct: "Receive a cancellation signal through a context or another explicit coordination mechanism.", wrong: ["Assume they notice when the main function returns.", "Recover all panics and continue forever.", "Use a global sleep and hope the work is done."], explanation: "Goroutines need a clear cancellation path and a policy for joining or draining." },
        { prompt: "Which ListenAndServe error is expected during Shutdown?", correct: "http.ErrServerClosed.", wrong: ["context.Canceled always means an unexpected network failure.", "io.EOF is the only normal shutdown signal.", "Shutdown always returns nil from ListenAndServe."], explanation: "The server listener closes during a normal shutdown, reported as http.ErrServerClosed." }
      ]
    },
    {
      course: "javascript", slug: "cancellable-search-pipeline", title: "Prevent stale results in a live search",
      filename: "main.js", topics: [
        "Abort obsolete fetch requests when a newer query replaces them.",
        "Use a monotonically increasing request id to reject late results that already completed a stage.",
        "Treat AbortError as expected cancellation and report other failures.",
        "Only the current request may update visible UI state."
      ],
      concept: "A live search can return out of order: an older, slower response may arrive after a newer query. AbortController reduces wasted work, while a request generation check protects the UI from stale responses even when cancellation races with parsing or rendering. Cancellation is not proof that a server never received the request.",
      example: "let currentController;\nlet generation = 0;\n\nasync function search(url) {\n  currentController?.abort();\n  const controller = new AbortController();\n  currentController = controller;\n  const requestId = ++generation;\n  try {\n    const response = await fetch(url, { signal: controller.signal });\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const rows = await response.json();\n    if (requestId !== generation) return;\n    render(rows);\n  } catch (error) {\n    if (error.name !== \"AbortError\" && requestId === generation) showError(error);\n  }\n}",
      goal: "Cancel the prior request, check response status, and ensure only the latest query can render or show an error.",
      starter: "let currentController;\nlet generation = 0;\n\nasync function search(url) {\n  // Abort the previous request and create a new controller.\n  // Remember this request's generation.\n  // Fetch, parse, and update UI only if this is still current.\n}\n",
      solution: "let currentController;\nlet generation = 0;\n\nasync function search(url) {\n  currentController?.abort();\n  const controller = new AbortController();\n  currentController = controller;\n  const requestId = ++generation;\n  try {\n    const response = await fetch(url, { signal: controller.signal });\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const rows = await response.json();\n    if (requestId !== generation) return;\n    render(rows);\n  } catch (error) {\n    if (error.name !== \"AbortError\" && requestId === generation) showError(error);\n  }\n}",
      checks: [
        ["Cancel the previous request with AbortController.", /currentController\?\.abort\s*\(\s*\)/],
        ["Pass an AbortSignal to fetch.", /fetch\s*\(\s*url\s*,\s*\{\s*signal\s*:/],
        ["Reject non-success HTTP responses.", /!response\.ok[\s\S]*throw\s+new\s+Error/],
        ["Ignore stale results using a request generation.", /requestId\s*!==\s*generation/],
        ["Handle AbortError without hiding other failures.", /error\.name\s*!==\s*["']AbortError["']/]
      ],
      assessment: [
        { prompt: "Why combine aborting a request with a generation check?", correct: "Abort reduces wasted work, while the generation check prevents an older result from changing the UI if cancellation races.", wrong: ["AbortController guarantees that a server did not receive the request.", "A generation check retries failed HTTP requests.", "The browser otherwise cannot parse JSON."], explanation: "Cancellation and stale-result protection solve related but distinct problems." },
        { prompt: "What should happen when a request fails with AbortError?", correct: "Treat it as expected cancellation and avoid showing it as a user-facing failure.", wrong: ["Retry forever in the background.", "Render partial JSON as a success.", "Ignore every other kind of error too."], explanation: "Obsolete requests are expected to be cancelled; unrelated errors still need handling." },
        { prompt: "Why check response.ok?", correct: "fetch resolves for HTTP error statuses, so the code must decide how to handle them.", wrong: ["It verifies the response body has the desired TypeScript type.", "It aborts the request when the server is busy.", "It converts a 404 into an empty successful response."], explanation: "Network-level fetch rejection and HTTP status handling are different failure paths." },
        { prompt: "What does a generation id protect?", correct: "It ensures only the newest operation may update visible state.", wrong: ["It forces responses to arrive in request order.", "It prevents the server from caching results.", "It makes concurrent operations execute in parallel."], explanation: "A monotonic id lets late completions detect that a newer request superseded them." }
      ]
    },
    {
      course: "java", slug: "safe-publication", title: "Publish shared state safely with the Java Memory Model",
      filename: "Main.java", topics: [
        "Use a synchronization rule to make writes by one thread visible to another.",
        "A volatile write happens-before a later read of that field that observes it.",
        "Write the data before publishing the volatile readiness flag.",
        "Visibility does not make compound updates atomic; use locks or atomic classes for those."
      ],
      concept: "The Java Memory Model defines when one thread's writes become visible to another. In this pattern, the publisher writes the message and then sets a volatile flag. A reader that observes the flag as true also observes the earlier message write. Volatile does not make multi-step increments or check-then-act operations atomic.",
      example: "final class Snapshot {\n    private String message;\n    private volatile boolean ready;\n\n    void publish(String value) {\n        message = value;\n        ready = true;\n    }\n\n    String read() {\n        return ready ? message : null;\n    }\n}",
      goal: "Publish a message before a volatile readiness flag and explain which visibility guarantee the reader receives.",
      starter: "final class Snapshot {\n    private String message;\n    private volatile boolean ready;\n\n    void publish(String value) {\n        // Store the message before publishing readiness.\n    }\n\n    String read() {\n        // Read readiness before returning the message.\n        return null;\n    }\n}",
      solution: "final class Snapshot {\n    private String message;\n    private volatile boolean ready;\n\n    void publish(String value) {\n        message = value;\n        ready = true;\n    }\n\n    String read() {\n        return ready ? message : null;\n    }\n}",
      checks: [
        ["Declare readiness as volatile.", /volatile\s+boolean\s+ready/],
        ["Write the message before setting readiness.", /message\s*=\s*value[\s\S]*ready\s*=\s*true/],
        ["Read readiness before returning the message.", /return\s+ready\s*\?\s*message\s*:/],
        ["Keep the shared state inside one publication type.", /class\s+Snapshot[\s\S]*private\s+String\s+message/],
        ["Keep payload separate from the volatile readiness flag.", /private\s+String\s+message\s*;\s*private\s+volatile\s+boolean\s+ready/]
      ],
      assessment: [
        { prompt: "What does the volatile ready flag provide in this publication pattern?", correct: "A happens-before visibility relationship for writes made before the volatile write.", wrong: ["Atomicity for every operation on message.", "A guarantee that the reader thread runs immediately.", "A lock that blocks all other threads until the method returns."], explanation: "Volatile establishes visibility and ordering for the flag, not general mutual exclusion." },
        { prompt: "Why assign message before ready = true?", correct: "A reader that observes the published flag can also observe the earlier message write.", wrong: ["The compiler requires all strings to be written first.", "The volatile flag converts null into the message.", "The order prevents the publisher from being interrupted."], explanation: "The happens-before rule relies on the preceding write occurring before the volatile publication." },
        { prompt: "Does volatile make count++ atomic?", correct: "No; a compound read-modify-write needs synchronization or an atomic operation.", wrong: ["Yes, for every primitive and reference type.", "Only when the field is private.", "Yes, if the application uses one thread pool."], explanation: "Visibility does not make compound operations indivisible." },
        { prompt: "What is safe publication?", correct: "Making an initialized object's state visible to other threads through a valid synchronization mechanism.", wrong: ["Sending an object only over a network.", "Declaring every field public.", "Calling System.gc before reading a value."], explanation: "Safe publication establishes that other threads see the initialization that happened before publication." }
      ]
    },
    {
      course: "php", slug: "tenant-isolation-boundary", title: "Enforce tenant isolation at the data boundary",
      filename: "index.php", topics: [
        "Derive tenant identity from authenticated server-side context, not a request parameter alone.",
        "Include tenant ownership in every read and write predicate for tenant-owned records.",
        "Use prepared statements for identifiers and values; identifiers still need allow-listing.",
        "Test cross-tenant access as a denial case, not only same-tenant success."
      ],
      concept: "In a multi-tenant service, an object id is not proof that the caller may access that object. Apply authorization at the data-access boundary by binding both the record id and the authenticated tenant id in each query. Keep the tenant id derived from trusted session or token claims, and use the same rule for updates and deletes.",
      example: "$tenantId = $authenticatedUser->tenantId;\n$stmt = $pdo->prepare(\n    'SELECT id, title FROM tasks WHERE tenant_id = :tenant AND id = :id'\n);\n$stmt->execute(['tenant' => $tenantId, 'id' => $taskId]);\n$task = $stmt->fetch();\nif ($task === false) {\n    http_response_code(404);\n    exit;\n}",
      goal: "Load a task only when its id belongs to the authenticated user's tenant, using bound parameters.",
      starter: "$tenantId = $authenticatedUser->tenantId;\n// Prepare a SELECT that requires both tenant_id and task id.\n// Bind both values and handle a missing row without leaking another tenant's data.\n",
      solution: "$tenantId = $authenticatedUser->tenantId;\n$stmt = $pdo->prepare(\n    'SELECT id, title FROM tasks WHERE tenant_id = :tenant AND id = :id'\n);\n$stmt->execute(['tenant' => $tenantId, 'id' => $taskId]);\n$task = $stmt->fetch();\nif ($task === false) {\n    http_response_code(404);\n    exit;\n}",
      checks: [
        ["Take tenant identity from the authenticated user.", /\$tenantId\s*=\s*\$authenticatedUser->tenantId/],
        ["Use a prepared statement for the lookup.", /\$pdo->prepare\s*\(/],
        ["Constrain the query by both tenant and record id.", /WHERE\s+tenant_id\s*=\s*:tenant\s+AND\s+id\s*=\s*:id/i],
        ["Bind both tenant and id values.", /execute\s*\(\s*\[\s*['"]tenant['"]\s*=>\s*\$tenantId[\s\S]*['"]id['"]\s*=>\s*\$taskId/],
        ["Handle a missing record without returning another tenant's row.", /\$task\s*===\s*false[\s\S]*http_response_code\s*\(\s*404/]
      ],
      assessment: [
        { prompt: "Where should tenant identity come from?", correct: "Trusted authenticated server-side context such as validated session or token claims.", wrong: ["An unvalidated tenant_id query parameter by itself.", "The record id, which uniquely proves authorization.", "A hidden form field that the browser submits."], explanation: "Client-controlled fields are not proof of the caller's authorization." },
        { prompt: "Why include tenant_id in the SQL predicate?", correct: "It makes record ownership part of the data access rule for every lookup.", wrong: ["It makes the database encrypt the row automatically.", "It removes the need for prepared statements.", "It guarantees that ids cannot collide."], explanation: "Filtering by both tenant and record prevents a guessed id from crossing tenant boundaries." },
        { prompt: "How should an update to a tenant-owned task be scoped?", correct: "Bind both the task id and authenticated tenant id in the UPDATE predicate.", wrong: ["Update by id only after hiding the button in the UI.", "Trust the submitted tenant id and skip authorization.", "Fetch all rows and filter them in the browser."], explanation: "The same authorization boundary must protect reads and writes." },
        { prompt: "What denial case should a test include?", correct: "A user from one tenant attempts to read or change another tenant's record.", wrong: ["Only a successful same-tenant lookup.", "A database connection with no tables.", "A request with no network latency."], explanation: "Cross-tenant denial is a core security property and needs direct coverage." }
      ]
    },
    {
      course: "cpp", slug: "strong-exception-update", title: "Give a configuration update the strong exception guarantee",
      filename: "main.cpp", topics: [
        "The strong exception guarantee means a failed operation leaves the original observable state unchanged.",
        "Build and validate a candidate value before mutating the live object.",
        "Commit the change with a noexcept swap or another operation with the needed guarantee.",
        "Document the guarantee and verify it across allocation and parsing failures."
      ],
      concept: "An update can fail during file access, parsing, validation, or allocation. If you mutate the live configuration step by step, an exception may leave it half changed. A transactional pattern builds a complete candidate first, validates it, then commits through a non-throwing swap so failure before commit preserves the old value.",
      example: "void replaceSettings(Settings& live, const std::filesystem::path& path) {\n    Settings candidate = loadSettings(path);\n    validate(candidate);\n    live.swap(candidate); // Settings::swap is noexcept.\n}",
      goal: "Load and validate a replacement before committing it with a noexcept swap.",
      starter: "void replaceSettings(Settings& live, const std::filesystem::path& path) {\n    // Build a separate candidate.\n    // Validate it before touching live state.\n    // Commit with the Settings noexcept swap operation.\n}\n",
      solution: "void replaceSettings(Settings& live, const std::filesystem::path& path) {\n    Settings candidate = loadSettings(path);\n    validate(candidate);\n    live.swap(candidate); // Settings::swap is noexcept.\n}\n",
      checks: [
        ["Build a candidate settings object first.", /Settings\s+candidate\s*=\s*loadSettings\s*\(/],
        ["Validate the candidate before changing live state.", /validate\s*\(\s*candidate\s*\)[\s\S]*live\.swap/],
        ["Commit through swap only after validation.", /live\.swap\s*\(\s*candidate\s*\)/],
        ["Use a non-throwing commit operation.", /swap[\s\S]*noexcept/],
        ["Avoid mutating live settings before the candidate is ready.", /Settings\s+candidate[\s\S]*validate\s*\(\s*candidate\s*\)[\s\S]*live\.swap/]
      ],
      assessment: [
        { prompt: "What does the strong exception guarantee promise?", correct: "If an operation fails, the program's observable state remains unchanged.", wrong: ["An operation can never throw.", "Every exception is converted to a warning.", "The program always rolls back external network effects."], explanation: "The guarantee concerns state changes made by the operation; external effects need their own design." },
        { prompt: "Why build a candidate before changing live settings?", correct: "Parsing or validation can fail while the current settings remain intact.", wrong: ["It eliminates the need to validate the new values.", "It makes every copy constant time.", "It forces the compiler to allocate the object on the stack."], explanation: "Work on a separate value isolates failures before the commit point." },
        { prompt: "What property should the commit swap provide for this design?", correct: "It should be non-throwing so commit cannot leave a partial update.", wrong: ["It should always allocate new memory.", "It should ignore invalid configuration.", "It should call the network service twice."], explanation: "A noexcept commit step lets the operation preserve its guarantee after validation." },
        { prompt: "Does this pattern automatically undo a file or network side effect?", correct: "No; external side effects need a separate transactional or compensating strategy.", wrong: ["Yes, swapping local values reverses every external action.", "Only if exceptions are disabled.", "Yes, because C++ destructors retry remote calls."], explanation: "The strong exception guarantee applies to the operation's own state unless external effects are explicitly coordinated." }
      ]
    },
    {
      course: "csharp", slug: "bounded-async-pipeline", title: "Build a bounded async pipeline with backpressure",
      filename: "Program.cs", topics: [
        "Use a bounded Channel<T> to limit queued work and memory growth.",
        "Await writes so producers experience backpressure instead of dropping work silently.",
        "Read with cancellation and complete the writer when production ends.",
        "Choose worker count and queue capacity from resource limits and measured workload."
      ],
      concept: "Starting one task per input can exhaust memory or overwhelm a database. A bounded channel limits queued items; when full, WriteAsync waits, applying backpressure to producers. Consumers read asynchronously with cancellation. The application must define who completes the writer and how worker failures affect the rest of the pipeline.",
      example: "var channel = Channel.CreateBounded<Job>(\n    new BoundedChannelOptions(100) { FullMode = BoundedChannelFullMode.Wait });\n\nasync Task ProduceAsync(IEnumerable<Job> jobs, CancellationToken token) {\n    foreach (var job in jobs)\n        await channel.Writer.WriteAsync(job, token);\n    channel.Writer.Complete();\n}\n\nasync Task ConsumeAsync(CancellationToken token) {\n    await foreach (var job in channel.Reader.ReadAllAsync(token))\n        await ProcessAsync(job, token);\n}",
      goal: "Create a bounded channel, await producer writes, and consume items asynchronously with cancellation.",
      starter: "var channel = Channel.CreateBounded<Job>(\n    new BoundedChannelOptions(100) { FullMode = BoundedChannelFullMode.Wait });\n\nasync Task ProduceAsync(IEnumerable<Job> jobs, CancellationToken token) {\n    // Await each write and complete the writer when production ends.\n}\n\nasync Task ConsumeAsync(CancellationToken token) {\n    // Read asynchronously until completion or cancellation.\n}\n",
      solution: "var channel = Channel.CreateBounded<Job>(\n    new BoundedChannelOptions(100) { FullMode = BoundedChannelFullMode.Wait });\n\nasync Task ProduceAsync(IEnumerable<Job> jobs, CancellationToken token) {\n    foreach (var job in jobs)\n        await channel.Writer.WriteAsync(job, token);\n    channel.Writer.Complete();\n}\n\nasync Task ConsumeAsync(CancellationToken token) {\n    await foreach (var job in channel.Reader.ReadAllAsync(token))\n        await ProcessAsync(job, token);\n}\n",
      checks: [
        ["Create a channel with an explicit capacity.", /Channel\.CreateBounded\s*<\s*Job\s*>/],
        ["Apply backpressure by waiting when the queue is full.", /FullMode\s*=\s*BoundedChannelFullMode\.Wait/],
        ["Await writes with a cancellation token.", /await\s+channel\.Writer\.WriteAsync\s*\(\s*job\s*,\s*token\s*\)/],
        ["Read all items asynchronously with cancellation.", /ReadAllAsync\s*\(\s*token\s*\)/],
        ["Complete the writer after production ends.", /channel\.Writer\.Complete\s*\(\s*\)/]
      ],
      assessment: [
        { prompt: "What does a bounded channel protect against?", correct: "Unbounded queued work consuming memory faster than consumers can process it.", wrong: ["Every possible worker exception.", "Network packet reordering outside the process.", "Invalid C# syntax."], explanation: "A bounded capacity constrains queued items and can slow producers when consumers fall behind." },
        { prompt: "What does FullMode.Wait do when the channel is full?", correct: "A writer waits for capacity rather than silently dropping an item.", wrong: ["The channel expands without limit.", "The reader skips the oldest item.", "The process terminates immediately."], explanation: "Waiting applies backpressure; other full modes have different delivery semantics." },
        { prompt: "Why pass a CancellationToken to writes and reads?", correct: "The pipeline can stop waiting when the operation is cancelled.", wrong: ["It guarantees that all jobs are processed successfully.", "It automatically retries failed jobs.", "It changes the channel into a persistent queue."], explanation: "Cancellation lets the caller coordinate pipeline shutdown." },
        { prompt: "Who should complete the channel writer?", correct: "The producer or coordinator that knows no more items will be written.", wrong: ["Every consumer as soon as it reads one item.", "Any worker after a random delay.", "The channel reader on each loop iteration."], explanation: "Completion signals consumers that the stream has ended." }
      ]
    },
    {
      course: "typescript", slug: "satisfies-plugin-registry", title: "Preserve precise types in a plugin registry",
      filename: "plugins.ts", topics: [
        "Use satisfies to check an object against a contract without replacing its inferred type.",
        "Derive a union of supported plugin names with keyof typeof registry.",
        "Keep plugin inputs unknown until each plugin validates its own boundary.",
        "Prefer a small explicit registry over a dynamic type system that hides runtime behavior."
      ],
      concept: "The satisfies operator verifies that an expression meets a target shape while keeping useful literal and key information inferred. This lets a registry be checked against a shared Plugin contract while still deriving the exact plugin-name union. It does not validate runtime input or prove that a plugin's behavior is correct.",
      example: "type Plugin = { run: (input: unknown) => Promise<unknown> };\nconst registry = {\n  search: { run: async (input: unknown) => String(input) },\n  export: { run: async (input: unknown) => JSON.stringify(input) }\n} satisfies Record<string, Plugin>;\ntype PluginName = keyof typeof registry; // \"search\" | \"export\"",
      goal: "Define a plugin contract, check a registry with satisfies, and infer the exact supported plugin names.",
      starter: "type Plugin = { run: (input: unknown) => Promise<unknown> };\nconst registry = {\n  search: { run: async (input: unknown) => String(input) },\n  export: { run: async (input: unknown) => JSON.stringify(input) }\n  // Check this object against Record<string, Plugin> with satisfies.\n};\n// Derive PluginName from the registry keys.",
      solution: "type Plugin = { run: (input: unknown) => Promise<unknown> };\nconst registry = {\n  search: { run: async (input: unknown) => String(input) },\n  export: { run: async (input: unknown) => JSON.stringify(input) }\n} satisfies Record<string, Plugin>;\ntype PluginName = keyof typeof registry;",
      checks: [
        ["Define a shared Plugin contract.", /type\s+Plugin\s*=\s*\{\s*run\s*:/],
        ["Use satisfies to check the registry without widening it.", /\}\s+satisfies\s+Record\s*<\s*string\s*,\s*Plugin\s*>/],
        ["Keep the registry input boundary typed as unknown.", /run:\s*async\s*\(input:\s*unknown\)/],
        ["Derive the exact plugin-name union with keyof typeof.", /type\s+PluginName\s*=\s*keyof\s+typeof\s+registry/],
        ["Expose both supported plugin keys.", /search[\s\S]*export/]
      ],
      assessment: [
        { prompt: "What does satisfies preserve here?", correct: "The registry's useful inferred key and value details while checking compatibility with Plugin.", wrong: ["Runtime validation of arbitrary JSON input.", "A guarantee that every plugin always succeeds.", "The ability to add keys after the object is frozen."], explanation: "satisfies checks assignability without replacing the expression's inferred type with the target type." },
        { prompt: "What does keyof typeof registry produce?", correct: "A union of the registry's known keys, such as search or export.", wrong: ["A runtime list of plugin implementations.", "A promise that plugin input is valid.", "A string index signature that includes every possible value."], explanation: "The type operator derives names from the declared object shape." }
      ]
    },
    {
      course: "python", slug: "async-generator-lifetimes", title: "Stream async records and close resources early",
      filename: "main.py", topics: [
        "Use async generators to yield records incrementally instead of buffering a full result.",
        "Keep the resource lifetime inside an async context manager.",
        "Use contextlib.aclosing when a consumer may stop before exhausting a generator.",
        "Propagate cancellation and validate each record as it crosses the boundary."
      ],
      concept: "An async generator can provide backpressure by producing the next record only when the consumer asks for it. If a consumer stops early, close the generator explicitly so its async context manager releases the underlying resource promptly. This pattern is useful for files, cursors, and network streams.",
      example: "from contextlib import aclosing\n\nasync def rows(source):\n    async with source:\n        async for line in source:\n            yield parse_record(line)\n\nasync with aclosing(rows(open_async_stream())) as records:\n    async for record in records:\n        if should_stop(record):\n            break\n        process(record)",
      goal: "Yield parsed records incrementally and ensure the source closes even when the consumer breaks early.",
      starter: "from contextlib import aclosing\n\nasync def rows(source):\n    # Own the source inside an async context manager.\n    # Yield one parsed record at a time.\n    ...\n\nasync with aclosing(rows(open_async_stream())) as records:\n    async for record in records:\n        if should_stop(record):\n            break\n",
      solution: "from contextlib import aclosing\n\nasync def rows(source):\n    async with source:\n        async for line in source:\n            yield parse_record(line)\n\nasync with aclosing(rows(open_async_stream())) as records:\n    async for record in records:\n        if should_stop(record):\n            break\n        process(record)",
      checks: [
        ["Define an async generator.", /async\s+def\s+rows\s*\(/],
        ["Manage the underlying source with async with.", /async\s+with\s+source\s*:/],
        ["Consume records asynchronously and incrementally.", /async\s+for\s+line\s+in\s+source/],
        ["Yield each parsed record.", /yield\s+parse_record\s*\(\s*line\s*\)/],
        ["Close early-ending consumers with aclosing.", /async\s+with\s+aclosing\s*\(/]
      ],
      assessment: [
        { prompt: "Why use an async generator for a large stream?", correct: "It yields one item at a time and avoids buffering the entire result.", wrong: ["It guarantees the network never fails.", "It makes every item execute in parallel.", "It converts asynchronous I/O into synchronous I/O."], explanation: "Incremental production can bound memory and let the consumer control pace." },
        { prompt: "Why use aclosing when a consumer may break early?", correct: "It ensures the async generator is closed so its context-managed resource is released promptly.", wrong: ["It automatically retries every failed item.", "It converts a generator into a list.", "It suppresses cancellation from the caller."], explanation: "Explicit closure gives early termination a clear cleanup path." }
      ]
    },
    {
      course: "sql", slug: "optimistic-concurrency", title: "Prevent lost updates with optimistic concurrency",
      filename: "practice.sql", topics: [
        "Add a version column that changes whenever a record is updated.",
        "Include the version read by the client in the UPDATE predicate.",
        "Treat zero affected rows as a conflict and ask the caller to reload or merge.",
        "Do not blindly retry a conflicting write with stale values."
      ],
      concept: "Two users can read the same row and then overwrite one another's changes. Optimistic concurrency detects the race by updating only when the version still matches what the writer read. Incrementing the version in the same statement makes the comparison and change atomic. The application must check the affected-row count and resolve conflicts deliberately.",
      example: "ALTER TABLE documents ADD COLUMN version INTEGER NOT NULL DEFAULT 0;\n\nUPDATE documents\nSET body = :body, version = version + 1\nWHERE id = :id AND version = :expected_version;\n-- If zero rows changed, reload and resolve the conflict.",
      goal: "Write an atomic version-checked update and describe how the application handles a conflict.",
      starter: "-- Change the body and increment version.\n-- Match both the document id and the version previously read.\n-- A zero-row update must be treated as a conflict.\n",
      solution: "ALTER TABLE documents ADD COLUMN version INTEGER NOT NULL DEFAULT 0;\n\nUPDATE documents\nSET body = :body, version = version + 1\nWHERE id = :id AND version = :expected_version;\n-- If zero rows changed, reload and resolve the conflict.",
      checks: [
        ["Update the intended table.", /UPDATE\s+documents/i],
        ["Increment the version in the same statement.", /version\s*=\s*version\s*\+\s*1/i],
        ["Constrain the update by the record id.", /WHERE\s+id\s*=\s*:id/i],
        ["Compare the previously read version.", /version\s*=\s*:expected_version/i],
        ["Document a conflict path for a zero-row update.", /zero rows[\s\S]*conflict/i]
      ],
      assessment: [
        { prompt: "What does the version predicate detect?", correct: "Whether another writer changed the row after this caller read it.", wrong: ["Whether the SQL statement is syntactically valid.", "Whether every database uses row-level locking.", "Whether the body contains valid HTML."], explanation: "A stale expected version causes the update to affect no row." },
        { prompt: "What should the application do when zero rows change?", correct: "Treat it as a conflict and reload, merge, or ask the user to resolve it.", wrong: ["Silently overwrite the row with the stale value.", "Repeat the same write forever without rereading.", "Assume the transaction committed successfully."], explanation: "A blind retry preserves stale data and can recreate the lost update." }
      ]
    },
    {
      course: "rust", slug: "pin-boxed-futures", title: "Represent borrowed async work with Pin",
      filename: "main.rs", topics: [
        "A Future is polled until it is ready; async functions produce futures.",
        "Pin<Box<dyn Future<...>>> can erase a future's concrete type while keeping it pinned.",
        "Preserve the lifetime of any borrowed data captured by the future.",
        "Pin alone does not make code thread-safe; Send and Sync are separate properties."
      ],
      concept: "Some futures are !Unpin because their internal state may depend on its memory location after polling begins. Pin provides an API boundary that prevents moving a pinned value through that pointer. Boxing also gives different concrete futures one erased return type, at a heap-allocation cost. Do not use unsafe pin projection unless you can uphold the required invariants.",
      example: "use std::{future::Future, pin::Pin};\ntype BoxFuture<'a, T> = Pin<Box<dyn Future<Output = T> + Send + 'a>>;\n\nfn lookup<'a>(store: &'a Store, key: &'a str) -> BoxFuture<'a, Option<Record>> {\n    Box::pin(async move { store.read(key).await })\n}",
      goal: "Return a boxed future that keeps the lifetime of borrowed service data in its type.",
      starter: "use std::{future::Future, pin::Pin};\n\ntype BoxFuture<'a, T> =\n    // Use Pin<Box<dyn Future<Output = T> + Send + 'a>>.\n\nfn lookup<'a>(store: &'a Store, key: &'a str) -> BoxFuture<'a, Option<Record>> {\n    // Box and pin the async block so the borrows remain tied to 'a.\n}\n",
      solution: "use std::{future::Future, pin::Pin};\ntype BoxFuture<'a, T> = Pin<Box<dyn Future<Output = T> + Send + 'a>>;\n\nfn lookup<'a>(store: &'a Store, key: &'a str) -> BoxFuture<'a, Option<Record>> {\n    Box::pin(async move { store.read(key).await })\n}\n",
      checks: [
        ["Define an erased Future output type.", /dyn\s+Future\s*<\s*Output\s*=/],
        ["Pin the boxed future.", /Pin\s*<\s*Box\s*</],
        ["Keep the borrowed lifetime on the trait object.", /Future[\s\S]*\+\s*'a/],
        ["Tie the function's borrows to the returned future.", /fn\s+lookup\s*<'a>[\s\S]*store:\s*&'a\s+Store[\s\S]*->\s*BoxFuture<'a/],
        ["Return the async block through Box::pin.", /Box::pin\s*\(\s*async\s+move/]
      ],
      assessment: [
        { prompt: "Why can a future need Pin?", correct: "A future may be !Unpin and rely on its location after polling begins.", wrong: ["Pin makes every future execute on a separate thread.", "Pin validates network data at runtime.", "Pin means the future is guaranteed to finish."], explanation: "Pinning protects address-sensitive values from being moved through the pinned pointer." },
        { prompt: "What does boxing add to this API?", correct: "A uniform erased return type at the cost of allocation and indirection.", wrong: ["A guarantee that the future cannot fail.", "Automatic synchronization between threads.", "A compile-time proof that a database query is indexed."], explanation: "Boxing is useful for API uniformity but has runtime costs to consider." }
      ]
    },
    {
      course: "go", slug: "bounded-retry-policy", title: "Retry transient Go operations safely",
      filename: "retry.go", topics: [
        "Retry only errors classified as transient and operations that are safe to repeat.",
        "Use a bounded attempt count and exponential delay with jitter to avoid retry storms.",
        "Honor context cancellation while waiting and while performing each attempt.",
        "Return the last useful error instead of hiding the original failure."
      ],
      concept: "Retries can improve availability during temporary failures, but they can amplify load and duplicate side effects. Retry only an idempotent operation or one protected by an idempotency key. Stop at a fixed attempt limit, cap exponential delay, add jitter to spread clients out, and make both the operation and wait respect cancellation.",
      example: "func retry(ctx context.Context, attempts int, pause, maxPause time.Duration, call func(context.Context) error) error {\n    if attempts <= 0 || pause <= 0 || maxPause < pause { return errors.New(\"invalid retry limits\") }\n    var lastErr error\n    for attempt := 0; attempt < attempts; attempt++ {\n        if err := ctx.Err(); err != nil { return err }\n        lastErr = call(ctx)\n        if lastErr == nil || !isTransient(lastErr) { return lastErr }\n        if attempt == attempts-1 { break }\n        delay := pause + jitter(pause/2)\n        if delay > maxPause { delay = maxPause }\n        timer := time.NewTimer(delay)\n        select {\n        case <-ctx.Done():\n            if !timer.Stop() { select { case <-timer.C: default: } }\n            return ctx.Err()\n        case <-timer.C:\n        }\n        if pause < maxPause/2 { pause *= 2 } else { pause = maxPause }\n    }\n    return lastErr\n}",
      goal: "Implement bounded retries that stop for permanent errors, honor cancellation, and retain the final error.",
      starter: "func retry(ctx context.Context, attempts int, pause, maxPause time.Duration, call func(context.Context) error) error {\n    // Reject an invalid attempt limit.\n    var lastErr error\n    // Check cancellation, call the operation, and stop on success or permanent failure.\n    // Wait with a jittered timer, cap the exponential delay, and observe ctx.Done().\n    // Return the last operation error.\n    return lastErr\n}\n",
      solution: "func retry(ctx context.Context, attempts int, pause, maxPause time.Duration, call func(context.Context) error) error {\n    if attempts <= 0 || pause <= 0 || maxPause < pause { return errors.New(\"invalid retry limits\") }\n    var lastErr error\n    for attempt := 0; attempt < attempts; attempt++ {\n        if err := ctx.Err(); err != nil { return err }\n        lastErr = call(ctx)\n        if lastErr == nil || !isTransient(lastErr) { return lastErr }\n        if attempt == attempts-1 { break }\n        delay := pause + jitter(pause/2)\n        if delay > maxPause { delay = maxPause }\n        timer := time.NewTimer(delay)\n        select {\n        case <-ctx.Done():\n            if !timer.Stop() { select { case <-timer.C: default: } }\n            return ctx.Err()\n        case <-timer.C:\n        }\n        if pause < maxPause/2 { pause *= 2 } else { pause = maxPause }\n    }\n    return lastErr\n}\n",
      checks: [
        ["Reject invalid retry limits and bound the number of attempts.", /attempts\s*<=\s*0[\s\S]*return\s+errors\.New[\s\S]*attempt\s*<\s*attempts/],
        ["Stop retrying permanent errors.", /!isTransient\s*\(\s*lastErr\s*\)/],
        ["Add jitter and cap each timer delay.", /jitter\s*\(\s*pause\/2\s*\)[\s\S]*delay\s*>\s*maxPause[\s\S]*time\.NewTimer\s*\(\s*delay/],
        ["Return promptly when the context is cancelled.", /case\s+<-ctx\.Done\s*\(\s*\):[\s\S]*return\s+ctx\.Err\s*\(\s*\)/],
        ["Return the final operation error after the limit.", /return\s+lastErr\s*\n\}/]
      ],
      assessment: [
        { prompt: "Which operations are safe to retry automatically?", correct: "Idempotent operations or operations protected against duplicate effects.", wrong: ["Every operation that returned an error.", "Only operations that write money or send messages.", "Operations after the caller has cancelled."], explanation: "A timeout does not prove the remote side did not perform the operation." },
        { prompt: "Why add jitter to exponential backoff?", correct: "It spreads retry timing so many clients do not retry together in synchronized bursts.", wrong: ["It guarantees each retry succeeds.", "It lowers the maximum attempt count automatically.", "It makes a permanent error transient."], explanation: "Jitter reduces synchronized load spikes during an outage." }
      ]
    },
    {
      course: "javascript", slug: "prototype-safe-config", title: "Parse configuration without prototype pollution",
      filename: "settings.js", topics: [
        "Treat parsed JSON as untrusted data and validate its outer shape.",
        "Copy only allow-listed keys into a null-prototype dictionary or explicit typed object.",
        "Validate the type and range of each accepted value.",
        "Avoid merging arbitrary object keys into privileged application objects."
      ],
      concept: "JSON.parse creates data, but the resulting values still need validation before use. Generic recursive merges can interact badly with prototype-related keys such as __proto__. An allow-list and a null-prototype destination avoid inheriting unexpected properties; validate each field before the application trusts it.",
      example: "function parseSettings(text) {\n  const input = JSON.parse(text);\n  if (input === null || typeof input !== \"object\" || Array.isArray(input)) {\n    throw new TypeError(\"settings must be an object\");\n  }\n  const allowed = new Set([\"theme\", \"locale\"]);\n  const settings = Object.create(null);\n  for (const [key, value] of Object.entries(input)) {\n    if (!allowed.has(key)) continue;\n    if (typeof value !== \"string\") throw new TypeError(`invalid ${key}`);\n    settings[key] = value;\n  }\n  return settings;\n}",
      goal: "Validate a parsed object, copy allow-listed string settings into a null-prototype object, and reject invalid values.",
      starter: "function parseSettings(text) {\n  const input = JSON.parse(text);\n  // Reject null, arrays, and non-object input.\n  // Copy only theme and locale into Object.create(null).\n  // Validate each accepted value as a string.\n}\n",
      solution: "function parseSettings(text) {\n  const input = JSON.parse(text);\n  if (input === null || typeof input !== \"object\" || Array.isArray(input)) {\n    throw new TypeError(\"settings must be an object\");\n  }\n  const allowed = new Set([\"theme\", \"locale\"]);\n  const settings = Object.create(null);\n  for (const [key, value] of Object.entries(input)) {\n    if (!allowed.has(key)) continue;\n    if (typeof value !== \"string\") throw new TypeError(`invalid ${key}`);\n    settings[key] = value;\n  }\n  return settings;\n}",
      checks: [
        ["Reject null, arrays, and non-object input.", /input\s*===\s*null[\s\S]*Array\.isArray\s*\(\s*input\s*\)/],
        ["Create a null-prototype destination object.", /Object\.create\s*\(\s*null\s*\)/],
        ["Allow-list keys before copying them.", /allowed\.has\s*\(\s*key\s*\)/],
        ["Validate accepted values before assignment.", /typeof\s+value\s*!==\s*["']string["'][\s\S]*settings\[key\]\s*=/],
        ["Iterate parsed own entries rather than spreading arbitrary keys.", /Object\.entries\s*\(\s*input\s*\)/]
      ],
      assessment: [
        { prompt: "Why use a null-prototype destination object?", correct: "It avoids inherited properties while storing the allow-listed settings.", wrong: ["It validates every value automatically.", "It encrypts the settings object.", "It makes JSON.parse reject arrays."], explanation: "A null prototype reduces inherited-property surprises; explicit validation is still required." },
        { prompt: "Why is an allow-list safer than copying every parsed key?", correct: "Only expected fields enter trusted application state.", wrong: ["It guarantees that every field has a string value.", "It makes malicious input impossible at the network layer.", "It lets the code skip parsing errors."], explanation: "Allow-listing limits the data shape, while value validation checks each field's meaning." }
      ]
    },
    {
      course: "java", slug: "completable-future-fanout", title: "Compose asynchronous Java service calls",
      filename: "Dashboard.java", topics: [
        "Start independent CompletableFuture operations before combining their results.",
        "Use thenCombine when the next result needs both independent values.",
        "Set a bounded timeout and translate asynchronous failures at the service boundary.",
        "Cancellation of a dependent future does not always stop the underlying I/O operation."
      ],
      concept: "Independent remote calls can overlap, then combine into one response. CompletableFuture provides composition without blocking the request thread, but error propagation and timeouts must be explicit. A timeout on the composed future does not guarantee that every underlying HTTP client has cancelled its socket operation; pass cancellation and deadlines to the actual client too.",
      example: "CompletableFuture<Profile> profile = client.profile(userId);\nCompletableFuture<List<Order>> orders = client.orders(userId);\nreturn profile.thenCombine(orders, Dashboard::new)\n    .orTimeout(2, TimeUnit.SECONDS)\n    .exceptionally(error -> {\n        throw new CompletionException(new DashboardLoadException(error));\n    });",
      goal: "Start two independent futures, combine their results, apply a deadline, and preserve failure information.",
      starter: "CompletableFuture<Profile> profile = client.profile(userId);\nCompletableFuture<List<Order>> orders = client.orders(userId);\n// Combine into Dashboard only after both futures complete.\n// Add a bounded timeout and translate the error while retaining its cause.\n",
      solution: "CompletableFuture<Profile> profile = client.profile(userId);\nCompletableFuture<List<Order>> orders = client.orders(userId);\nreturn profile.thenCombine(orders, Dashboard::new)\n    .orTimeout(2, TimeUnit.SECONDS)\n    .exceptionally(error -> {\n        throw new CompletionException(new DashboardLoadException(error));\n    });",
      checks: [
        ["Start both independent operations before combining.", /client\.profile\s*\([\s\S]*client\.orders\s*\(/],
        ["Combine the results with thenCombine.", /thenCombine\s*\(\s*orders/],
        ["Set a finite timeout.", /orTimeout\s*\(\s*2\s*,\s*TimeUnit\.SECONDS\s*\)/],
        ["Preserve the asynchronous failure as a cause.", /CompletionException\s*\(\s*new\s+DashboardLoadException\s*\(\s*error\s*\)/],
        ["Avoid blocking with join or get in the request path.", /thenCombine[\s\S]*orTimeout/]
      ],
      assessment: [
        { prompt: "When is thenCombine useful?", correct: "When two independent futures can run concurrently and the next value needs both results.", wrong: ["When the second operation needs the first result to start.", "When both operations must run on the same thread.", "When failures should be silently ignored."], explanation: "thenCombine expresses a join point for independent asynchronous work." },
        { prompt: "What does orTimeout guarantee about an underlying network call?", correct: "It bounds the future's completion wait, but the client operation may need separate cancellation.", wrong: ["It always closes every remote socket immediately.", "It retries the call until it succeeds.", "It makes the remote service return an HTTP timeout status."], explanation: "Timeout and cancellation propagation depend on the underlying client and operation." }
      ]
    },
    {
      course: "php", slug: "transactional-outbox", title: "Publish events with a transactional outbox",
      filename: "Outbox.php", topics: [
        "Commit a business change and an outbox row in the same database transaction.",
        "Publish outbox rows asynchronously after the transaction commits.",
        "Make consumers idempotent because delivery can be repeated.",
        "Track retries and dead-letter permanently failing messages instead of discarding them."
      ],
      concept: "A database write followed by a message-broker publish has a failure gap: the database may commit while publishing fails, or publishing may succeed before the database rolls back. The outbox pattern stores the business change and a message record atomically, then a worker publishes pending records. Delivery is usually at least once, so consumers must handle duplicates.",
      example: "$pdo->beginTransaction();\ntry {\n    $payment = $pdo->prepare('INSERT INTO payments (order_id, amount) VALUES (:order, :amount)');\n    $payment->execute(['order' => $orderId, 'amount' => $amount]);\n    $event = $pdo->prepare('INSERT INTO outbox (event_key, payload) VALUES (:key, :payload)');\n    $event->execute(['key' => $eventKey, 'payload' => $payload]);\n    $pdo->commit();\n} catch (Throwable $error) {\n    if ($pdo->inTransaction()) $pdo->rollBack();\n    throw $error;\n}",
      goal: "Insert a business record and its outbox event in one transaction, rolling back both on failure.",
      starter: "$pdo->beginTransaction();\ntry {\n    // Insert the payment.\n    // Insert an outbox row with a stable event key.\n    // Commit after both inserts succeed.\n} catch (Throwable $error) {\n    // Roll back if still in a transaction, then rethrow.\n}\n",
      solution: "$pdo->beginTransaction();\ntry {\n    $payment = $pdo->prepare('INSERT INTO payments (order_id, amount) VALUES (:order, :amount)');\n    $payment->execute(['order' => $orderId, 'amount' => $amount]);\n    $event = $pdo->prepare('INSERT INTO outbox (event_key, payload) VALUES (:key, :payload)');\n    $event->execute(['key' => $eventKey, 'payload' => $payload]);\n    $pdo->commit();\n} catch (Throwable $error) {\n    if ($pdo->inTransaction()) $pdo->rollBack();\n    throw $error;\n}\n",
      checks: [
        ["Begin one database transaction.", /\$pdo->beginTransaction\s*\(\s*\)/],
        ["Use prepared statements for the business insert and outbox insert.", /INSERT\s+INTO\s+payments[\s\S]*INSERT\s+INTO\s+outbox/i],
        ["Commit only after both records are inserted.", /INSERT\s+INTO\s+outbox[\s\S]*\$pdo->commit\s*\(/i],
        ["Roll back a failed transaction and rethrow.", /rollBack\s*\([\s\S]*throw\s+\$error/],
        ["Use a stable event key for deduplication.", /event_key[\s\S]*\$eventKey/]
      ],
      assessment: [
        { prompt: "What failure gap does the outbox pattern address?", correct: "The business row can commit while publishing its related message fails, or vice versa.", wrong: ["A SQL query can return rows in a different order.", "A PHP file can contain a syntax error.", "A consumer can never process messages asynchronously."], explanation: "Writing the business change and outbox row together makes the publication intent durable." },
        { prompt: "Why should an outbox consumer be idempotent?", correct: "A publisher can retry after an uncertain result, so a message may be delivered more than once.", wrong: ["Transactions never commit successfully.", "Outbox rows are always delivered in reverse order.", "A unique event key prevents the consumer from running."], explanation: "At-least-once delivery requires duplicate-safe processing." }
      ]
    },
    {
      course: "cpp", slug: "pimpl-abi-boundary", title: "Stabilize a C++ library boundary with pImpl",
      filename: "engine.hpp", topics: [
        "Use a private implementation object to reduce header dependencies and hide representation.",
        "Define the destructor out of line where the implementation type is complete.",
        "Make copy and move behavior explicit for ownership-bearing public types.",
        "pImpl can reduce rebuild impact and some ABI exposure, but it adds indirection and allocation."
      ],
      concept: "A library header that exposes every private field couples callers to implementation details and can trigger broad rebuilds. The pointer-to-implementation pattern keeps the implementation incomplete in the public header. With unique_ptr, define destruction out of line where Impl is complete and explicitly decide whether the public type is copyable or movable.",
      example: "class Engine {\n    struct Impl;\n    std::unique_ptr<Impl> impl_;\npublic:\n    Engine();\n    ~Engine(); // defined in the .cpp after Impl is complete\n    Engine(Engine&&) noexcept;\n    Engine& operator=(Engine&&) noexcept;\n    Engine(const Engine&) = delete;\n    Engine& operator=(const Engine&) = delete;\n    void run();\n};",
      goal: "Declare a pImpl-based class with explicit ownership operations and an out-of-line destructor.",
      starter: "class Engine {\n    // Forward-declare private Impl and own it with unique_ptr.\npublic:\n    Engine();\n    // Declare destruction and move operations.\n    // Delete copying unless you implement a deliberate deep copy.\n    void run();\n};\n",
      solution: "class Engine {\n    struct Impl;\n    std::unique_ptr<Impl> impl_;\npublic:\n    Engine();\n    ~Engine();\n    Engine(Engine&&) noexcept;\n    Engine& operator=(Engine&&) noexcept;\n    Engine(const Engine&) = delete;\n    Engine& operator=(const Engine&) = delete;\n    void run();\n};\n",
      checks: [
        ["Forward-declare the implementation type privately.", /struct\s+Impl\s*;/],
        ["Own the implementation with unique_ptr.", /std::unique_ptr\s*<\s*Impl\s*>/],
        ["Declare destruction for an out-of-line definition.", /~Engine\s*\(\s*\)\s*;/],
        ["Make move operations explicit.", /Engine\s*\(\s*Engine&&\s*\)\s*noexcept/],
        ["Delete copying when the implementation has unique ownership.", /Engine\s*\(\s*const\s+Engine&\s*\)\s*=\s*delete/]
      ],
      assessment: [
        { prompt: "Why define a unique_ptr-owning pImpl destructor out of line?", correct: "The implementation type must be complete where unique_ptr destroys it.", wrong: ["The linker requires every C++ destructor to be inline.", "A forward declaration automatically allocates the implementation.", "The destructor is responsible for compiling the header."], explanation: "Defining the destructor in the implementation file makes Impl complete at the destruction point." },
        { prompt: "What is one cost of pImpl?", correct: "An extra level of indirection and usually a separate allocation.", wrong: ["It makes public data members immutable.", "It guarantees binary compatibility across all compiler versions.", "It removes the need to manage copying and moving."], explanation: "pImpl reduces representation exposure but has layout and runtime trade-offs." }
      ]
    },
    {
      course: "csharp", slug: "cancellable-async-stream", title: "Stream records with IAsyncEnumerable",
      filename: "Records.cs", topics: [
        "Use IAsyncEnumerable<T> to expose values incrementally from an asynchronous source.",
        "Use EnumeratorCancellation so cancellation reaches the iterator body.",
        "The cancellation-aware StreamReader overload in this example requires .NET 8 or newer.",
        "Dispose resources with using so early enumeration exit still cleans up.",
        "Document whether the iterator owns the stream or leaves it open."
      ],
      concept: "An async iterator can stream a large file or response without loading all records into memory. EnumeratorCancellation forwards the token supplied by WithCancellation into the iterator. A using declaration is disposed when enumeration finishes, is cancelled, or the consumer stops early. Ownership of the underlying stream should be explicit.",
      example: "static async IAsyncEnumerable<string> ReadLinesAsync(\n    Stream stream,\n    [EnumeratorCancellation] CancellationToken token = default)\n{\n    using var reader = new StreamReader(stream, Encoding.UTF8, true, 1024, leaveOpen: true);\n    while (await reader.ReadLineAsync(token) is { } line)\n        yield return line;\n}\n\nawait foreach (var line in ReadLinesAsync(stream, token).WithCancellation(token))\n    Process(line);",
      goal: "Implement an async iterator that reads incrementally, honors cancellation, and disposes its reader while leaving the caller's stream open.",
      starter: "static async IAsyncEnumerable<string> ReadLinesAsync(\n    Stream stream,\n    [EnumeratorCancellation] CancellationToken token = default)\n{\n    // Create a reader that leaves the caller-owned stream open.\n    // Read one line at a time with the cancellation token and yield it.\n}\n",
      solution: "static async IAsyncEnumerable<string> ReadLinesAsync(\n    Stream stream,\n    [EnumeratorCancellation] CancellationToken token = default)\n{\n    using var reader = new StreamReader(stream, Encoding.UTF8, true, 1024, leaveOpen: true);\n    while (await reader.ReadLineAsync(token) is { } line)\n        yield return line;\n}\n",
      checks: [
        ["Return an asynchronous stream of records.", /IAsyncEnumerable\s*<\s*string\s*>/],
        ["Forward enumeration cancellation to the iterator.", /\[EnumeratorCancellation\]\s+CancellationToken\s+token/],
        ["Use a disposable reader with leaveOpen enabled.", /using\s+var\s+reader\s*=\s*new\s+StreamReader[\s\S]*leaveOpen:\s*true/],
        ["Read one line asynchronously with cancellation.", /ReadLineAsync\s*\(\s*token\s*\)/],
        ["Yield each line instead of collecting a full list.", /yield\s+return\s+line/]
      ],
      assessment: [
        { prompt: "What does IAsyncEnumerable<T> provide?", correct: "An asynchronous sequence that yields values as the consumer requests them.", wrong: ["A database transaction over every element.", "A guarantee that all values fit in memory.", "A synchronous collection with automatic sorting."], explanation: "Async iteration supports incremental I/O and backpressure from the consumer." },
        { prompt: "Why use EnumeratorCancellation?", correct: "It forwards the token supplied during enumeration into the async iterator.", wrong: ["It prevents the consumer from stopping early.", "It makes every yielded value immutable.", "It converts cancellation into normal end-of-file."], explanation: "The iterator can then pass cancellation to the underlying read operation." }
      ]
    }
  ];

  const filenames = {
    typescript: "main.ts", python: "main.py", sql: "practice.sql", rust: "main.rs", go: "main.go",
    javascript: "main.js", java: "Main.java", php: "index.php", cpp: "main.cpp", csharp: "Program.cs"
  };

  function buildMasteryLesson(course, module) {
    const topics = module.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join("");
    const checks = module.checks.map(([text, pattern], index) => ({
      id: `${course.id}-master-${module.slug}-check-${index + 1}`,
      text,
      hint: pattern.source.replace(/\\s\*/g, " ").replace(/\\s\+/g, " "),
      test: (code) => pattern.test(code)
    }));
    return {
      id: `${course.id}-master-${module.slug}`,
      title: module.title,
      badge: "MASTER CLASS",
      learningTopics: module.topics,
      filename: module.filename || filenames[course.id],
      command: "Mastery source review",
      runnerMode: "guided",
      sourceCheckOnly: true,
      behavioralTests: [],
      capstone: false,
      narrative: `<p>${escapeHtml(module.concept)}</p><section class="lesson-study-card"><h2>Mastery goals</h2><ul>${topics}</ul></section><section class="lesson-study-card"><h2>Worked example</h2><pre><code>${escapeHtml(module.example)}</code></pre><p>Trace the ownership, ordering, failure, or type guarantees before changing the code.</p></section><section class="lesson-study-card"><h2>Your challenge</h2><p>${escapeHtml(module.goal)}</p><p>${escapeHtml(module.challenge || "After the checks pass, change one assumption and explain how the design should respond.")}</p></section><details class="lesson-recall"><summary>Common failure modes</summary><p>${escapeHtml(module.watchFor || "Do not rely on one happy-path example. State the assumptions, check failure behavior, and explain the trade-offs of the chosen design.")}</p></details>`,
      starterCode: module.starter,
      solutionCode: module.solution,
      tasks: checks
    };
  }

  modules.forEach((module) => {
    const course = CODECADEMY_COURSES[module.course];
    if (!course) return;
    let unit = course.units.find((candidate) => candidate.id === `${course.id}-mastery`);
    if (!unit) {
      unit = { id: `${course.id}-mastery`, title: "Mastery and Specialization", lessons: [] };
      course.units.push(unit);
    }
    if (unit.lessons.some((candidate) => candidate.id === `${course.id}-master-${module.slug}`)) return;
    const lesson = buildMasteryLesson(course, module);
    const choicesFor = (item, index) => {
      const choices = [item.correct, ...item.wrong];
      const shift = (index * 3 + 1) % choices.length;
      return { choices: choices.slice(shift).concat(choices.slice(0, shift)), answer: (choices.length - shift) % choices.length };
    };
    const assessment = module.assessment.map((item, index) => ({
      prompt: item.prompt,
      ...choicesFor(item, index),
      explanation: item.explanation
    }));
    const checkpointIndex = unit.lessons.findIndex((candidate) => candidate.assessmentOnly);
    if (checkpointIndex >= 0) {
      unit.lessons.splice(checkpointIndex, 0, lesson);
      unit.lessons[checkpointIndex + 1].assessment.push(...assessment);
    } else {
      unit.lessons.push(lesson, {
        id: `${course.id}-checkpoint-mastery`,
        title: "Mastery and specialization review",
        badge: "REVIEW",
        assessmentOnly: true,
        assessment,
        tasks: [],
        learningTopics: [],
        narrative: `<p><strong>Mastery stage review.</strong> Close the examples and answer from memory. This review checks whether you can explain the advanced techniques, their limits, and the failure cases they must handle. You need at least 75% to complete the stage.</p><section class="lesson-study-card"><h2>Mastery exit goals</h2><p>Implement the lessons' designs in your language, explain their safety and performance assumptions, and describe an alternative with its trade-offs.</p></section>`
      });
    }
  });
})();
