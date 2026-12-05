# Complete Syllabus Blueprint

**Audit date:** 2026-12-05  
**Scope:** Registered tracks assembled from content.js and curriculum/data modules loaded by index.html, cross-checked against the 2026-12-05 CURRICULUM_COVERAGE.md snapshot. The live catalog has 30 tracks: 12 local-runner and 18 walkthrough-only, including Laravel and PLC.  
**Purpose:** A language-specific roadmap of dedicated instruction and hands-on practice needed to extend each course toward production competence. This syllabus is not a claim that a fixed lesson count certifies mastery.

## Audit method and counting rules

- I loaded course modules in index.html script order, including original, added-language, professional-language, debugging/testing/refactoring, algorithm/graph/DP, depth-review and retention curriculum modules; I inspected registered lesson titles, outcomes, practice fields and shared foundations.
- Current count means authored track lesson records, including stage knowledge/review records and capstone, while excluding generated project checkpoints and the 22 shared foundations/engineering-foundation prompts attached to each track. This matches CURRICULUM_COVERAGE.md. It is a catalog count; a review card does not substitute for substantive instruction.
- The 2026-12-05 live registry contains 739 authored instructional lessons across 30 tracks. Counts exclude generated project checkpoints and the shared supplemental foundation lessons. The earlier eight TypeScript proposals are now present in the live course; Laravel remains at 17 lessons and PLC adds 17 walkthrough-only lessons. Remaining proposed lessons are topic-gap recommendations, not a certification threshold.
- A pillar counts as adequately covered only when the track has a dedicated explanation, a language-specific worked walkthrough and hands-on task. A passing mention, shared-foundation prompt or assessment card does not close a gap. Every proposed row has a practice artifact and pillar tags.
- Proposed IDs use the reserved blueprint-<track>-<stage>-NN prefix. They are provisional syllabus identifiers; rerun collision checks before implementation if other curriculum work lands.

## Production mastery pillars

| Pillar | Dedicated coverage to reach |
|---|---|
| P1 | Syntax, values, evaluation, scope/lifetime, compiler/runtime behavior and memory model. |
| P2 | Branching, matching, short-circuiting, loop invariants, termination and recursion. |
| P3 | Function contracts, parameter forms, closures, effects and pure/impure boundaries. |
| P4 | Strings/Unicode/time, collections, standard-library choices, iterators/streams and regex. |
| P5 | Data modeling, interfaces/protocols, generics/variants, immutability and modules. |
| P6 | Input validation, null/error models, invariants, domain errors and defensive handling. |
| P7 | CLI/files, serialization, HTTP/networking, persistence, transactions and recovery. |
| P8 | Concurrency/async, races/cancellation, memory, complexity, profiling and caching. |
| P9 | Dependency/build tools, lint/debug, testing, security, auth, secrets and supply chain. |
| P10 | Layered architecture, dependency injection, refactoring, observability, config, deployment and capstone. |

For HTML and CSS, P1/P2/P4/P5/P6/P7/P8/P9/P10 are adapted to browser parsing, document/style semantics, accessibility, resource delivery, render performance and release engineering. General-purpose concurrency, application-level database transactions and language-managed memory are not markup/styling responsibilities; browser scheduling/rendering and safe integration boundaries are covered instead.

## Current inventory and target counts

| Track | Current authored lessons | Proposed additions | Target authored lessons |
|---|---:|---:|---:|
| TypeScript | 57 | 0 | 57 |
| Python | 43 | 12 | 55 |
| SQL | 41 | 13 | 54 |
| Rust | 44 | 11 | 55 |
| Go | 44 | 10 | 54 |
| JavaScript | 44 | 11 | 55 |
| Java | 45 | 10 | 55 |
| PHP | 45 | 11 | 56 |
| C++ | 45 | 11 | 56 |
| C# | 43 | 11 | 54 |
| Ruby | 31 | 14 | 45 |
| C | 31 | 15 | 46 |
| HTML | 12 | 21 | 33 |
| CSS | 12 | 21 | 33 |
| Bash | 12 | 26 | 38 |
| PowerShell | 12 | 26 | 38 |
| Kotlin | 12 | 26 | 38 |
| Swift | 12 | 26 | 38 |
| Dart | 12 | 26 | 38 |
| Scala | 12 | 26 | 38 |
| R | 12 | 26 | 38 |
| MATLAB | 12 | 26 | 38 |
| Lua | 12 | 26 | 38 |
| Perl | 12 | 26 | 38 |
| Haskell | 12 | 26 | 38 |
| Elixir | 12 | 26 | 38 |
| F# | 12 | 26 | 38 |
| Objective-C | 12 | 26 | 38 |
| Laravel | 17 | 25 | 42 |
| PLC | 17 | 8 | 25 |
| **Total** | **739** | **568** | **1307** |

Targets are based on topic gaps, not a shared course-length cap. Shared supplemental foundations and generated checkpoints are excluded from both sides of the count.

## Track-by-track audit and ordered missing-lesson syllabus

### TypeScript - 57 current -> 57 target lessons

**Existing topic inventory:** Typed foundations, control flow, generics and narrowing, modules, runtime validation, asynchronous requests, testing, packages, safe APIs, profiling, architecture, release practices, and a workflow capstone.

**Previously proposed work now present:** All eight TypeScript lesson IDs from the 2026-11-19 blueprint are in the live registered course: `blueprint-typescript-i-01`, `blueprint-typescript-i-02`, `blueprint-typescript-a-01`, `blueprint-typescript-a-02`, `blueprint-typescript-a-03`, `blueprint-typescript-a-04`, `blueprint-typescript-p-01`, and `blueprint-typescript-p-02`.

**Remaining additions in this blueprint:** None. The live lesson count has reached the previous target of 57. This inventory result does not supersede the example-review findings recorded in CURRICULUM_COVERAGE.md or guarantee that every topic has sufficient depth and practice.
### Python — 43 current → 55 target lessons

**Existing topic inventory:** Syntax, collections, functions, classes, exceptions, JSON/files, CLI, typing, async, profiling, security and ingestion capstone.

**Pillar gaps or shallow layers:** P1 object identity/name binding/runtime; P4 Unicode/timezones and bounded streaming; P6 domain errors/validation; P7 HTTP/database/transactions; P8 runtime-specific concurrency, cancellation and memory; P9 packaging/supply-chain/fuzzing; P10 deployment/observability.

**Implementation lens:** Pin Python and state whether standard CPython or another runtime is used; distinguish threads, processes and asyncio semantics.

#### Beginner (2 proposed lessons)

- **blueprint-python-b-01** — Names, object identity and mutation traces. **Practice:** Trace rebinding versus in-place mutation for nested containers; predict alias-visible output. **Pillars:** P1.
- **blueprint-python-b-02** — Unicode, locale and aware datetime boundaries. **Practice:** Normalize imported names and compare timezone-aware instants across a DST transition. **Pillars:** P4.

#### Intermediate (3 proposed lessons)

- **blueprint-python-i-01** — Protocols, generics and runtime validation boundaries. **Practice:** Type a repository protocol, then reject malformed JSON before constructing domain values. **Pillars:** P5,P6.
- **blueprint-python-i-02** — Database transactions and HTTP client lifecycles. **Practice:** Build a parameterized repository call and timeout-aware client with explicit error mapping. **Pillars:** P7,P6.
- **blueprint-python-i-03** — Streaming iterators and resource lifetime. **Practice:** Consume large CSV/JSONL input with bounded memory and early-close behavior. **Pillars:** P4,P7,P8.

#### Advanced (4 proposed lessons)

- **blueprint-python-a-01** — Threads, processes, asyncio and cancellation trade-offs. **Practice:** Benchmark I/O and CPU workloads; cancel safely and state runtime/version assumptions. **Pillars:** P8.
- **blueprint-python-a-02** — Memory retention, serialization and untrusted formats. **Practice:** Use tracemalloc to find retained objects; reject unsafe pickle and validate decoded input. **Pillars:** P1,P6,P9.
- **blueprint-python-a-03** — Database/API threat modeling and idempotency. **Practice:** Implement a safe retryable write with parameterized SQL, authorization and duplicate-request tests. **Pillars:** P7,P9.
- **blueprint-python-a-04** — Dependency provenance and runtime security. **Practice:** Lock, audit and update dependencies; exercise a malicious archive/path fixture safely. **Pillars:** P9.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-python-p-01** — Reproducible packaging and dependency provenance. **Practice:** Create a locked clean install, build a wheel and run static checks in CI. **Pillars:** P9.
- **blueprint-python-p-02** — Test seams and failure injection. **Practice:** Write regression-first tests with fake clock/network and one real integration boundary. **Pillars:** P9.
- **blueprint-python-p-03** — Observability and deployable service architecture. **Practice:** Separate ingestion/domain/adapters; add safe logs, metrics, environment checks and runbook. **Pillars:** P10,P9.

### SQL — 41 current → 54 target lessons

**Existing topic inventory:** Queries, aggregation, joins, keys, constraints, DML, migrations, windows, indexes, plans, transactions and booking capstone.

**Pillar gaps or shallow layers:** P1 logical query evaluation and NULL logic; P4 Unicode collation and temporal correctness; P5 schema evolution; P6 constraints/validation; P7 backup/restore/serialization/access control; P8 isolation/locks/plans/index costs; P9 injection/roles/migration tests; P10 zero-downtime change/observability.

**Implementation lens:** Pin SQL dialect and SQLite version for syntax-specific examples; label portable SQL and engine-specific transactional behavior.

#### Beginner (2 proposed lessons)

- **blueprint-sql-b-01** — Logical query processing and three-valued logic. **Practice:** Trace FROM/WHERE/GROUP/HAVING/SELECT and prove NULL cases with fixtures. **Pillars:** P1,P2.
- **blueprint-sql-b-02** — Collation, Unicode and temporal correctness. **Practice:** Compare normalized text and store/convert instants with explicit timezone rules. **Pillars:** P4.

#### Intermediate (3 proposed lessons)

- **blueprint-sql-i-01** — Isolation levels and anomaly traces. **Practice:** Write two-session schedules that reproduce isolation anomalies in the selected engine. **Pillars:** P7,P8.
- **blueprint-sql-i-02** — Composite indexes, selectivity and plan trade-offs. **Practice:** Use EXPLAIN on a realistic workload; justify index benefits and write costs. **Pillars:** P8.
- **blueprint-sql-i-03** — Safe schema evolution and online migration sequence. **Practice:** Design expand/backfill/contract migration with rollback and compatibility checks. **Pillars:** P5,P7,P10.

#### Advanced (4 proposed lessons)

- **blueprint-sql-a-01** — Locks, deadlocks and retry boundaries. **Practice:** Construct a deadlock schedule, order writes consistently and test bounded retries. **Pillars:** P8,P6.
- **blueprint-sql-a-02** — Dynamic SQL, privileges and injection defense. **Practice:** Replace unsafe concatenation with bound parameters and least-privilege roles. **Pillars:** P9,P6.
- **blueprint-sql-a-03** — JSON/CSV interchange and integrity constraints. **Practice:** Import adversarial fixtures; validate encoding/types and reject invalid relational state. **Pillars:** P4,P7,P6.
- **blueprint-sql-a-04** — Connection pools, query budgets and cache invalidation. **Practice:** Measure N+1/query count and cache freshness under concurrent writes. **Pillars:** P8,P10.

#### Professional / Architecture (4 proposed lessons)

