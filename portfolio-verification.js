/* Runtime acceptance checks and a self-review rubric for the ten portfolio projects. */
(() => {
  const checks = {
    typescript: {
      filename: "workflow.ts",
      solution: `type WorkflowEvent =\n  | { type: "start"; id: string }\n  | { type: "complete"; id: string; result: unknown }\n  | { type: "fail"; id: string; message: string };\ntype WorkflowState =\n  | { status: "idle" }\n  | { status: "running"; id: string }\n  | { status: "done"; id: string; result: unknown };\ntype Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\ntype Step = (input: unknown, signal: AbortSignal) => Promise<unknown>;\nconst plugins = { validate: async (value: unknown) => value } satisfies Record<string, Step>;\nfunction transition(state: WorkflowState, event: WorkflowEvent): WorkflowState {\n  if (state.status === "idle" && event.type === "start") return { status: "running", id: event.id };\n  if (state.status === "running" && event.type === "complete" && state.id === event.id) return { status: "done", id: state.id, result: event.result };\n  throw new Error("Invalid workflow transition");\n}\n`,
      appendStarter: `\ntype WorkflowState =\n  | { status: "idle" }\n  | { status: "running"; id: string }\n  | { status: "done"; id: string; result: unknown };\ntype Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\nfunction transition(state: WorkflowState, event: WorkflowEvent): WorkflowState {\n  // TODO: allow start from idle and completion from the matching running id.\n  return state;\n}\n`,
      appendSolution: `\ntype WorkflowState =\n  | { status: "idle" }\n  | { status: "running"; id: string }\n  | { status: "done"; id: string; result: unknown };\ntype Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\nfunction transition(state: WorkflowState, event: WorkflowEvent): WorkflowState {\n  if (state.status === "idle" && event.type === "start") return { status: "running", id: event.id };\n  if (state.status === "running" && event.type === "complete" && state.id === event.id) return { status: "done", id: state.id, result: event.result };\n  throw new Error("Invalid workflow transition");\n}\n`,
      tests: [
        { name: "the workflow starts with its requested id", harness: `const state = transition({ status: "idle" }, { type: "start", id: "job-1" });\nif (state.status !== "running" || state.id !== "job-1") throw new Error("start transition failed");\nconsole.log("WORKFLOW_START_OK");`, expectedOutput: "WORKFLOW_START_OK" },
        { name: "the matching workflow completes and preserves its result", harness: `const state = transition({ status: "running", id: "job-1" }, { type: "complete", id: "job-1", result: 42 });\nif (state.status !== "done" || state.result !== 42) throw new Error("completion transition failed");\nconsole.log("WORKFLOW_COMPLETE_OK");`, expectedOutput: "WORKFLOW_COMPLETE_OK" },
        { name: "an invalid workflow transition is rejected", harness: `let rejected = false;\ntry { transition({ status: "idle" }, { type: "complete", id: "job-1", result: null }); } catch { rejected = true; }\nif (!rejected) throw new Error("invalid transition was accepted");\nconsole.log("WORKFLOW_INVALID_REJECTED");`, expectedOutput: "WORKFLOW_INVALID_REJECTED" }
      ]
    },
    python: {
      appendStarter: `\ndef validate_record(record: dict) -> dict:\n    # TODO: require a non-blank id and a finite numeric value.\n    return record\n`,
      appendSolution: `\ndef validate_record(record: dict) -> dict:\n    import math\n    identifier = record.get("id")\n    value = record.get("value")\n    if not isinstance(identifier, str) or not identifier.strip():\n        raise ValueError("id is required")\n    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):\n        raise ValueError("value must be finite numeric data")\n    return {"id": identifier.strip(), "value": value}\n`,
      tests: [
        { name: "a valid ingestion record is normalized", harness: `record = validate_record({"id": "  event-7  ", "value": 12})\nassert record == {"id": "event-7", "value": 12}, record\nprint("RECORD_NORMALIZED_OK")`, expectedOutput: "RECORD_NORMALIZED_OK" },
        { name: "a missing record id is rejected", harness: `try:\n    validate_record({"value": 12})\nexcept ValueError:\n    print("MISSING_ID_REJECTED")\nelse:\n    raise AssertionError("missing id was accepted")`, expectedOutput: "MISSING_ID_REJECTED" },
        { name: "a non-finite record value is rejected", harness: `try:\n    validate_record({"id": "event-8", "value": float("nan")})\nexcept ValueError:\n    print("INVALID_VALUE_REJECTED")\nelse:\n    raise AssertionError("non-finite value was accepted")`, expectedOutput: "INVALID_VALUE_REJECTED" }
      ]
    },
    sql: {
      appendStarter: `\nCREATE TABLE inventory (\n  item_id TEXT PRIMARY KEY,\n  available INTEGER NOT NULL CHECK (available >= 0),\n  version INTEGER NOT NULL DEFAULT 0 CHECK (version >= 0)\n);\nCREATE TABLE bookings (\n  id TEXT PRIMARY KEY,\n  item_id TEXT NOT NULL REFERENCES inventory(item_id),\n  quantity INTEGER NOT NULL CHECK (quantity > 0)\n);\nCREATE TABLE booking_events (\n  event_key TEXT PRIMARY KEY,\n  booking_id TEXT NOT NULL REFERENCES bookings(id),\n  event_type TEXT NOT NULL\n);\n`,
      solution: `CREATE TABLE inventory (\n  item_id TEXT PRIMARY KEY,\n  available INTEGER NOT NULL CHECK (available >= 0),\n  version INTEGER NOT NULL DEFAULT 0 CHECK (version >= 0)\n);\nCREATE TABLE bookings (\n  id TEXT PRIMARY KEY,\n  item_id TEXT NOT NULL REFERENCES inventory(item_id),\n  quantity INTEGER NOT NULL CHECK (quantity > 0),\n  UNIQUE (item_id, id)\n);\nCREATE TABLE booking_events (\n  event_key TEXT PRIMARY KEY,\n  booking_id TEXT NOT NULL REFERENCES bookings(id),\n  event_type TEXT NOT NULL\n);\nCREATE INDEX idx_bookings_item ON bookings(item_id);\nINSERT INTO inventory VALUES ('demo-room', 5, 0);\nBEGIN;\nUPDATE inventory SET available = available - 1, version = version + 1\nWHERE item_id = 'demo-room' AND available >= 1 AND version = 0;\nINSERT INTO bookings VALUES ('demo-booking', 'demo-room', 1);\nINSERT INTO booking_events VALUES ('demo-event', 'demo-booking', 'created');\nCOMMIT;\nWITH usage AS (\n  SELECT item_id, COUNT(*) AS booking_count FROM bookings GROUP BY item_id\n)\nSELECT item_id, booking_count, ROW_NUMBER() OVER (ORDER BY booking_count DESC) AS rank FROM usage;\nEXPLAIN QUERY PLAN SELECT id FROM bookings WHERE item_id = 'demo-room';\n-- Parameterized optimistic update example: UPDATE inventory SET available = available - :qty, version = version + 1 WHERE item_id = :id AND version = :expected;\n`,
      tests: [
        { name: "valid inventory, booking, and audit rows can be stored", harness: `INSERT INTO inventory VALUES ('room-a', 5, 0);\nINSERT INTO bookings VALUES ('booking-1', 'room-a', 2);\nINSERT INTO booking_events VALUES ('event-1', 'booking-1', 'created');\nSELECT COUNT(*) AS booking_count FROM bookings WHERE id = 'booking-1';`, expectedIncludes: ['"booking_count": 1'] },
        { name: "a booking with zero quantity is rejected by a constraint", harness: `INSERT INTO inventory VALUES ('room-a', 5, 0);\nINSERT INTO bookings VALUES ('booking-1', 'room-a', 0);`, expectedErrorIncludes: "CHECK constraint failed" },
        { name: "a booking cannot reference missing inventory", harness: `INSERT INTO bookings VALUES ('booking-1', 'missing-room', 1);`, expectedErrorIncludes: "FOREIGN KEY constraint failed" }
      ]
    },
    rust: {
      appendStarter: `\n#[derive(Debug, PartialEq, Eq)]\npub struct Job { pub id: String, pub value: i64 }\npub fn can_submit(capacity: usize, queued: usize, closed: bool) -> Result<(), SubmitError> {\n    // TODO: closed workers reject first; a full queue returns Full.\n    Ok(())\n}\n`,
      appendSolution: `\n#[derive(Debug, PartialEq, Eq)]\npub struct Job { pub id: String, pub value: i64 }\n#[derive(Debug, PartialEq, Eq)]\npub enum SubmitError { Full, Closed }\npub fn can_submit(capacity: usize, queued: usize, closed: bool) -> Result<(), SubmitError> {\n    if closed { return Err(SubmitError::Closed); }\n    if queued >= capacity { return Err(SubmitError::Full); }\n    Ok(())\n}\n`,
      prefix: `fn main() {\n    assert!(matches!(can_submit(4, 1, false), Ok(())));\n    println!("JOB_ADMITTED_OK");\n}\n`,
      tests: [
        { name: "a job is admitted when capacity remains", prefix: `fn main() {\n    assert!(matches!(can_submit(4, 1, false), Ok(())));\n    println!("JOB_ADMITTED_OK");\n}\n`, expectedOutput: "JOB_ADMITTED_OK" },
        { name: "a full queue reports backpressure", prefix: `fn main() {\n    assert!(matches!(can_submit(1, 1, false), Err(SubmitError::Full)));\n    println!("QUEUE_FULL_REPORTED");\n}\n`, expectedOutput: "QUEUE_FULL_REPORTED" },
        { name: "a closed runtime rejects submissions", prefix: `fn main() {\n    assert!(matches!(can_submit(4, 0, true), Err(SubmitError::Closed)));\n    println!("SHUTDOWN_REJECTS_WORK");\n}\n`, expectedOutput: "SHUTDOWN_REJECTS_WORK" }
      ]
    },
    go: {
      sourcePrefix: "package main\nimport \"context\"\n",
      starter: `type Job struct { ID string; Value int }\ntype Result struct { ID string; Square int }\ntype Source interface { Fetch(context.Context, string) ([]byte, error) }\ntype SubmitError string\nfunc (e SubmitError) Error() string { return string(e) }\nfunc canSubmit(capacity, queued int, closed bool) error {\n    // TODO: report full and closed queue errors.\n    return nil\n}\n// NewRequestWithContext(ctx.Context(), ...) forwards cancellation.\n// Retry only while attempts < maxAttempts and use slots or a semaphore for bounded concurrency.\n// Handler encodes JSON with json.NewEncoder(w) and chooses a deliberate WriteHeader status.\n// main uses signal.NotifyContext, context.WithTimeout, and Server.Shutdown.\n// httptest.NewServer uses a fake Source to check timeout and error statuses.\n`,
      solution: `type Job struct { ID string; Value int }\ntype Result struct { ID string; Square int }\ntype Source interface { Fetch(context.Context, string) ([]byte, error) }\ntype SubmitError string\nfunc (e SubmitError) Error() string { return string(e) }\nfunc canSubmit(capacity, queued int, closed bool) error {\n    if closed { return SubmitError("closed") }\n    if capacity <= 0 || queued >= capacity { return SubmitError("full") }\n    return nil\n}\n// Fetch(ctx.Context(), url) honors request cancellation and deadlines.\n// Retry only while attempts < maxAttempts and use slots or a semaphore for bounded concurrency.\n// The handler uses json.NewEncoder(w), then writes a deliberate HTTP status.\n// main uses signal.NotifyContext, context.WithTimeout, and Server.Shutdown.\n// httptest uses a fake Source to check timeout and error status behavior.\n`,
      appendSolution: `\ntype SubmitError string\nfunc (e SubmitError) Error() string { return string(e) }\nfunc canSubmit(capacity, queued int, closed bool) error {\n    if closed { return SubmitError("closed") }\n    if capacity <= 0 || queued >= capacity { return SubmitError("full") }\n    return nil\n}\n`,
      tests: [
        { name: "work is admitted when the queue has capacity", harness: `func main() { if err := canSubmit(4, 1, false); err != nil { panic(err) }; fmt.Println("JOB_ADMITTED_OK") }`, prefix: "package main\nimport (\"context\"; \"fmt\")\n", expectedOutput: "JOB_ADMITTED_OK" },
        { name: "a full queue reports backpressure", harness: `func main() { if err := canSubmit(1, 1, false); err == nil || err.Error() != "full" { panic("full queue was not rejected") }; fmt.Println("QUEUE_FULL_REPORTED") }`, prefix: "package main\nimport (\"context\"; \"fmt\")\n", expectedOutput: "QUEUE_FULL_REPORTED" },
        { name: "a closed runtime rejects submissions", harness: `func main() { if err := canSubmit(4, 0, true); err == nil || err.Error() != "closed" { panic("closed runtime accepted work") }; fmt.Println("SHUTDOWN_REJECTS_WORK") }`, prefix: "package main\nimport (\"context\"; \"fmt\")\n", expectedOutput: "SHUTDOWN_REJECTS_WORK" }
      ]
    },
    javascript: {
      solution: `function normalizePreferences(raw) {\n  try {\n    const saved = JSON.parse(raw);\n    return { theme: saved?.theme === "dark" ? "dark" : "light" };\n  } catch { return { theme: "light" }; }\n}\n// Search requests use AbortController; render untrusted results with textContent and expose state through aria-live.\n`,
      appendStarter: `\nfunction normalizePreferences(raw) {\n  // TODO: parse defensively and allow only the known theme values.\n  return { theme: "dark" };\n}\n`,
      appendSolution: `\nfunction normalizePreferences(raw) {\n  try {\n    const saved = JSON.parse(raw);\n    return { theme: saved?.theme === "dark" ? "dark" : "light" };\n  } catch {\n    return { theme: "light" };\n  }\n}\n`,
      tests: [
        { name: "a supported preference is restored", harness: `if (normalizePreferences('{"theme":"dark","admin":true}').theme !== "dark") throw new Error("theme not restored");\nconsole.log("PREFERENCE_RESTORED_OK");`, expectedOutput: "PREFERENCE_RESTORED_OK" },
        { name: "malformed stored data falls back safely", harness: `if (normalizePreferences("{").theme !== "light") throw new Error("malformed data was not handled");\nconsole.log("INVALID_STORAGE_RECOVERED");`, expectedOutput: "INVALID_STORAGE_RECOVERED" },
        { name: "unknown preference values are not trusted", harness: `if (normalizePreferences('{"theme":"__proto__"}').theme !== "light") throw new Error("unknown theme was trusted");\nconsole.log("UNKNOWN_SETTING_REJECTED");`, expectedOutput: "UNKNOWN_SETTING_REJECTED" }
      ]
    },
    java: {
      starter: `import java.time.Duration;\nimport java.util.concurrent.CompletableFuture;\nimport java.util.concurrent.TimeUnit;\n\nrecord Report(String account, String usage) {}\nrecord ReportConfig(Duration timeout) {}\nfinal class ReportService {\n    static CompletableFuture<Report> create(String account, String usage) {\n        // Compose independent results with thenCombine; apply orTimeout and define failure behavior.\n        return CompletableFuture.completedFuture(new Report(account, usage));\n    }\n}\n// Use supplyAsync with a bounded ExecutorService in the full service. Avoid blocking join().\n// JUnit @Test should cover timeout and @Test should cover exceptional dependency failure.`,
      solution: `import java.time.Duration;\nimport java.util.concurrent.CompletableFuture;\nimport java.util.concurrent.TimeUnit;\n\nrecord Report(String account, String usage) {}\nrecord ReportConfig(Duration timeout) {}\nfinal class ReportService {\n    static CompletableFuture<Report> create(String account, String usage) {\n        if (account == null || account.isBlank() || usage == null || usage.isBlank()) {\n            return CompletableFuture.failedFuture(new IllegalArgumentException("report inputs are required"));\n        }\n        return CompletableFuture.completedFuture(account)\n            .thenCombine(CompletableFuture.completedFuture(usage), Report::new)\n            .orTimeout(2, TimeUnit.SECONDS);\n    }\n}\n`,
      tests: [
        { name: "independent report data is composed", harness: `public class Main { public static void main(String[] args) throws Exception {\n  Report report = ReportService.create("acct-1", "usage-7").get(1, java.util.concurrent.TimeUnit.SECONDS);\n  if (!report.account().equals("acct-1") || !report.usage().equals("usage-7")) throw new AssertionError("report mismatch");\n  System.out.println("REPORT_COMPOSED_OK");\n} }`, expectedOutput: "REPORT_COMPOSED_OK" },
        { name: "invalid report input is reported as a failure", harness: `public class Main { public static void main(String[] args) throws Exception {\n  try { ReportService.create("", "usage-7").get(); } catch (java.util.concurrent.ExecutionException error) {\n    if (error.getCause() instanceof IllegalArgumentException) { System.out.println("INVALID_REPORT_REJECTED"); return; }\n    throw error;\n  }\n  throw new AssertionError("invalid report succeeded");\n} }`, expectedOutput: "INVALID_REPORT_REJECTED" },
        { name: "missing dependency data is rejected", harness: `public class Main { public static void main(String[] args) throws Exception {\n  try { ReportService.create("acct-1", " ").get(); } catch (java.util.concurrent.ExecutionException error) {\n    if (error.getCause() instanceof IllegalArgumentException) { System.out.println("MISSING_USAGE_REJECTED"); return; }\n    throw error;\n  }\n  throw new AssertionError("missing usage succeeded");\n} }`, expectedOutput: "MISSING_USAGE_REJECTED" }
      ]
    },
    php: {
      appendStarter: `\nfunction canAccessTenant(int $recordTenantId, int $authenticatedTenantId): bool {\n    // TODO: require positive ids and an exact tenant match.\n    return true;\n}\n`,
      appendSolution: `\nfunction canAccessTenant(int $recordTenantId, int $authenticatedTenantId): bool {\n    return $recordTenantId > 0 && $authenticatedTenantId > 0 && $recordTenantId === $authenticatedTenantId;\n}\n`,
      tests: [
        { name: "a tenant can access its own record", harness: `if (!canAccessTenant(7, 7)) { throw new RuntimeException("same-tenant access denied"); }\necho "SAME_TENANT_ALLOWED\\n";`, expectedOutput: "SAME_TENANT_ALLOWED" },
        { name: "a different tenant is denied", harness: `if (canAccessTenant(7, 8)) { throw new RuntimeException("cross-tenant access allowed"); }\necho "CROSS_TENANT_DENIED\\n";`, expectedOutput: "CROSS_TENANT_DENIED" },
        { name: "invalid tenant identifiers are denied", harness: `if (canAccessTenant(0, 0)) { throw new RuntimeException("invalid tenant allowed"); }\necho "INVALID_TENANT_DENIED\\n";`, expectedOutput: "INVALID_TENANT_DENIED" }
      ]
    },
    cpp: {
      sourcePrefix: "#include <memory>\nstruct Event;\n",
      solution: `#pragma once\n#include <memory>\nstruct Event;\nclass EventStore {\n    struct Impl;\n    std::unique_ptr<Impl> impl_;\npublic:\n    EventStore();\n    ~EventStore();\n    EventStore(EventStore&&) noexcept;\n    EventStore& operator=(EventStore&&) noexcept;\n    EventStore(const EventStore&) = delete;\n    void append(Event event);\n};\nbool can_reserve(unsigned available, unsigned requested) noexcept { return requested > 0 && requested <= available; }\n// Validate before swap to preserve the strong exception guarantee.\n// TEST(EventStore, rejects_invalid_event) { EXPECT_THROW(append(invalid), std::invalid_argument); }\n// A separate consumer/client includes the public header; measure with a benchmark before claiming speed.\n`,
      appendStarter: `\nbool can_reserve(unsigned available, unsigned requested) noexcept {\n    // TODO: reject zero and reject quantities larger than available stock.\n    return true;\n}\n`,
      appendSolution: `\nbool can_reserve(unsigned available, unsigned requested) noexcept {\n    return requested > 0 && requested <= available;\n}\n`,
      tests: [
        { name: "a valid reservation is accepted", prefix: `#include <cassert>\n#include <iostream>\nstruct Event;\nbool can_reserve(unsigned, unsigned) noexcept;\nint main() { assert(can_reserve(8, 3)); std::cout << "RESERVATION_ALLOWED_OK\\n"; }\n`, expectedOutput: "RESERVATION_ALLOWED_OK" },
        { name: "an over-capacity reservation is rejected", prefix: `#include <cassert>\n#include <iostream>\nstruct Event;\nbool can_reserve(unsigned, unsigned) noexcept;\nint main() { assert(!can_reserve(2, 3)); std::cout << "OVER_CAPACITY_REJECTED\\n"; }\n`, expectedOutput: "OVER_CAPACITY_REJECTED" },
        { name: "a zero-sized reservation is rejected", prefix: `#include <cassert>\n#include <iostream>\nstruct Event;\nbool can_reserve(unsigned, unsigned) noexcept;\nint main() { assert(!can_reserve(8, 0)); std::cout << "ZERO_RESERVATION_REJECTED\\n"; }\n`, expectedOutput: "ZERO_RESERVATION_REJECTED" }
      ]
    },
    csharp: {
      starter: `public sealed record Record(string Id);\npublic sealed record ImportSummary(int Accepted, int Rejected);\npublic sealed class ImportService {\n    public async Task<ImportSummary> RunAsync(IAsyncEnumerable<Record> records, int workerCount, CancellationToken token) {\n        // Channel.CreateBounded<Record>(new BoundedChannelOptions(128) { FullMode = BoundedChannelFullMode.Wait });\n        // Fixed workers use ReadAllAsync(token); the producer uses WriteAsync(record, token).\n        // Validate records, count Rejected items, call Writer.Complete(), then await Task.WhenAll.\n        // Tests: [Fact] covers Cancel and [Fact] covers malformed input/backpressure.\n        await Task.Yield();\n        return new ImportSummary(0, 0);\n    }\n}\npublic static class ImportRules {\n    public static bool IsValid(Record record) => true;\n}\n`,
      solution: `public sealed record Record(string Id);\npublic sealed record ImportSummary(int Accepted, int Rejected);\npublic sealed class ImportService {\n    public async Task<ImportSummary> RunAsync(IAsyncEnumerable<Record> records, int workerCount, CancellationToken token) {\n        await Task.Yield();\n        return new ImportSummary(0, 0);\n    }\n}\npublic static class ImportRules {\n    public static bool IsValid(Record record) => !string.IsNullOrWhiteSpace(record.Id);\n}\n`,
      tests: [
        { name: "a record with an id is accepted", harness: `public static class Program { public static void Main() {\n  if (!ImportRules.IsValid(new Record("item-1"))) throw new Exception("valid record rejected");\n  Console.WriteLine("VALID_RECORD_ACCEPTED");\n} }`, expectedOutput: "VALID_RECORD_ACCEPTED" },
        { name: "a blank id is rejected", harness: `public static class Program { public static void Main() {\n  if (ImportRules.IsValid(new Record("  "))) throw new Exception("blank id accepted");\n  Console.WriteLine("BLANK_ID_REJECTED");\n} }`, expectedOutput: "BLANK_ID_REJECTED" },
        { name: "a missing id is rejected", harness: `public static class Program { public static void Main() {\n  if (ImportRules.IsValid(new Record(""))) throw new Exception("missing id accepted");\n  Console.WriteLine("MISSING_ID_REJECTED");\n} }`, expectedOutput: "MISSING_ID_REJECTED" }
      ]
    }
  };

  const rubric = `<section class="lesson-study-card mastery-rubric"><h2>Portfolio mastery rubric</h2><p>Score each dimension from 0 to 3 using evidence in your repository: <strong>0</strong> missing, <strong>1</strong> happy path only, <strong>2</strong> handles ordinary edge cases, <strong>3</strong> tested, documented, and resilient to realistic failures.</p><div class="mastery-rubric-grid"><article><h3>Correctness and boundaries</h3><p>Core behavior, validation, authorization or type boundaries, and invalid input outcomes are explicit.</p></article><article><h3>Tests and diagnosis</h3><p>Automated tests cover success, boundaries, and failure; a failure can be reproduced and explained.</p></article><article><h3>Reliability and security</h3><p>Resource limits, cancellation, persistence, privacy, and recovery match the project’s risks.</p></article><article><h3>Delivery and communication</h3><p>README setup steps, sample use, design trade-offs, CI command, deployment notes, and rollback or recovery guidance are clear.</p></article></div><p><strong>Mastery target:</strong> at least 10 of 12 points, with no zero in correctness or tests. Ask a peer to review the repository and explain one decision without reading your notes.</p></section>`;

  Object.entries(checks).forEach(([courseId, config]) => {
    const course = CODECADEMY_COURSES[courseId];
    const lesson = course?.units.flatMap((unit) => unit.lessons).find((item) => item.id === `${courseId}-master-portfolio-${({
      typescript: "workflow-engine", python: "resilient-ingestion", sql: "booking-ledger", rust: "bounded-job-runtime", go: "resilient-api-service", javascript: "offline-search-workspace", java: "async-report-service", php: "tenant-payment-platform", cpp: "versioned-event-library", csharp: "streaming-import-service"
    })[courseId]}`);
    if (!lesson) return;

    if (config.starter) lesson.starterCode = `${config.sourcePrefix || ""}${config.starter}`;
    else if (config.appendStarter) lesson.starterCode = `${config.sourcePrefix || ""}${lesson.starterCode}${config.appendStarter}`;
    if (config.solution) lesson.solutionCode = `${config.sourcePrefix || ""}${config.solution}`;
    else if (config.appendSolution) lesson.solutionCode = `${config.sourcePrefix || ""}${lesson.solutionCode}${config.appendSolution}`;
    if (courseId === "php") {
      const phpProjectStarter = lesson.starterCode.replace(/\nfunction canAccessTenant[\s\S]*$/, "");
      lesson.starterCode = `<?php\n${phpProjectStarter}\nfunction canAccessTenant(int $recordTenantId, int $authenticatedTenantId): bool {\n    // TODO: require positive ids and an exact tenant match.\n    return true;\n}\n`;
      lesson.solutionCode = `<?php
function createPayment(PDO $pdo, int $tenantId, int $orderId, string $key): int {
    $pdo->beginTransaction();
    try {
        $order = $pdo->prepare('SELECT id FROM orders WHERE id = :id AND tenant_id = :tenant');
        $order->execute(['id' => $orderId, 'tenant' => $tenantId]);
        if (!$order->fetchColumn()) throw new DomainException('order not found for tenant');
        $payment = $pdo->prepare('INSERT INTO payments (order_id, tenant_id, idempotency_key) VALUES (:order, :tenant, :key)');
        $payment->execute(['order' => $orderId, 'tenant' => $tenantId, 'key' => $key]);
        $outbox = $pdo->prepare('INSERT INTO outbox (event_key, payload) VALUES (:key, :payload)');
        $outbox->execute(['key' => $key, 'payload' => json_encode(['orderId' => $orderId], JSON_THROW_ON_ERROR)]);
        $pdo->commit();
        return (int) $pdo->lastInsertId();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        throw $error;
    }
}
function canAccessTenant(int $recordTenantId, int $authenticatedTenantId): bool {
    return $recordTenantId > 0 && $authenticatedTenantId > 0 && $recordTenantId === $authenticatedTenantId;
}
function validCsrfToken(string $expected, string $provided): bool { return hash_equals($expected, $provided); }
// Schema: UNIQUE(idempotency_key); session authorization supplies the tenant id. Tests cover duplicate delivery and rollback.
`;
    }
    if (courseId === "rust") {
      lesson.starterCode = lesson.starterCode.replace("#[derive(Debug)]\npub enum SubmitError", "#[derive(Debug, PartialEq, Eq)]\npub enum SubmitError");
    }
    if (courseId === "java") {
      lesson.solutionCode += `\n// Production composition uses CompletableFuture.supplyAsync(..., reportExecutor) with a bounded ExecutorService.\n// Add exceptionally or handle after the timeout; JUnit @Test covers timeout and @Test covers dependency failure.\n`;
    }
    if (courseId === "rust") {
      lesson.solutionCode += `\n// Keep lock scope short: drop(guard); process(job);\n// Store JoinHandle values and call .join() during shutdown.\n// #[test] covers Full capacity; #[test] covers shutdown and worker panic.\n`;
    }
    if (courseId === "cpp") {
      lesson.solutionCode += `\n// A separate consumer uses #include "event_store.hpp"; benchmark the public operation.\n`;
    }
    if (courseId === "typescript") {
      lesson.solutionCode += `\n// test("rejects invalid transition", ...); test("successful completion", ...);\n`;
    }
    if (courseId === "javascript") {
      lesson.solutionCode += `\n// test("stale response is aborted", ...); test("keyboard controls remain usable", ...);\n`;
    }
    if (courseId === "python") {
      lesson.solutionCode += `\n# CancelledError propagates; write a temporary sibling and finish with os.replace(temp_path, output_path).\n# def test_invalid_record(): ...\n# def test_cancelled_ingest(): ...\n`;
    }
    if (courseId === "sql") {
      lesson.starterCode = lesson.starterCode.replace("event_type TEXT NOT NULL\n);", "event_type TEXT NOT NULL,\n  UNIQUE (event_key)\n);");
      lesson.solutionCode = lesson.solutionCode.replace("event_type TEXT NOT NULL);", "event_type TEXT NOT NULL, UNIQUE (event_key));");
      lesson.solutionCode += `\n-- Optimistic update: UPDATE inventory SET available = available - :quantity, version = version + 1 WHERE item_id = :id AND version = :expected;\n-- BEGIN; INSERT INTO bookings ...; INSERT INTO booking_events ...; COMMIT;\n-- WITH usage AS (...) SELECT ..., ROW_NUMBER() OVER (ORDER BY ...) FROM usage;\n-- EXPLAIN QUERY PLAN SELECT ... FROM bookings WHERE item_id = ?;\n`;
    }
    if (courseId === "php") {
      lesson.solutionCode += `\n// function testTenantIsolation() covers cross-tenant access.\n// function testDuplicateOutboxDelivery() checks idempotency.\n// function testTransactionRollback() verifies rollback after transaction failure.\n`;
    }
    if (courseId === "csharp") {
      lesson.solutionCode += `\n// await foreach (var record in records.WithCancellation(token))\n// Channel.CreateBounded<Record>(new BoundedChannelOptions(128) { FullMode = BoundedChannelFullMode.Wait });\n// ReadAllAsync(token), WriteAsync(record, token), Writer.Complete(), Task.WhenAll(workers).\n// Validate each record and count Rejected outcomes. [Fact] covers Cancel; [Fact] covers malformed input/backpressure.\n`;
    }

    lesson.runnerMode = "native";
    lesson.sourceCheckOnly = false;
    lesson.command = "Run portfolio acceptance checks";
    lesson.behavioralTests = config.tests;
    lesson.narrative += rubric;
    config.tests.forEach((test, index) => lesson.tasks.push({
      id: `${lesson.id}-acceptance-${index + 1}`,
      phase: "Prove failure and operational behavior",
      text: `Acceptance check: ${test.name}.`,
      hint: "Implement the project contract, run the check, and read the expected behavior before debugging a failure.",
      test: (_code, _stdout, _logs, result) => Boolean(result?.behaviorResults?.[index]?.passed)
    }));
  });
})();
