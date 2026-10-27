/* Final portfolio capstones: apply each track's advanced ideas in a cohesive system. */
(() => {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);

  const projects = [
    {
      course: "typescript", slug: "workflow-engine", title: "Portfolio: a typed workflow engine", filename: "workflow.ts",
      concept: "Build a small workflow engine that accepts typed events, validates external input at runtime, and lets registered steps run asynchronously. Keep the public types useful without pretending they validate JSON by themselves.",
      goal: "Deliver a reusable workflow package with explicit state transitions, validated configuration, cancellation, and tests that exercise both success and failure.",
      topics: ["Model workflow states and events with discriminated unions.", "Use satisfies to check plugin registries while preserving useful literal types.", "Validate JSON and plugin configuration at runtime before trusting it.", "Represent expected failures explicitly and keep asynchronous boundaries cancellable.", "Test public behavior and type contracts separately; document extension points."],
      example: "type Event = { type: \"start\" } | { type: \"finish\"; output: string };\n\nfunction transition(state: \"idle\" | \"running\", event: Event) {\n  if (state === \"idle\" && event.type === \"start\") return \"running\" as const;\n  if (state === \"running\" && event.type === \"finish\") return \"idle\" as const;\n  throw new Error(`Invalid transition: ${state} / ${event.type}`);\n}",
      starter: "type WorkflowEvent =\n  | { type: \"start\"; id: string }\n  | { type: \"complete\"; id: string; result: unknown }\n  | { type: \"fail\"; id: string; message: string };\n\n// TODO: define workflow state and typed step contracts.\n// TODO: validate unknown input before turning it into WorkflowEvent.\n// TODO: add an async runner that accepts AbortSignal and returns a Result.",
      solution: "type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\ntype WorkflowState = { status: \"idle\" } | { status: \"running\"; id: string } | { status: \"done\"; id: string; result: unknown };\ntype Step = (input: unknown, signal: AbortSignal) => Promise<unknown>;\nconst plugins = { validate: async (value: unknown) => value } satisfies Record<string, Step>;\n// Keep JSON validation at the boundary, then run transitions through a tested state machine.",
      checks: [
        ["Model valid workflow states with a discriminated union.", "Design state variants around a status discriminant.", /type\s+\w*State\s*=\s*\{[\s\S]*status\s*:/],
        ["Define a typed event contract and explicit success or error result.", "Use a union for event kinds and a Result<T, E> shape.", /type\s+\w*Event\s*=\s*[\s\S]*\|[\s\S]*type\s+Result\s*</],
        ["Check the plugin registry with satisfies.", "const plugins = { ... } satisfies Record<...>", /satisfies\s+Record\s*</],
        ["Validate unknown external input at runtime.", "A parser or type guard should accept unknown and narrow it.", /(?:unknown)[\s\S]*(?:function\s+is\w+|function\s+parse\w+|safeParse|validate)/],
        ["Pass cancellation into asynchronous workflow steps.", "Use AbortSignal as an input and check or forward it.", /AbortSignal/],
        ["Test both invalid transitions and a successful workflow.", "Add public behavior tests for a rejected and accepted transition.", /(?:test\s*\(|it\s*\(|describe\s*\()[\s\S]*(?:invalid|reject|throws)[\s\S]*(?:test\s*\(|it\s*\(|describe\s*\()[\s\S]*(?:success|complete|resolves)/i]
      ],
      assessment: [
        { prompt: "Why does a workflow engine still need to validate JSON at runtime?", correct: "TypeScript types are erased and external data can violate the declared shape.", wrong: ["Discriminated unions only work after JSON is written to disk.", "The compiler validates data received over the network.", "Runtime validation prevents every possible logic error."], explanation: "Types help trusted code; runtime boundaries must check untrusted values." },
        { prompt: "What does satisfies provide for a plugin registry?", correct: "It checks compatibility with a contract while keeping more specific inferred types.", wrong: ["It converts values into runtime-validated plugins.", "It disables checking for the registry.", "It guarantees asynchronous plugins cannot fail."], explanation: "satisfies checks the declared contract without broadly widening the expression." }
      ]
    },
    {
      course: "python", slug: "resilient-ingestion", title: "Portfolio: a resilient async ingestion pipeline", filename: "pipeline.py",
      concept: "Build an ingestion pipeline that reads records incrementally, validates each record, limits concurrent work, and persists results safely. Structured task ownership and cancellation should make partial failures understandable.",
      goal: "Create a testable CLI pipeline with bounded concurrency, clear invalid-record handling, atomic output, and a short operational guide.",
      topics: ["Separate parsing, validation, transformation, persistence, and command-line I/O.", "Use async generators for incremental input and TaskGroup for owned child tasks.", "Bound concurrency with a semaphore or queue rather than creating unlimited tasks.", "Preserve cancellation and distinguish bad records from infrastructure failures.", "Persist safely and test malformed input, interruption, and repeatable runs."],
      example: "async def process_all(records, limit=8):\n    semaphore = asyncio.Semaphore(limit)\n\n    async def bounded(record):\n        async with semaphore:\n            return await transform(record)\n\n    async with asyncio.TaskGroup() as group:\n        tasks = [group.create_task(bounded(record)) for record in records]\n    return [task.result() for task in tasks]",
      starter: "from collections.abc import AsyncIterator\nfrom pathlib import Path\nimport asyncio\n\nasync def read_records(path: Path) -> AsyncIterator[dict]:\n    # Yield one decoded record at a time; do not load the full input file.\n    raise NotImplementedError\n\nasync def ingest(path: Path, output: Path, limit: int = 8) -> int:\n    # Validate, transform with bounded concurrency, and save atomically.\n    raise NotImplementedError",
      solution: "async def ingest(records, limit=8):\n    semaphore = asyncio.Semaphore(limit)\n    async def one(record):\n        async with semaphore:\n            return await transform(validate(record))\n    async with asyncio.TaskGroup() as group:\n        tasks = [group.create_task(one(record)) async for record in records]\n    return [task.result() for task in tasks]\n# Write to a temporary sibling file, flush it, then replace the destination.",
      checks: [
        ["Expose input as an async iterator rather than a full in-memory list.", "Use AsyncIterator or AsyncGenerator and yield records incrementally.", /Async(?:Iterator|Generator)\s*<|async\s+def\s+\w+[\s\S]*yield\s/],
        ["Validate each record before transforming it.", "Keep validation in the per-record pipeline.", /validate\s*\([\s\S]*transform\s*\(/],
        ["Bound work and give related tasks a TaskGroup owner.", "Use Semaphore or a bounded Queue along with TaskGroup.", /asyncio\.Semaphore|asyncio\.Queue[\s\S]*TaskGroup|TaskGroup[\s\S]*asyncio\.Semaphore/],
        ["Handle malformed records distinctly from cancellation.", "Catch the expected data error; allow CancelledError through.", /(?:ValueError|JSONDecodeError)[\s\S]*(?:raise|continue|append)[\s\S]*CancelledError|CancelledError[\s\S]*raise/],
        ["Replace output atomically after writing a temporary file.", "Write a temporary sibling and call replace after a successful write.", /(?:\.replace\s*\(|os\.replace\s*\()[\s\S]*(?:tmp|temp)/i],
        ["Test invalid data and a cancellation or persistence failure.", "Include tests that cover input rejection and a failure path.", /def\s+test_\w+[\s\S]*(?:invalid|malformed|ValueError)[\s\S]*def\s+test_\w+[\s\S]*(?:cancel|fail|error)/i]
      ],
      assessment: [
        { prompt: "Why put a limit on concurrent ingestion tasks?", correct: "It controls resource use such as memory, open files, and downstream service load.", wrong: ["It guarantees that tasks complete in input order.", "It makes cancellation unnecessary.", "It prevents every malformed record."], explanation: "Concurrency limits protect the process and systems it calls." },
        { prompt: "Why write to a temporary file before replacing the final output?", correct: "A failed or interrupted write is less likely to leave the final file partially overwritten.", wrong: ["A temporary file automatically validates record schemas.", "Atomic replacement guarantees a database transaction.", "It prevents permission errors on every operating system."], explanation: "Atomic replacement improves file integrity, though exact guarantees depend on the filesystem." }
      ]
    },
    {
      course: "sql", slug: "booking-ledger", title: "Portfolio: a concurrent booking and audit system", filename: "booking.sql",
      concept: "Design a booking database where constraints protect core invariants, writes remain correct under concurrent updates, and reports are explainable and measurable. The application and database must agree on what counts as a valid booking.",
      goal: "Deliver a schema, migration, transaction examples, analytical queries, indexes, and a repeatable concurrency and integrity review.",
      topics: ["Normalize customers, inventory, bookings, and append-only audit events.", "Use foreign keys, checks, uniqueness, and NOT NULL constraints to encode invariants.", "Use transactions and optimistic concurrency to prevent lost updates.", "Use CTEs and window functions for audit and utilization reports.", "Inspect query plans, choose indexes from query shapes, and document engine-specific assumptions."],
      example: "UPDATE inventory\nSET available = available - :quantity, version = version + 1\nWHERE item_id = :item_id\n  AND available >= :quantity\n  AND version = :expected_version;\n-- Treat zero changed rows as a conflict or invalid request.",
      starter: "-- Create inventory, bookings, and booking_events.\n-- Add keys, checks, and unique constraints for business invariants.\n-- Write a parameterized optimistic update and record the event in one transaction.\n-- Add a utilization report and inspect its query plan.",
      solution: "BEGIN;\nUPDATE inventory SET available = available - :qty, version = version + 1\nWHERE item_id = :id AND available >= :qty AND version = :expected;\n-- Check affected row count before inserting booking and audit event.\nCOMMIT;\n-- Add foreign keys, CHECK constraints, parameterized reports, and measured indexes.",
      checks: [
        ["Create related tables with primary and foreign keys.", "Model inventory, bookings, and audit events with referential integrity.", /CREATE\s+TABLE\s+inventory[\s\S]*CREATE\s+TABLE\s+bookings[\s\S]*CREATE\s+TABLE\s+\w*event/i],
        ["Encode quantity and uniqueness invariants in the schema.", "Use CHECK and UNIQUE constraints rather than trusting only application code.", /CHECK\s*\([\s\S]*UNIQUE\s*\(/i],
        ["Use a version predicate to prevent a lost update.", "Update only when the expected version matches; check affected rows.", /version\s*=\s*version\s*\+\s*1[\s\S]*version\s*=\s*:/i],
        ["Commit booking changes and their audit event together.", "A transaction should include both the business row and audit event.", /BEGIN[\s\S]*INSERT\s+INTO\s+bookings[\s\S]*INSERT\s+INTO\s+\w*event[\s\S]*COMMIT/i],
        ["Build a report with a CTE or window function.", "Summarize booking utilization over a meaningful time window.", /(?:WITH\s+\w+\s+AS|OVER\s*\()/i],
        ["Add a query-specific index and inspect its plan.", "Use EXPLAIN on the report and explain the index trade-off.", /CREATE\s+INDEX[\s\S]*EXPLAIN/i]
      ],
      assessment: [
        { prompt: "What does an optimistic version predicate protect against?", correct: "It detects that a row changed since it was read so a stale write does not silently overwrite newer data.", wrong: ["It encrypts the row during a transaction.", "It guarantees every transaction succeeds immediately.", "It replaces the need for foreign keys."], explanation: "A version check turns a stale write into a visible conflict." },
        { prompt: "Why keep both schema constraints and application validation?", correct: "Application validation gives useful feedback while database constraints protect invariants across all writers.", wrong: ["Constraints are only needed for read-only data.", "Application validation automatically creates indexes.", "Database constraints make transactions unnecessary."], explanation: "The database is the final shared authority for stored-data invariants." }
      ]
    },
    {
      course: "rust", slug: "bounded-job-runtime", title: "Portfolio: a bounded concurrent job runtime", filename: "runtime.rs",
      concept: "Build a reusable job runtime that accepts work, applies backpressure, reports typed failures, and shuts down predictably. Treat thread safety, resource ownership, and cancellation as public API guarantees.",
      goal: "Deliver a library crate with a bounded worker pool, documented Send and Sync bounds, graceful shutdown, error reporting, and stress-oriented tests.",
      topics: ["Separate job submission, worker execution, and result reporting into clear types.", "Use bounded channels to apply backpressure instead of unbounded queues.", "State Send, Sync, and 'static bounds at the thread boundary.", "Use ownership and RAII to close channels, join workers, and release resources.", "Test shutdown, worker errors, full queues, and concurrent submissions without relying on timing luck."],
      example: "use std::sync::mpsc::sync_channel;\nuse std::thread;\n\nlet (tx, rx) = sync_channel::<Job>(32);\nlet worker = thread::spawn(move || {\n    while let Ok(job) = rx.recv() {\n        process(job);\n    }\n});\ndrop(tx);\nworker.join().expect(\"worker panicked\");",
      starter: "use std::sync::mpsc::{sync_channel, SyncSender};\n\n#[derive(Debug)]\npub enum SubmitError { Full, Closed }\n\npub struct Runtime {\n    // Own a bounded sender and worker join handles.\n}\n\nimpl Runtime {\n    pub fn submit(&self, job: Job) -> Result<(), SubmitError> {\n        // Report backpressure and closed-runtime cases explicitly.\n        todo!()\n    }\n    pub fn shutdown(self) {\n        // Close submission and join every worker.\n    }\n}",
      solution: "use std::sync::mpsc::sync_channel;\n// Create a bounded queue so submission can be rejected or blocked by policy.\n// Move the receiver to a worker; keep all JoinHandles in the owning Runtime.\n// shutdown consumes the runtime, drops senders, and joins workers.\n// Require Send + 'static for jobs that cross the thread boundary.",
      checks: [
        ["Represent expected submission failures with a typed enum and Result.", "Include Full and Closed or equivalent variants.", /enum\s+\w*Error[\s\S]*Full[\s\S]*Closed[\s\S]*Result\s*</],
        ["Use a bounded channel for queued work.", "Prefer sync_channel or another explicitly bounded queue.", /sync_channel\s*\(|(?:bounded|capacity)\s*[:=(]/],
        ["Enforce Send and 'static bounds where work crosses threads.", "Put the bounds on the job or worker API boundary.", /Send\s*\+\s*'static|Send\s*,\s*'static/],
        ["Make shutdown close work input and join worker threads.", "Store JoinHandles and observe their completion.", /JoinHandle[\s\S]*\.join\s*\(/],
        ["Avoid holding a shared lock while running arbitrary job code.", "Keep lock scope short and execute the job after releasing the guard.", /(?:drop\s*\(\w+\)|\{[\s\S]*\})[\s\S]*process\s*\(/],
        ["Test backpressure, worker failure, and shutdown behavior.", "Include deterministic tests for queue and lifecycle outcomes.", /#\[test\][\s\S]*(?:Full|full|capacity)[\s\S]*#\[test\][\s\S]*(?:shutdown|join|panic)/]
      ],
      assessment: [
        { prompt: "What does a bounded queue add to a job runtime?", correct: "A defined limit on queued work that creates backpressure when producers outpace workers.", wrong: ["A guarantee that every job completes successfully.", "Automatic persistence of jobs to disk.", "A guarantee that jobs run in submission order across every worker."], explanation: "Capacity limits help control memory and define overload behavior." },
        { prompt: "Why should Runtime own its worker JoinHandles?", correct: "The owner can define shutdown, wait for workers, and observe panics.", wrong: ["A JoinHandle makes shared state automatically Sync.", "Dropping a handle always joins the worker.", "JoinHandles retry failed jobs automatically."], explanation: "A clear owner makes worker lifetime and shutdown policy explicit." }
      ]
    },
    {
      course: "go", slug: "resilient-api-service", title: "Portfolio: a resilient aggregation API", filename: "service.go",
      concept: "Build an HTTP API that aggregates results from unreliable dependencies. Carry request deadlines through every call, retry only safe operations with a bound, expose useful health signals, and drain cleanly during shutdown.",
      goal: "Deliver a small service with validated endpoints, bounded downstream work, request-scoped cancellation, observable failures, graceful shutdown, and tests using fake dependencies.",
      topics: ["Keep handlers thin and put dependency calls behind interfaces.", "Propagate request contexts and apply per-call deadlines.", "Use bounded retries with backoff and retry only operations safe to repeat.", "Limit concurrency and report overload rather than growing queues indefinitely.", "Use structured logs, health checks, graceful draining, and deterministic httptest coverage."],
      example: "func fetch(ctx context.Context, client *http.Client, url string) ([]byte, error) {\n    request, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)\n    if err != nil { return nil, err }\n    response, err := client.Do(request)\n    if err != nil { return nil, err }\n    defer response.Body.Close()\n    return io.ReadAll(response.Body)\n}",
      starter: "type Source interface {\n    Fetch(context.Context, string) ([]byte, error)\n}\n\ntype Service struct {\n    source Source\n    slots chan struct{} // bounded concurrency\n}\n\nfunc (s *Service) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n    // Validate input, honor r.Context(), and encode a stable JSON response.\n}\n// Add a bounded retry policy and signal-driven graceful shutdown in main.",
      solution: "type Source interface { Fetch(context.Context, string) ([]byte, error) }\n// Handler: validate -> acquire a bounded slot -> call with request context -> encode result.\n// Retry only idempotent requests, cap attempts, and stop when context is done.\n// On signal, call Server.Shutdown with a deadline and record incomplete drains.",
      checks: [
        ["Use a dependency interface so downstream behavior can be faked.", "Define a small Source or Client interface consumed by Service.", /type\s+\w+\s+interface\s*\{[\s\S]*context\.Context/],
        ["Propagate request context into downstream calls.", "Use NewRequestWithContext or pass r.Context().", /(?:NewRequestWithContext|Fetch)\s*\([\s\S]*Context\s*\(/],
        ["Bound retries and limit concurrent downstream work.", "Include a finite attempt limit and a semaphore or bounded channel.", /attempts?\s*<\s*\w+[\s\S]*(?:make\s*\(chan|slots|semaphore)/i],
        ["Return structured JSON and safe HTTP status codes.", "Validate first; encode a response with an appropriate status.", /json\.NewEncoder\s*\(\s*w\s*\)[\s\S]*WriteHeader|WriteHeader[\s\S]*json\.NewEncoder\s*\(\s*w\s*\)/],
        ["Shut the server down from a signal context with a deadline.", "Use signal.NotifyContext and Server.Shutdown with a timeout.", /signal\.NotifyContext[\s\S]*WithTimeout[\s\S]*\.Shutdown\s*\(/],
        ["Use fake dependencies to test timeout and error responses.", "Test handlers with httptest and a controllable fake Source.", /httptest\.[\s\S]*(?:fake|Fake|stub|Stub)[\s\S]*(?:timeout|error|Status)/]
      ],
      assessment: [
        { prompt: "When is retrying an HTTP operation generally safe?", correct: "When the operation is idempotent or uses an idempotency mechanism, and retries are bounded.", wrong: ["Whenever any network error occurs, regardless of side effects.", "Only when the handler has no tests.", "When retries continue until a response arrives."], explanation: "Repeating a non-idempotent operation may duplicate side effects." },
        { prompt: "Why pass the request context downstream?", correct: "Client cancellation and request deadlines can stop work that is no longer useful.", wrong: ["It guarantees the dependency cannot fail.", "It makes every Go function concurrent.", "It automatically retries a cancelled call."], explanation: "Context propagation bounds the lifetime of request-scoped work." }
      ]
    },
    {
      course: "javascript", slug: "offline-search-workspace", title: "Portfolio: an accessible offline search workspace", filename: "workspace.js",
      concept: "Build a browser interface that searches remote data, remains usable offline, safely restores user preferences, and handles rapid input without stale results. Treat accessibility, safe rendering, and cancellation as core behavior.",
      goal: "Deliver a keyboard-accessible search workspace with request cancellation, safe storage parsing, resilient offline states, and browser-level tests.",
      topics: ["Separate state transitions, network access, persistence, and DOM rendering.", "Cancel stale requests with AbortController and ignore responses for superseded searches.", "Parse stored JSON defensively and avoid prototype-sensitive object merges.", "Use textContent and semantic controls for untrusted result data.", "Design loading, empty, error, and offline states; test keyboard and failure behavior."],
      example: "let activeController;\nasync function search(query) {\n  activeController?.abort();\n  activeController = new AbortController();\n  const response = await fetch(`/search?q=${encodeURIComponent(query)}`, {\n    signal: activeController.signal\n  });\n  return response.json();\n}",
      starter: "const state = { query: \"\", results: [], status: \"idle\" };\nlet activeController;\n\nfunction loadPreferences(raw) {\n  // Parse untrusted saved data and allow-list known preference keys.\n}\nasync function search(query) {\n  // Cancel stale work, handle offline/errors, and update state.\n}\nfunction renderResult(result, list) {\n  // Use semantic DOM nodes and safe text rendering.\n}",
      solution: "function parsePreferences(raw) {\n  try {\n    const value = JSON.parse(raw);\n    return { theme: value?.theme === \"dark\" ? \"dark\" : \"light\" };\n  } catch { return { theme: \"light\" }; }\n}\n// Abort the previous search, render status with aria-live, and assign result text with textContent.",
      checks: [
        ["Cancel the previous request when a new search starts.", "Use AbortController and pass its signal to fetch.", /AbortController[\s\S]*\.abort\s*\([\s\S]*fetch\s*\([\s\S]*signal\s*:/],
        ["Parse saved JSON with error handling and allow-listed fields.", "Do not merge arbitrary parsed keys into a privileged object.", /JSON\.parse[\s\S]*catch[\s\S]*(?:theme|allow|known)/],
        ["Render result text without interpreting it as HTML.", "Assign untrusted content with textContent or createTextNode.", /\.textContent\s*=|createTextNode\s*\(/],
        ["Expose loading and result feedback through an accessible status.", "Use aria-live or a semantic status element.", /aria-live\s*=|role\s*=\s*["']status["']/i],
        ["Handle offline, empty, and failed request states distinctly.", "Represent error and empty states instead of silently clearing the view.", /navigator\.onLine|status\s*:\s*["'](?:error|offline|empty)["']|catch\s*\(/],
        ["Test stale responses, unsafe text, and keyboard interaction.", "Include tests covering race ordering, rendering, and keyboard use.", /(?:test|it)\s*\([\s\S]*(?:stale|abort|older)[\s\S]*(?:test|it)\s*\([\s\S]*(?:textContent|keyboard|key)/i]
      ],
      assessment: [
        { prompt: "Why cancel a previous search request when input changes?", correct: "It saves work and prevents an older response from replacing results for the latest query.", wrong: ["It guarantees the server never received the old request.", "It makes fetch synchronous.", "It prevents the browser from going offline."], explanation: "Cancellation plus request identity checks keeps fast-changing interfaces consistent." },
        { prompt: "Why avoid merging arbitrary saved JSON into a configuration object?", correct: "Untrusted keys can alter assumptions or interact with prototype behavior; allow-list expected fields.", wrong: ["JSON.parse automatically executes every saved function.", "All localStorage values are encrypted by default.", "Object merging prevents keyboard access."], explanation: "Stored client data can be stale or tampered with and needs validation." }
      ]
    },
    {
      course: "java", slug: "async-report-service", title: "Portfolio: an asynchronous report service", filename: "ReportService.java",
      concept: "Build a report service that combines independent data sources without hiding failures or creating unbounded work. Publish immutable configuration safely, set deadlines, and make partial-result policy an explicit product decision.",
      goal: "Deliver a small Java service with composed CompletableFuture operations, bounded execution, immutable shared configuration, timeouts, and unit tests for partial and total failure.",
      topics: ["Keep orchestration separate from data-source adapters.", "Compose CompletableFuture work and choose an explicit executor.", "Avoid blocking joins inside request threads and bound task admission.", "Use immutable configuration and safe publication for shared state.", "Define timeout and partial-result behavior; test both success and failure paths."],
      example: "CompletableFuture<Report> report =\n    accountClient.fetch(accountId)\n        .thenCombine(usageClient.fetch(accountId), Report::new)\n        .orTimeout(2, TimeUnit.SECONDS)\n        .exceptionally(error -> Report.unavailable());",
      starter: "record Report(Account account, Usage usage) {}\n\nfinal class ReportService {\n    private final AccountClient accounts;\n    private final UsageClient usage;\n    private final Executor reportExecutor;\n\n    CompletableFuture<Report> create(String accountId) {\n        // Start independent calls, compose them, and apply one deadline.\n        throw new UnsupportedOperationException();\n    }\n}\n// Make configuration immutable and document fallback versus all-or-nothing behavior.",
      solution: "CompletableFuture<Report> create(String id) {\n    var account = CompletableFuture.supplyAsync(() -> accounts.fetch(id), reportExecutor);\n    var usageData = CompletableFuture.supplyAsync(() -> usage.fetch(id), reportExecutor);\n    return account.thenCombine(usageData, Report::new)\n        .orTimeout(2, TimeUnit.SECONDS);\n}\n// Add a deliberate exceptional path or partial result policy and test each outcome.",
      checks: [
        ["Run independent source calls on a bounded, explicit executor.", "Do not use an accidental unbounded common-pool assumption.", /CompletableFuture\.supplyAsync[\s\S]*Executor|ExecutorService/],
        ["Compose independent futures without blocking with join.", "Combine the futures with thenCombine or allOf and map the result.", /(?:thenCombine|allOf)[\s\S]*(?![\s\S]*\.join\s*\()/],
        ["Apply a timeout and define exceptional or partial-result behavior.", "Handle timeout and dependency failure deliberately.", /(?:orTimeout|completeOnTimeout)[\s\S]*(?:exceptionally|handle|failedFuture)|(?:exceptionally|handle|failedFuture)[\s\S]*(?:orTimeout|completeOnTimeout)/],
        ["Publish shared configuration as an immutable value.", "Use a record or final fields with defensive copies where needed.", /record\s+\w*Config|final\s+class\s+\w*Config[\s\S]*final\s/],
        ["Avoid blocking request threads while futures are pending.", "Keep the service method asynchronous through its public boundary.", /CompletableFuture\s*<\s*Report\s*>\s+\w+\s*\(/],
        ["Test timeout and dependency-failure behavior.", "Use controllable fake clients to make failures deterministic.", /@Test[\s\S]*(?:timeout|Timeout)[\s\S]*@Test[\s\S]*(?:exception|failure|Exception)/]
      ],
      assessment: [
        { prompt: "What is a risk of using an unbounded executor for report fan-out?", correct: "A traffic spike can create too many queued or active tasks and exhaust resources.", wrong: ["It makes immutable records mutable.", "It prevents futures from completing.", "It guarantees that every dependency times out."], explanation: "Concurrency and queue capacity are resource policies that should be explicit." },
        { prompt: "Why define partial-result behavior explicitly?", correct: "Callers need to know whether missing source data means failure, fallback, or a partial report.", wrong: ["CompletableFuture always discards successful branches.", "It removes the need for deadlines.", "It ensures all services share one transaction."], explanation: "Failure semantics are part of the service contract." }
      ]
    },
    {
      course: "php", slug: "tenant-payment-platform", title: "Portfolio: a tenant-safe payment workflow", filename: "payments.php",
      concept: "Build a multi-tenant payment workflow where authorization scope is enforced in every query, database changes and publication intent commit together, and duplicate delivery cannot charge twice. Security and recovery behavior belong in the data model and tests.",
      goal: "Deliver an application service with tenant-scoped persistence, prepared statements, CSRF-aware request handling, an outbox worker, idempotent processing, and integration tests.",
      topics: ["Keep HTTP parsing, authorization, domain rules, and persistence separate.", "Scope every read and write by the authenticated tenant, not a client-supplied tenant id.", "Use prepared statements and transactions for payment and outbox records.", "Give events stable idempotency keys and make retry behavior safe.", "Test cross-tenant denial, duplicate delivery, rollback, and invalid requests."],
      example: "$stmt = $pdo->prepare(\n    'SELECT id, amount FROM payments WHERE id = :id AND tenant_id = :tenant'\n);\n$stmt->execute(['id' => $paymentId, 'tenant' => $authenticatedTenantId]);\n$payment = $stmt->fetch(PDO::FETCH_ASSOC);",
      starter: "function createPayment(PDO $pdo, int $tenantId, int $orderId, string $key): int {\n    // Begin a transaction.\n    // Verify the order belongs to tenantId.\n    // Insert payment and outbox event using prepared statements.\n    // Commit both or roll both back.\n}\n\nfunction processEvent(PDO $pdo, array $event): void {\n    // Enforce a unique event key before applying the side effect.\n}",
      solution: "$pdo->beginTransaction();\ntry {\n    // Query the order with both its id and authenticated tenant id.\n    // Insert payment plus outbox row using bound parameters.\n    $pdo->commit();\n} catch (Throwable $error) {\n    if ($pdo->inTransaction()) $pdo->rollBack();\n    throw $error;\n}\n// Add a unique idempotency key and acknowledge outbox messages only after durable handling.",
      checks: [
        ["Scope payment reads and writes with the authenticated tenant id.", "Tenant identity must come from the trusted session or auth layer.", /tenant_id\s*=\s*:[\w]+[\s\S]*(?:authenticatedTenant|tenantId)/],
        ["Use prepared statements for all request-controlled SQL values.", "Do not interpolate user input into SQL strings.", /->prepare\s*\([\s\S]*->execute\s*\(/],
        ["Commit the payment and outbox record in the same transaction.", "Rollback both changes if either insert fails.", /beginTransaction\s*\([\s\S]*INSERT\s+INTO\s+payments[\s\S]*INSERT\s+INTO\s+outbox[\s\S]*commit\s*\(/i],
        ["Enforce an idempotency key with a uniqueness constraint.", "A retried event should not repeat the payment side effect.", /UNIQUE[\s\S]*idempotency|idempotency_key[\s\S]*UNIQUE/i],
        ["Protect state-changing web requests with session authorization and CSRF checks.", "Verify both authenticated tenant scope and the CSRF token.", /csrf|hash_equals[\s\S]*(?:tenant|session)|(?:tenant|session)[\s\S]*(?:csrf|hash_equals)/i],
        ["Test cross-tenant denial, duplicate delivery, and transaction rollback.", "Cover security and retry failures, not only successful creation.", /(?:test|function)\w*[\s\S]*(?:tenant|forbidden)[\s\S]*(?:test|function)\w*[\s\S]*(?:duplicate|idempot)[\s\S]*(?:test|function)\w*[\s\S]*(?:rollback|transaction)/i]
      ],
      assessment: [
        { prompt: "Where should the tenant identifier used for authorization come from?", correct: "The authenticated server-side identity, then be included in each relevant data query.", wrong: ["A hidden form field supplied by the browser.", "The first row returned by an unscoped query.", "A tenant name guessed from the URL without authorization."], explanation: "Client-provided tenant identifiers are not proof of access." },
        { prompt: "How does an idempotency key help an outbox consumer?", correct: "It lets repeated deliveries be recognized so the side effect is applied once.", wrong: ["It guarantees a message is delivered exactly once by the network.", "It replaces database transactions.", "It makes prepared statements optional."], explanation: "Delivery is commonly at least once; consumers should be duplicate-safe." }
      ]
    },
    {
      course: "cpp", slug: "versioned-event-library", title: "Portfolio: a stable C++ event-processing library", filename: "event_store.hpp",
      concept: "Build a small library that accepts events, preserves strong exception safety, and offers a stable public boundary. Hide representation with pImpl, make ownership behavior explicit, and prove behavior with tests and measured benchmarks.",
      goal: "Deliver a documented C++ library API with pImpl, value-safe event handling, typed failures, exception guarantees, tests, and a benchmark plan that avoids unsupported performance claims.",
      topics: ["Separate public headers from implementation and minimize transitive dependencies.", "Use pImpl with out-of-line destruction and deliberate move/copy semantics.", "Use RAII and standard containers to make resource ownership obvious.", "Preserve invariants with validate-then-commit updates and documented exception guarantees.", "Test API behavior, compile a consumer example, and benchmark representative workloads."],
      example: "class EventStore {\n    struct Impl;\n    std::unique_ptr<Impl> impl_;\npublic:\n    EventStore();\n    ~EventStore();\n    EventStore(EventStore&&) noexcept;\n    EventStore(const EventStore&) = delete;\n    void append(Event event);\n};",
      starter: "#pragma once\n#include <memory>\n\nclass EventStore {\n    struct Impl;\n    std::unique_ptr<Impl> impl_;\npublic:\n    EventStore();\n    ~EventStore();\n    EventStore(EventStore&&) noexcept;\n    EventStore& operator=(EventStore&&) noexcept;\n    EventStore(const EventStore&) = delete;\n    void append(Event event);\n};\n// Implement in a .cpp with validation before mutation and a documented guarantee.",
      solution: "// In the .cpp, define Impl and the destructor after Impl is complete.\n// Build the next state before swapping it into place when strong exception safety is required.\n// Keep public headers small, add a consumer compile example, and benchmark real workloads.",
      checks: [
        ["Hide implementation details behind pImpl and unique_ptr.", "Forward-declare Impl in the public header.", /struct\s+Impl\s*;[\s\S]*std::unique_ptr\s*<\s*Impl\s*>/],
        ["Define destruction out of line and document move/copy semantics.", "The destructor should be defined where Impl is complete.", /~\w+\s*\(\s*\)\s*;[\s\S]*(?:&&|=\s*delete)/],
        ["Preserve the strong exception guarantee for state changes.", "Validate/build new state first, then commit with swap or equivalent.", /(?:swap\s*\(|std::swap|copy-and-swap)[\s\S]*(?:throw|exception|validate|next)/i],
        ["Use RAII and standard ownership types instead of raw owning pointers.", "Ownership should be visible in types and scope.", /std::(?:unique_ptr|shared_ptr|vector|string)/],
        ["Provide behavior tests for valid and rejected events.", "Test the public interface and an invariant failure.", /TEST\s*\([\s\S]*(?:append|event)[\s\S]*(?:TEST\s*\(|CHECK|EXPECT)[\s\S]*(?:invalid|reject|throw)/i],
        ["Compile a separate consumer and benchmark representative operations.", "Check public-header usability and measure before claiming performance.", /(?:consumer|client)[\s\S]*#include[\s\S]*(?:benchmark|chrono|benchmark)/i]
      ],
      assessment: [
        { prompt: "What does the strong exception guarantee promise?", correct: "If an operation fails, the observable state remains unchanged.", wrong: ["Every operation is guaranteed not to throw.", "All exceptions are swallowed and reported as success.", "The operation always completes faster than a copy."], explanation: "The guarantee is about preserving invariants and state on failure." },
        { prompt: "What does pImpl not guarantee by itself?", correct: "Universal binary compatibility across compilers, standard libraries, and build settings.", wrong: ["Any separation between public and private representation.", "An extra indirection or allocation cost.", "The need to define ownership semantics."], explanation: "pImpl helps reduce representation exposure, but ABI compatibility still depends on toolchain and versioning policy." }
      ]
    },
    {
      course: "csharp", slug: "streaming-import-service", title: "Portfolio: a bounded streaming import service", filename: "ImportService.cs",
      concept: "Build an import service that streams large inputs, validates each record, applies bounded parallel processing, and reports durable progress. Make cancellation and resource ownership explicit so a failed import can be stopped and diagnosed safely.",
      goal: "Deliver a streaming import API with IAsyncEnumerable, bounded Channel backpressure, cancellation, per-record outcomes, structured logs, and tests for interruption and malformed input.",
      topics: ["Separate source reading, record validation, transformation, and persistence.", "Use IAsyncEnumerable to avoid materializing the full input.", "Use a bounded Channel and a fixed worker count to control memory and parallelism.", "Propagate CancellationToken through enumeration and I/O; dispose resources on early exit.", "Report rejected records and progress, then test overload, cancellation, and recovery."],
      example: "var channel = Channel.CreateBounded<Record>(new BoundedChannelOptions(128)\n{\n    FullMode = BoundedChannelFullMode.Wait,\n    SingleWriter = true\n});\n\nawait foreach (var record in ReadRecordsAsync(token).WithCancellation(token))\n    await channel.Writer.WriteAsync(record, token);",
      starter: "public sealed class ImportService {\n    public async Task<ImportSummary> RunAsync(\n        IAsyncEnumerable<Record> records, int workerCount, CancellationToken token) {\n        // Create a bounded channel.\n        // Run a fixed worker set that validates and persists records.\n        // Complete the writer and await workers, including on failure.\n        throw new NotImplementedException();\n    }\n}",
      solution: "var queue = Channel.CreateBounded<Record>(new BoundedChannelOptions(128) {\n    FullMode = BoundedChannelFullMode.Wait\n});\n// Producer streams with WithCancellation(token); fixed workers read with ReadAllAsync(token).\n// Complete the writer in finally, await all workers, and summarize accepted/rejected counts.",
      checks: [
        ["Accept a streaming source and pass its cancellation token through enumeration.", "Use IAsyncEnumerable and WithCancellation or EnumeratorCancellation.", /IAsyncEnumerable\s*<\s*Record\s*>[\s\S]*WithCancellation\s*\(/],
        ["Use a bounded Channel with an explicit full-queue policy.", "Choose Wait or another deliberate overload behavior.", /Channel\.CreateBounded[\s\S]*BoundedChannelOptions[\s\S]*FullMode/],
        ["Run a fixed number of workers and pass cancellation to reads and writes.", "Avoid creating one unbounded task per record.", /workerCount[\s\S]*ReadAllAsync\s*\(\s*token\s*\)[\s\S]*WriteAsync[\s\S]*token/],
        ["Validate records and track accepted and rejected outcomes.", "Do not treat invalid input as an unexplained service crash.", /Validate|TryParse[\s\S]*(?:Rejected|rejected|Invalid|invalid)/],
        ["Complete the channel and await workers during cleanup.", "Ensure failure and cancellation still close the producer side.", /Writer\.Complete[\s\S]*(?:Task\.WhenAll|WhenAll)/],
        ["Test backpressure, cancellation, and malformed records.", "Cover normal flow and at least two meaningful failure scenarios.", /\[Fact\][\s\S]*(?:cancel|Cancel)[\s\S]*\[Fact\][\s\S]*(?:invalid|malformed|backpressure)/i]
      ],
      assessment: [
        { prompt: "How does a bounded Channel help an import service?", correct: "It limits queued records and makes the producer slow down when workers cannot keep up.", wrong: ["It stores every record permanently.", "It guarantees that processing order is unchanged across workers.", "It validates every record automatically."], explanation: "Backpressure limits memory growth under uneven producer and consumer rates." },
        { prompt: "Why complete the channel and await workers on failure?", correct: "It gives consumers a clear end signal and lets the service observe completion or errors.", wrong: ["It forces every malformed record to succeed.", "It makes cancellation tokens unnecessary.", "It restarts the process automatically."], explanation: "Coordinated completion makes shutdown and failure handling predictable." }
      ]
    }
  ];

  const phaseLabels = ["Design the contract", "Build the core system", "Prove failure and operational behavior"];
  projects.forEach((project) => {
    const course = CODECADEMY_COURSES[project.course];
    const unit = course?.units.find((candidate) => candidate.id === `${project.course}-mastery`);
    if (!unit || unit.lessons.some((lesson) => lesson.id === `${project.course}-master-portfolio-${project.slug}`)) return;

    const topics = project.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join("");
    const tasks = project.checks.map(([phase, text, hint, pattern], index) => ({
      id: `${project.course}-master-portfolio-${project.slug}-check-${index + 1}`,
      phase: phaseLabels[phase],
      text,
      hint,
      test: (code) => pattern.test(code)
    }));
    const lesson = {
      id: `${project.course}-master-portfolio-${project.slug}`,
      title: project.title,
      badge: "PORTFOLIO CAPSTONE",
      capstone: true,
      filename: project.filename,
      command: "Portfolio source review",
      runnerMode: "guided",
      sourceCheckOnly: true,
      behavioralTests: [],
      learningTopics: project.topics,
      narrative: `<p>${escapeHtml(project.concept)}</p><section class="lesson-study-card"><h2>Skills to demonstrate</h2><ul>${topics}</ul></section><section class="lesson-study-card"><h2>Worked design sketch</h2><pre><code>${escapeHtml(project.example)}</code></pre><p>Use this as an architectural hint, then adapt it to your own design.</p></section><section class="lesson-study-card"><h2>Project brief</h2><p>${escapeHtml(project.goal)}</p><p>Deliver a working repository with a concise README, setup instructions, sample usage, and a decision log explaining important trade-offs. Add tests for failure cases. Implement the milestone checks in order and make each change in a small, reviewable step.</p></section><details class="lesson-recall"><summary>Mastery review questions</summary><p>Before finishing, explain your resource limits, failure and recovery policy, security boundaries, and how you would observe this system in production.</p></details>`,
      starterCode: project.starter,
      solutionCode: project.solution,
      tasks
    };

    const checkpointIndex = unit.lessons.findIndex((candidate) => candidate.assessmentOnly);
    if (checkpointIndex < 0) return;
    unit.lessons.splice(checkpointIndex, 0, lesson);

    const checkpoint = unit.lessons[checkpointIndex + 1];
    const assessment = project.assessment.map((item, index) => {
      const choices = [item.correct, ...item.wrong];
      const shift = (index * 3 + 1) % choices.length;
      return {
        prompt: item.prompt,
        choices: choices.slice(shift).concat(choices.slice(0, shift)),
        answer: (choices.length - shift) % choices.length,
        explanation: item.explanation
      };
    });
    checkpoint.assessment.push(...assessment);
  });
})();