- **blueprint-sql-p-01** — Migration, backup and restore rehearsal. **Practice:** Restore a backup into a clean instance and verify row counts/invariants. **Pillars:** P7,P10.
- **blueprint-sql-p-02** — Database regression, property and concurrency tests. **Practice:** Test constraints, rollback, boundary records and competing updates in an isolated database. **Pillars:** P9,P8.
- **blueprint-sql-p-03** — Production query observability and access policy. **Practice:** Set slow-query thresholds, safe parameter redaction, role grants and incident evidence. **Pillars:** P9,P10.
- **blueprint-sql-p-04** — Capstone: operate a resilient booking/audit schema. **Practice:** Deliver migration, concurrency proof, tested queries, restore plan and explain-backed budget. **Pillars:** P5,P7,P8,P9,P10.

### Rust — 44 current → 55 target lessons

**Existing topic inventory:** Ownership, borrowing, slices, lifetimes, Result/Option, traits, iterators, async, unsafe/FFI, tests and concurrent runtime capstone.

**Pillar gaps or shallow layers:** P1 evaluation/layout and borrow/runtime-memory distinction; P4 Unicode/time/streaming; P6 domain errors; P7 secure protocol/database; P8 async cancellation/allocation; P9 fuzzing/supply chain/tooling; P10 release/telemetry.

**Implementation lens:** Teach safe Rust first; isolate unsafe and distinguish language guarantees from allocator, OS and async-runtime behavior.

#### Beginner (2 proposed lessons)

- **blueprint-rust-b-01** — Borrowing, aliasing and mutation state traces. **Practice:** Trace owners, borrows and moves across branches; repair a rejected aliasing design. **Pillars:** P1,P5.
- **blueprint-rust-b-02** — UTF-8 bytes, graphemes and time types. **Practice:** Implement correct user-visible counting and timezone-aware date conversion. **Pillars:** P4.

#### Intermediate (2 proposed lessons)

- **blueprint-rust-i-01** — CLI, file streams and Serde boundaries. **Practice:** Parse bounded JSONL with typed errors, resource closure and malformed-input tests. **Pillars:** P7,P6.
- **blueprint-rust-i-02** — Trait-object and generic API trade-offs. **Practice:** Build an adapter with generics and dyn Trait; compare dispatch and compilation costs. **Pillars:** P5,P8.

#### Advanced (4 proposed lessons)

- **blueprint-rust-a-01** — Async cancellation, task ownership and backpressure. **Practice:** Bound a runtime worker pipeline and propagate cancellation without orphan tasks. **Pillars:** P8.
- **blueprint-rust-a-02** — HTTP/TLS clients and transactional persistence. **Practice:** Call a test server and parameterized repository with timeouts and rollback. **Pillars:** P7,P9.
- **blueprint-rust-a-03** — Allocation, cache locality and benchmark discipline. **Practice:** Compare container choices with reproducible benchmarks and allocation observations. **Pillars:** P8.
- **blueprint-rust-a-04** — Unsafe/FFI threat boundary and fuzzing. **Practice:** Document each unsafe invariant, fuzz a parser boundary and retain minimized regressions. **Pillars:** P6,P9.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-rust-p-01** — Cargo workspace, audit and reproducible release. **Practice:** Lock dependencies, run format/lint/audit/tests and produce a release artifact. **Pillars:** P9.
- **blueprint-rust-p-02** — Typed error architecture and observability. **Practice:** Map low-level errors to stable domain/API errors while preserving safe diagnostics. **Pillars:** P6,P10.
- **blueprint-rust-p-03** — Integration, property and fault-injection tests. **Practice:** Test concurrency, malformed input and cleanup with controlled clocks/files/network. **Pillars:** P9,P8.

### Go — 44 current → 54 target lessons

**Existing topic inventory:** Values, slices/maps, functions, errors, packages, tests, goroutines/channels, HTTP, contexts, profiling and service capstone.

**Pillar gaps or shallow layers:** P1 slice/map aliasing and runtime/GC; P4 Unicode/time; P6 domain error boundaries; P7 persistence/transaction and wire compatibility; P8 cancellation/leaks/scheduling; P9 auth/secrets/dependencies; P10 deployment/observability/recovery.

**Implementation lens:** Pin Go toolchain. Contexts provide cooperative cancellation, not forced termination; explain race-detector limits.

#### Beginner (2 proposed lessons)

- **blueprint-go-b-01** — Slice, map and interface value-copy traces. **Practice:** Predict aliasing after append/copy and nil-map behavior; add regression tests. **Pillars:** P1,P4.
- **blueprint-go-b-02** — UTF-8 strings, runes and timezone-safe time. **Practice:** Process multilingual identifiers without byte/rune confusion; test DST boundaries. **Pillars:** P4.

#### Intermediate (2 proposed lessons)

- **blueprint-go-i-01** — Streaming files, JSON and explicit error wrapping. **Practice:** Build a bounded JSONL reader that preserves causes and closes files on all paths. **Pillars:** P6,P7.
- **blueprint-go-i-02** — Package boundaries, generics and API compatibility. **Practice:** Refactor behind a small interface; test callers and exported-contract stability. **Pillars:** P5,P9.

#### Advanced (3 proposed lessons)

- **blueprint-go-a-01** — Cancellation, leaks and goroutine ownership. **Practice:** Use contexts and bounded channels; prove every worker exits during shutdown. **Pillars:** P8.
- **blueprint-go-a-02** — Transactions, HTTP timeouts and idempotent writes. **Practice:** Implement context-aware database work and safe retries for a request handler. **Pillars:** P7,P8,P9.
- **blueprint-go-a-03** — GC, allocation and pprof investigation. **Practice:** Profile heap/allocations on a repeatable workload before changing a hot path. **Pillars:** P1,P8.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-go-p-01** — Auth, configuration and secret-safe telemetry. **Practice:** Validate environment config, enforce authorization and verify logs contain no credentials. **Pillars:** P6,P9,P10.
- **blueprint-go-p-02** — Contract and fault-injection suite. **Practice:** Test API schemas, rollback and dependency failures with fakes plus one integration test. **Pillars:** P9.
- **blueprint-go-p-03** — Graceful deploy, readiness and recovery capstone. **Practice:** Ship shutdown/health behavior, migration runbook and recovery rehearsal. **Pillars:** P10,P7.

### JavaScript — 44 current → 55 target lessons

**Existing topic inventory:** Dynamic values, arrays, closures, DOM, event loop, promises/fetch, modules, tests, workers, security and offline-search capstone.

**Pillar gaps or shallow layers:** P1 coercion/identity/prototype/task ordering; P4 Unicode/date/URL; P6 validated errors; P7 durable persistence/API contracts; P8 cancellation/backpressure/worker transfer; P9 dependency/auth/secrets; P10 deployment/observability.

**Implementation lens:** Distinguish browser and Node APIs. Specify ECMAScript/browser targets; TypeScript checks do not replace runtime validation.

#### Beginner (2 proposed lessons)

- **blueprint-javascript-b-01** — Coercion, equality and property-lookup traces. **Practice:** Predict equality, truthiness and inherited-property behavior; rewrite safe boundary checks. **Pillars:** P1,P2.
- **blueprint-javascript-b-02** — Unicode, Intl, URL and timezone boundaries. **Practice:** Build multilingual search/date cases for normalization, URL encoding and DST. **Pillars:** P4.

#### Intermediate (3 proposed lessons)

- **blueprint-javascript-i-01** — Promise ordering, cancellation and resource cleanup. **Practice:** Trace microtasks and abort stale work while releasing listeners and timers. **Pillars:** P1,P8.
- **blueprint-javascript-i-02** — Structured clone, JSON and persistence contracts. **Practice:** Compare clone/JSON behavior; validate versioned browser storage. **Pillars:** P4,P7,P6.
- **blueprint-javascript-i-03** — Node/browser module and package trust boundaries. **Practice:** Audit imports/lockfile/public API and test a malicious or invalid input safely. **Pillars:** P5,P9.

#### Advanced (3 proposed lessons)

- **blueprint-javascript-a-01** — Event-loop fairness and CPU-work isolation. **Practice:** Measure a blocked event loop; move bounded CPU work to a worker and test transfer costs. **Pillars:** P8.
- **blueprint-javascript-a-02** — HTTP, database and retry/idempotency semantics. **Practice:** Use timeouts and parameterized writes; test deduplication and failures. **Pillars:** P7,P9.
- **blueprint-javascript-a-03** — Web security: XSS, CSRF, SSRF and secret boundaries. **Practice:** Threat-model DOM/server sinks; test safe rendering, authorization and redaction. **Pillars:** P6,P9.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-javascript-p-01** — Module architecture and observable error contracts. **Practice:** Separate domain/transport/storage; add correlation IDs and stable failure categories. **Pillars:** P10,P6.
- **blueprint-javascript-p-02** — Test strategy, CI and browser compatibility matrix. **Practice:** Add unit, DOM/API integration and regression tests with controlled clocks/network. **Pillars:** P9.
- **blueprint-javascript-p-03** — Production release and recovery rehearsal. **Practice:** Build versioned assets/service, configure CSP/cache and rehearse rollback. **Pillars:** P10,P7.

### Java — 45 current → 55 target lessons

**Existing topic inventory:** Methods, types, OOP, collections, generics, exceptions, IO, streams, concurrency/JMM, JDBC, tests and async report capstone.

**Pillar gaps or shallow layers:** P1 boxing/identity/JVM execution; P4 Unicode/time zones; P6 domain exception taxonomy; P7 network/database contracts; P8 cancellation/runtime version/memory; P9 auth/secrets/dependency controls; P10 deployment/observability.

**Implementation lens:** Pin JDK release before choosing APIs; explicitly state whether virtual threads are in scope.

#### Beginner (2 proposed lessons)

- **blueprint-java-b-01** — Evaluation order, boxing and reference identity. **Practice:** Trace primitive wrappers, equality and mutation through aliases; assert identity and value. **Pillars:** P1.
- **blueprint-java-b-02** — Unicode code points and java.time zone rules. **Practice:** Normalize multilingual text; test Instant/local time around DST. **Pillars:** P4.

#### Intermediate (2 proposed lessons)

- **blueprint-java-i-01** — Domain exceptions, validation and boundary mapping. **Practice:** Parse external input into validated values and map failures without losing causes. **Pillars:** P6.
- **blueprint-java-i-02** — Collection contracts, iteration and memory cost. **Practice:** Compare List/Set/Map semantics, invalidation and operation costs with tests. **Pillars:** P4,P8.

#### Advanced (3 proposed lessons)

- **blueprint-java-a-01** — Executor, virtual-thread and cancellation trade-offs. **Practice:** Benchmark blocking/CPU work on pinned JDK; prove cancellation and shutdown behavior. **Pillars:** P8.
- **blueprint-java-a-02** — HTTP/JDBC resilience, transactions and security. **Practice:** Use timeouts, prepared statements, least-privilege roles and rollback. **Pillars:** P7,P9.
- **blueprint-java-a-03** — JVM heap, GC and JFR/JMH investigation. **Practice:** Profile allocations and retained heap on a repeatable workload. **Pillars:** P1,P8.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-java-p-01** — Dependency injection and layered service boundaries. **Practice:** Build a domain service with replaceable ports and explicit lifecycle ownership. **Pillars:** P5,P10.
- **blueprint-java-p-02** — JUnit integration and concurrency regression suite. **Practice:** Test transaction isolation, async failures and cleanup without timing sleeps. **Pillars:** P9,P8.
- **blueprint-java-p-03** — Secure release, configuration and operational telemetry. **Practice:** Package reproducibly with secret-safe config, structured logs and rollback notes. **Pillars:** P9,P10.

