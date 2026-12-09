(function (root) {
  "use strict";

  const RUNNER_TRACKS = [
    "javascript", "typescript", "python", "sql", "rust", "go",
    "java", "php", "cpp", "csharp", "ruby", "c"
  ];

  const SKILLS = [
    { id: "variables-types", title: "Variables and Types", level: "Beginner", summary: "Name values, understand their types, and predict how assignments and conversions affect program state.", keywords: ["variable", "binding", "type", "value", "literal", "assignment", "annotation"], prerequisites: [] },
    { id: "control-flow", title: "Control Flow and Logic", level: "Beginner", summary: "Trace conditions, branches, loops, short-circuit rules, and the invariants that make repetition terminate.", keywords: ["condition", "branch", "loop", "control flow", "if ", "while", "switch", "case"], prerequisites: ["variables-types"] },
    { id: "functions-closures", title: "Functions and Closures", level: "Beginner", summary: "Design clear inputs and outputs, then reason about callbacks, captured scope, recursion, and side effects.", keywords: ["function", "method", "parameter", "closure", "callback", "return"], prerequisites: ["variables-types", "control-flow"] },
    { id: "collections", title: "Collections", level: "Beginner", summary: "Choose and traverse sequences, maps, sets, records, and other containers according to their operation costs.", keywords: ["array", "list", "slice", "map", "dictionary", "set", "collection", "vector"], prerequisites: ["variables-types", "control-flow"] },
    { id: "strings-unicode", title: "Strings and Unicode", level: "Beginner", summary: "Distinguish text from bytes and handle encoding, normalization, indexing, and user-visible characters deliberately.", keywords: ["string", "unicode", "text", "encoding", "utf-8", "character"], prerequisites: ["variables-types"] },
    { id: "error-handling", title: "Error Handling", level: "Intermediate", summary: "Represent failure explicitly, preserve useful context, and keep invalid input or failed operations from corrupting state.", keywords: ["error", "exception", "result", "try", "validation", "failure"], prerequisites: ["functions-closures"] },
    { id: "null-optionals", title: "Null and Optional Values", level: "Intermediate", summary: "Model absent values explicitly and check them before use instead of relying on accidental defaults or unsafe dereferences.", keywords: ["null", "nil", "optional", "maybe", "none", "nullable", "missing"], prerequisites: ["variables-types"] },
    { id: "immutability-ownership", title: "Immutability and Ownership", level: "Advanced", summary: "Control who may change data and how long resources remain valid, using copying, borrowing, immutability, or ownership rules.", keywords: ["ownership", "borrow", "mutable", "immutable", "reference", "lifetime", "alias"], prerequisites: ["variables-types", "collections"] },
    { id: "generics-polymorphism", title: "Generics and Polymorphism", level: "Advanced", summary: "Reuse algorithms across types while making the required operations and runtime dispatch behavior visible.", keywords: ["generic", "polymorphism", "interface", "trait", "template", "type parameter"], prerequisites: ["variables-types", "functions-closures"] },
    { id: "modules-packages", title: "Modules and Packages", level: "Intermediate", summary: "Divide code into explicit units with stable imports, clear public boundaries, and reproducible dependencies.", keywords: ["module", "package", "import", "namespace", "crate", "composer", "dependency"], prerequisites: ["functions-closures"] },
    { id: "concurrency-async", title: "Concurrency and Async", level: "Advanced", summary: "Coordinate overlapping work without assuming that scheduling order, shared state, or completion timing is predictable.", keywords: ["concurrency", "async", "await", "thread", "goroutine", "channel", "race", "worker"], prerequisites: ["functions-closures", "error-handling"] },
    { id: "memory-resources", title: "Memory and Resources", level: "Advanced", summary: "Track allocation, references, ownership, and cleanup so memory and external resources have deliberate lifetimes.", keywords: ["memory", "allocator", "heap", "stack", "resource", "free", "defer", "garbage collection"], prerequisites: ["variables-types", "collections"] },
    { id: "io-serialization", title: "I/O and Serialization", level: "Intermediate", summary: "Move data across files, streams, and process boundaries while validating formats and handling partial or failed operations.", keywords: ["file", "input", "output", "json", "serialize", "stream", "stdin", "csv"], prerequisites: ["strings-unicode", "error-handling"] },
    { id: "testing", title: "Testing", level: "Intermediate", summary: "Turn examples, edge cases, and invariants into repeatable checks that detect regressions at the right boundary.", keywords: ["test", "assert", "unit", "integration", "mock", "regression"], prerequisites: ["functions-closures"] },
    { id: "debugging", title: "Debugging", level: "Intermediate", summary: "Use evidence, state traces, and small reproductions to isolate a root cause before changing code.", keywords: ["debug", "trace", "stack", "inspect", "breakpoint", "diagnos"], prerequisites: ["control-flow", "error-handling"] },
    { id: "performance", title: "Performance", level: "Advanced", summary: "Estimate time and space costs, measure representative workloads, and optimize bottlenecks without obscuring correctness.", keywords: ["performance", "complexity", "big-o", "profile", "benchmark", "optimization", "cache"], prerequisites: ["collections"] },
    { id: "security", title: "Security", level: "Advanced", summary: "Treat external data as untrusted, enforce authorization at boundaries, and prevent injection, disclosure, and unsafe resource use.", keywords: ["security", "injection", "escape", "secret", "authentication", "authorization", "validation"], prerequisites: ["functions-closures", "error-handling", "null-optionals"] },
    { id: "networking-apis", title: "Networking and APIs", level: "Advanced", summary: "Exchange data across unreliable boundaries with explicit timeouts, status handling, serialization, and retry rules.", keywords: ["http", "api", "network", "client", "server", "socket", "request", "response"], prerequisites: ["io-serialization", "error-handling"] },
    { id: "data-modeling-persistence", title: "Data Modeling and Persistence", level: "Advanced", summary: "Represent domain facts with constraints and relationships, and persist changes consistently across transactions.", keywords: ["database", "schema", "model", "entity", "transaction", "persistence", "orm", "sql"], prerequisites: ["variables-types", "collections"] },
    { id: "build-deploy", title: "Build and Deploy", level: "Professional", summary: "Make builds, dependencies, configuration, and release steps repeatable so software behaves predictably outside a local editor.", keywords: ["build", "deploy", "compiler", "ci", "release", "configuration", "environment"], prerequisites: ["modules-packages", "testing"] },
    { id: "metaprogramming", title: "Metaprogramming", level: "Professional", summary: "Generate or inspect program structure deliberately, keeping generated behavior understandable and constrained.", keywords: ["macro", "metaprogram", "reflection", "annotation", "code generation", "template"], prerequisites: ["modules-packages", "generics-polymorphism"] },
    { id: "pattern-matching-state-machines", title: "Pattern Matching and State Machines", level: "Advanced", summary: "Make alternatives and transitions explicit so every state is handled and invalid transitions are difficult to express.", keywords: ["pattern matching", "match", "enum", "state machine", "state", "variant", "switch"], prerequisites: ["control-flow", "data-modeling-persistence"] },
    { id: "iteration-laziness", title: "Iteration and Laziness", level: "Intermediate", summary: "Process values in a controlled order and defer work when an iterator, generator, stream, or lazy pipeline makes that useful.", keywords: ["iterator", "generator", "lazy", "stream", "yield", "range", "iteration"], prerequisites: ["collections"] },
    { id: "idioms-style", title: "Idioms and Style", level: "Beginner", summary: "Use the language's conventional names, structures, and formatting so intent is easy for other programmers to recognize.", keywords: ["idiom", "style", "convention", "readability", "format", "naming"], prerequisites: ["functions-closures", "collections"] }
  ];

  const VERSIONS = {
    javascript: "ECMAScript 2022+; examples use modern browser or Node.js syntax.",
    typescript: "TypeScript 5.x; type annotations are compile-time checks and require a TypeScript build step.",
    python: "Python 3.12+; snippets use current built-in collection and typing syntax.",
    sql: "SQLite 3.38+ baseline; SQL is a query language and client-side behavior is outside these snippets.",
    rust: "Rust 1.75+ stable, edition 2021.",
    go: "Go 1.22+.",
    java: "Java 21+.",
    php: "PHP 8.2+.",
    cpp: "C++20.",
    csharp: "C# 12 on .NET 8+.",
    ruby: "Ruby 3.3+.",
    c: "ISO C17; POSIX-only calls are identified as platform APIs in the explanation."
  };

  const IDIOMS = {
    javascript: [
      "const retryLimit = 3;",
      "if (retryLimit > 0) console.log(\"retry\");",
      "const twice = (n) => n * 2;",
      "const ids = [1, 2, 3];",
      "const label = \"café\";",
      "try { JSON.parse(text); } catch (error) { console.error(error); }",
      "const name = user?.name ?? \"Guest\";",
      "const snapshot = Object.freeze({ count: 2 });",
      "const identity = (value) => value;",
      "import { readFile } from \"node:fs/promises\";",
      "await Promise.all(tasks);",
      "const timer = setTimeout(work, 100); clearTimeout(timer);",
      "const bytes = new TextEncoder().encode(text);",
      "if (add(2, 3) !== 5) throw new Error(\"sum regression\");",
      "console.error({ id, state });",
      "const total = ids.reduce((sum, id) => sum + id, 0);",
      "const query = db.prepare(\"SELECT * FROM users WHERE id = ?\");",
      "const response = await fetch(url, { signal });",
      "const userRecord = { id: 1, name: \"Ada\" };",
      "npm run build && npm test",
      "const key = \"score\"; const row = { [key]: 10 };",
      "const labelFor = (ok) => ok ? \"ready\" : \"blocked\";",
      "for (const id of ids) console.log(id);",
      "const isReady = ids.length > 0;"
    ],
    typescript: [
      "const retryLimit: number = 3;",
      "if (retryLimit > 0) console.log(\"retry\");",
      "const twice = (n: number): number => n * 2;",
      "const ids: number[] = [1, 2, 3];",
      "const label: string = \"café\";",
      "const parsed: unknown = JSON.parse(text);",
      "const name = user?.name ?? \"Guest\";",
      "const idsView: readonly number[] = [1, 2, 3];",
      "function identity<T>(value: T): T { return value; }",
      "import { readFile } from \"node:fs/promises\";",
      "await Promise.all(tasks);",
      "const controller = new AbortController();",
      "const bytes: Uint8Array = new TextEncoder().encode(text);",
      "if (add(2, 3) !== 5) throw new Error(\"sum regression\");",
      "console.error({ id, state });",
      "const total = ids.reduce((sum, id) => sum + id, 0);",
      "const query = db.prepare(\"SELECT * FROM users WHERE id = ?\");",
      "const response = await fetch(url, { signal });",
      "type User = { id: number; name: string };",
      "tsc --noEmit && npm test",
      "const key = \"score\"; const row = { [key]: 10 };",
      "type State = \"ready\" | \"blocked\";",
      "for (const id of ids) console.log(id);",
      "const isReady: boolean = ids.length > 0;"
    ],
    python: [
      "retry_limit: int = 3",
      "if retry_limit > 0:\n    print(\"retry\")",
      "def twice(n: int) -> int:\n    return n * 2",
      "ids = [1, 2, 3]",
      "label = \"café\"",
      "try:\n    value = int(text)\nexcept ValueError as exc:\n    print(exc)",
      "name = user.get(\"name\") or \"Guest\"",
      "from dataclasses import replace\nsnapshot = replace(record)",
      "def identity[T](value: T) -> T:\n    return value",
      "from pathlib import Path",
      "results = await asyncio.gather(*tasks)",
      "with open(path, encoding=\"utf-8\") as stream:\n    text = stream.read()",
      "payload = json.dumps({\"name\": label}, ensure_ascii=False)",
      "assert add(2, 3) == 5",
      "print({\"id\": item_id, \"state\": state})",
      "total = sum(ids)",
      "cursor.execute(\"SELECT * FROM users WHERE id = ?\", (user_id,))",
      "response = await client.get(url, timeout=5)",
      "user_record = {\"id\": 1, \"name\": \"Ada\"}",
      "python -m compileall src && python -m pytest",
      "row = {key: 10}",
      "match state:\n    case \"ready\": print(\"go\")\n    case _: print(\"wait\")",
      "for item in ids:\n    print(item)",
      "is_ready = bool(ids)"
    ],
    sql: [
      "SELECT 3 AS retry_limit;",
      "SELECT CASE WHEN score >= 60 THEN 'pass' ELSE 'retry' END FROM results;",
      "SELECT COALESCE(SUM(amount), 0) FROM payments;",
      "SELECT item_id FROM item_tags ORDER BY item_id;",
      "SELECT length('café') AS Unicode_code_points;",
      "SELECT CASE WHEN amount >= 0 THEN amount ELSE NULL END FROM payments;",
      "SELECT COALESCE(nickname, 'Guest') FROM users;",
      "SELECT id, status FROM jobs WHERE status = 'ready';",
      "SELECT CAST(value AS TEXT) FROM readings;",
      "CREATE VIEW active_users AS SELECT id FROM users WHERE active = 1;",
      "BEGIN; UPDATE accounts SET balance = balance - ? WHERE id = ?; COMMIT;",
      "WITH sample AS (SELECT 1 AS value) SELECT value FROM sample;",
      "SELECT json_object('id', id, 'name', name) FROM users;",
      "SELECT COUNT(*) = 3 AS test_passed FROM items;",
      "EXPLAIN QUERY PLAN SELECT * FROM users WHERE id = ?;",
      "CREATE INDEX idx_users_email ON users(email);",
      "SELECT * FROM users WHERE user_id = ?;",
      "SELECT 1 AS client_must_open_network_connection;",
      "CREATE TABLE orders (id INTEGER PRIMARY KEY, total REAL NOT NULL);",
      "PRAGMA foreign_keys = ON;",
      "CREATE VIEW safe_totals AS SELECT account_id, SUM(amount) FROM entries GROUP BY account_id;",
      "SELECT CASE state WHEN 'ready' THEN 1 ELSE 0 END FROM jobs;",
      "SELECT id FROM users ORDER BY id;",
      "SELECT id FROM users ORDER BY created_at DESC LIMIT 10;"
    ],
    rust: [
      "let retry_limit: u32 = 3;",
      "if retry_limit > 0 { println!(\"retry\"); }",
      "fn twice(n: i32) -> i32 { n * 2 }",
      "let ids: Vec<i32> = vec![1, 2, 3];",
      "let label = \"café\";",
      "let value = text.parse::<i32>()?;",
      "let name = user.name.as_deref().unwrap_or(\"Guest\");",
      "let view: &[i32] = &ids;",
      "fn identity<T>(value: T) -> T { value }",
      "use std::collections::HashMap;",
      "let handle = std::thread::spawn(|| work());",
      "let mut values = Vec::with_capacity(8);",
      "let bytes = label.as_bytes();",
      "assert_eq!(twice(3), 6);",
      "eprintln!(\"state={state:?}\");",
      "let total: i32 = ids.iter().sum();",
      "let query = \"SELECT id FROM users WHERE id = ?\";",
      "let response = client.get(url).send().await?;",
      "#[derive(Debug, PartialEq)] struct User { id: u64 }",
      "cargo test --workspace",
      "let doubled: Vec<_> = ids.iter().map(|n| n * 2).collect();",
      "match result { Ok(value) => value, Err(error) => return Err(error) }",
      "for id in &ids { println!(\"{id}\"); }",
      "let is_ready = !ids.is_empty();"
    ],
    go: [
      "retryLimit := 3",
      "if retryLimit > 0 { fmt.Println(\"retry\") }",
      "func twice(n int) int { return n * 2 }",
      "ids := []int{1, 2, 3}",
      "label := \"café\"",
      "value, err := strconv.Atoi(text)\nif err != nil { return err }",
      "name, ok := user[\"name\"]\nif !ok { name = \"Guest\" }",
      "view := ids[:]",
      "func identity[T any](value T) T { return value }",
      "import \"net/http\"",
      "go work()",
      "defer file.Close()",
      "payload, err := json.Marshal(record)",
      "if got := add(2, 3); got != 5 { t.Fatal(got) }",
      "log.Printf(\"state=%s\", state)",
      "total := 0\nfor _, id := range ids { total += id }",
      "db.QueryRowContext(ctx, \"SELECT id FROM users WHERE id = ?\", id)",
      "response, err := http.Get(url)",
      "type User struct { ID int; Name string }",
      "go test ./...",
      "byID := map[int]User{user.ID: user}",
      "switch state { case Ready: start(); default: wait() }",
      "for _, id := range ids { fmt.Println(id) }",
      "isReady := len(ids) > 0"
    ],
    java: [
      "int retryLimit = 3;",
      "if (retryLimit > 0) System.out.println(\"retry\");",
      "static int twice(int n) { return n * 2; }",
      "List<Integer> ids = List.of(1, 2, 3);",
      "String label = \"café\";",
      "int value = Integer.parseInt(text);",
      "String name = Optional.ofNullable(user.name()).orElse(\"Guest\");",
      "List<Integer> view = List.copyOf(ids);",
      "static <T> T identity(T value) { return value; }",
      "import java.util.List;",
      "CompletableFuture.supplyAsync(this::work);",
      "try (var reader = Files.newBufferedReader(path)) { text = reader.readLine(); }",
      "byte[] bytes = label.getBytes(StandardCharsets.UTF_8);",
      "assertEquals(5, add(2, 3));",
      "System.err.printf(\"state=%s%n\", state);",
      "int total = ids.stream().mapToInt(Integer::intValue).sum();",
      "statement.setLong(1, userId);",
      "HttpResponse<String> response = client.send(request, BodyHandlers.ofString());",
      "record User(long id, String name) {}",
      "mvn test",
      "Map<String, Integer> scores = Map.of(\"Ada\", 10);",
      "switch (state) { case READY -> start(); default -> waitForInput(); }",
      "for (int id : ids) System.out.println(id);",
      "boolean isReady = !ids.isEmpty();"
    ],
    php: [
      "$retryLimit = 3;",
      "if ($retryLimit > 0) { echo \"retry\"; }",
      "function twice(int $n): int { return $n * 2; }",
      "$ids = [1, 2, 3];",
      "$label = \"café\";",
      "$value = filter_var($text, FILTER_VALIDATE_INT);",
      "$name = $user['name'] ?? 'Guest';",
      "$snapshot = [...$record];",
      "function identity(mixed $value): mixed { return $value; }",
      "use App\\Models\\User;",
      "$fiber = new Fiber(fn () => work());",
      "if (($handle = fopen($path, 'rb')) === false) throw new RuntimeException('open failed');\ntry { $bytes = fread($handle, 1024); } finally { fclose($handle); }",
      "$json = json_encode($record, JSON_THROW_ON_ERROR);",
      "self::assertSame(5, add(2, 3));",
      "error_log('state=' . $state);",
      "$total = array_sum($ids);",
      "$stmt = $pdo->prepare('SELECT id FROM users WHERE id = ?');",
      "$response = $client->request('GET', $url, ['timeout' => 5]);",
      "final readonly class User { public function __construct(public int $id) {} }",
      "composer test",
      "$byId = array_column($users, null, 'id');",
      "$label = match ($state) { 'ready' => 'go', default => 'wait' };",
      "foreach ($ids as $id) { echo $id; }",
      "$isReady = $ids !== [];"
    ],
    cpp: [
      "constexpr int retryLimit = 3;",
      "if (retryLimit > 0) std::cout << \"retry\\n\";",
      "int twice(int n) { return n * 2; }",
      "std::vector<int> ids{1, 2, 3};",
      "std::string label = \"café\";",
      "auto value = std::stoi(text);",
      "auto name = maybeName.value_or(\"Guest\");",
      "const auto& view = ids;",
      "template<class T> T identity(T value) { return value; }",
      "#include <vector>",
      "auto result = std::async(std::launch::async, work);",
      "std::unique_ptr<File> file = std::make_unique<File>(path);",
      "std::u8string bytes = u8\"café\";",
      "assert(twice(3) == 6);",
      "std::cerr << \"state=\" << state << '\\n';",
      "int total = std::accumulate(ids.begin(), ids.end(), 0);",
      "auto query = db.prepare(\"SELECT id FROM users WHERE id = ?\");",
      "auto response = client.get(url);",
      "struct User { int id; std::string name; };",
      "cmake --build build && ctest --test-dir build",
      "std::unordered_map<int, User> byId;",
      "switch (state) { case State::Ready: start(); break; default: wait(); }",
      "for (const int id : ids) std::cout << id << '\\n';",
      "const bool isReady = !ids.empty();"
    ],
    csharp: [
      "const int retryLimit = 3;",
      "if (retryLimit > 0) Console.WriteLine(\"retry\");",
      "static int Twice(int n) => n * 2;",
      "int[] ids = [1, 2, 3];",
      "string label = \"café\";",
      "if (!int.TryParse(text, out var value)) return;",
      "string name = user?.Name ?? \"Guest\";",
      "ImmutableArray<int> view = [1, 2, 3];",
      "static T Identity<T>(T value) => value;",
      "using System.Collections.Immutable;",
      "Task<Result> task = Task.Run(WorkAsync);",
      "using var reader = File.OpenText(path);",
      "byte[] bytes = Encoding.UTF8.GetBytes(label);",
      "Assert.Equal(6, Twice(3));",
      "Console.Error.WriteLine($\"state={state}\");",
      "int total = ids.Sum();",
      "command.Parameters.AddWithValue(\"@id\", userId);",
      "using HttpResponseMessage response = await client.GetAsync(uri);",
      "public record User(int Id, string Name);",
      "dotnet test",
      "var byId = users.ToDictionary(user => user.Id);",
      "string label = state switch { State.Ready => \"go\", _ => \"wait\" };",
      "foreach (int id in ids) Console.WriteLine(id);",
      "bool isReady = ids.Length > 0;"
    ],
    ruby: [
      "retry_limit = 3",
      "puts \"retry\" if retry_limit.positive?",
      "def twice(n) = n * 2",
      "ids = [1, 2, 3]",
      "label = \"café\"",
      "value = Integer(text, exception: false)",
      "name = user&.fetch(:name, nil) || \"Guest\"",
      "snapshot = record.dup.freeze",
      "def identity(value) = value",
      "require \"json\"",
      "results = tasks.map { |task| Thread.new { task.call } }",
      "File.open(path, \"rb\") { |file| bytes = file.read }",
      "payload = JSON.generate(record)",
      "raise \"sum regression\" unless twice(3) == 6",
      "warn(\"state=#{state}\")",
      "total = ids.sum",
      "statement = db.prepare(\"SELECT id FROM users WHERE id = ?\")",
      "response = client.get(uri, read_timeout: 5)",
      "User = Data.define(:id, :name)",
      "bundle exec rake test",
      "by_id = users.to_h { |user| [user.id, user] }",
      "label = state == :ready ? \"go\" : \"wait\"",
      "ids.each { |id| puts id }",
      "is_ready = !ids.empty?"
    ],
    c: [
      "const int retry_limit = 3;",
      "if (retry_limit > 0) puts(\"retry\");",
      "int twice(int n) { return n * 2; }",
      "int ids[] = {1, 2, 3};",
      "const char *label = \"café\";",
      "char *end = NULL; long value = strtol(text, &end, 10);",
      "if (ptr != NULL) use(*ptr);",
      "const int original = 7;",
      "#define ARRAY_LEN(a) (sizeof(a) / sizeof((a)[0]))",
      "#include \"model.h\"",
      "thrd_create(&thread, worker, argument);",
      "int *items = malloc(count * sizeof *items); free(items);",
      "if (fgets(buffer, sizeof buffer, stdin) != NULL) { /* parse */ }",
      "assert(twice(3) == 6);",
      "fprintf(stderr, \"state=%d\\n\", state);",
      "qsort(items, count, sizeof *items, compare);",
      "sqlite3_prepare_v2(db, \"SELECT id FROM users WHERE id = ?\", -1, &stmt, NULL);",
      "send(fd, buffer, length, 0);",
      "struct User { int id; const char *name; };",
      "cc -std=c17 -Wall -Wextra -Wpedantic main.c -o app",
      "#define SWAP(T, a, b) do { T tmp = (a); (a) = (b); (b) = tmp; } while (0)",
      "switch (state) { case READY: start(); break; default: wait_input(); }",
      "for (size_t i = 0; i < count; ++i) use(items[i]);",
      "const size_t length = sizeof ids / sizeof ids[0];"
    ]
  };

  const ADAPTED = {
    sql: {
      "variables-types": "SQL exposes typed columns and expression values rather than general-purpose mutable variables.",
      "control-flow": "CASE expressions select values per row; they do not provide a general procedure-level control-flow system.",
      "functions-closures": "SQL offers built-in and dialect-defined functions, but closures and ordinary function values belong to the host language.",
      "collections": "Rows, result sets, and relational operators replace in-memory collection literals.",
      "strings-unicode": "String functions operate on database text; byte encoding and grapheme segmentation still depend on the database and client.",
      "error-handling": "SQL signals statement failures to the database client; CASE can model data conditions but does not catch engine exceptions.",
      "null-optionals": "SQL NULL uses three-valued logic and must be checked with IS NULL or handled with COALESCE.",
      "immutability-ownership": "A SELECT is a read expression; table mutation and transaction isolation are governed by statements and the engine.",
      "generics-polymorphism": "CAST and polymorphic SQL functions adapt values at query boundaries; SQL has no general parametric type system.",
      "modules-packages": "Views and schema objects provide reusable database-side definitions; application packages remain outside SQL.",
      "concurrency-async": "Transactions and isolation govern concurrent database work; scheduling and async behavior belong to the client/runtime.",
      "memory-resources": "The engine owns query memory and temporary structures; query plans and result size are the learner-visible controls.",
      "io-serialization": "SQL reads and writes database rows; file and network serialization are handled by clients or database extensions.",
      "testing": "Queries can assert data predicates, while a test runner and fixture lifecycle are supplied by the surrounding application.",
      "debugging": "EXPLAIN QUERY PLAN inspects SQLite's chosen strategy; it is not a step debugger for application code.",
      "performance": "Indexes and query shape matter, but actual performance must be measured with representative data and plans.",
      "security": "Placeholders separate values from SQL text; the database driver must bind untrusted values rather than concatenate them.",
      "networking-apis": "SQL does not make HTTP requests; an application client opens network connections and sends query results.",
      "data-modeling-persistence": "Tables, keys, constraints, and transactions are SQL's native data-modeling tools.",
      "build-deploy": "Schema migrations and connection configuration are normally orchestrated by a database tool or application.",
      "metaprogramming": "Views and carefully controlled dynamic SQL are database-side adaptation points, not general source-code macros.",
      "pattern-matching-state-machines": "CASE and constraints model data alternatives; long-running state machines usually belong in application code.",
      "iteration-laziness": "A query describes a set transformation; the engine chooses execution order and may stream or materialize intermediate rows.",
      "idioms-style": "Explicit columns, qualified names, clear joins, and bounded result sets make SQL easier to review."
    },
    c: {
      "generics-polymorphism": "C adapts generic algorithms with macros or void pointers; neither provides the type guarantees of language-level generics.",
      "concurrency-async": "C17 itself has no async/await; C11 thread facilities are optional and operating-system libraries are common.",
      "networking-apis": "Socket calls such as send are platform APIs, commonly POSIX, rather than ISO C standard-library facilities."
    },
    php: {
      "generics-polymorphism": "PHP 8.2 has no native generic type parameters; static analyzers may interpret documented templates."
    },
    javascript: {
      "generics-polymorphism": "JavaScript has dynamic dispatch and reusable functions, but no compile-time generic type parameters."
    },
    ruby: {
      "generics-polymorphism": "Ruby's dynamic dispatch and duck typing provide reuse without static generic type parameters."
    }
  };

  const SKILL_BY_ID = Object.create(null);
  SKILLS.forEach((skill) => { SKILL_BY_ID[skill.id] = skill; });

  function courseRegistry() {
    try {
      if (typeof CODECADEMY_COURSES !== "undefined") return CODECADEMY_COURSES;
    } catch (_error) {
      // A host may expose the registry as a property instead of a global lexical binding.
    }
    return root.CODECADEMY_COURSES || {};
  }

  function lessonsFor(courseId) {
    const course = courseRegistry()[courseId];
    if (!course || !Array.isArray(course.units)) return [];
    return course.units.flatMap((unit) => Array.isArray(unit.lessons) ? unit.lessons : []);
  }

  function lessonText(lesson) {
    return [lesson.title, lesson.learningTopics, lesson.practiceTask, lesson.narrative]
      .flat().filter(Boolean).join(" ").replace(/<[^>]*>/g, " ").toLowerCase();
  }

  function findLesson(courseId, skillId) {
    const lessons = lessonsFor(courseId);
    if (!lessons.length) return null;
    const skill = SKILL_BY_ID[skillId];
    if (!skill) return lessons[0];
    let best = lessons[0];
    let bestScore = -1;
    for (const lesson of lessons) {
      const title = String(lesson.title || "").toLowerCase();
      const blob = lessonText(lesson);
      let score = 0;
      for (const term of skill.keywords) {
        const normalized = term.toLowerCase();
        if (title.includes(normalized)) score += 4;
        else if (blob.includes(normalized)) score += 1;
      }
      if (score > bestScore) {
        best = lesson;
        bestScore = score;
      }
    }
    return best;
  }

  function findChallengeIds(courseId, lessonIds) {
    const challenges = Array.isArray(root.POLYGLOT_CODING_CHALLENGES) ? root.POLYGLOT_CODING_CHALLENGES : [];
    return challenges.filter((challenge) =>
      challenge.courseId === courseId &&
      Array.isArray(challenge.relatedLessonIds) &&
      challenge.relatedLessonIds.some((lessonId) => lessonIds.includes(lessonId))
    ).slice(0, 2).map((challenge) => challenge.id);
  }

  function lineCount(code) {
    return String(code).split(/\r\n|\r|\n/).length;
  }

  function createRegistry() {
    const atlas = root.POLYGLOT_SKILL_ATLAS || {};
    atlas.skills = Array.isArray(atlas.skills) ? atlas.skills : [];
    atlas.entries = Array.isArray(atlas.entries) ? atlas.entries : [];
    atlas.roadmaps = Array.isArray(atlas.roadmaps) ? atlas.roadmaps : [];
    atlas.bridges = Array.isArray(atlas.bridges) ? atlas.bridges : [];

    function registerUnique(collectionName, items, label) {
      if (!Array.isArray(items)) throw new TypeError(label + " must be an array.");
      const collection = atlas[collectionName];
      const ids = new Set(collection.map((item) => item.id));
      for (const item of items) {
        if (!item || typeof item.id !== "string" || !item.id.trim()) {
          throw new TypeError(label + " items require a non-empty id.");
        }
        if (ids.has(item.id)) throw new Error("Duplicate " + label + " id: " + item.id);
        ids.add(item.id);
      }
      collection.push(...items);
      return collection;
    }

    atlas.registerSkillEntries = function (items) {
      if (!Array.isArray(items)) throw new TypeError("Skill entries must be an array.");
      const courses = courseRegistry();
      const knownChallenges = new Set((root.POLYGLOT_CODING_CHALLENGES || []).map((item) => item.id));
      const knownSkills = new Set(atlas.skills.map((item) => item.id));
      const lessonsByCourse = new Map();
      for (const entry of items) {
        if (!entry || !knownSkills.has(entry.skillId)) throw new Error("Unknown skillId: " + (entry && entry.skillId));
        if (!courses[entry.courseId]) throw new Error("Unknown courseId: " + entry.courseId);
        if (!entry.id) entry.id = entry.courseId + ":" + entry.skillId;
        if (!Array.isArray(entry.lessonIds) || !Array.isArray(entry.challengeIds)) {
          throw new TypeError("Skill entry links must be arrays: " + entry.id);
        }
        if (!entry.idiom || typeof entry.idiom.code !== "string" || lineCount(entry.idiom.code) > 12) {
          throw new TypeError("Skill entry idiom must contain at most 12 code lines: " + entry.id);
        }
        if (!lessonsByCourse.has(entry.courseId)) {
          lessonsByCourse.set(entry.courseId, new Set(lessonsFor(entry.courseId).map((lesson) => lesson.id)));
        }
        const lessonIds = lessonsByCourse.get(entry.courseId);
        for (const lessonId of entry.lessonIds) {
          if (!lessonIds.has(lessonId)) throw new Error("Unknown lessonId " + lessonId + " in " + entry.id);
        }
        for (const challengeId of entry.challengeIds) {
          if (!knownChallenges.has(challengeId)) throw new Error("Unknown challengeId " + challengeId + " in " + entry.id);
        }
        if (!["native", "adapted", "not-applicable"].includes(entry.applicability)) {
          throw new TypeError("Invalid applicability in " + entry.id);
        }
        if (entry.applicability === "adapted" && !entry.adaptedMeaning) {
          throw new TypeError("Adapted entry requires adaptedMeaning: " + entry.id);
        }
        if (entry.verification !== "pending") throw new TypeError("New atlas examples must remain pending: " + entry.id);
      }
      return registerUnique("entries", items, "skill entry");
    };

    atlas.registerRoadmaps = function (items) {
      const courses = courseRegistry();
      const knownPacks = new Set((root.POLYGLOT_CODING_CHALLENGE_PACKS || []).map((pack) => pack.id));
      for (const roadmap of items || []) {
        if (!Array.isArray(roadmap.steps) || roadmap.steps.length < 8 || roadmap.steps.length > 12) {
          throw new TypeError("Roadmaps require 8–12 ordered steps: " + (roadmap && roadmap.id));
        }
        for (const step of roadmap.steps) {
          if (!courses[step.courseId]) throw new Error("Unknown roadmap courseId: " + step.courseId);
          if (!Array.isArray(step.skillIds) || !step.skillIds.length || step.skillIds.some((id) => !SKILL_BY_ID[id])) {
            throw new Error("Invalid roadmap skillIds in " + roadmap.id);
          }
          const lessonIds = new Set(lessonsFor(step.courseId).map((lesson) => lesson.id));
          if (!Array.isArray(step.lessonIds) || step.lessonIds.some((id) => !lessonIds.has(id))) {
            throw new Error("Invalid roadmap lessonIds in " + roadmap.id);
          }
          if (step.challengePackId && !knownPacks.has(step.challengePackId)) {
            throw new Error("Unknown roadmap challengePackId: " + step.challengePackId);
          }
        }
      }
      return registerUnique("roadmaps", items, "roadmap");
    };

    atlas.registerBridges = function (items) {
      const courses = courseRegistry();
      const knownChallenges = new Set((root.POLYGLOT_CODING_CHALLENGES || []).map((challenge) => challenge.id));
      for (const bridge of items || []) {
        if (!courses[bridge.fromCourseId] || !courses[bridge.toCourseId]) {
          throw new Error("Unknown bridge courseId: " + (bridge && bridge.id));
        }
        if (!Array.isArray(bridge.mentalModelShifts) || bridge.mentalModelShifts.length < 3 || bridge.mentalModelShifts.length > 5) {
          throw new TypeError("Bridges require 3–5 mentalModelShifts: " + bridge.id);
        }
        if (!Array.isArray(bridge.topGotchas) || bridge.topGotchas.length < 6 || bridge.topGotchas.length > 8) {
          throw new TypeError("Bridges require 6–8 topGotchas: " + bridge.id);
        }
        if (!Array.isArray(bridge.idiomMap) || bridge.idiomMap.length !== 8) {
          throw new TypeError("Bridges require exactly 8 idiomMap pairs: " + bridge.id);
        }
        const fromLessonIds = new Set(lessonsFor(bridge.fromCourseId).map((lesson) => lesson.id));
        const toLessonIds = new Set(lessonsFor(bridge.toCourseId).map((lesson) => lesson.id));
        if (!Array.isArray(bridge.fromLessonIds) || bridge.fromLessonIds.some((id) => !fromLessonIds.has(id))) {
          throw new Error("Invalid source lesson link in bridge " + bridge.id);
        }
        if (!Array.isArray(bridge.toLessonIds) || bridge.toLessonIds.some((id) => !toLessonIds.has(id))) {
          throw new Error("Invalid target lesson link in bridge " + bridge.id);
        }
        if (!Array.isArray(bridge.relatedChallengeIds) || bridge.relatedChallengeIds.some((id) => !knownChallenges.has(id))) {
          throw new Error("Invalid related challenge link in bridge " + bridge.id);
        }
      }
      return registerUnique("bridges", items, "bridge");
    };

    root.POLYGLOT_SKILL_ATLAS = atlas;
    return atlas;
  }

  const atlas = createRegistry();

  // Skill definitions are the shared vocabulary used by every language shard.
  const existingSkillIds = new Set(atlas.skills.map((skill) => skill.id));
  for (const skill of SKILLS) {
    if (!existingSkillIds.has(skill.id)) atlas.skills.push(skill);
  }

  const entries = [];
  for (const courseId of RUNNER_TRACKS) {
    const course = courseRegistry()[courseId];
    if (!course) throw new Error("Missing runner course for Skill Atlas: " + courseId);
    const codeRows = IDIOMS[courseId];
    if (!Array.isArray(codeRows) || codeRows.length !== SKILLS.length) {
      throw new Error("Skill Atlas needs one idiom per skill for " + courseId);
    }
    SKILLS.forEach((skill, index) => {
      const lesson = findLesson(courseId, skill.id);
      if (!lesson) throw new Error("No lesson found for " + courseId + ":" + skill.id);
      const lessonIds = [lesson.id];
      const adaptedMeaning = (ADAPTED[courseId] || {})[skill.id] || "";
      const code = codeRows[index];
      entries.push({
        id: courseId + ":" + skill.id,
        skillId: skill.id,
        courseId: courseId,
        applicability: adaptedMeaning ? "adapted" : "native",
        ...(adaptedMeaning ? { adaptedMeaning: adaptedMeaning } : {}),
        idiom: {
          code: code,
          caption: skill.title + " in " + course.name + "."
        },
        whyItWorks: skill.summary + " This compact example makes the relevant language construct visible without claiming that it is a complete application.",
        pitfall: "Do not infer guarantees the language does not provide. Check the lesson's boundaries, version notes, and runtime model before reusing this pattern.",
        versionNote: VERSIONS[courseId],
        lessonIds: lessonIds,
        challengeIds: findChallengeIds(courseId, lessonIds),
        verification: "pending"
      });
    });
  }
  atlas.registerSkillEntries(entries);

  function lessonIdsFor(courseId, skillIds) {
    return skillIds.map((skillId) => findLesson(courseId, skillId)).filter(Boolean).map((lesson) => lesson.id);
  }

  const packIds = new Set((root.POLYGLOT_CODING_CHALLENGE_PACKS || []).map((pack) => pack.id));
  function step(courseId, skillIds, rationale, challengePackId) {
    const candidatePack = packIds.has(challengePackId) ? challengePackId : undefined;
    return {
      courseId: courseId,
      skillIds: skillIds,
      lessonIds: lessonIdsFor(courseId, skillIds),
      ...(candidatePack ? { challengePackId: candidatePack } : {}),
      rationale: rationale
    };
  }

  const roadmaps = [
    {
      id: "roadmap-web-frontend",
      title: "Web Frontend",
      goal: "Build accessible interfaces that manage state, fetch data, and remain testable as they grow.",
      whyThisOrder: "Start with the document and visual layers, then add browser behavior and types, and finish with data access, testing, and deployment. Each step introduces one new responsibility while reusing earlier skills.",
      note: "A study guide, not a job guarantee. Validate current browser support and accessibility with real users and tools.",
      steps: [
        step("html", ["variables-types", "data-modeling-persistence"], "Learn semantic page structure and form meaning before adding behavior.", "pack-warmup-contracts"),
        step("css", ["control-flow", "idioms-style"], "Make layout and responsive rules understandable before stateful scripting.", "pack-warmup-contracts"),
        step("javascript", ["variables-types", "control-flow"], "Add explicit state transitions and inspect browser execution.", "pack-warmup-contracts"),
        step("javascript", ["functions-closures", "collections"], "Organize events and collections into small transformations.", "pack-data-structures"),
        step("typescript", ["generics-polymorphism", "null-optionals"], "Use types to make component and API boundaries clearer.", "pack-track-idioms"),
        step("javascript", ["networking-apis", "security"], "Fetch remote data with errors and input boundaries in mind.", "pack-track-idioms"),
        step("python", ["testing", "io-serialization"], "Practice repeatable data tests and fixtures outside the browser.", "pack-track-idioms"),
        step("sql", ["data-modeling-persistence", "performance"], "Understand persisted records, query shape, and indexes behind the UI.", "pack-search-graph-dp")
      ]
    },
    {
      id: "roadmap-backend-api",
      title: "Backend API",
      goal: "Design and operate an API with validated input, durable data, tests, and observable failures.",
      whyThisOrder: "Learn one server language and its data flow first, then persistence and HTTP boundaries, followed by framework conventions, testing, and operational controls.",
      note: "A study guide, not a job guarantee. Production APIs also require threat modeling, deployment review, and operational ownership.",
      steps: [
        step("python", ["variables-types", "functions-closures"], "Build small, testable request transformations before adding a framework.", "pack-warmup-contracts"),
        step("python", ["error-handling", "null-optionals"], "Make malformed and absent input paths explicit.", "pack-bug-hunt"),
        step("sql", ["data-modeling-persistence", "collections"], "Model records and relationships before deciding how endpoints query them.", "pack-search-graph-dp"),
        step("javascript", ["networking-apis", "io-serialization"], "Understand the HTTP request/response contract from a client perspective.", "pack-track-idioms"),
        step("laravel", ["modules-packages", "security"], "Study framework routing, validation, authorization, and dependency injection.", "pack-track-idioms"),
        step("php", ["testing", "error-handling"], "Connect framework patterns to PHP types and test boundaries.", "pack-bug-hunt"),
        step("go", ["concurrency-async", "networking-apis"], "Compare explicit error returns and context-aware service work.", "pack-track-idioms"),
        step("java", ["build-deploy", "performance"], "Finish with dependency management, profiling, and production configuration.", "pack-track-idioms")
      ]
    },
    {
      id: "roadmap-systems-embedded",
      title: "Systems and Embedded",
      goal: "Reason about memory, hardware boundaries, and failure handling in resource-constrained software.",
      whyThisOrder: "Begin with explicit values and buffers in C, then learn modern ownership and systems alternatives, and finally examine ABI, concurrency, and HDL timing.",
      note: "A study guide, not a job guarantee. Hardware work requires target-specific testing and independent safety review.",
      steps: [
        step("c", ["variables-types", "collections"], "Start with fixed-width data, arrays, and explicit buffer lengths.", "pack-warmup-contracts"),
        step("cpp", ["memory-resources", "immutability-ownership"], "Compare RAII and references with manual C lifetime management.", "pack-track-idioms"),
        step("rust", ["immutability-ownership", "error-handling"], "Make ownership and recoverable errors part of the type model.", "pack-bug-hunt"),
        step("zig", ["memory-resources", "error-handling"], "Study explicit allocators and error unions in another systems design.", "pack-track-idioms"),
        step("assembly", ["variables-types", "performance"], "Connect source-level values to registers, stack frames, and calling conventions.", "pack-track-idioms"),
        step("ada", ["generics-polymorphism", "security"], "Explore range constraints and contracts for high-integrity code.", "pack-bug-hunt"),
        step("verilog", ["pattern-matching-state-machines", "testing"], "Translate sequential algorithm intuition into concurrent hardware and cycle-based tests.", "pack-track-idioms"),
        step("vhdl", ["control-flow", "testing"], "Compare HDL process semantics and verify behavior through simulation.", "pack-track-idioms")
      ]
    },
    {
      id: "roadmap-data-scientific",
      title: "Data and Scientific Computing",
      goal: "Move from reliable data transformations to reproducible analysis and performance-aware computation.",
      whyThisOrder: "Use Python for general data handling, SQL for relational operations, then add numerical/statistical tools and lower-level performance context.",
      note: "A study guide, not a job guarantee. Validate analyses against domain expertise, data provenance, and statistical assumptions.",
      steps: [
        step("python", ["collections", "iteration-laziness"], "Learn reusable data transformations and iteration patterns.", "pack-data-structures"),
        step("sql", ["data-modeling-persistence", "performance"], "Query relational data and understand joins, aggregation, and plans.", "pack-search-graph-dp"),
        step("r", ["variables-types", "testing"], "Practice statistical data workflows and reproducible checks.", "pack-track-idioms"),
        step("julia", ["generics-polymorphism", "performance"], "Study multiple dispatch and type stability for numerical workloads.", "pack-track-idioms"),
        step("fortran", ["collections", "memory-resources"], "Connect scientific arrays to explicit layout and numerical kernels.", "pack-track-idioms"),
        step("python", ["io-serialization", "error-handling"], "Make ingestion and file boundaries resilient.", "pack-bug-hunt"),
        step("go", ["concurrency-async", "performance"], "Compare parallel work and profiling in a compiled general-purpose language.", "pack-track-idioms"),
        step("rust", ["memory-resources", "testing"], "Finish by reasoning about safe resource ownership in data-heavy tools.", "pack-bug-hunt")
      ]
    },
    {
      id: "roadmap-mobile",
      title: "Mobile Development",
      goal: "Understand application state, platform APIs, network boundaries, and testable mobile architecture.",
      whyThisOrder: "Build general programming and API foundations first, then compare platform-native languages and a cross-platform option before focusing on lifecycle and release concerns.",
      note: "A study guide, not a job guarantee. Platform policies, SDK support, and accessibility requirements change over time.",
      steps: [
        step("javascript", ["functions-closures", "collections"], "Learn UI event and state patterns that transfer across platforms.", "pack-data-structures"),
        step("typescript", ["generics-polymorphism", "null-optionals"], "Add explicit contracts to state and service boundaries.", "pack-track-idioms"),
        step("kotlin", ["null-optionals", "concurrency-async"], "Study null safety and structured coroutine lifecycles.", "pack-bug-hunt"),
        step("swift", ["immutability-ownership", "concurrency-async"], "Compare value semantics and actor isolation for shared state.", "pack-bug-hunt"),
        step("dart", ["collections", "functions-closures"], "Learn a cross-platform language and its async model.", "pack-track-idioms"),
        step("java", ["data-modeling-persistence", "testing"], "Practice object modeling, persistence, and platform-style tests.", "pack-track-idioms"),
        step("csharp", ["modules-packages", "build-deploy"], "Compare typed application architecture and dependency management.", "pack-track-idioms"),
        step("sql", ["data-modeling-persistence", "security"], "Finish with local persistence constraints and safe query boundaries.", "pack-search-graph-dp")
      ]
    },
    {
      id: "roadmap-game-development",
      title: "Game Development",
      goal: "Build intuition for update loops, data-oriented performance, scripting, and state-driven gameplay.",
      whyThisOrder: "Start with scripting and state, then compare popular engine languages and learn lower-level data and memory concerns before profiling.",
      note: "A study guide, not a job guarantee. Game engine APIs and platform performance targets are project-specific.",
      steps: [
        step("gdscript", ["control-flow", "functions-closures"], "Start with an approachable engine scripting model and scene callbacks.", "pack-warmup-contracts"),
        step("csharp", ["data-modeling-persistence", "pattern-matching-state-machines"], "Model gameplay entities and state transitions explicitly.", "pack-data-structures"),
        step("cpp", ["memory-resources", "performance"], "Understand ownership and allocation costs in a common native engine language.", "pack-bug-hunt"),
        step("lua", ["functions-closures", "idioms-style"], "Compare lightweight embedded scripting and table-based composition.", "pack-track-idioms"),
        step("rust", ["immutability-ownership", "collections"], "Practice safe data ownership and entity-oriented collection design.", "pack-data-structures"),
        step("javascript", ["iteration-laziness", "performance"], "Prototype frame updates and measure allocation-heavy loops.", "pack-search-graph-dp"),
        step("zig", ["memory-resources", "build-deploy"], "Inspect explicit allocation and build configuration for native tools.", "pack-track-idioms"),
        step("python", ["testing", "debugging"], "Use small simulations and deterministic tests to validate mechanics.", "pack-bug-hunt")
      ]
    },
    {
      id: "roadmap-devops-automation",
      title: "DevOps and Automation",
      goal: "Automate repeatable tasks with safe shell scripts, structured tools, and observable deployment steps.",
      whyThisOrder: "Learn command-line behavior and quoting first, then add a general-purpose scripting language, configuration discipline, and service-level observability.",
      note: "A study guide, not a job guarantee. Never run unfamiliar scripts or deploy changes without reviewing their effects and permissions.",
      steps: [
        step("bash", ["control-flow", "security"], "Start with shell expansion, quoting, exit codes, and safe input boundaries.", "pack-bug-hunt"),
        step("powershell", ["functions-closures", "io-serialization"], "Compare object pipelines and structured command output.", "pack-track-idioms"),
        step("python", ["io-serialization", "testing"], "Build cross-platform automation with repeatable tests.", "pack-track-idioms"),
        step("nix", ["immutability-ownership", "build-deploy"], "Study declarative, reproducible environment descriptions.", "pack-track-idioms"),
        step("go", ["networking-apis", "concurrency-async"], "Build small concurrent tools that talk to service APIs.", "pack-track-idioms"),
        step("sql", ["data-modeling-persistence", "performance"], "Understand the database operations that deployment scripts may change.", "pack-search-graph-dp"),
        step("javascript", ["modules-packages", "build-deploy"], "Compare package scripts and build automation in a common toolchain.", "pack-track-idioms"),
        step("c", ["debugging", "memory-resources"], "Finish by recognizing native process and memory failures in operational tools.", "pack-bug-hunt")
      ]
    },
    {
      id: "roadmap-blockchain",
      title: "Blockchain Engineering",
      goal: "Understand contract execution, transaction boundaries, and client-side integration risks.",
      whyThisOrder: "Build ordinary programming and data-modeling foundations first, then study smart-contract constraints and security before adding client and test tooling.",
      note: "A study guide, not a job guarantee or security certification. Smart contracts need independent audits and adversarial testing.",
      steps: [
        step("javascript", ["variables-types", "networking-apis"], "Learn clients, request boundaries, and deterministic data handling.", "pack-warmup-contracts"),
        step("typescript", ["generics-polymorphism", "error-handling"], "Make client contracts and error cases explicit.", "pack-track-idioms"),
        step("solidity", ["data-modeling-persistence", "security"], "Study state variables, transaction execution, and contract attack surfaces.", "pack-bug-hunt"),
        step("rust", ["immutability-ownership", "error-handling"], "Compare ownership-based safety and explicit result types.", "pack-bug-hunt"),
        step("sql", ["data-modeling-persistence", "performance"], "Reason about indexed data and off-chain persistence.", "pack-search-graph-dp"),
        step("python", ["testing", "io-serialization"], "Create repeatable test fixtures and inspect encoded data.", "pack-track-idioms"),
        step("cpp", ["memory-resources", "debugging"], "Understand native tooling and low-level failure analysis.", "pack-bug-hunt"),
        step("go", ["networking-apis", "build-deploy"], "Finish with service integration, deployment configuration, and operations.", "pack-track-idioms")
      ]
    },
    {
      id: "roadmap-enterprise-legacy",
      title: "Enterprise and Legacy Modernization",
      goal: "Maintain established systems while improving contracts, tests, integration boundaries, and deployment repeatability.",
      whyThisOrder: "Start by learning legacy data and runtime constraints, then add modern type and test practices, and finally connect services and framework architecture.",
      note: "A study guide, not a job guarantee. Modernization requires compatibility analysis, staged rollout, and domain-owner review.",
      steps: [
        step("cobol", ["data-modeling-persistence", "error-handling"], "Understand fixed-format data contracts and record-oriented processing.", "pack-track-idioms"),
        step("fortran", ["variables-types", "performance"], "Compare long-lived numerical and batch systems.", "pack-track-idioms"),
        step("java", ["modules-packages", "testing"], "Practice modular builds and regression tests around existing behavior.", "pack-track-idioms"),
        step("csharp", ["generics-polymorphism", "data-modeling-persistence"], "Model typed service contracts and domain objects.", "pack-data-structures"),
        step("vbnet", ["modules-packages", "debugging"], "Inspect a .NET legacy language and plan gradual boundary improvements.", "pack-bug-hunt"),
        step("groovy", ["build-deploy", "idioms-style"], "Study JVM scripting and build automation conventions.", "pack-track-idioms"),
        step("sql", ["data-modeling-persistence", "security"], "Protect persistent data with constraints and parameterized access.", "pack-search-graph-dp"),
        step("laravel", ["networking-apis", "security"], "Compare framework-based HTTP validation and authorization.", "pack-bug-hunt")
      ]
    },
    {
      id: "roadmap-industrial-hardware",
      title: "Industrial Automation and Hardware Design",
      goal: "Connect cyclic control, safe software boundaries, and synchronous hardware description.",
      whyThisOrder: "Begin with process signals and scan-cycle reasoning, then compare HDL process semantics and the embedded languages used to connect to hardware. Safety validation remains an independent engineering obligation.",
      note: "A study guide, not a job guarantee or safety certification. Standard PLC code and educational simulators do not replace certified safety hardware or a validated safety lifecycle.",
      steps: [
        step("plc", ["control-flow", "pattern-matching-state-machines"], "Start with scan-cycle inputs, logic order, and explicit safe-state behavior.", "pack-track-idioms"),
        step("verilog", ["variables-types", "pattern-matching-state-machines"], "Translate cycle reasoning into concurrent synchronous hardware.", "pack-track-idioms"),
        step("vhdl", ["testing", "control-flow"], "Compare signal scheduling and testbench-driven simulation.", "pack-track-idioms"),
        step("c", ["memory-resources", "io-serialization"], "Learn low-level device-facing buffers and resource handling.", "pack-bug-hunt"),
        step("cpp", ["generics-polymorphism", "performance"], "Use abstractions carefully around hardware and timing constraints.", "pack-track-idioms"),
        step("ada", ["security", "error-handling"], "Study constrained types and contracts for high-integrity software.", "pack-bug-hunt"),
        step("rust", ["immutability-ownership", "memory-resources"], "Compare ownership and safe resource lifetimes in embedded code.", "pack-bug-hunt"),
        step("assembly", ["variables-types", "debugging"], "Finish by connecting compiler output to target-specific ABI and registers.", "pack-track-idioms")
      ]
    }
  ];

  atlas.registerRoadmaps(roadmaps);

  function decodeEntities(text) {
    return String(text)
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
      .replace(/&quot;/g, "\"").replace(/&#39;|&apos;/g, "'");
  }

  function snippetFromLesson(courseId, skillId) {
    const lesson = findLesson(courseId, skillId);
    if (!lesson) return "// Consult the linked lesson for the language-specific form.";
    const narrative = String(lesson.narrative || "");
    const match = narrative.match(/<pre[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/i);
    if (match) {
      const snippet = decodeEntities(match[1].replace(/<[^>]*>/g, "")).trim();
      const lines = snippet.split(/\r\n|\r|\n/).filter((line) => line.trim());
      if (lines.length) return lines.slice(0, 12).join("\n");
    }
    if (lesson.starterCode) return String(lesson.starterCode).split(/\r\n|\r|\n/).slice(0, 12).join("\n");
    return "// " + String(lesson.title || "See linked lesson").replace(/[\r\n]/g, " ");
  }

  const bridgePairs = [
    ["bridge-python-rust", "python", "rust", "From dynamic values to explicit ownership", "Python decides many types at runtime; Rust checks types and borrowing before execution.", "A Rust borrow is not a Python alias with identical lifetime rules.", "Avoid assuming Python list copying rules match Rust moves.", "Python exceptions become explicit Result or Option paths.", "Rust lifetimes describe references, not a timer or garbage collector.", "Use iterators without collecting when a second owned vector is unnecessary.", "Keep input validation before indexing or unwrapping.", "Run cargo test and Python tests against the same boundary cases.", "Start with one data transform, trace ownership, port it, then compare empty and invalid input cases."],
    ["bridge-javascript-typescript", "javascript", "typescript", "From dynamic execution to checked contracts", "TypeScript adds static analysis but emits JavaScript with JavaScript runtime semantics.", "A type annotation does not validate JSON received from a network.", "Use unknown at untrusted boundaries and narrow it.", "Optional chaining prevents a null dereference at one access; it does not prove the rest of an object is valid.", "Generics are erased at runtime in ordinary TypeScript output.", "Keep compiler settings aligned with the runtime target.", "JavaScript coercion still applies to emitted code.", "Test runtime edge cases as well as type errors.", "Annotate one boundary, validate input, compare emitted JavaScript, then add tests for null and malformed data."],
    ["bridge-java-kotlin", "java", "kotlin", "From explicit Java declarations to Kotlin concise types", "Kotlin nullability is part of types; Java platform types may remain uncertain across interop.", "A non-null Kotlin type cannot make a Java API trustworthy by itself.", "Kotlin data classes generate value-oriented methods but do not imply deep immutability.", "A suspend function needs a coroutine context and structured owner.", "SAM conversion can hide lambda allocation or overload ambiguity.", "Java collections crossing the boundary may still be mutable.", "Use sealed hierarchies deliberately; Java callers may see a different API shape.", "Kotlin exceptions are unchecked, so document failure contracts.", "Port a Java model, mark nullable boundaries, add a coroutine test, and inspect Java interop."],
    ["bridge-c-zig", "c", "zig", "From manual C conventions to explicit Zig safety", "C communicates many contracts through conventions; Zig expresses errors and allocators in signatures.", "Zig allocator ownership remains explicit even when memory safety checks are enabled.", "A sentinel-terminated slice is not interchangeable with every length-delimited buffer.", "defer runs on scope exit, while errdefer runs only on error return.", "C ABI interop requires matching layouts and calling conventions.", "Integer overflow behavior depends on operation and build mode in Zig.", "Do not retain a slice beyond the backing allocation lifetime.", "Test allocation failure paths rather than only the happy path.", "Port one buffer routine, add allocator cleanup, test error exits, and inspect the exported C ABI."],
    ["bridge-cpp-rust", "cpp", "rust", "From RAII conventions to checked ownership", "C++ RAII relies on destructors; Rust moves and borrows are checked by the compiler.", "A C++ reference and Rust borrow have different lifetime enforcement.", "Rust Drop runs at scope end but ownership can move before that point.", "Interior mutability uses explicit runtime borrow checks or synchronization.", "Unsafe Rust requires a local invariant, not just familiarity with C++.", "Template substitution and Rust trait bounds fail at different stages.", "Avoid cloning merely to silence a borrow error until ownership is understood.", "Use tests plus sanitizers in C++ and compiler checks plus tests in Rust.", "Trace a resource's owner, port one API, test aliasing boundaries, and compare error returns."],
    ["bridge-ruby-crystal", "ruby", "crystal", "From dynamic Ruby to statically checked Crystal", "Ruby resolves many calls dynamically; Crystal checks types and specializes generic code at compile time.", "Ruby metaprogramming does not always map directly to Crystal macros.", "Crystal nilability must be handled explicitly with union types.", "Type inference does not mean every expression has an unconstrained dynamic type.", "Symbols, strings, and collection key types can differ at boundaries.", "Macro expansion has compile-time rules and should not be treated as runtime reflection.", "Ruby's implicit conversions may be rejected by Crystal.", "Keep tests for input shapes and compile after each migration slice.", "Choose a small Ruby service object, annotate its data shapes, port tests, and compare nil and dispatch cases."],
    ["bridge-sql-graphql", "sql", "graphql", "From relational queries to typed API selection sets", "SQL selects rows from relational storage; GraphQL describes a typed client selection through a server schema.", "GraphQL is not a database and a schema field does not guarantee efficient SQL.", "SQL NULL and GraphQL nullable fields follow different semantics.", "A GraphQL resolver may fan out into N+1 database requests without batching.", "GraphQL input types and output object types are not interchangeable.", "Authorization belongs in resolver/service boundaries, not only in the schema.", "Depth and complexity limits are server policies.", "Test the resolver contract and inspect the resulting query plan.", "Map one SQL query to a schema, implement a resolver, add nullable cases, and inspect batching."],
    ["bridge-bash-powershell", "bash", "powershell", "From text streams to typed object pipelines", "Bash commonly pipes text; PowerShell pipelines .NET objects with properties.", "Quoting and variable expansion rules are different.", "A successful last pipeline command can hide an earlier failure unless configured or checked.", "PowerShell error streams and terminating errors differ from native exit codes.", "Bash arrays and PowerShell arrays have different expansion semantics.", "Never build command strings from untrusted input in either shell.", "Path separators and wildcard behavior are platform-sensitive.", "Test scripts with spaces, empty values, and failing child processes.", "Port a small file task, inspect each pipeline value, and verify failure behavior on the target OS."],
    ["bridge-haskell-ocaml", "haskell", "ocaml", "From lazy pure functions to strict ML evaluation", "Haskell is lazy by default in many expressions; OCaml evaluates function arguments eagerly.", "A recursive Haskell list can defer work that an OCaml list builds eagerly.", "Haskell type classes and OCaml modules express abstraction differently.", "Both languages use algebraic data types, but pattern coverage diagnostics differ.", "Side effects are represented and composed differently.", "Tail-recursive structure matters for stack use in OCaml.", "Do not assume a Haskell thunk has already computed its value.", "Test empty constructors and nested patterns explicitly.", "Port a pure fold, compare evaluation order, then add explicit error and effect boundaries."],
    ["bridge-java-csharp", "java", "csharp", "From JVM idioms to .NET type and async conventions", "Both languages are statically typed, but runtime, libraries, and nullable analysis differ.", "Java records and C# records have related intent but distinct generated behavior.", "C# async Task and Java CompletableFuture have different composition idioms.", "Value types in C# can copy differently from Java references.", "Generic variance and constraints use different syntax and capabilities.", "Do not assume identical exception hierarchies or cancellation behavior.", "String and date/time APIs need explicit culture and timezone handling.", "Test serialization contracts across both runtimes.", "Port a DTO and API call, compare null handling, then test cancellation and culture boundaries."],
    ["bridge-php-laravel", "php", "laravel", "From PHP scripts to Laravel request lifecycle", "Laravel routes requests through middleware, routing, controllers, services, and response handling.", "A facade is a convenient static-looking proxy, not proof that a global singleton should be added.", "Eloquent model assignment needs a deliberate fillable or guarded policy.", "Blade escapes ordinary echo output but raw output can create XSS risk.", "Validation redirect behavior differs from JSON 422 responses.", "A dependency container resolves bindings; it does not remove lifecycle or transaction concerns.", "Eager loading prevents common N+1 patterns only when relationships are requested deliberately.", "Test authorization, validation failures, and database behavior with framework tests.", "Trace one HTTP request, move logic into a service, add a feature test, and inspect query counts."],
    ["bridge-c-assembly", "c", "assembly", "From C expressions to explicit machine operations", "C describes operations abstractly; assembly names registers, flags, memory, and ABI details directly.", "The same source-level type may use different registers or stack locations by ABI.", "Syscalls are not identical to libc functions.", "Caller-saved and callee-saved registers vary by convention.", "Stack alignment is required at call boundaries.", "Condition flags are overwritten by many arithmetic instructions.", "Address-size and operand-size suffixes are architecture-specific.", "Inspect compiler output for the exact target and ABI.", "Compile one tiny function, inspect disassembly, annotate register changes, then compare x86-64 and ARM64."],
    ["bridge-verilog-vhdl", "verilog", "vhdl", "From SystemVerilog processes to VHDL signal scheduling", "Both describe concurrent hardware, but assignment and process rules are language-specific.", "Nonblocking assignment and VHDL signal assignment both schedule updates, but not identically in every context.", "VHDL variables update immediately within a process; signals schedule updates.", "Missing combinational assignments can infer latches in either language.", "Sensitivity lists and always_comb semantics differ.", "Numeric_std types require deliberate conversion and sizing.", "A testbench must account for delta cycles and clock edges.", "Simulate assertions and inspect synthesized hardware rather than trusting source appearance.", "Port one register and one combinational block, test a clock edge, then compare inferred hardware."],
    ["bridge-nim-zig", "nim", "zig", "From managed Nim values to explicit Zig allocation", "Nim often hides allocation behind sequences and ARC/ORC; Zig makes allocators an explicit capability.", "Nim's defer and Zig's defer have similar cleanup intent but different surrounding ownership patterns.", "Zig error unions are not exceptions.", "Nim templates and Zig comptime have distinct expansion and evaluation rules.", "Slice bounds and sentinel guarantees must be checked at C boundaries.", "A copied sequence and a Zig slice have different storage ownership.", "C interop requires exact ABI and allocator lifetime discipline.", "Test allocation errors and foreign-call contracts.", "Port one sequence operation, expose allocation ownership, and test both error and C interop paths."],
    ["bridge-python-julia", "python", "julia", "From general Python objects to Julia multiple dispatch", "Python often selects behavior through dynamic object protocols; Julia dispatches on argument types.", "Julia arrays are 1-based by default; Python sequences are 0-based.", "Broadcasting and vectorization syntax do not guarantee lower allocations.", "Concrete return types help Julia specialization.", "Python None and Julia nothing are distinct values.", "Python package environments and Julia project environments differ.", "Mutability and aliasing must be checked in either language.", "Benchmark only after compilation warm-up in Julia.", "Port a numeric function, test indices and missing values, then inspect inferred types and benchmark."],
    ["bridge-fortran-c", "fortran", "c", "From array-oriented Fortran to explicit C memory interfaces", "Fortran arrays and descriptors carry shape and layout assumptions; C APIs often receive raw pointers.", "Fortran arrays are commonly column-major while C arrays are commonly row-major.", "Fortran intent declarations express parameter direction; C const is narrower and does not encode output intent.", "Use interoperable kinds and bind(C) rather than guessing type sizes.", "Bounds checking and aliasing assumptions differ.", "Fortran STOP and C error returns are distinct control flows.", "Do not pass non-contiguous sections as if they were flat C arrays without a compatible interface.", "Test shape, stride, and error cases at the ABI boundary.", "Add explicit intents, define a bind(C) interface, and verify a small matrix round trip."],
    ["bridge-cobol-vbnet", "cobol", "vbnet", "From fixed records to managed .NET data models", "COBOL often encodes data layout and decimal scale in declarations; VB.NET uses managed runtime types.", "PIC decimal editing and .NET decimal formatting do not share identical rounding rules.", "Record files and object serialization have different compatibility constraints.", "ON SIZE ERROR is an explicit arithmetic branch; exceptions may surface differently in .NET.", "Case-insensitive identifiers and fixed-format source rules differ by compiler.", "Database NULL and blank-filled COBOL fields are not interchangeable.", "Preserve field width and sign semantics during migration.", "Test golden files and decimal boundaries.", "Map one record, preserve its decimal and padding rules, then compare old and new outputs on boundary fixtures."],
    ["bridge-solidity-rust", "solidity", "rust", "From transaction state to ownership-based program state", "Solidity state changes execute in transactions; Rust ownership governs memory within a process.", "A Solidity revert rolls back transaction state, not external effects already committed by another system.", "Rust Result is a program value; Solidity revert is transaction failure behavior.", "Storage, memory, and calldata have different gas and mutability costs.", "Rust's borrow checker does not prove smart-contract economic safety.", "Reentrancy analysis is about external calls and state ordering.", "Integer overflow behavior differs between Solidity 0.8 checked arithmetic and Rust build/profile behavior.", "Use invariant and adversarial tests; neither language type checks certify the design.", "Write the state invariant, test rollback and edge values, then review calls and ownership boundaries separately."],
    ["bridge-html-css", "html", "css", "From document meaning to visual presentation", "HTML describes content structure and semantics; CSS selects and presents that structure.", "A CSS selector cannot repair missing semantic HTML.", "Cascade and specificity can override intended component styles.", "Interactive behavior requires native controls or scripted behavior, not visual styling alone.", "Custom focus styles must remain visibly accessible.", "Responsive breakpoints should respond to content constraints rather than device labels.", "Never use CSS-generated text as a substitute for meaningful accessible content.", "Test keyboard focus, zoom, and narrow widths.", "Choose one component, mark its semantics in HTML, style states in CSS, then inspect keyboard and zoom behavior."],
    ["bridge-css-html", "css", "html", "From visual rules to semantic document structure", "CSS controls presentation while HTML defines content relationships and control semantics.", "Changing display does not change the accessibility role of an element.", "An element's heading level should follow document hierarchy, not visual size.", "Buttons and links have different native actions.", "CSS pseudo-content is not a reliable source for essential information.", "Form labels and relationships belong in markup.", "A responsive layout still needs semantic order when reflowed.", "Test with keyboard and accessibility tree inspection.", "Build a semantic form first, style its layout, then verify labels, tab order, and responsive reading order."],
    ["bridge-erlang-elixir", "erlang", "elixir", "From Erlang syntax to Elixir syntax on the BEAM", "Both share BEAM processes and message-passing fundamentals, while syntax and ecosystem conventions differ.", "A process mailbox receives messages in order from a given sender, not as a global total order.", "Elixir GenServer callbacks and Erlang behaviors express similar protocols with different APIs.", "Supervisors restart children according to strategies; they do not guarantee business correctness.", "Shared ETS state changes process-isolation assumptions.", "Messages are copied or shared according to runtime representation details; do not assume zero-cost passing.", "Timeout and monitor messages must be handled explicitly.", "Test crash/restart sequences and observe process supervision.", "Translate one message protocol, add supervision, and test normal, timeout, and crash paths."],
    ["bridge-java-groovy", "java", "groovy", "From Java static declarations to Groovy dynamic options", "Groovy runs on the JVM but adds dynamic dispatch and concise syntax alongside optional static checking.", "A Groovy script's implicit variables and return rules can surprise Java readers.", "Static compilation changes how dynamic features behave.", "Closures are objects with owner/delegate resolution rules.", "Map and named-argument syntax can obscure overload selection.", "GStrings interpolate differently from ordinary Java strings.", "Null handling remains a runtime concern unless checks are added.", "Use tests to pin down DSL behavior and compile-time assumptions.", "Port a small Java helper, compare closure scope, then run tests with static checking where suitable."],
    ["bridge-sql-python", "sql", "python", "From set-based queries to row-by-row application code", "SQL describes set operations for the engine to optimize; Python loops describe an explicit iteration order.", "N+1 queries often appear when a row loop issues another query per row.", "SQL NULL is not Python None in comparison semantics.", "Push filters and aggregation to the database when that reduces transfer and preserves meaning.", "Use bound parameters rather than string formatting SQL.", "Ordering is not guaranteed without ORDER BY.", "Floating-point aggregation order can change results.", "Compare query plans and application profiles with representative data.", "Express one loop as a query, test NULL and empty inputs, bind values, then compare transfer volume."],
    ["bridge-graphql-nix", "graphql", "nix", "From typed API operations to declarative environment graphs", "GraphQL describes typed API requests; Nix describes reproducible derivations and configuration.", "Neither schema is equivalent to a conventional imperative program's execution flow.", "GraphQL resolver effects and Nix evaluation/build phases happen at different boundaries.", "GraphQL authorization must be implemented by the service.", "Nix expressions are lazy and pure by default, but derivations execute builders in constrained environments.", "GraphQL query depth and cost limits are server policies.", "Nix hashes and lock files do not prove source security.", "Test API permissions and build reproducibility independently.", "Trace one GraphQL request and one Nix derivation, then document which system owns each side effect."]
  ];

  const bridgeConcepts = [
    "variables-types", "control-flow", "functions-closures", "collections",
    "error-handling", "null-optionals", "modules-packages", "testing"
  ];
  const bridges = bridgePairs.map((pair) => {
    const [id, fromCourseId, toCourseId, title, shift1, gotcha1, gotcha2, gotcha3, gotcha4, gotcha5, gotcha6, gotcha7, firstWeek] = pair;
    const fromLessonIds = lessonIdsFor(fromCourseId, bridgeConcepts);
    const toLessonIds = lessonIdsFor(toCourseId, bridgeConcepts);
    const fromChallenges = findChallengeIds(fromCourseId, fromLessonIds);
    const toChallenges = findChallengeIds(toCourseId, toLessonIds);
    return {
      id: id,
      title: title,
      fromCourseId: fromCourseId,
      toCourseId: toCourseId,
      fromLessonIds: fromLessonIds,
      toLessonIds: toLessonIds,
      relatedChallengeIds: [...fromChallenges, ...toChallenges],
      mentalModelShifts: [
        shift1,
        "Keep the source language's runtime and type guarantees separate from the target language's guarantees.",
        "Port observable behavior and boundary cases first; translate idioms only after the contract is clear."
      ],
      topGotchas: [gotcha1, gotcha2, gotcha3, gotcha4, gotcha5, gotcha6, gotcha7],
      idiomMap: bridgeConcepts.map((skillId) => ({
        skillId: skillId,
        concept: SKILL_BY_ID[skillId].title,
        from: snippetFromLesson(fromCourseId, skillId),
        to: snippetFromLesson(toCourseId, skillId)
      })),
      firstWeekPlan: [
        "Day 1: Read the linked " + fromCourseId + " examples and write down the behavior they guarantee.",
        "Day 2: Implement the same contract in " + toCourseId + " with the smallest useful input.",
        "Day 3: Add empty, invalid, and boundary cases before polishing the syntax.",
        "Day 4: Compare the idiom map and explain each runtime or type-system difference in your own words.",
        "Day 5: Build a tiny end-to-end exercise, test it, and note one assumption that did not transfer."
      ],
      firstWeekSummary: firstWeek
    };
  });
  atlas.registerBridges(bridges);
})(typeof window !== "undefined" ? window : globalThis);