### PHP — 45 current → 56 target lessons

**Existing topic inventory:** Types/functions, arrays, namespaces/Composer, web security, PDO transactions, PHPUnit, CLI, tenant safety and payment workflow capstone.

**Pillar gaps or shallow layers:** P1 copy-on-write/reference and PHP-FPM model; P4 Unicode/timezone; P6 domain errors/strict input; P7 HTTP retry/persistence; P8 request/worker lifecycle and profiling; P9 auth/secrets/uploads/dependencies; P10 migration/deploy operations.

**Implementation lens:** Pin PHP minor version and SAPI. Distinguish request-per-process from persistent-worker behavior; declarations do not validate external data.

#### Beginner (2 proposed lessons)

- **blueprint-php-b-01** — Copy-on-write, references and request-state traces. **Practice:** Trace array mutation/reference cases and state that survives one request only. **Pillars:** P1.
- **blueprint-php-b-02** — Unicode, DateTimeImmutable and timezone rules. **Practice:** Normalize user input and compare instants across locale/DST boundaries. **Pillars:** P4.

#### Intermediate (3 proposed lessons)

- **blueprint-php-i-01** — Domain errors, validation and authorization seams. **Practice:** Convert untrusted data to validated commands; test denied and malformed cases. **Pillars:** P6,P9.
- **blueprint-php-i-02** — Composer autoloading, lockfiles and package supply chain. **Practice:** Build from a clean lockfile, inspect dependencies and test a package contract. **Pillars:** P5,P9.
- **blueprint-php-i-03** — HTTP response, session and persistence boundaries. **Practice:** Test session lifetime, prepared SQL and transaction rollback with integration cases. **Pillars:** P7,P9.

#### Advanced (3 proposed lessons)

- **blueprint-php-a-01** — PHP-FPM, queues and idempotent background work. **Practice:** Compare request/worker lifecycles; make retried jobs safe from duplicate effects. **Pillars:** P8,P7.
- **blueprint-php-a-02** — Query, cache and memory profiling. **Practice:** Measure query counts, OPcache assumptions and memory on a repeatable workload. **Pillars:** P8.
- **blueprint-php-a-03** — Security review: auth, secrets, uploads and serialization. **Practice:** Threat-model a web flow; validate upload content/path and verify no secret leakage. **Pillars:** P6,P9.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-php-p-01** — Layered architecture and testable service composition. **Practice:** Separate HTTP/domain/infrastructure; replace PDO and external services in unit tests. **Pillars:** P10,P5.
- **blueprint-php-p-02** — Zero-downtime deployment and recovery. **Practice:** Exercise backward-compatible migration, health checks, rollback and queue drain. **Pillars:** P7,P10.
- **blueprint-php-p-03** — Integration contract and regression suite. **Practice:** Test tenant isolation, transaction boundaries and HTTP error contracts against a disposable DB. **Pillars:** P9,P8.

### C++ — 45 current → 56 target lessons

**Existing topic inventory:** Values, pointers/references, RAII, containers, algorithms/templates, errors, threads, CMake/sanitizers and event-processing capstone.

**Pillar gaps or shallow layers:** P1 object lifetime/aliasing/evaluation; P4 Unicode/chrono; P5 module/ABI boundaries; P6 exception/domain errors; P7 protocol/database; P8 allocator/cache/races; P9 fuzz/security/supply chain; P10 release/observability.

**Implementation lens:** Pin C++ standard and compiler. Distinguish standard guarantees from library/OS behavior; state ownership contracts.

#### Beginner (2 proposed lessons)

- **blueprint-cpp-b-01** — Value categories, aliasing and lifetime trace. **Practice:** Draw object lifetime through copy/move/reference binding; test invalidation boundaries. **Pillars:** P1,P5.
- **blueprint-cpp-b-02** — Unicode text and chrono timezone boundaries. **Practice:** Use an explicit Unicode library/time model; test graphemes and DST cases. **Pillars:** P4.

#### Intermediate (2 proposed lessons)

- **blueprint-cpp-i-01** — Container invalidation and complexity contracts. **Practice:** Demonstrate iterator/reference invalidation; benchmark vector/list/map alternatives. **Pillars:** P4,P8.
- **blueprint-cpp-i-02** — Modules, headers and ABI compatibility. **Practice:** Split a library interface, build two consumers and document compatibility expectations. **Pillars:** P5,P9.

#### Advanced (4 proposed lessons)

- **blueprint-cpp-a-01** — Concurrency memory ordering and sanitizer triage. **Practice:** Reproduce a race, choose synchronization and validate with ThreadSanitizer. **Pillars:** P8,P9.
- **blueprint-cpp-a-02** — Networking, serialization and transactional boundaries. **Practice:** Use a bounded parser and storage adapter with malformed-input/rollback tests. **Pillars:** P7,P6.
- **blueprint-cpp-a-03** — Exception safety and domain error translation. **Practice:** Prove no-leak/strong-guarantee behavior on failure and map public errors. **Pillars:** P6,P1.
- **blueprint-cpp-a-04** — Fuzzing, dependency risk and secure native boundaries. **Practice:** Fuzz a parser; validate untrusted lengths before allocation or pointer arithmetic. **Pillars:** P6,P9.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-cpp-p-01** — CMake packaging, reproducible builds and SBOM. **Practice:** Produce a tested artifact with pinned dependencies and compiler diagnostics. **Pillars:** P9.
- **blueprint-cpp-p-02** — Layered library/service design and observability. **Practice:** Separate domain from IO; add diagnostics without exposing secrets or unstable ABI. **Pillars:** P10,P9.
- **blueprint-cpp-p-03** — Release and compatibility capstone. **Practice:** Ship a versioned library plus consumer test, performance budget and rollback plan. **Pillars:** P10,P8.

### C# — 43 current → 54 target lessons

**Existing topic inventory:** Types/records, nullable flow, LINQ, generics, Tasks, HTTP, DI, tests, ASP.NET Core and streaming-import capstone.

**Pillar gaps or shallow layers:** P1 CLR value/reference/boxing and deferred execution; P4 Unicode/time; P6 domain failures; P7 API/database contract; P8 cancellation/backpressure/GC; P9 auth/secrets/supply chain; P10 release/recovery.

**Implementation lens:** Pin .NET SDK/target framework. Distinguish Task, ValueTask, IAsyncEnumerable and cancellation behavior on that target.

#### Beginner (2 proposed lessons)

- **blueprint-csharp-b-01** — CLR value/reference identity and nullable-state trace. **Practice:** Trace copies, aliases, boxing and nullable branches with assertions. **Pillars:** P1,P5.
- **blueprint-csharp-b-02** — Unicode, globalization and DateTimeOffset correctness. **Practice:** Test normalization and distinguish instants from local wall-clock values. **Pillars:** P4.

#### Intermediate (2 proposed lessons)

- **blueprint-csharp-i-01** — Deferred LINQ, enumeration and collection costs. **Practice:** Show repeated-enumeration side effects; choose a boundary and test complexity. **Pillars:** P4,P8.
- **blueprint-csharp-i-02** — Domain results, exceptions and validation contracts. **Practice:** Parse external data into a domain result; map validation errors at HTTP boundary. **Pillars:** P6.

#### Advanced (4 proposed lessons)

- **blueprint-csharp-a-01** — Async cancellation, bounded channels and backpressure. **Practice:** Build a bounded pipeline that stops cooperatively and drains on shutdown. **Pillars:** P8.
- **blueprint-csharp-a-02** — HTTP/database transactions and authorization defense. **Practice:** Implement a resilient client and parameterized transactional write with identity checks. **Pillars:** P7,P9.
- **blueprint-csharp-a-03** — GC, allocation and production profiling. **Practice:** Measure allocation/retention and throughput before applying a cache or pool. **Pillars:** P1,P8.
- **blueprint-csharp-a-04** — Serialization, versioning and untrusted-input security. **Practice:** Validate JSON versions and reject polymorphic or over-posted input explicitly. **Pillars:** P6,P9.

#### Professional / Architecture (3 proposed lessons)

- **blueprint-csharp-p-01** — Clean architecture and composition-root DI. **Practice:** Separate domain/application/adapters; make dependencies replaceable without service-locator leakage. **Pillars:** P10,P5.
- **blueprint-csharp-p-02** — Integration tests and deterministic async regressions. **Practice:** Test API/database boundaries with controlled time and failure injection, without sleeps. **Pillars:** P9,P8.
- **blueprint-csharp-p-03** — Deployment, config, health and telemetry drill. **Practice:** Publish reproducibly, validate secrets/config and rehearse rollback/restore. **Pillars:** P9,P10.

### Ruby — 31 current → 45 target lessons

**Existing topic inventory:** Objects, blocks, methods, Enumerable, modules, JSON/files, errors, threads, gems, security and summary-helper capstone.

**Pillar gaps or shallow layers:** P1 identity/truthiness/runtime; P4 encoding/time; P6 domain failures; P7 HTTP/DB/transaction lifecycle; P8 GVL/process trade-offs and allocation; P9 dependency/security/testing; P10 operations/observability.

**Implementation lens:** Pin Ruby and implementation (MRI/JRuby/TruffleRuby) for concurrency claims. Trace mutable objects and closure capture.

#### Beginner (3 proposed lessons)

- **blueprint-ruby-b-01** — Truthiness, object identity and mutation trace. **Practice:** Predict nil/false/empty behavior and nested aliases; test surprising cases. **Pillars:** P1,P2.
- **blueprint-ruby-b-02** — Encoding, normalization and timezone-safe dates. **Practice:** Process multilingual text and test DST-sensitive schedules without implicit local time. **Pillars:** P4.
- **blueprint-ruby-b-03** — Method lookup, block scope and closure capture. **Practice:** Trace locals and method lookup across nested blocks/modules. **Pillars:** P1,P3.

#### Intermediate (3 proposed lessons)

- **blueprint-ruby-i-01** — Enumerators, lazy pipelines and memory costs. **Practice:** Stream a large file through Enumerable transforms and measure allocations. **Pillars:** P4,P8.
- **blueprint-ruby-i-02** — Domain error objects and boundary validation. **Practice:** Parse invalid records into explicit errors; preserve context without rescuing everything. **Pillars:** P6.
- **blueprint-ruby-i-03** — File, HTTP and database resource contracts. **Practice:** Use block-managed resources, safe client timeouts and rollback on failed writes. **Pillars:** P7.

#### Advanced (4 proposed lessons)

- **blueprint-ruby-a-01** — MRI threads, processes and implementation trade-offs. **Practice:** Benchmark CPU/IO tasks on a pinned runtime; test worker shutdown/error propagation. **Pillars:** P8.
- **blueprint-ruby-a-02** — Shell/YAML/Marshal boundaries and injection defense. **Practice:** Replace unsafe deserialization and shell interpolation; add adversarial fixtures. **Pillars:** P6,P9.
- **blueprint-ruby-a-03** — Database isolation and idempotent jobs. **Practice:** Make retried jobs safe from duplicate writes; test competing updates. **Pillars:** P7,P8.
- **blueprint-ruby-a-04** — Allocation profiling, cache behavior and complexity. **Practice:** Profile a report workload; justify algorithm and cache invalidation policy. **Pillars:** P8.

#### Professional / Architecture (4 proposed lessons)

- **blueprint-ruby-p-01** — Gem release, dependency provenance and CI. **Practice:** Build a locked gem, run tests/static checks and verify clean CI installation. **Pillars:** P9.
- **blueprint-ruby-p-02** — Layered service and structured operations. **Practice:** Separate domain/adapters; add config, safe logs and recovery runbook. **Pillars:** P10,P9.
- **blueprint-ruby-p-03** — Integration/property regression suite. **Practice:** Test malformed input, concurrent jobs and public API contracts with controlled dependencies. **Pillars:** P9,P8.
- **blueprint-ruby-p-04** — Capstone: a recoverable Ruby data service. **Practice:** Deliver service/CLI, tests, persistence boundary, security review, telemetry and runbook. **Pillars:** P10,P7,P9.

### C — 31 current → 46 target lessons

**Existing topic inventory:** Control flow, functions, arrays, pointers, strings, structs/enums, allocation, files, headers, sanitizers, fuzzing and native capstone.

**Pillar gaps or shallow layers:** P1 integer promotions/undefined behavior/lifetime; P4 encoding/time; P5 API/ABI; P6 parsing/domain failures; P7 robust serialization/network; P8 concurrency/memory profile; P9 fuzz/security/build; P10 ownership/release.

**Implementation lens:** Fix standard, ABI and platform; do not teach undefined behavior as portable. Pair allocation paths with failure injection.

#### Beginner (3 proposed lessons)

- **blueprint-c-b-01** — Integer promotions, precedence and undefined behavior. **Practice:** Trace signed/unsigned boundary arithmetic and run sanitizers on broken code. **Pillars:** P1,P2.
- **blueprint-c-b-02** — Pointer, array decay and lifetime state diagrams. **Practice:** Draw ownership for buffers; test null, empty and one-past cases. **Pillars:** P1,P5.
- **blueprint-c-b-03** — Bytes, encodings and time representation. **Practice:** Parse UTF-8 safely and document portable timestamp conversion limits. **Pillars:** P4,P6.

#### Intermediate (4 proposed lessons)

- **blueprint-c-i-01** — Allocation failure, ownership transfer and cleanup. **Practice:** Inject allocation failure and prove cleanup has no leak or double-free. **Pillars:** P1,P6.
- **blueprint-c-i-02** — Struct layout, alignment and ABI contracts. **Practice:** Inspect size/alignment for a target and define an opaque interface. **Pillars:** P5.
- **blueprint-c-i-03** — Bounded parsers and serialization invariants. **Practice:** Parse length-prefixed data with overflow checks and fuzz malformed inputs. **Pillars:** P6,P7,P9.
- **blueprint-c-i-04** — File errors, streams and atomic replacement. **Practice:** Write temp-plus-rename output; test partial reads, permissions and disk-full failures. **Pillars:** P7,P6.

#### Advanced (4 proposed lessons)

- **blueprint-c-a-01** — Processes, threads, synchronization and shutdown. **Practice:** Build a bounded worker queue; test races, signals and graceful cleanup. **Pillars:** P8.
- **blueprint-c-a-02** — Sockets, protocol framing and secure network IO. **Practice:** Implement a framed client with timeout/size limits; test truncation and disconnect. **Pillars:** P7,P9.
- **blueprint-c-a-03** — Complexity, cache locality and native profiling. **Practice:** Benchmark contiguous versus pointer-heavy data with documented compiler flags. **Pillars:** P8.
- **blueprint-c-a-04** — Input attacks, overflow and fuzz regression. **Practice:** Fuzz parser boundaries; retain minimized crashes and compile with hardening flags. **Pillars:** P6,P9.

#### Professional / Architecture (4 proposed lessons)

- **blueprint-c-p-01** — Build matrix, static analysis and reproducible artifacts. **Practice:** Create warning-clean debug/release/sanitizer builds; record toolchain versions. **Pillars:** P9.
- **blueprint-c-p-02** — Layered C API and dependency ownership. **Practice:** Separate public header/implementation and caller-owned versus callee-owned buffers. **Pillars:** P5,P10.
- **blueprint-c-p-03** — Observability and incident-safe diagnostics. **Practice:** Add error codes and redacted diagnostics; never leak memory/input contents. **Pillars:** P9,P10.
- **blueprint-c-p-04** — Capstone: a tested native data service. **Practice:** Deliver multi-module parser/CLI or library with bounded memory, fuzz corpus and recovery notes. **Pillars:** P7,P8,P9,P10.

### HTML — 12 current → 33 target lessons

**Existing topic inventory:** Elements, metadata, semantics, forms, resources, accessible state, safe user data, responsive delivery, privacy and static-site capstone.

**Pillar gaps or shallow layers:** P1 HTML parser/DOM/error recovery and accessibility tree; P2 form/state/navigation; P4 encoding/language; P5 templates/semantics; P6 validation/sanitization; P7 resource/HTTP; P8 rendering path; P9 CSP/a11y/security automation; P10 static delivery/release.

**Implementation lens:** HTML is a document language, not a general-purpose runtime. Cover browser parsing and DOM; concurrency, algorithmic structures and database transactions are not authoring-language responsibilities.

#### Beginner (5 proposed lessons)

- **blueprint-html-b-01** — HTML tokenization, tree construction and DOM trace. **Practice:** Predict recovered DOM for malformed/nested markup and compare with source. **Pillars:** P1.
- **blueprint-html-b-02** — Encoding, language metadata and Unicode text. **Practice:** Build localized metadata and test encoding, direction and language declarations. **Pillars:** P4.
- **blueprint-html-b-03** — Form submission, validation and browser state. **Practice:** Create a semantic form; test required, invalid, empty and keyboard-only flows. **Pillars:** P2,P6.
- **blueprint-html-b-04** — URL parsing, origins and resource loading. **Practice:** Trace image/script/link requests and distinguish same-origin from cross-origin resources. **Pillars:** P7,P9.
- **blueprint-html-b-05** — Accessible-name computation and native semantics. **Practice:** Compare native controls with ARIA using an accessible-name checklist. **Pillars:** P5,P9.

#### Intermediate (5 proposed lessons)

- **blueprint-html-i-01** — Template/component contracts and safe interpolation. **Practice:** Build reusable fragments and prove user text cannot become executable markup. **Pillars:** P5,P6,P9.
- **blueprint-html-i-02** — Progressive enhancement and navigation failure states. **Practice:** Keep core flow usable without optional scripting; test offline/blocked-resource behavior. **Pillars:** P2,P7.
- **blueprint-html-i-03** — Media, responsive images and loading priorities. **Practice:** Select responsive sources and verify bytes, dimensions and loading behavior. **Pillars:** P7,P8.
- **blueprint-html-i-04** — Embedding, sandboxing and cross-origin policy. **Practice:** Use a sandboxed frame and document allowed capabilities and origins. **Pillars:** P6,P9.
- **blueprint-html-i-05** — Metadata, structured data and privacy choices. **Practice:** Validate metadata and minimize tracking/third-party resource collection. **Pillars:** P4,P9.

#### Advanced (6 proposed lessons)

- **blueprint-html-a-01** — XSS sinks, sanitization and CSP defense in depth. **Practice:** Threat-model data sinks; set CSP and test that unsafe inline execution is blocked. **Pillars:** P6,P9.
- **blueprint-html-a-02** — HTTP caching, integrity and critical-resource lifecycle. **Practice:** Specify cache/integrity behavior and inspect repeat-load network waterfall. **Pillars:** P7,P8.
- **blueprint-html-a-03** — Accessibility audits and assistive-technology regression. **Practice:** Run automated checks plus manual keyboard/screen-reader acceptance cases. **Pillars:** P5,P9.
- **blueprint-html-a-04** — Browser parsing, render blocking and failure budget. **Practice:** Measure blocking resources and compare defer/preload choices on a slow connection. **Pillars:** P1,P8.
- **blueprint-html-a-05** — Document test automation and malformed-input corpus. **Practice:** Automate DOM, form and link checks; retain structural content regressions. **Pillars:** P9.
- **blueprint-html-a-06** — Privacy, origin isolation and safe external navigation. **Practice:** Review referrer, target, permissions and third-party links with a threat model. **Pillars:** P6,P9.

#### Professional / Architecture (5 proposed lessons)

- **blueprint-html-p-01** — Multi-page information architecture and semantic templates. **Practice:** Design reusable page/navigation templates with landmark and heading invariants. **Pillars:** P5,P10.
- **blueprint-html-p-02** — Static build, URL stability and deploy configuration. **Practice:** Build versioned output and verify redirects, headers, canonical paths and 404 behavior. **Pillars:** P7,P10.
- **blueprint-html-p-03** — Accessibility/security release gate and rollback. **Practice:** Gate semantics, CSP and link integrity in CI; rehearse artifact rollback. **Pillars:** P9,P10.
- **blueprint-html-p-04** — Observability and privacy-safe quality signals. **Practice:** Measure errors/performance without excess personal data; document retention. **Pillars:** P9,P10.
- **blueprint-html-p-05** — Capstone: accessible, secure multilingual field guide. **Practice:** Deliver tested pages/forms/media/CSP, keyboard audit and release runbook. **Pillars:** P2,P4,P5,P6,P7,P9,P10.

### CSS — 12 current → 33 target lessons

**Existing topic inventory:** Selectors/cascade, box model, Flexbox/Grid, responsive design, custom properties, motion/contrast, render cost, layers and design-system capstone.

**Pillar gaps or shallow layers:** P1 computed values/render pipeline; P2 cascade/layout states; P4 fonts/Unicode/logical layout; P5 tokens/components; P6 contrast/motion/focus; P7 font/asset loading; P8 layout/paint/compositing cost; P9 browser matrix/visual regression; P10 architecture/release.

**Implementation lens:** CSS is declarative styling, not a general-purpose runtime. Cover browser style/layout/paint scheduling; threads, databases and application memory are out of scope at the CSS layer.

#### Beginner (5 proposed lessons)

- **blueprint-css-b-01** — Cascade resolution and computed-value trace. **Practice:** Trace origin/layer/specificity/inheritance and justify the winning declaration. **Pillars:** P1.
- **blueprint-css-b-02** — Formatting contexts, containing blocks and stacking contexts. **Practice:** Draw layout/paint relationships for positioned and transformed elements. **Pillars:** P1,P2.
- **blueprint-css-b-03** — Units, intrinsic sizing and zoom behavior. **Practice:** Test min/max content, rem/viewport units and 200% zoom without overflow. **Pillars:** P2,P6.
- **blueprint-css-b-04** — Fonts, Unicode and logical layout. **Practice:** Build localized RTL content with fallback fonts and logical spacing. **Pillars:** P4.
- **blueprint-css-b-05** — Color, focus and motion invariants. **Practice:** Validate contrast and focus; honor reduced-motion preferences. **Pillars:** P6,P9.

#### Intermediate (5 proposed lessons)

- **blueprint-css-i-01** — Flex/Grid intrinsic sizing and component constraints. **Practice:** Implement a card layout with long tokens, narrow widths and overflow tests. **Pillars:** P2.
- **blueprint-css-i-02** — Container queries and progressive support. **Practice:** Build a component-responsive layout with fallback for chosen browser baseline. **Pillars:** P2,P9.
- **blueprint-css-i-03** — Custom properties, tokens and theming contracts. **Practice:** Create theme tokens with tested defaults, override scopes and high-contrast mode. **Pillars:** P5,P6.
- **blueprint-css-i-04** — Cascade layers, nesting and selector scope. **Practice:** Refactor rules into ordered layers; test supported syntax and specificity budget. **Pillars:** P5,P9.
- **blueprint-css-i-05** — State selectors, forms and interaction feedback. **Practice:** Style valid/invalid/disabled/focus states with non-color cues and keyboard checks. **Pillars:** P2,P6.

#### Advanced (6 proposed lessons)

- **blueprint-css-a-01** — Style/layout/paint/composite pipeline. **Practice:** Use browser tools to locate layout thrash and distinguish paint from compositing cost. **Pillars:** P1,P8.
- **blueprint-css-a-02** — Transforms, containing blocks and stacking failure traces. **Practice:** Reproduce an overlay bug and isolate its stacking-context cause. **Pillars:** P1,P2.
- **blueprint-css-a-03** — Animation performance and reduced-motion safety. **Practice:** Profile animated properties and verify reduced-motion/keyboard behavior. **Pillars:** P6,P8.
- **blueprint-css-a-04** — Critical CSS, font loading and network performance. **Practice:** Measure render-blocking CSS/font loading and set a content-paint budget. **Pillars:** P7,P8.
- **blueprint-css-a-05** — Visual regression and cross-browser tests. **Practice:** Create stable cases for breakpoints, zoom, localization and dynamic content. **Pillars:** P9.
- **blueprint-css-a-06** — Accessible layout and forced-colors behavior. **Practice:** Test focus, forced colors and reflow with real content. **Pillars:** P6,P9.

#### Professional / Architecture (5 proposed lessons)

- **blueprint-css-p-01** — Design-token and component architecture. **Practice:** Define token tiers, cascade ownership and component boundary rules. **Pillars:** P5,P10.
- **blueprint-css-p-02** — CSS delivery, bundling and compatibility policy. **Practice:** Build/version styles and verify browser-feature policy and cache headers. **Pillars:** P7,P9,P10.
- **blueprint-css-p-03** — Refactor code smells under visual regression gates. **Practice:** Remove specificity escalation and duplicate rules with screenshot checks. **Pillars:** P5,P9,P10.
- **blueprint-css-p-04** — Production performance/accessibility review. **Practice:** Audit layout stability, asset cost, zoom, contrast and motion before release. **Pillars:** P8,P9,P10.
- **blueprint-css-p-05** — Capstone: responsive component system with quality gates. **Practice:** Deliver tokens/components, browser matrix, visual/a11y evidence and rollback-ready release. **Pillars:** P5,P6,P8,P9,P10.

### Bash — 12 current → 38 target lessons

**Existing topic inventory:** Commands, quoting, variables, exit status, pipelines, functions, traps, path validation, shell lint/tests and verified-backup capstone.

**Pillar gaps or shallow layers:** P1 expansion/subshell state; P2 invariant-safe loops and pipeline status; P3 function contracts; P4 byte/text/stream handling; P5 reusable modules/portability; P6 exit/error/resource cleanup; P7 files/JSON/HTTP; P8 processes/locks/performance; P9 injection/secrets/ShellCheck/Bats; P10 packaging/operations/recovery.

**Implementation lens:** Pin Bash and distinguish it from POSIX sh. Shell expansion and pipelines create words/processes, not typed objects; teach subshells, traps, exit codes and signals instead of threads/classes.

#### Beginner (7 proposed lessons)

- **blueprint-bash-b-01** — Shell startup, expansion and execution trace. **Practice:** Trace parse/expand/execute phases, quoting and variable scope for a short script. **Pillars:** P1.
- **blueprint-bash-b-02** — Word splitting, globbing and safe argument arrays. **Practice:** Build arguments with arrays and prove spaces/wildcards stay one intended argument. **Pillars:** P1,P6.
- **blueprint-bash-b-03** — Exit status, conditionals and short-circuit rules. **Practice:** Predict statuses for commands, lists, pipelines and if tests. **Pillars:** P2.
- **blueprint-bash-b-04** — Loop invariants, reads and termination. **Practice:** Process empty/final-line inputs with read -r and explicit termination checks. **Pillars:** P2,P4.
- **blueprint-bash-b-05** — Functions, positional parameters and return contracts. **Practice:** Validate $@/$# and return status; distinguish output from function status. **Pillars:** P3,P6.
- **blueprint-bash-b-06** — Arrays, associative maps and missing-value conventions. **Practice:** Count records while handling unset keys and Bash version constraints. **Pillars:** P4,P5.
- **blueprint-bash-b-07** — stdin/stdout/stderr and pipeline state. **Practice:** Route data/diagnostics separately and trace pipeline status with pipefail. **Pillars:** P1,P7.

#### Intermediate (7 proposed lessons)

- **blueprint-bash-i-01** — Paths, glob safety and filesystem boundaries. **Practice:** Handle spaces, symlinks and hostile path values in a temp-directory lab. **Pillars:** P6,P7.
- **blueprint-bash-i-02** — Traps, cleanup and signal handling. **Practice:** Interrupt a script and prove temp files/locks are cleaned exactly once. **Pillars:** P6,P8.
- **blueprint-bash-i-03** — Subshells, command substitution and pipeline mutations. **Practice:** Demonstrate lost variable updates in subshells; restructure without hidden state. **Pillars:** P1,P8.
- **blueprint-bash-i-04** — JSON/CSV and external command contracts. **Practice:** Parse JSON with jq and validate command failure/output before consuming it. **Pillars:** P4,P7.
- **blueprint-bash-i-05** — CLI parser and predictable usage errors. **Practice:** Handle missing, repeated and unknown options with stable exit codes. **Pillars:** P2,P3,P6.
- **blueprint-bash-i-06** — ShellCheck, Bats and minimal reproducible failures. **Practice:** Write a failing Bats case, isolate the script behavior and retain a regression test. **Pillars:** P9.
- **blueprint-bash-i-07** — Portability, Bash versions and dependency pinning. **Practice:** Declare required shell/tools and test a clean environment without unsafe PATH assumptions. **Pillars:** P5,P9.

#### Advanced (6 proposed lessons)

- **blueprint-bash-a-01** — Processes, locks and concurrent writers. **Practice:** Prevent two backup runs from corrupting output; test lock contention and stale lock recovery. **Pillars:** P8.
- **blueprint-bash-a-02** — Signals, job control and graceful shutdown. **Practice:** Send termination during work and prove children stop or are reaped. **Pillars:** P8,P6.
- **blueprint-bash-a-03** — HTTP/TLS clients and safe API consumption. **Practice:** Use curl timeouts, certificate verification and status-aware JSON handling. **Pillars:** P7,P9.
- **blueprint-bash-a-04** — Database/CLI transaction boundaries and idempotence. **Practice:** Make a maintenance command safe to retry after partial completion. **Pillars:** P7,P8.
- **blueprint-bash-a-05** — Injection, secrets and privilege boundaries. **Practice:** Reject option injection, avoid eval, source secrets safely and redact diagnostics. **Pillars:** P6,P9.
- **blueprint-bash-a-06** — Performance and bounded streaming pipelines. **Practice:** Measure pipeline process count and memory; stream instead of buffering entire files. **Pillars:** P8.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-bash-p-01** — Reproducible packaging and operator contract. **Practice:** Install a versioned CLI with explicit dependencies, usage, status and output schema. **Pillars:** P9,P10.
- **blueprint-bash-p-02** — Modular shell library and dependency injection seam. **Practice:** Separate command orchestration from pure transformations using controlled PATH fixtures. **Pillars:** P5,P10.
- **blueprint-bash-p-03** — Integration tests and destructive-operation safeguards. **Practice:** Test in a temp filesystem with failure injection and dry-run confirmation. **Pillars:** P9,P6.
- **blueprint-bash-p-04** — Structured diagnostics and incident runbook. **Practice:** Separate machine output from logs; add timestamps, redaction and recovery steps. **Pillars:** P9,P10.
- **blueprint-bash-p-05** — Scheduled deployment, backup and restore rehearsal. **Practice:** Run under cron/systemd-like environment; restore and validate generated artifacts. **Pillars:** P7,P10.
- **blueprint-bash-p-06** — Capstone: verified backup CLI. **Practice:** Deliver atomic snapshots, idempotency/locking, Bats/ShellCheck checks, retention and restore proof. **Pillars:** P6,P7,P8,P9,P10.

### PowerShell — 12 current → 38 target lessons

**Existing topic inventory:** Command discovery, objects, variables, filtering, typed functions, errors, modules, pipeline, path security, Pester and inventory-module capstone.

**Pillar gaps or shallow layers:** P1 object pipeline/enumeration/scope; P2 pipeline/branch control; P3 advanced function contracts; P4 encoding/date/JSON; P5 module/version boundaries; P6 error streams; P7 filesystem/REST/remoting; P8 jobs/runspaces/cancellation; P9 credentials/provenance/testing; P10 release/telemetry/recovery.

**Implementation lens:** Target PowerShell 7+ unless Windows PowerShell compatibility is deliberate. Trace objects, streams, scope and native-command exit codes; cover remoting/runspaces with credential boundaries.

#### Beginner (7 proposed lessons)

- **blueprint-powershell-b-01** — PowerShell parsing, expressions and object pipeline trace. **Practice:** Trace objects through command output, assignment, enumeration and formatting. **Pillars:** P1.
- **blueprint-powershell-b-02** — Scope, automatic variables and pipeline binding. **Practice:** Predict $_, $input and variable visibility inside functions/scriptblocks. **Pillars:** P1,P3.
- **blueprint-powershell-b-03** — Branching, switch and terminating conditions. **Practice:** Build a classifier that handles null, empty collections and unmatched states. **Pillars:** P2,P6.
- **blueprint-powershell-b-04** — Loops, pipeline enumeration and invariant checks. **Practice:** Process zero/one/many objects and prove no accidental scalar collapse. **Pillars:** P2,P4.
- **blueprint-powershell-b-05** — Function parameters, validation and output contract. **Practice:** Write an advanced function with pipeline input, ShouldProcess and stable output objects. **Pillars:** P3,P6.
- **blueprint-powershell-b-06** — Collections, hashtables and date/string encoding. **Practice:** Compare arrays/hashtables and validate culture-independent time/text behavior. **Pillars:** P4.
- **blueprint-powershell-b-07** — Success/error/warning/verbose streams and exit codes. **Practice:** Route diagnostics correctly and test native-command status separately. **Pillars:** P1,P6,P7.

#### Intermediate (7 proposed lessons)

- **blueprint-powershell-i-01** — Filesystem providers, paths and trust boundaries. **Practice:** Test wildcard/relative/symlink paths and safe deletion under a temp root. **Pillars:** P6,P7.
- **blueprint-powershell-i-02** — Terminating versus non-terminating errors. **Practice:** Reproduce both error classes; use ErrorAction/try-catch without hiding failures. **Pillars:** P6.
- **blueprint-powershell-i-03** — Modules, exports and dependency seams. **Practice:** Split public/private commands and test imported module behavior in a clean session. **Pillars:** P5,P10.
- **blueprint-powershell-i-04** — JSON/CSV/REST serialization contracts. **Practice:** Round-trip versioned data and validate REST status, schema and encoding. **Pillars:** P4,P7,P6.
- **blueprint-powershell-i-05** — Pester, mocks and reproducible regression tests. **Practice:** Mock external commands; test empty, malformed and permission-denied inputs. **Pillars:** P9.
- **blueprint-powershell-i-06** — Profiles, execution policy and dependency provenance. **Practice:** Build a clean profile-independent install and document signing/publishing boundaries. **Pillars:** P9.
- **blueprint-powershell-i-07** — Stack traces, transcripts and minimal repros. **Practice:** Reduce a failing pipeline to an MRE and preserve it as a Pester regression. **Pillars:** P9.

#### Advanced (6 proposed lessons)

- **blueprint-powershell-a-01** — Jobs, runspaces and cancellation semantics. **Practice:** Bound concurrent work, propagate failure and stop/drain work without leaking runspaces. **Pillars:** P8.
- **blueprint-powershell-a-02** — Remoting authentication and least privilege. **Practice:** Test approved endpoints/credentials and avoid embedding tokens in scripts or transcripts. **Pillars:** P6,P9.
- **blueprint-powershell-a-03** — HTTP clients, timeout and retry behavior. **Practice:** Use Invoke-RestMethod safely with explicit timeout, status mapping and idempotency. **Pillars:** P7,P8.
- **blueprint-powershell-a-04** — Database transactions and provider consistency. **Practice:** Implement a parameterized update with rollback and provider-specific integration checks. **Pillars:** P7,P9.
- **blueprint-powershell-a-05** — Secret handling, injection and constrained execution. **Practice:** Threat-model script input, native argument passing and secret storage/redaction. **Pillars:** P6,P9.
- **blueprint-powershell-a-06** — Measure pipeline and object-materialization costs. **Practice:** Profile memory/time; avoid repeated enumeration and unnecessary Format-Object in APIs. **Pillars:** P8.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-powershell-p-01** — Module architecture and dependency injection patterns. **Practice:** Separate domain transformations, providers and command adapters behind testable seams. **Pillars:** P5,P10.
- **blueprint-powershell-p-02** — Versioned module release and CI matrix. **Practice:** Publish a signed/versioned module and test supported PowerShell/OS combinations. **Pillars:** P9,P10.
- **blueprint-powershell-p-03** — Pester integration and failure-injection suite. **Practice:** Test remoting/API/filesystem failures with mocks plus one controlled integration environment. **Pillars:** P9.
- **blueprint-powershell-p-04** — Structured logs, configuration and secret-safe diagnostics. **Practice:** Validate configuration and emit useful structured events without credentials or payload leaks. **Pillars:** P9,P10.
- **blueprint-powershell-p-05** — Deployment, scheduled jobs and recovery runbook. **Practice:** Deploy with least privilege, verify outputs and rehearse rollback/restore. **Pillars:** P10,P7.
- **blueprint-powershell-p-06** — Capstone: tested inventory reporting module. **Practice:** Deliver pipeline-native commands, Pester suite, signed release, least privilege and operator runbook. **Pillars:** P5,P6,P7,P8,P9,P10.

### Kotlin — 12 current → 38 target lessons

**Existing topic inventory:** Bindings, functions, when, collections, sealed states, null safety, suspend, structured concurrency, Java interop, profiling, Gradle and catalog capstone.

**Pillar gaps or shallow layers:** P1 JVM boxing/platform types; P2 loop/recursion invariants; P3 closure/effect contracts; P4 Unicode/time and Flow; P5 variance/generics/module boundaries; P6 domain errors; P7 serialization/network/database; P8 cancellation, dispatcher and allocation; P9 CI/dependency/auth; P10 deployment and observability.

**Implementation lens:** Pin Kotlin compiler and JVM target. Deepen the existing coroutine lesson with cancellation propagation, exception supervision, Flow backpressure and Java platform-type validation; separate Android APIs from Kotlin language lessons.

#### Beginner (7 proposed lessons)

- **blueprint-kotlin-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short catalog service snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-kotlin-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-kotlin-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-kotlin-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-kotlin-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-kotlin-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-kotlin-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-kotlin-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-kotlin-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-kotlin-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-kotlin-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split catalog service into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-kotlin-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-kotlin-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-kotlin-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-kotlin-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-kotlin-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-kotlin-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-kotlin-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-kotlin-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-kotlin-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-kotlin-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-kotlin-p-02** — Layered architecture and dependency injection. **Practice:** Refactor catalog service into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-kotlin-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-kotlin-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-kotlin-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-kotlin-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Swift — 12 current → 38 target lessons

**Existing topic inventory:** Bindings, functions, switch, optionals, value models, protocols, async, actors, ARC, Instruments, Swift Package Manager and client capstone.

**Pillar gaps or shallow layers:** P1 copy-on-write and ARC ownership; P2 loop/recursion proofs; P3 closure capture/effects; P4 Unicode graphemes and Calendar; P5 generics/associated types/module boundaries; P6 typed domain failures; P7 URLSession/Codable/persistence; P8 actor isolation, Sendable and task cancellation; P9 secrets, tests and CI; P10 package/release/observability.

**Implementation lens:** Pin Swift/toolchain and deployment target. Expand existing actor coverage with Sendable checking, actor reentrancy, task cancellation and ARC cycles; do not present actor isolation as automatic transactionality.

#### Beginner (7 proposed lessons)

- **blueprint-swift-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short asynchronous API client snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-swift-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-swift-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-swift-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-swift-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-swift-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-swift-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-swift-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-swift-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-swift-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-swift-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split asynchronous API client into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-swift-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-swift-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-swift-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-swift-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-swift-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-swift-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-swift-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-swift-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-swift-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-swift-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-swift-p-02** — Layered architecture and dependency injection. **Practice:** Refactor asynchronous API client into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-swift-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-swift-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-swift-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-swift-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Dart — 12 current → 38 target lessons

**Existing topic inventory:** Variables, named functions, collections, domain classes, null safety, Futures/Streams, immutable UI, isolates, tests, profiling and repository capstone.

**Pillar gaps or shallow layers:** P1 object/value and event execution; P2 loop invariants; P3 closures/effects; P4 Unicode/time and stream cleanup; P5 sealed/record/generic modeling; P6 parse/domain errors; P7 JSON/HTTP/persistence; P8 isolate messaging/backpressure; P9 dependency/auth/testing; P10 release/observability.

**Implementation lens:** Pin Dart SDK. Contrast Future and Stream semantics, cancel subscriptions, explain isolate message transfer; treat Flutter widget lifecycle as an optional application layer, not a Dart language prerequisite.

#### Beginner (7 proposed lessons)

- **blueprint-dart-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short repository-backed feature snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-dart-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-dart-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-dart-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-dart-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-dart-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-dart-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-dart-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-dart-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-dart-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-dart-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split repository-backed feature into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-dart-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-dart-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-dart-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-dart-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-dart-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-dart-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-dart-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-dart-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-dart-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-dart-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-dart-p-02** — Layered architecture and dependency injection. **Practice:** Refactor repository-backed feature into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-dart-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-dart-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-dart-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-dart-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Scala — 12 current → 38 target lessons

**Existing topic inventory:** Immutable values, functions, collections, enums, Either, case classes, pure transforms, Futures, profiling, laws, sbt and event-service capstone.

**Pillar gaps or shallow layers:** P1 strict/lazy evaluation and JVM runtime; P2 recursion/tail calls; P3 currying/closures; P4 Unicode/time and stream lifecycle; P5 variance/typeclass/module design; P6 error/effect composition; P7 HTTP/database; P8 Future execution contexts and backpressure; P9 test/toolchain/dependency; P10 deploy and observability.

**Implementation lens:** Choose Scala 3 or 2.13 and lock it before implementation. Do not mix syntax/APIs; teach that Future has no general cancellation and requires an explicit ExecutionContext.

#### Beginner (7 proposed lessons)

- **blueprint-scala-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short typed event service snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-scala-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-scala-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-scala-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-scala-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-scala-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-scala-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-scala-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-scala-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-scala-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-scala-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split typed event service into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-scala-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-scala-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-scala-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-scala-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-scala-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-scala-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-scala-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-scala-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-scala-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-scala-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-scala-p-02** — Layered architecture and dependency injection. **Practice:** Refactor typed event service into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-scala-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-scala-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-scala-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-scala-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### R — 12 current → 38 target lessons

**Existing topic inventory:** Objects, vector operations, missing values, functions, frames/factors, validated import, model diagnostics, reproducibility, testthat, profiling, renv and analysis capstone.

**Pillar gaps or shallow layers:** P1 copy-on-modify/evaluation; P2 vectorized control and iteration cost; P3 closures/environments; P4 encodings/time/regex/streaming; P5 S3/S4/R6/module boundaries; P6 NA/parse/domain errors; P7 durable data/API/DB; P8 allocations/parallel work; P9 reproducibility/security/tests; P10 deployable report/service/observability.

**Implementation lens:** Pin R and package versions in renv. Make NA distinct from NULL/NaN, explain vector recycling and copy-on-modify, and state when packages such as parallel or Shiny are optional.

#### Beginner (7 proposed lessons)

- **blueprint-r-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short reproducible analysis snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-r-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-r-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-r-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-r-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-r-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-r-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-r-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-r-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-r-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-r-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split reproducible analysis into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-r-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-r-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-r-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-r-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-r-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-r-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-r-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-r-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-r-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-r-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-r-p-02** — Layered architecture and dependency injection. **Practice:** Refactor reproducible analysis into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-r-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-r-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-r-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-r-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### MATLAB — 12 current → 38 target lessons

**Existing topic inventory:** Arrays, one-based indexing, scripts/functions, logical indexing, tables, plots, vectorization, numerical diagnostics, tests, profiling and project capstone.

**Pillar gaps or shallow layers:** P1 workspace/function scope and copy behavior; P2 loop invariants/vector boundaries; P3 function handles and effects; P4 strings/timetables/timezones; P5 classes/packages; P6 input/numerical errors; P7 files/JSON/database/API; P8 preallocation/parallel pools; P9 tests/toolboxes/reproducibility; P10 deployment and production runbook.

**Implementation lens:** Pin MATLAB release and mark toolbox requirements. Teach array shape, copy-on-write and numerical tolerances; label parfor/parallel APIs as toolbox- and environment-dependent.

#### Beginner (7 proposed lessons)

- **blueprint-matlab-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short measured-signal pipeline snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-matlab-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-matlab-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-matlab-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-matlab-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-matlab-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-matlab-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-matlab-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-matlab-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-matlab-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-matlab-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split measured-signal pipeline into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-matlab-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-matlab-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-matlab-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-matlab-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-matlab-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-matlab-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-matlab-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-matlab-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-matlab-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-matlab-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-matlab-p-02** — Layered architecture and dependency injection. **Practice:** Refactor measured-signal pipeline into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-matlab-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-matlab-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-matlab-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-matlab-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Lua — 12 current → 38 target lessons

**Existing topic inventory:** Locals, tables, values/errors, modules, metatables, coroutines, host boundary, sandboxing, harness, profiling and plugin capstone.

**Pillar gaps or shallow layers:** P1 lexical environments/table identity; P2 iteration and coroutine state; P3 varargs/closures; P4 encoding/date/pattern limits; P5 metatable/module contracts; P6 pcall/domain errors; P7 file/host/network boundaries; P8 GC/coroutine scheduling; P9 sandbox/dependency/testing; P10 plugin versioning/telemetry/recovery.

**Implementation lens:** Select Lua 5.1/5.4 and host runtime explicitly. Clarify that tables are associative objects with sequence conventions, patterns are not full PCRE, and coroutines are cooperative rather than parallel threads.

#### Beginner (7 proposed lessons)

- **blueprint-lua-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short host-integrated plugin snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-lua-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-lua-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-lua-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-lua-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-lua-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-lua-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-lua-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-lua-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-lua-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-lua-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split host-integrated plugin into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-lua-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-lua-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-lua-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-lua-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-lua-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-lua-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-lua-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-lua-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-lua-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-lua-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-lua-p-02** — Layered architecture and dependency injection. **Practice:** Refactor host-integrated plugin into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-lua-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-lua-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-lua-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-lua-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Perl — 12 current → 38 target lessons

**Existing topic inventory:** Scalars, interpolation, arrays/hashes, references, regex, strict/warnings, safe files, Test::More, structures, privacy, CPAN and log-CLI capstone.

**Pillar gaps or shallow layers:** P1 scalar/list context and aliasing; P2 loop/regex termination; P3 prototypes/closures; P4 Unicode decoding/time/streaming; P5 packages/OO/interfaces; P6 parsing/domain errors/taint; P7 DBI/network/serialization; P8 process/thread trade-offs; P9 dependency/provenance/security; P10 packaging/operations.

**Implementation lens:** Pin the supported Perl 5 version. Teach bytes versus characters and Encode boundaries; distinguish forked processes from ithreads and show shell-free process APIs.

#### Beginner (7 proposed lessons)

- **blueprint-perl-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short robust log CLI snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-perl-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-perl-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-perl-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-perl-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-perl-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-perl-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-perl-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-perl-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-perl-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-perl-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split robust log CLI into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-perl-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-perl-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-perl-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-perl-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-perl-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-perl-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-perl-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-perl-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-perl-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-perl-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-perl-p-02** — Layered architecture and dependency injection. **Practice:** Refactor robust log CLI into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-perl-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-perl-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-perl-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-perl-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Haskell — 12 current → 38 target lessons

**Existing topic inventory:** Expressions, signatures, recursion, ADTs, pattern matching, list transforms, IO, typeclasses, QuickCheck, laziness, Cabal and parser capstone.

**Pillar gaps or shallow layers:** P1 thunk evaluation/strictness and stack; P2 total recursion and guards; P3 higher-order/pure/effectful boundaries; P4 Text/ByteString/streaming/time; P5 newtypes/type families/module design; P6 ExceptT/error composition; P7 network/database serialization; P8 STM/async and space leaks; P9 GHC/Cabal/profiling/security; P10 deploy/release/observability.

**Implementation lens:** Pin GHC and Cabal. Distinguish String from Text/ByteString, explain lazy IO and space leaks, and add STM/async packages only with declared versions.

#### Beginner (7 proposed lessons)

- **blueprint-haskell-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short explicit-error parser snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-haskell-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-haskell-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-haskell-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-haskell-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-haskell-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-haskell-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-haskell-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-haskell-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-haskell-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-haskell-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split explicit-error parser into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-haskell-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-haskell-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-haskell-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-haskell-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-haskell-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-haskell-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-haskell-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-haskell-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-haskell-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-haskell-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-haskell-p-02** — Layered architecture and dependency injection. **Practice:** Refactor explicit-error parser into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-haskell-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-haskell-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-haskell-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-haskell-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Elixir — 12 current → 38 target lessons

**Existing topic inventory:** Immutable bindings, case, Enum, clauses/guards, structs, Mix, processes, supervision, backpressure, telemetry, releases and event capstone.

**Pillar gaps or shallow layers:** P1 BEAM term/process memory; P2 recursion/guards; P3 closures/pipeline effects; P4 binaries/Unicode/time/streams; P5 protocols/behaviors/context boundaries; P6 tagged errors; P7 Phoenix/Ecto or explicit HTTP/DB adapters; P8 mailbox growth, supervision and task cancellation; P9 secrets/auth/testing/dependency audit; P10 release/upgrade/observability.

**Implementation lens:** Pin Elixir and OTP versions. Teach that processes isolate state but messages can grow without bounds; supervision restarts require idempotent effects and explicit retry policy.

#### Beginner (7 proposed lessons)

- **blueprint-elixir-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short OTP event processor snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-elixir-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-elixir-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-elixir-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-elixir-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-elixir-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-elixir-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-elixir-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-elixir-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-elixir-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-elixir-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split OTP event processor into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-elixir-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-elixir-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-elixir-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-elixir-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-elixir-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-elixir-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-elixir-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-elixir-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-elixir-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-elixir-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-elixir-p-02** — Layered architecture and dependency injection. **Practice:** Refactor OTP event processor into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-elixir-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-elixir-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-elixir-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-elixir-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### F# — 12 current → 38 target lessons

**Existing topic inventory:** Immutable values, typed functions, match, records/unions, pipelines, options, computation expressions, adapters, tests, profiling, .NET release and data capstone.

**Pillar gaps or shallow layers:** P1 CLR evaluation/boxing; P2 recursion/total pattern matching; P3 closures/effects; P4 text/time/sequence laziness; P5 generic constraints/modules; P6 Result/exception boundary; P7 async IO/network/persistence; P8 Async versus Task/cancellation; P9 test/package/security; P10 architecture/telemetry/deploy.

**Implementation lens:** Pin the .NET SDK. Compare F# Async and .NET Task rather than conflating them; teach discriminated unions at external boundaries and test task cancellation/error behavior.

#### Beginner (7 proposed lessons)

- **blueprint-fsharp-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short data-processing service snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-fsharp-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-fsharp-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-fsharp-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-fsharp-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-fsharp-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-fsharp-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-fsharp-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-fsharp-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-fsharp-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-fsharp-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split data-processing service into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-fsharp-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-fsharp-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-fsharp-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-fsharp-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-fsharp-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-fsharp-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-fsharp-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-fsharp-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-fsharp-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-fsharp-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-fsharp-p-02** — Layered architecture and dependency injection. **Practice:** Refactor data-processing service into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-fsharp-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-fsharp-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-fsharp-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-fsharp-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Objective-C — 12 current → 38 target lessons

**Existing topic inventory:** Messages, classes/properties, nil, ARC, Foundation collections, protocols, dispatch, queues, fakes, privacy, Xcode release and safe-library capstone.

**Pillar gaps or shallow layers:** P1 dynamic dispatch, autorelease pools and ownership; P2 branch/loop safety; P3 blocks/capture; P4 NSString encoding/time; P5 protocols/modules/C bridging; P6 NSError and validation; P7 URLSession/serialization/persistence; P8 GCD ordering/cancellation; P9 Keychain/auth/tests; P10 packaging/signing/observability.

**Implementation lens:** Pin supported Xcode/SDK targets. Distinguish ARC from Core Foundation ownership, explain block capture cycles/autorelease pools, and use XCTest plus secure platform storage.

#### Beginner (7 proposed lessons)

- **blueprint-objectivec-b-01** — Trace bindings, evaluation and runtime values. **Practice:** Annotate a short safe data library snippet: each binding, scope, alias and output. **Pillars:** P1.
- **blueprint-objectivec-b-02** — Expression precedence, truthiness and short-circuit effects. **Practice:** Predict boundary outputs and show exactly which operands execute. **Pillars:** P1,P2.
- **blueprint-objectivec-b-03** — Branches, guards and exhaustive decisions. **Practice:** Implement a classifier with an explicit fallback for invalid input. **Pillars:** P2,P6.
- **blueprint-objectivec-b-04** — Loop invariants, boundaries and termination. **Practice:** Write an invariant; test empty, singleton and final-index cases. **Pillars:** P2.
- **blueprint-objectivec-b-05** — Recursion, stack growth and iterative alternatives. **Practice:** Trace a recursive call tree, then compare a stack-safe version. **Pillars:** P2,P8.
- **blueprint-objectivec-b-06** — Function contracts, parameter forms and effects. **Practice:** Implement a pure transform and an effectful adapter with clear contracts. **Pillars:** P3.
- **blueprint-objectivec-b-07** — Unicode, encoding, locale and timezone-safe dates. **Practice:** Test multilingual text and a daylight-saving boundary with expected results. **Pillars:** P4.

#### Intermediate (7 proposed lessons)

- **blueprint-objectivec-i-01** — Collection choice and operation costs. **Practice:** Implement lookup/count twice; compare collection semantics and asymptotic cost. **Pillars:** P4,P8.
- **blueprint-objectivec-i-02** — Iterators, generators, streams and regular expressions. **Practice:** Process large input incrementally; test malformed and empty records. **Pillars:** P4,P6,P8.
- **blueprint-objectivec-i-03** — Records, variants, generics and immutability. **Practice:** Model valid domain states and prevent invalid combinations where possible. **Pillars:** P5.
- **blueprint-objectivec-i-04** — Modules, visibility and dependency boundaries. **Practice:** Split safe data library into interface, implementation and caller; test the seam. **Pillars:** P5,P10.
- **blueprint-objectivec-i-05** — Parsing, domain errors, null safety and invariants. **Practice:** Reject malformed/out-of-range input with a stable, inspectable domain error. **Pillars:** P6.
- **blueprint-objectivec-i-06** — File streams and JSON/CSV serialization. **Practice:** Round-trip a fixture; handle malformed rows and close resources on failure. **Pillars:** P7,P6.
- **blueprint-objectivec-i-07** — MREs, stack traces and regression tests. **Practice:** Create a minimal failure, find its first cause and add a boundary regression test. **Pillars:** P9,P6.

#### Advanced (6 proposed lessons)

- **blueprint-objectivec-a-01** — HTTP lifecycle, transport choices and API clients. **Practice:** Call a stub endpoint with timeout, response validation and bounded retry. **Pillars:** P7,P6.
- **blueprint-objectivec-a-02** — Database boundaries, transactions and query safety. **Practice:** Implement a parameterized repository operation and prove rollback on failure. **Pillars:** P7,P6,P9.
- **blueprint-objectivec-a-03** — Concurrency, cancellation and coordination. **Practice:** Reproduce a race; choose a primitive and demonstrate safe termination. **Pillars:** P8.
- **blueprint-objectivec-a-04** — Memory model, ownership and lifetime costs. **Practice:** Draw references/allocations; identify retention or aliasing risk and measure it. **Pillars:** P1,P8.
- **blueprint-objectivec-a-05** — Complexity, profiling and cache trade-offs. **Practice:** Compare solutions with workload measurements, Big-O and cache invalidation tests. **Pillars:** P8.
- **blueprint-objectivec-a-06** — Threat boundaries: validation, auth, injection and secrets. **Practice:** Threat-model an input path; reject unsafe input and verify log redaction. **Pillars:** P6,P9.

#### Professional / Architecture (6 proposed lessons)

- **blueprint-objectivec-p-01** — Reproducible builds, dependency locks and static analysis. **Practice:** Create a clean-checkout build with pinned dependencies, formatter and linter. **Pillars:** P9.
- **blueprint-objectivec-p-02** — Layered architecture and dependency injection. **Practice:** Refactor safe data library into domain, application and adapter modules with replaceable seams. **Pillars:** P10,P5.
- **blueprint-objectivec-p-03** — Integration contracts, mocks and test-driven changes. **Practice:** Test an external boundary with a controlled fake and a regression-first sequence. **Pillars:** P9.
- **blueprint-objectivec-p-04** — Configuration, structured logs and observability. **Practice:** Add validated environment configuration, correlation fields and secret-safe telemetry. **Pillars:** P10,P9.
- **blueprint-objectivec-p-05** — Release, deployment, rollback and recovery. **Practice:** Rehearse a deploy/rollback/restore drill with explicit failure signals. **Pillars:** P10,P7.
- **blueprint-objectivec-p-06** — Production capstone: a multi-module {SCENARIO}. **Practice:** Deliver tested modules, a data boundary, security review, runbook and acceptance tests. **Pillars:** P1,P2,P3,P4,P5,P6,P7,P8,P9,P10.

### Laravel — 17 current → 42 target lessons

**Existing topic inventory:** Artisan/request lifecycle, routes/controllers/Blade, migrations/Eloquent, validation/middleware/policies/Sanctum, DI/queues/API/resources/transactions/tests and publishing API capstone.

**Pillar gaps or shallow layers:** P1 PHP/Laravel lifecycle and container resolution; P4 Unicode/time/serialization; P5 modular boundaries; P6 authorization, tenancy and domain errors; P7 HTTP/database/queue durability; P8 worker/query/cache cost; P9 security, test isolation and secrets; P10 deploy, observability, zero-downtime changes.

**Implementation lens:** Target PHP 8.2+ and Laravel 11, but pin exact Composer constraints. Use official framework APIs; make queue delivery and cache semantics explicit and avoid claims of exactly-once execution.

#### Beginner (5 proposed lessons)

- **blueprint-laravel-b-01** — Laravel boot and request lifecycle tracing. **Practice:** Trace bootstrap, provider registration, middleware, router, controller and response for one request. **Pillars:** P1.
- **blueprint-laravel-b-02** — Configuration, environment and secret boundaries. **Practice:** Validate configuration at startup; prove committed files/logs do not reveal secrets. **Pillars:** P6,P9,P10.
- **blueprint-laravel-b-03** — Route model binding, groups and authorization order. **Practice:** Build named/versioned routes and test binding, middleware and policy order. **Pillars:** P2,P6.
- **blueprint-laravel-b-04** — Blade components, escaping and trust boundaries. **Practice:** Build slots/components; test escaped user text and a deliberately unsafe sink. **Pillars:** P5,P6,P9.
- **blueprint-laravel-b-05** — Form state and validation failure contracts. **Practice:** Exercise HTML redirect errors and JSON 422 behavior with malformed boundary input. **Pillars:** P2,P6.

#### Intermediate (6 proposed lessons)

- **blueprint-laravel-i-01** — Eloquent identity map assumptions and query lifecycle. **Practice:** Trace relation access/query count; show why loaded models are not a global identity map. **Pillars:** P1,P7.
- **blueprint-laravel-i-02** — Indexes, constraints and reversible migration design. **Practice:** Model foreign keys/indexes; test cascade behavior and migration rollback. **Pillars:** P5,P7.
- **blueprint-laravel-i-03** — Transactions, isolation and lockForUpdate semantics. **Practice:** Reproduce competing order updates and prove a transaction/invariant prevents oversell. **Pillars:** P7,P8.
- **blueprint-laravel-i-04** — Tenant scoping and authorization invariants. **Practice:** Test cross-tenant reads/writes at query and policy boundaries. **Pillars:** P6,P9.
- **blueprint-laravel-i-05** — Validation, casts and timezone-safe domain data. **Practice:** Normalize external data and test decimal/date casts across timezone boundaries. **Pillars:** P4,P6.
- **blueprint-laravel-i-06** — Factories, deterministic tests and database cleanup. **Practice:** Build fixtures; test RefreshDatabase/transaction assumptions and avoid order-dependent tests. **Pillars:** P9.

#### Advanced (7 proposed lessons)

- **blueprint-laravel-a-01** — Queue retries, idempotency and failed-job recovery. **Practice:** Make a job safe under duplicate delivery; test backoff, failure storage and replay. **Pillars:** P7,P8.
- **blueprint-laravel-a-02** — Outbox/event consistency and after-commit behavior. **Practice:** Prove an event is not published for a rolled-back write; test outbox recovery. **Pillars:** P7,P8.
- **blueprint-laravel-a-03** — HTTP API contracts, resources and versioning. **Practice:** Define stable response/error schemas, pagination and deprecation tests. **Pillars:** P7,P9.
- **blueprint-laravel-a-04** — N+1, query plans and cache invalidation. **Practice:** Measure query counts/plans and test invalidation after transactional updates. **Pillars:** P8.
- **blueprint-laravel-a-05** — Sanctum token lifecycle, rate limits and abuse defense. **Practice:** Test abilities, expiry/revocation, throttling and unauthorized response consistency. **Pillars:** P6,P9.
- **blueprint-laravel-a-06** — Secret management, logging and production error boundaries. **Practice:** Redact request data; validate external secrets and expose safe client errors. **Pillars:** P9,P10.
- **blueprint-laravel-a-07** — Concurrency and worker lifecycle under PHP-FPM/queue workers. **Practice:** Test worker restart, memory growth, stale singleton state and graceful termination. **Pillars:** P1,P8.

#### Professional / Architecture (7 proposed lessons)

- **blueprint-laravel-p-01** — Service container scope and provider lifecycle. **Practice:** Test singleton/scoped/transient resolution in HTTP and long-running workers. **Pillars:** P1,P5,P10.
- **blueprint-laravel-p-02** — Layered order domain and dependency injection architecture. **Practice:** Separate domain/application/HTTP/infrastructure; test behavior without framework globals. **Pillars:** P5,P10.
- **blueprint-laravel-p-03** — Automated security and authorization regression suite. **Practice:** Cover IDOR, mass assignment, CSRF/XSS, rate limit and tenant isolation. **Pillars:** P6,P9.
- **blueprint-laravel-p-04** — Pest/PHPUnit contract and failure-injection suite. **Practice:** Test HTTP/database/queue boundaries, retries and external-service failures deterministically. **Pillars:** P9.
- **blueprint-laravel-p-05** — Zero-downtime deployment and operational readiness. **Practice:** Practice expand/contract migration, worker drain, health check and rollback. **Pillars:** P7,P10.
- **blueprint-laravel-p-06** — Observability, cache and queue operations runbook. **Practice:** Define useful metrics/traces, safe logs, queue lag alerts and recovery actions. **Pillars:** P8,P9,P10.
- **blueprint-laravel-p-07** — Capstone: multi-tenant order-processing API. **Practice:** Deliver policy-safe orders, transactional outbox, idempotent jobs, tests, metrics and release plan. **Pillars:** P5,P6,P7,P8,P9,P10.

### PLC & Industrial Control (IEC 61131-3) - 17 current -> 25 target lessons

**Existing topic inventory:** Scan and process images, contacts and coils, edge detection, timers and counters, analog scaling and hysteresis, state machines, reusable function blocks, PID, task scheduling, Modbus/OPC UA boundaries, functional-safety separation, first-out alarms, simulation, commissioning, and a batch-mixing capstone.

**Pillar gaps or shallow layers:** Make target-runtime and I/O mapping assumptions explicit; deepen numeric/time limits, analog signal-quality handling, restart behavior, OT cybersecurity, task jitter/watchdog limits, alarm lifecycle, and commissioning evidence. Existing mention or walkthroughs of these subjects do not count as full dedicated coverage.

**Implementation lens:** Examples remain IEC 61131-3 walkthroughs with dialect/version labels where needed. I/O mappings, task scheduling, analog raw counts, and RETAIN behavior are target-specific. Neither these lessons nor the browser simulator compile PLC code or replace certified safety hardware and a safety-rated controller.

#### Beginner (2 proposed lessons)

- **blueprint-plc-b-01** - Controller project, task, and I/O mapping. **Practice:** Document a target's task cycle, input/output update rules, tag map, and ST/LD dialect assumptions before tracing one scan. **Pillars:** P1,P5,P7.
- **blueprint-plc-b-02** - Numeric ranges, TIME resolution, and unit-safe limits. **Practice:** Trace a scaled sensor and timer at minimum, nominal, maximum, and overflow boundaries; state the target's integer and time resolution. **Pillars:** P1,P4,P6.

#### Intermediate (2 proposed lessons)

- **blueprint-plc-i-01** - Signal quality, filtering, and sensor-fault recovery. **Practice:** Add quality/status inputs, wire-break and over-range cases, bounded filtering, and explicit safe-state acceptance tests to an analog control loop. **Pillars:** P4,P6,P8.
- **blueprint-plc-i-02** - Startup, restart classes, and retained state. **Practice:** Trace cold start, warm restart, watchdog recovery, and lost-retentive-memory cases; initialize a safe state and document target-specific RETAIN policy. **Pillars:** P1,P6,P10.

#### Advanced (2 proposed lessons)

- **blueprint-plc-a-01** - OT cybersecurity and trusted control boundaries. **Practice:** Threat-model engineering access and a Modbus/OPC UA segment; specify least privilege, network separation, credential handling, and safe update checks. **Pillars:** P6,P7,P9.
- **blueprint-plc-a-02** - Task jitter, watchdog budgets, and control-loop timing. **Practice:** Calculate worst-case scan budget for communications, logging, and PID work; test deadline overrun and define observable recovery behavior. **Pillars:** P8,P9,P10.

#### Professional / Architecture (2 proposed lessons)

- **blueprint-plc-p-01** - Alarm lifecycle, event time, and operator response. **Practice:** Specify priority, acknowledgement, first-out, time synchronization, shelving, and alarm-flood regression cases for a batch process. **Pillars:** P6,P7,P9,P10.
- **blueprint-plc-p-02** - Traceable verification and controlled commissioning release. **Practice:** Build a requirements-to-I/O-to-test matrix, record simulation and site-acceptance evidence, rehearse rollback, and keep certified safety validation outside the standard-logic claim. **Pillars:** P9,P10.
## Recommended implementation order

Implement in small track-by-track passes. Finish a track’s four stage groups, examples, practice, glossary links and course-coverage mapping before starting the next track. Keep each authoring batch small enough to review without truncating later stages.

1. **Batch 1A - Flagship foundations:** TypeScript -> JavaScript -> Python.
2. **Batch 1B - Data and backend:** SQL -> Go -> Java.
3. **Batch 1C - Systems and application runtimes:** C# -> Rust -> C.
4. **Batch 1D - Native, server and dynamic languages:** C++ -> PHP -> Ruby.
5. **Batch 2A - Framework specialization:** Laravel, after PHP security, persistence, and deployment work.
6. **Batch 2B - Industrial-control specialization:** PLC, with runtime, I/O, and safety-boundary assumptions explicitly reviewed.
7. **Batch 3 - Operational scripting:** Bash -> PowerShell.
8. **Batch 4 - JVM, mobile and client runtimes:** Kotlin -> Swift -> Dart -> Objective-C.
9. **Batch 5 - Functional and BEAM runtimes:** Scala -> F# -> Haskell -> Elixir.
10. **Batch 6 - Scientific and special-purpose languages:** R -> MATLAB -> Lua -> Perl.
11. **Batch 7 - Browser document and presentation layers:** HTML -> CSS.
Within each batch, use one track per implementation pass. Close a pass only after version assumptions are explicit, examples are annotated and verified in their stated mode, each lesson has a real practice artifact, and existing IDs/registration shape remain intact. For walkthrough-only tracks, record that status honestly rather than implying local execution.

## ID and scope verification

This blueprint contains 568 remaining proposed lesson IDs, generated from each track ID, stage code (b/i/a/p) and stage-local two-digit sequence. The eight TypeScript IDs listed in the previous snapshot are live lessons now and are no longer counted as proposals. The current list is checked against the live lesson registry; repeat the collision check when implementation begins.

