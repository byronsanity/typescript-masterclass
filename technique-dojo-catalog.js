(function (root) {
  "use strict";

  const TECHNIQUES = [
    { id: "code-review", title: "Code review", gradeMode: "Issue lines, categories, and decoys" },
    { id: "refactor", title: "Behavior-preserving refactor", gradeMode: "Choice plus safe-step ordering" },
    { id: "performance", title: "Performance analysis", gradeMode: "Complexity or highest-impact fix" },
    { id: "security-audit", title: "Security audit", gradeMode: "Source, sink, and defense selection" },
    { id: "debug-trace", title: "Debug trace", gradeMode: "First divergence and minimal reproduction" },
    { id: "translate", title: "Cross-language translation", gradeMode: "Equivalent idiom and semantic trap" }
  ];
  const TECHNIQUE_IDS = new Set(TECHNIQUES.map((item) => item.id));
  const CATEGORIES = new Set(["correctness", "security", "performance", "readability", "concurrency"]);
  const LEVELS = new Set(["Beginner", "Intermediate", "Advanced", "Professional"]);

  function getCourses() {
    try {
      if (typeof CODECADEMY_COURSES !== "undefined") return CODECADEMY_COURSES;
    } catch (_error) {
      // Some hosts expose data only on the global object.
    }
    return root.CODECADEMY_COURSES || {};
  }

  function getAtlas() {
    return root.POLYGLOT_SKILL_ATLAS || null;
  }

  function getLessonSet(courseId) {
    const course = getCourses()[courseId];
    const lessons = course && Array.isArray(course.units)
      ? course.units.flatMap((unit) => Array.isArray(unit.lessons) ? unit.lessons : [])
      : [];
    return new Set(lessons.map((lesson) => lesson.id).filter(Boolean));
  }

  function getSkillSet() {
    const atlas = getAtlas();
    return new Set(atlas && Array.isArray(atlas.skills) ? atlas.skills.map((skill) => skill.id) : []);
  }

  function numbered(lines) {
    return lines.map((code, index) => ({ line: index + 1, code: String(code) }));
  }

  function normalize(text) {
    return String(text || "").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function deterministicOrder(items, seedText) {
    const result = items.slice();
    let seed = 2166136261;
    const text = String(seedText || "dojo");
    for (let index = 0; index < text.length; index++) seed = Math.imul(seed ^ text.charCodeAt(index), 16777619) >>> 0;
    for (let index = result.length - 1; index > 0; index--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const swap = seed % (index + 1);
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  function validateKata(kata) {
    const errors = [];
    const courses = getCourses();
    if (!kata || typeof kata !== "object" || Array.isArray(kata)) throw new TypeError("A kata must be an object.");
    if (!kata.id || typeof kata.id !== "string") errors.push("id must be a non-empty string");
    if (!kata.courseId && kata.technique !== "translate") errors.push("courseId is required outside translate katas");
    if (!TECHNIQUE_IDS.has(kata.technique)) errors.push("technique is not registered");
    if (!LEVELS.has(kata.level)) errors.push("level must be Beginner, Intermediate, Advanced, or Professional");
    if (!kata.title || !kata.scenario || !kata.mentalModel || !kata.edgeCaseRule) errors.push("title, scenario, mentalModel, and edgeCaseRule are required");
    if (!Array.isArray(kata.hints) || kata.hints.length !== 2 || kata.hints.some((hint) => typeof hint !== "string" || !hint.trim())) errors.push("hints must contain exactly two non-empty progressive hints");
    if (!Array.isArray(kata.relatedLessonIds) || kata.relatedLessonIds.length === 0) errors.push("relatedLessonIds must contain at least one real lesson");
    if (!Array.isArray(kata.skillIds) || kata.skillIds.length === 0) errors.push("skillIds must contain at least one Atlas skill");
    if (kata.verification !== "pending") errors.push("verification must remain pending");
    if (kata.executionMode !== "static") errors.push("executionMode must be static; dojo answers do not execute code");
    if (!kata.answerKey || !kata.artifact || typeof kata.artifact !== "object") errors.push("artifact and answerKey are required");

    const trackIds = kata.technique === "translate"
      ? [kata.fromCourseId, kata.toCourseId]
      : [kata.courseId];
    trackIds.filter(Boolean).forEach((courseId) => {
      if (!courses[courseId]) errors.push("unknown courseId: " + courseId);
    });
    if (kata.technique === "translate" && (!kata.fromCourseId || !kata.toCourseId || kata.fromCourseId === kata.toCourseId)) {
      errors.push("translate katas need distinct fromCourseId and toCourseId values");
    }

    const validSkills = getSkillSet();
    (kata.skillIds || []).forEach((skillId) => {
      if (!validSkills.has(skillId)) errors.push("unknown Skill Atlas skillId: " + skillId);
    });
    const allowedLessons = new Set(trackIds.filter(Boolean).flatMap((courseId) => Array.from(getLessonSet(courseId))));
    (kata.relatedLessonIds || []).forEach((lessonId) => {
      if (!allowedLessons.has(lessonId)) errors.push("lesson does not resolve in this kata's course: " + lessonId);
    });

    function checkLines(lines, label) {
      if (!Array.isArray(lines) || !lines.length) {
        errors.push(label + " must contain numbered code lines");
        return new Set();
      }
      if (lines.length > 25) errors.push(label + " must not exceed 25 lines");
      const valid = new Set();
      lines.forEach((entry, index) => {
        if (!entry || entry.line !== index + 1 || typeof entry.code !== "string") errors.push(label + " lines must be sequential and numbered from 1");
        else valid.add(entry.line);
      });
      return valid;
    }

    function checkOptions(options, correctId, label) {
      if (!Array.isArray(options) || options.length !== 4) {
        errors.push(label + " must contain exactly four options");
        return;
      }
      const ids = options.map((option) => option && option.id);
      const texts = options.map((option) => normalize(option && (option.text || option.code)));
      if (ids.some((id) => !id) || new Set(ids).size !== ids.length) errors.push(label + " option ids must be unique");
      if (texts.some((text) => !text) || new Set(texts).size !== texts.length) errors.push(label + " option text must be non-empty and unique");
      if (!ids.includes(correctId)) errors.push(label + " correct answer must point to one option");
      options.forEach((option) => {
        if (typeof option.whyWrong !== "string" || !option.whyWrong.trim()) errors.push(label + " options need a whyWrong explanation (the correct option should explain why it preserves the contract)");
      });
    }

    if (kata.technique === "code-review") {
      const lines = checkLines(kata.artifact.lines, "code-review artifact");
      const issues = kata.answerKey.issues;
      const decoys = kata.answerKey.decoyLines;
      if (!Array.isArray(issues) || issues.length < 2 || issues.length > 4) errors.push("code-review needs 2 to 4 planted issues");
      if (!Array.isArray(decoys) || decoys.length < 1 || decoys.length > 2) errors.push("code-review needs 1 or 2 explained decoy lines");
      const issueLines = new Set();
      (issues || []).forEach((issue) => {
        if (!lines.has(issue.line)) errors.push("code-review issue line is outside the artifact");
        if (!CATEGORIES.has(issue.category)) errors.push("code-review issue category is invalid");
        if (!issue.severity || !issue.explanation) errors.push("code-review issue needs severity and explanation");
        issueLines.add(issue.line);
      });
      (decoys || []).forEach((decoy) => {
        if (!lines.has(decoy.line)) errors.push("decoy line is outside the artifact");
        if (issueLines.has(decoy.line)) errors.push("a decoy line cannot also be a real issue");
        if (!decoy.explanation) errors.push("decoys need a false-positive explanation");
      });
    } else if (kata.technique === "refactor") {
      checkLines(kata.artifact.lines, "refactor artifact");
      checkOptions(kata.artifact.options, kata.answerKey.correctOptionId, "refactor options");
      const steps = kata.artifact.safeRefactoringSteps;
      const order = kata.answerKey.safeStepOrder;
      if (!Array.isArray(steps) || steps.length < 3 || steps.length > 5) errors.push("refactor needs 3 to 5 safe steps");
      if (!Array.isArray(order) || order.length !== (steps || []).length || new Set(order).size !== order.length || (steps || []).some((step) => !order.includes(step.id))) errors.push("safeStepOrder must order every safe refactoring step exactly once");
    } else if (kata.technique === "performance") {
      if (!kata.artifact.parameters || !Array.isArray(kata.artifact.options)) errors.push("performance needs parameters and options");
      checkOptions(kata.artifact.options, kata.answerKey.correctOptionId, "performance options");
      if (!kata.answerKey.complexity && !kata.answerKey.highestImpactFix) errors.push("performance answer needs a complexity or highest-impact fix");
    } else if (kata.technique === "security-audit") {
      const lines = checkLines(kata.artifact.lines, "security-audit artifact");
      if (!lines.has(kata.answerKey.sourceLine) || !lines.has(kata.answerKey.sinkLine)) errors.push("security sourceLine and sinkLine must be valid artifact lines");
      if (!Array.isArray(kata.answerKey.vulnerableLines) || kata.answerKey.vulnerableLines.some((line) => !lines.has(line))) errors.push("security vulnerableLines must resolve to artifact lines");
      checkOptions(kata.artifact.defenses, kata.answerKey.correctDefenseId, "security defenses");
      if (kata.answerKey.correctDefenseId === kata.answerKey.insufficientDefenseId || !kata.answerKey.whyTemptingFixFails) errors.push("security audit must explain a distinct insufficient fix");
    } else if (kata.technique === "debug-trace") {
      const lines = checkLines(kata.artifact.lines, "debug-trace artifact");
      if (!lines.has(kata.answerKey.firstDivergenceLine)) errors.push("debug first divergence must be an artifact line");
      if (!kata.artifact.failingOutput || !Array.isArray(kata.artifact.trace) || kata.artifact.trace.length < 2) errors.push("debug trace needs a failing output and at least two trace steps");
      checkOptions(kata.artifact.divergenceOptions, kata.answerKey.firstDivergenceOptionId, "debug divergence options");
      checkOptions(kata.artifact.minimalRepros, kata.answerKey.minimalReproId, "debug minimal reproduction options");
    } else if (kata.technique === "translate") {
      if (!kata.artifact.sourceCode || !Array.isArray(kata.artifact.options)) errors.push("translate needs sourceCode and four target options");
      checkOptions(kata.artifact.options, kata.answerKey.correctOptionId, "translation options");
      if (!kata.answerKey.semanticTrap) errors.push("translate needs a named semantic trap");
    }

    if (errors.length) throw new TypeError("Invalid kata " + (kata.id || "<missing id>") + ": " + errors.join("; "));
    return true;
  }

  const dojo = root.POLYGLOT_TECHNIQUE_DOJO || {};
  dojo.techniques = TECHNIQUES;
  dojo.katas = Array.isArray(dojo.katas) ? dojo.katas : [];
  dojo.validateKata = validateKata;
  dojo.registerKatas = function registerKatas(items) {
    if (!Array.isArray(items)) throw new TypeError("registerKatas expects an array.");
    const known = new Set(dojo.katas.map((kata) => kata.id));
    const incoming = new Set();
    items.forEach((kata) => {
      validateKata(kata);
      if (known.has(kata.id) || incoming.has(kata.id)) throw new TypeError("Duplicate technique dojo kata id: " + kata.id);
      incoming.add(kata.id);
    });
    dojo.katas.push(...items);
    return dojo.katas;
  };
  root.POLYGLOT_TECHNIQUE_DOJO = dojo;

  // Each runner language has its own syntax and a curated example of a risk that
  // actually occurs in that ecosystem. These are review artifacts only: no code
  // from this registry is compiled, interpreted, or sent to the local runner.
  const PROFILES = {
    javascript: {
      version: "ECMAScript 2022+", avg: ["function average(values) {", "  if (values.length === 0) return 0;", "  let total = 0;", "  for (let i = 0; i < values.length - 1; i++) total += values[i];", "  return total / values.length;", "}"],
      review: { lines: ["async function loadAll(ids) {", "  const values = [];", "  ids.forEach(async id => values.push(await load(id)));", "  return values;", "}"], issues: [{ line: 3, category: "correctness", severity: "high", explanation: "forEach does not wait for async callbacks, so the returned array can still be empty." }, { line: 3, category: "concurrency", severity: "medium", explanation: "Concurrent completion order controls push order, so results are not guaranteed to align with the input ids." }], decoys: [{ line: 2, explanation: "A local result array is appropriate here; the defects are awaiting all work and preserving input order." }], scenario: "Return one loaded record per id, in the same order, only after every request completes." },
      refactor: ["function eligible(user) {", "  if (user.active === true && user.age >= 18) return true;", "  if (user.active === true && user.age >= 18) return true;", "  return false;", "}"],
      perf: ["const duplicates = values.filter(value => values.indexOf(value) !== values.lastIndexOf(value));"],
      security: [
        { lines: ["const email = request.query.email;", "const sql = \"SELECT id FROM users WHERE email = '\" + email + \"'\";", "db.query(sql);"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "Untrusted query input is concatenated into SQL syntax before execution.", defense: "Bind the email as a value parameter; keep SQL structure constant.", insufficient: "Escaping apostrophes by hand is database- and encoding-sensitive and can miss other syntax contexts." },
        { lines: ["const name = request.query.file;", "const path = baseDir + \"/\" + name;", "return fs.readFileSync(path, \"utf8\");"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "A caller can supply traversal segments and make the path escape the intended directory.", defense: "Resolve the path, then verify its canonical location remains under the allowed directory; use an allowlist where possible.", insufficient: "Removing the literal substring '..' does not cover encoded separators, alternate separators, or normalization." }
      ],
      debug2: { lines: ["function firstLongWord(words) {", "  for (const word of words) {", "    if (word.length > 8) return word;", "  }", "  return null;", "}"], input: "[\"short\", \"12345678\"]", expected: "\"12345678\"", actual: "null", line: 3, trace: ["The second word has length 8.", "The predicate uses > 8, so the boundary word is rejected.", "The loop finishes and returns null."], repro: "one word of exactly eight characters" }
    },
    typescript: {
      version: "TypeScript 5.x; types are erased and do not validate network data at runtime", avg: ["function average(values: number[]): number {", "  if (values.length === 0) return 0;", "  let total = 0;", "  for (let i = 0; i < values.length - 1; i++) total += values[i];", "  return total / values.length;", "}"],
      review: { lines: ["type User = { id: string; role: string };", "function parseUser(raw: unknown): User {", "  return raw as User;", "}", "function canDelete(user: User) { return user.role === \"admin\"; }"], issues: [{ line: 3, category: "security", severity: "high", explanation: "A type assertion changes only the compiler's view; untrusted runtime data is not validated." }, { line: 5, category: "correctness", severity: "high", explanation: "The role check is not an authorization decision unless the identity and role were verified by a trusted server boundary." }], decoys: [{ line: 1, explanation: "A structural type is a reasonable shape declaration; the unsafe assertion at the boundary is the issue." }], scenario: "Accept an untrusted JSON user and make a trusted authorization decision." },
      refactor: ["function eligible(user: { active: boolean; age: number }): boolean {", "  if (user.active && user.age >= 18) return true;", "  if (user.active && user.age >= 18) return true;", "  return false;", "}"], perf: ["const duplicateIds = ids.filter(id => ids.indexOf(id) !== ids.lastIndexOf(id));"],
      security: [
        { lines: ["const email = req.query.email as string;", "const sql = `SELECT id FROM users WHERE email = '${email}'`;", "await db.query(sql);"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "The assertion does not validate input, and interpolation gives it control over SQL syntax.", defense: "Use a parameterized query and validate the value's runtime type and length.", insufficient: "A TypeScript type assertion is erased and offers no runtime protection." },
        { lines: ["type Role = \"reader\" | \"admin\";", "const role = req.body.role as Role;", "if (role === \"admin\") deleteRecord(id);"], sourceLine: 2, sinkLine: 3, vulnerableLines: [2, 3], explanation: "A client-selected role is trusted as authority to perform a privileged action.", defense: "Derive the actor's permissions from authenticated server-side identity and enforce the policy at the operation boundary.", insufficient: "Narrowing a string to a union type only checks compile-time assignments; it does not authenticate the requester." }
      ],
      debug2: { lines: ["function firstLongWord(words: string[]): string | null {", "  for (const word of words) {", "    if (word.length > 8) return word;", "  }", "  return null;", "}"], input: "[\"short\", \"12345678\"]", expected: "\"12345678\"", actual: "null", line: 3, trace: ["The second word has length 8.", "The strict comparison rejects exactly 8.", "The function reaches the null fallback."], repro: "one word of exactly eight characters" }
    },
    python: {
      version: "Python 3.12+", avg: ["def average(values):", "    if not values: return 0", "    total = 0", "    for value in values[:-1]: total += value", "    return total / len(values)"],
      review: { lines: ["def add_tag(tag, tags=[]):", "    tags.append(tag)", "    return tags", "", "first = add_tag(\"a\")", "second = add_tag(\"b\")"], issues: [{ line: 1, category: "correctness", severity: "high", explanation: "The default list is allocated once when the function is defined and is shared across calls." }, { line: 2, category: "correctness", severity: "medium", explanation: "Appending mutates caller-owned lists as well as the shared default." }], decoys: [{ line: 3, explanation: "Returning the accumulated value is useful; the defect is the hidden shared mutable state." }], scenario: "Each call should produce a fresh tag list unless the caller explicitly supplies one." },
      refactor: ["def eligible(user):", "    if user.active and user.age >= 18: return True", "    if user.active and user.age >= 18: return True", "    return False"], perf: ["duplicates = [x for x in values if values.count(x) > 1]"],
      security: [
        { lines: ["email = request.args[\"email\"]", "sql = f\"SELECT id FROM users WHERE email = '{email}'\"", "cursor.execute(sql)"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "The request value is inserted into SQL text and can alter the query structure.", defense: "Pass the SQL with a placeholder and provide email as a bound parameter.", insufficient: "HTML escaping is for HTML contexts and does not make SQL interpolation safe." },
        { lines: ["payload = request.get_data()", "record = pickle.loads(payload)", "return record.name"], sourceLine: 1, sinkLine: 2, vulnerableLines: [2], explanation: "Unpickling attacker-controlled bytes can execute attacker-chosen reconstruction behavior.", defense: "Use a non-executable data format such as JSON, then validate the decoded schema.", insufficient: "Catching exceptions after unpickling does not prevent code execution during deserialization." }
      ],
      debug2: { lines: ["def first_long_word(words):", "    for word in words:", "        if len(word) > 8: return word", "    return None"], input: "[\"short\", \"12345678\"]", expected: "'12345678'", actual: "None", line: 3, trace: ["The candidate has length 8.", "The strict > predicate is false at the boundary.", "The loop ends and returns None."], repro: "one string with exactly eight characters" }
    },
    sql: {
      version: "SQLite 3.38+; examples are SQL statements, not application runtime code", avg: ["SELECT customer_id, AVG(amount) AS average_amount", "FROM orders", "WHERE status = 'paid'", "GROUP BY customer_id", "HAVING COUNT(*) > 0;"],
      review: { lines: ["SELECT customer_id, SUM(amount_cents) AS total", "FROM orders", "WHERE tenant_id = :tenant_id", "GROUP BY customer_id", "ORDER BY total DESC;"], issues: [{ line: 3, category: "security", severity: "high", explanation: "Tenant scope alone does not enforce that the authenticated actor may see every customer in that tenant; apply the actor's permitted-customer scope too." }, { line: 5, category: "correctness", severity: "low", explanation: "The contract requires stable ordering for equal totals, but this orders only by total; add a deterministic secondary key." }], decoys: [{ line: 4, explanation: "Grouping by customer is correct after the permitted customer set and tenant are constrained." }], scenario: "Return only customers visible to the actor and order equal totals deterministically." },
      refactor: ["SELECT id FROM users", "WHERE active = 1 AND age >= 18", "  AND active = 1;"], perf: ["SELECT o.id, (SELECT name FROM customers c WHERE c.id = o.customer_id) AS customer_name", "FROM orders o;"],
      security: [
        { lines: ["-- owner_id repeats across tenants; actor's tenant is known", "SELECT id, total_cents", "FROM orders", "WHERE owner_id = :actor_id;"], sourceLine: 1, sinkLine: 4, vulnerableLines: [4], explanation: "The query uses owner scope but omits the actor's tenant boundary, allowing rows from other tenants with the same owner_id.", defense: "Enforce both authenticated owner and tenant scope, preferably through a constrained repository/query boundary.", insufficient: "A UI filter or an owner-only predicate is not a substitute for tenant authorization in the query.", context: "The data model permits owner_id values to repeat across tenants; the authenticated actor's tenant is available to the query layer." },
        { lines: ["-- tenant_id and status are supplied by the caller", "SELECT id FROM orders", "WHERE tenant_id = :tenant_id", "  AND status = :status;"], sourceLine: 1, sinkLine: 4, vulnerableLines: [3, 4], explanation: "Binding protects SQL syntax, but caller-controlled tenant_id still selects an authorization scope unless it is derived from trusted identity.", defense: "Derive tenant scope from authenticated server state and bind it; validate the requested status against allowed values.", insufficient: "Parameterized SQL prevents injection but does not prove that the caller is authorized for the bound tenant.", context: "The endpoint accepts tenant_id and status from the request; a user may request another tenant's identifier." }
      ],
      debug2: { lines: ["SELECT customer_id, SUM(amount_cents)", "FROM orders", "WHERE status <> 'void'", "GROUP BY customer_id;"], input: "same customer: ('paid', 500), (NULL, 700)", expected: "total=1200", actual: "total=500", line: 3, trace: ["For status='paid', comparison is TRUE.", "For status=NULL, comparison is UNKNOWN.", "WHERE retains only TRUE, so the NULL row is filtered out."], repro: "one non-void row plus one same-customer row whose status is NULL" }
    },
    rust: {
      version: "Rust 1.75+ stable, edition 2021", avg: ["fn average(values: &[i32]) -> f64 {", "    if values.is_empty() { return 0.0; }", "    let mut total = 0;", "    for value in &values[..values.len() - 1] { total += value; }", "    f64::from(total) / values.len() as f64", "}"],
      review: { lines: ["fn first_match<'a>(items: &'a [String], needle: &str) -> Option<&'a String> {", "    for item in items {", "        if item == needle { return Some(&item.clone()); }", "    }", "    None", "}"], issues: [{ line: 3, category: "correctness", severity: "high", explanation: "The cloned String is a temporary; returning a reference to it cannot satisfy the declared input lifetime (the code does not compile)." }, { line: 3, category: "performance", severity: "low", explanation: "Cloning is unnecessary because the loop already borrows the original item." }], decoys: [{ line: 1, explanation: "The explicit lifetime is valid and documents that the returned borrow comes from items." }], scenario: "Return a reference to an existing matching String without allocating or extending a temporary's lifetime." },
      refactor: ["fn eligible(active: bool, age: u8) -> bool {", "    if active && age >= 18 { return true; }", "    if active && age >= 18 { return true; }", "    false", "}"], perf: ["let duplicates: Vec<_> = values.iter().filter(|x| values.iter().filter(|y| *y == *x).count() > 1).collect();"],
      security: [
        { lines: ["let email = request.query(\"email\")?;", "let sql = format!(\"SELECT id FROM users WHERE email = '{email}'\");", "sqlx::query(&sql).fetch_all(&pool).await?;"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "format! constructs SQL syntax from untrusted input before the database executes it.", defense: "Use a fixed SQL statement with a bound placeholder and pass email as a parameter.", insufficient: "Rust memory safety does not prevent injection into a database language." },
        { lines: ["let name = request.query(\"name\")?;", "let path = format!(\"/srv/uploads/{name}\");", "let bytes = std::fs::read(path)?;"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "Untrusted path components can escape the upload root after path normalization.", defense: "Prefer an allowlisted opaque file ID; otherwise open relative to a trusted directory handle and enforce symlink containment at open time to avoid traversal and check/use races.", insufficient: "Rejecting only the text '../' misses platform-specific separators and encoded or normalized forms." }
      ],
      debug2: { lines: ["fn first_long_word(words: &[&str]) -> Option<&str> {", "    for word in words {", "        if word.len() > 8 { return Some(word); }", "    }", "    None", "}"], input: "[\"short\", \"12345678\"]", expected: "Some(\"12345678\")", actual: "None", line: 3, trace: ["The second candidate has byte length 8.", "The strict comparison is false.", "The function returns None after the loop."], repro: "one ASCII slice of length exactly eight" }
    },
    go: {
      version: "Go 1.22+", avg: ["func average(values []int) float64 {", "    if len(values) == 0 { return 0 }", "    total := 0", "    for i := 0; i < len(values)-1; i++ { total += values[i] }", "    return float64(total) / float64(len(values))", "}"],
      review: { lines: ["func stream(ctx context.Context, out chan<- Item) {", "    for item := range source() {", "        go func() { out <- item }()", "    }", "}"], issues: [{ line: 3, category: "concurrency", severity: "high", explanation: "A blocked send can leave a goroutine behind forever when the receiver stops; the context is not observed." }, { line: 3, category: "correctness", severity: "medium", explanation: "This module declares go 1.21, so loop variables are reused across iterations even with a newer installed compiler; pass item as an explicit parameter to avoid capture ambiguity." }], decoys: [{ line: 1, explanation: "Accepting a context is a useful API shape; the function must actually use it to cancel work." }], scenario: "The module go directive is 1.21. Stop producing promptly on cancellation, and make each goroutine send its own item." },
      refactor: ["func eligible(active bool, age int) bool {", "    if active && age >= 18 { return true }", "    if active && age >= 18 { return true }", "    return false", "}"], perf: ["for _, value := range values {", "    matches := 0", "    for _, other := range values { if other == value { matches++ } }", "    if matches > 1 { duplicates = append(duplicates, value) }", "}"],
      security: [
        { lines: ["email := r.URL.Query().Get(\"email\")", "query := fmt.Sprintf(\"SELECT id FROM users WHERE email = '%s'\", email)", "rows, err := db.QueryContext(ctx, query)", "if err != nil { return err }", "defer rows.Close()"] , sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "fmt.Sprintf inserts request data into SQL syntax instead of binding it as a value.", defense: "Use a placeholder in the SQL and pass email as a separate QueryContext argument.", insufficient: "A prepared statement built by concatenating the value first is still unsafe." },
        { lines: ["target := r.URL.Query().Get(\"url\")", "resp, err := http.Get(target)", "if err != nil { return err }", "defer resp.Body.Close()"], sourceLine: 1, sinkLine: 2, vulnerableLines: [2], explanation: "A caller can target loopback or internal network services, creating server-side request forgery risk.", defense: "Allowlist schemes and destinations, resolve and re-check IP ranges, block redirects to forbidden hosts, and use a transport that enforces the destination policy.", insufficient: "Checking only that the string begins with https:// still permits internal HTTPS destinations." }
      ],
      debug2: { lines: ["func firstLongWord(words []string) string {", "    for _, word := range words {", "        if len(word) > 8 { return word }", "    }", "    return \"\"", "}"], input: "[]string{\"short\", \"12345678\"}", expected: "\"12345678\"", actual: "\"\"", line: 3, trace: ["The second ASCII string has byte length 8.", "The strict > check rejects it.", "The fallback empty string is returned."], repro: "one ASCII string with length exactly eight" }
    },
    java: {
      version: "Java 21+", avg: ["static double average(List<Integer> values) {", "    if (values.isEmpty()) return 0.0;", "    int total = 0;", "    for (int i = 0; i < values.size() - 1; i++) total += values.get(i);", "    return (double) total / values.size();", "}"],
      review: { lines: ["final class Key {", "  int id;", "  Key(int id) { this.id = id; }", "  public boolean equals(Object o) { return o instanceof Key k && id == k.id; }", "}", "Map<Key, String> cache = new HashMap<>();"], issues: [{ line: 4, category: "correctness", severity: "high", explanation: "equals is overridden without hashCode, violating the hash map key contract for equal objects." }, { line: 2, category: "correctness", severity: "medium", explanation: "The key field is mutable; changing it after insertion changes equality while its entry remains in the old hash bucket." }], decoys: [{ line: 6, explanation: "A HashMap is a suitable lookup structure when key equality and hashing are stable." }], scenario: "Use value-based keys that continue to work after insertion into a hash map." },
      refactor: ["static boolean eligible(boolean active, int age) {", "  if (active && age >= 18) return true;", "  if (active && age >= 18) return true;", "  return false;", "}"], perf: ["List<Integer> duplicates = values.stream().filter(x -> values.stream().filter(x::equals).count() > 1).toList();"],
      security: [
        { lines: ["String email = request.getParameter(\"email\");", "String sql = \"SELECT id FROM users WHERE email = '\" + email + \"'\";", "Statement st = connection.createStatement();", "ResultSet rs = st.executeQuery(sql);"], sourceLine: 1, sinkLine: 4, vulnerableLines: [2, 4], explanation: "Request data is concatenated into SQL and executed as part of the command text.", defense: "Use PreparedStatement placeholders and bind email with setString.", insufficient: "Switching from Statement to PreparedStatement after constructing the concatenated SQL does not restore the code/data boundary." },
        { lines: ["String next = request.getParameter(\"next\");", "response.sendRedirect(next);"], sourceLine: 1, sinkLine: 2, vulnerableLines: [2], explanation: "An untrusted redirect target can send users to a phishing site under the trusted application's flow.", defense: "Allow only local relative paths or validated destinations from a strict allowlist.", insufficient: "URL-encoding the value does not establish that its destination is trusted." }
      ],
      debug2: { lines: ["static String firstLongWord(List<String> words) {", "  for (String word : words) {", "    if (word.length() > 8) return word;", "  }", "  return null;", "}"], input: "List.of(\"short\", \"12345678\")", expected: "\"12345678\"", actual: "null", line: 3, trace: ["The second string has length 8.", "The strict comparison rejects it.", "The method returns null after the loop."], repro: "one string with length exactly eight" }
    },
    php: {
      version: "PHP 8.2+", avg: ["function average(array $values): float {", "    if ($values === []) return 0.0;", "    $total = 0;", "    for ($i = 0; $i < count($values) - 1; $i++) $total += $values[$i];", "    return $total / count($values);", "}"],
      review: { lines: ["function isAdmin(mixed $role): bool {", "    return $role == 'admin';", "}", "echo $_GET['message'];"], issues: [{ line: 2, category: "security", severity: "high", explanation: "Loose comparison can treat unexpected values as equivalent under PHP coercion rules; authorization needs a trusted, strictly typed role." }, { line: 4, category: "security", severity: "high", explanation: "Untrusted query content is emitted into HTML without context-appropriate escaping." }], decoys: [{ line: 1, category: "readability", explanation: "A mixed parameter is explicit about uncertainty; the security failure is relying on coercive comparison without validation." }], scenario: "Authorize a privileged action and render a user-supplied message safely." },
      refactor: ["function eligible(bool $active, int $age): bool {", "    if ($active && $age >= 18) return true;", "    if ($active && $age >= 18) return true;", "    return false;", "}"], perf: ["$duplicates = array_filter($values, fn($v) => count(array_filter($values, fn($x) => $x === $v)) > 1);"],
      security: [
        { lines: ["$email = $_GET['email'];", "$sql = \"SELECT id FROM users WHERE email = '$email'\";", "$rows = $pdo->query($sql);"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "The request value is interpolated into SQL command text.", defense: "Prepare a fixed query and bind email as a value; validate its shape separately.", insufficient: "addslashes is not a reliable database-specific SQL defense and does not replace bound parameters." },
        { lines: ["$next = $_GET['next'] ?? '/';", "header('Location: ' . $next);", "exit;"], sourceLine: 1, sinkLine: 2, vulnerableLines: [2], explanation: "An attacker-controlled redirect can send a user away from the trusted application.", defense: "Restrict redirects to local relative paths or a strict destination allowlist.", insufficient: "URL-encoding changes syntax but does not make an untrusted destination trustworthy." }
      ],
      debug2: { lines: ["function firstLongWord(array $words): ?string {", "    foreach ($words as $word) {", "        if (strlen($word) > 8) return $word;", "    }", "    return null;", "}"], input: "['short', '12345678']", expected: "'12345678'", actual: "null", line: 3, trace: ["The second string length is 8.", "The strict > comparison rejects it.", "The fallback null is returned."], repro: "one string of exactly eight bytes" }
    },
    cpp: {
      version: "C++20", avg: ["double average(const std::vector<int>& values) {", "    if (values.empty()) return 0.0;", "    int total = 0;", "    for (std::size_t i = 0; i < values.size() - 1; ++i) total += values[i];", "    return static_cast<double>(total) / values.size();", "}"],
      review: { lines: ["for (auto it = items.begin(); it != items.end(); ++it) {", "  if (shouldRemove(*it)) {", "    items.erase(it);", "  }", "}", "items.erase(items.end());"], issues: [{ line: 3, category: "correctness", severity: "high", explanation: "Vector erase invalidates it; the loop increment then uses an invalid iterator instead of the returned next iterator." }, { line: 6, category: "correctness", severity: "high", explanation: "end() is a past-the-end iterator and cannot be erased; erase requires a valid element iterator or a valid range." }], decoys: [{ line: 1, explanation: "The iterator loop setup is valid until mutation invalidates the current iterator." }, { line: 2, explanation: "A predicate controlling removal is normal; the invalidation happens at erase." }], scenario: "Remove matching elements and then safely remove a known element without using invalid iterators." },
      refactor: ["bool eligible(bool active, int age) {", "  if (active && age >= 18) return true;", "  if (active && age >= 18) return true;", "  return false;", "}"], perf: ["std::vector<int> duplicates;", "for (int value : values) {", "  if (std::count(values.begin(), values.end(), value) > 1) duplicates.push_back(value);", "}"],
      security: [
        { lines: ["char command[128];", "std::snprintf(command, sizeof command, \"tool %s\", userInput.c_str());", "std::system(command);"], sourceLine: 2, sinkLine: 3, vulnerableLines: [2, 3], explanation: "Untrusted input becomes shell syntax through a command string passed to system.", defense: "Avoid a shell; invoke a fixed executable with an argument vector and validate each argument.", insufficient: "A larger command buffer prevents one overflow class but does not prevent shell metacharacter injection." },
        { lines: ["std::string userInput = request.value();", "char name[32];", "std::sprintf(name, \"%s\", userInput.c_str());", "std::cout << name;"], sourceLine: 1, sinkLine: 3, vulnerableLines: [3], explanation: "A long string is copied into a fixed-size buffer with sprintf, which does not know the destination capacity.", defense: "Use std::string directly or a bounded API with explicit truncation/error handling; validate maximum lengths at the boundary.", insufficient: "Checking the length after sprintf cannot undo an overwrite that has already happened." }
      ],
      debug2: { lines: ["std::string firstLongWord(const std::vector<std::string>& words) {", "  for (const auto& word : words) {", "    if (word.size() > 8) return word;", "  }", "  return {};", "}"], input: "{\"short\", \"12345678\"}", expected: "\"12345678\"", actual: "empty string", line: 3, trace: ["The second string has size 8.", "The strict predicate is false.", "The empty fallback is returned."], repro: "one string with size exactly eight" }
    },
    csharp: {
      version: ".NET 8 / C# 12", avg: ["static double Average(IReadOnlyList<int> values) {", "    if (values.Count == 0) return 0.0;", "    var total = 0;", "    for (var i = 0; i < values.Count - 1; i++) total += values[i];", "    return (double)total / values.Count;", "}"],
      review: { lines: ["IEnumerable<Order> recent = GetOrders();", "var total = recent.Count();", "var last = recent.LastOrDefault();", "var paid = recent.Where(o => o.Paid).ToList();"], issues: [{ line: 2, category: "performance", severity: "medium", explanation: "Count enumerates the sequence; for a deferred or remote source this can do expensive work and can trigger another enumeration." }, { line: 3, category: "correctness", severity: "medium", explanation: "LastOrDefault enumerates again and can observe different data or repeat side effects for a one-shot source." }], decoys: [{ line: 4, explanation: "Materializing once with ToList can be appropriate when several passes are truly needed; the earlier repeated traversals are the concern." }], scenario: "Process a potentially deferred source once and avoid duplicate remote or side-effecting enumeration." },
      refactor: ["static bool Eligible(bool active, int age) {", "    if (active && age >= 18) return true;", "    if (active && age >= 18) return true;", "    return false;", "}"], perf: ["var duplicates = values.Where(x => values.Count(y => y == x) > 1).ToList();"],
      security: [
        { lines: ["var email = Request.Query[\"email\"].ToString();", "var sql = $\"SELECT id FROM users WHERE email = '{email}'\";", "var rows = await db.QueryAsync(sql);"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "The interpolated request value changes SQL syntax instead of remaining a bound value.", defense: "Use a parameterized query or ORM parameter binding and validate the input shape.", insufficient: "HTML encoding is for a different output context and does not secure SQL." },
        { lines: ["var message = Request.Query[\"message\"].ToString();", "return Content(\"<p>\" + message + \"</p>\", \"text/html\");"], sourceLine: 1, sinkLine: 2, vulnerableLines: [2], explanation: "Untrusted content is emitted as HTML and may introduce executable markup or script.", defense: "Use an auto-escaping template, or encode for the exact HTML text context before rendering.", insufficient: "Removing the substring '<script>' does not block event handlers, SVG, or other executable markup forms." }
      ],
      debug2: { lines: ["static string? FirstLongWord(IEnumerable<string> words) {", "    foreach (var word in words) {", "        if (word.Length > 8) return word;", "    }", "    return null;", "}"], input: "new[] { \"short\", \"12345678\" }", expected: "\"12345678\"", actual: "null", line: 3, trace: ["The second string has length 8.", "The strict comparison rejects the boundary value.", "The method returns null."], repro: "one string of exactly eight characters" }
    },
    ruby: {
      version: "Ruby 3.2+", avg: ["def average(values)", "  return 0.0 if values.empty?", "  total = 0", "  values[0...-1].each { |value| total += value }", "  total.to_f / values.length", "end"],
      review: { lines: ["def convert_upload(filename)", "  system(\"image-tool #{filename}\")", "end", "", "convert_upload(params[:file])"], issues: [{ line: 2, category: "security", severity: "high", explanation: "Interpolated untrusted content is passed as a command string; shell metacharacters can change the command." }, { line: 5, category: "security", severity: "high", explanation: "The request parameter is passed directly to a process boundary without validating that it names an allowed upload." }], decoys: [{ line: 1, explanation: "A small wrapper is a reasonable place to isolate process invocation; the unsafe interpolation and source boundary are the issues." }], scenario: "Convert only an uploaded file from a trusted upload directory without letting its name become shell syntax." },
      refactor: ["def eligible?(active, age)", "  return true if active && age >= 18", "  return true if active && age >= 18", "  false", "end"], perf: ["duplicates = values.select { |value| values.count(value) > 1 }"],
      security: [
        { lines: ["file = params[:file]", "command = \"image-tool #{file}\"", "system(command)"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "The user-controlled filename is interpolated into a shell command.", defense: "Pass a fixed executable and a separate argument array, and resolve the file under a trusted upload root.", insufficient: "Quoting a shell string manually is fragile and depends on shell and platform rules." },
        { lines: ["name = params[:name]", "html = \"<p>#{name}</p>\"", "render html: html"], sourceLine: 1, sinkLine: 3, vulnerableLines: [2, 3], explanation: "Untrusted text is marked as trusted HTML and bypasses template escaping.", defense: "Render the value through an auto-escaping template as text, without marking it safe.", insufficient: "Removing the exact '<script>' tag misses event handlers and other executable markup." }
      ],
      debug2: { lines: ["def first_long_word(words)", "  words.each do |word|", "    return word if word.length > 8", "  end", "  nil", "end"], input: "['short', '12345678']", expected: "'12345678'", actual: "nil", line: 3, trace: ["The second string length is 8.", "The strict comparison does not accept length 8.", "The method returns nil."], repro: "one string with length exactly eight" }
    },
    c: {
      version: "C17", avg: ["double average(const int *values, size_t count) {", "    if (count == 0) return 0.0;", "    int total = 0;", "    for (size_t i = 0; i < count - 1; ++i) total += values[i];", "    return (double)total / count;", "}"],
      review: { lines: ["char name[16];", "scanf(\"%s\", name);", "printf(\"Hello %s\\n\", name);", "", "printf(user_message);"], issues: [{ line: 2, category: "security", severity: "high", explanation: "The %s conversion has no field width, so input can overrun the 16-byte array." }, { line: 5, category: "security", severity: "high", explanation: "Using untrusted text as the format string lets percent directives read or write variadic arguments." }], decoys: [{ line: 3, explanation: "A constant format string with the value passed to %s is the correct printf pattern." }], scenario: "Read a bounded name and print an untrusted message as data, never as a format string." },
      refactor: ["int eligible(int active, int age) {", "    if (active && age >= 18) return 1;", "    if (active && age >= 18) return 1;", "    return 0;", "}"], perf: ["for (size_t i = 0; i < n; ++i) {", "    size_t matches = 0;", "    for (size_t j = 0; j < n; ++j) if (values[i] == values[j]) ++matches;", "    if (matches > 1) record(values[i]);", "}"],
      security: [
        { lines: ["char name[16];", "scanf(\"%s\", name);", "printf(\"Welcome %s\\n\", name);"], sourceLine: 2, sinkLine: 2, vulnerableLines: [2], explanation: "An arbitrarily long token can overflow name during the unbounded %s conversion.", defense: "Use a width-limited conversion that leaves room for the terminator, check the return value, and handle overlong input.", insufficient: "Checking strlen after scanf cannot undo an overwrite that already occurred." },
        { lines: ["char message[128];", "read_message(message, sizeof message);", "printf(message);"], sourceLine: 2, sinkLine: 3, vulnerableLines: [3], explanation: "Input is interpreted as a printf format string, enabling unintended memory reads and potentially writes.", defense: "Use printf(\"%s\", message) or a length-bounded output routine.", insufficient: "Truncating the message length does not remove format directives." }
      ],
      debug2: { lines: ["size_t count_at_least(const int *values, size_t n, int threshold) {", "  size_t count = 0;", "  for (size_t i = 0; i < n; ++i) {", "    if (values[i] > threshold) ++count;", "  }", "  return count;", "}"], input: "values={5}, threshold=5", expected: "1", actual: "0", line: 4, trace: ["The only value equals the threshold.", "The contract is at least, but > tests strictly greater.", "Count remains zero."], repro: "one value exactly equal to the threshold" }
    }
  };

  function discoverRunnerIds() {
    const courses = getCourses();
    const challenges = Array.isArray(root.POLYGLOT_CODING_CHALLENGES) ? root.POLYGLOT_CODING_CHALLENGES : [];
    const challengeTracks = new Set(challenges.filter((challenge) => challenge.executionMode === "runner").map((challenge) => challenge.courseId));
    return Object.keys(courses).filter((courseId) => {
      const course = courses[courseId];
      return challengeTracks.has(courseId) || Boolean(course.catalog && course.catalog.executionMode === "runner");
    }).filter((courseId) => PROFILES[courseId]).sort();
  }
  const LESSON_SKILL_BY_TECHNIQUE = {
    "code-review": ["debugging", "security"],
    refactor: ["functions-closures", "idioms-style", "testing"],
    performance: ["performance", "collections"],
    "security-audit": ["security", "error-handling"],
    "debug-trace": ["debugging", "control-flow"]
  };

  function lessonLinks(courseId, skillIds) {
    const atlas = getAtlas();
    const real = getLessonSet(courseId);
    const links = [];
    if (atlas && Array.isArray(atlas.entries)) {
      atlas.entries.forEach((entry) => {
        if (entry.courseId === courseId && skillIds.includes(entry.skillId) && Array.isArray(entry.lessonIds)) {
          entry.lessonIds.forEach((id) => { if (real.has(id) && !links.includes(id)) links.push(id); });
        }
      });
    }
    if (!links.length) {
      for (const unit of (getCourses()[courseId] && getCourses()[courseId].units) || []) {
        for (const lesson of unit.lessons || []) if (lesson.id && !links.includes(lesson.id)) links.push(lesson.id);
      }
    }
    return links.slice(0, 2);
  }

  function baseKata(courseId, technique, title, scenario, skills, fields) {
    const skillIds = skills.filter((skillId, index) => skills.indexOf(skillId) === index);
    const mentalModels = {
      "code-review": "A review claim must point to executable evidence and a stated contract. Separate an actual defect from a suspicious-looking but valid line; grade the smallest root cause rather than its downstream symptoms.",
      refactor: "A refactor changes structure while preserving observable behavior. Capture boundary behavior first, make one mechanical change, compare against the baseline, and keep the diff small enough to reason about.",
      performance: "Cost comes from the dominant operation count, data movement, allocation, or remote round trips. Estimate the workload at the given scale and verify engine-specific plans or measurements before optimizing.",
      "security-audit": "Follow attacker-controlled data from source to sink and identify the trust boundary. A defense must fit the sink context and authorization model; validation alone does not neutralize every dangerous operation.",
      "debug-trace": "Execution proceeds from the current state through each operation. The first divergence is the earliest point where actual state differs from the expected contract; a minimal reproduction isolates that transition.",
      translate: "Preserve observable behavior across runtimes, then map the idiom. Similar syntax can hide different ownership, coercion, division, Unicode, or failure semantics."
    };
    const edgeRules = {
      "code-review": "Check the smallest counterexample, then distinguish the root-cause line from later effects and intentional language idioms.",
      refactor: "Include empty, invalid, and exact-boundary inputs in the before/after comparison; equivalent results on typical data are not enough.",
      performance: "State input size, distribution, output size, index/cache state, and remote-call count; complexity and a query plan can depend on those assumptions.",
      "security-audit": "Treat encoded, oversized, missing, and cross-tenant inputs as adversarial; the defense must be applied at the actual sink boundary.",
      "debug-trace": "Trace the smallest input that fails, including null/empty and exact-threshold cases; report the first divergent operation rather than the final symptom.",
      translate: "Test the semantic boundary that differs between the two languages, not merely a happy-path input with the same visible output."
    };
    return Object.assign({
      id: "dojo-" + courseId + "-" + technique + "-" + String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      courseId: courseId,
      technique: technique,
      level: "Intermediate",
      title: title,
      scenario: scenario,
      relatedLessonIds: lessonLinks(courseId, skillIds),
      skillIds: skillIds,
      hints: technique === "code-review"
        ? ["State the contract before reading for issues; trace each suspicious line to an observable failure.", "For each candidate, ask whether it is a root cause or an explained false positive." ]
        : technique === "refactor"
          ? ["Write down which inputs must keep the same result before choosing a rewrite.", "Compare the inclusive boundary and the combined conditions; then order small reversible steps." ]
          : technique === "performance"
            ? ["Count the expensive operation as N grows; include network round trips or database scans.", "Ignore constant-factor cleanup until you compare it with the dominant asymptotic or I/O cost." ]
            : technique === "security-audit"
              ? ["Mark the first untrusted source and the operation that interprets or exposes it.", "Choose a defense for that exact context; test whether the proposed fix still leaves attacker control." ]
              : ["Trace input into state one step at a time and write the expected invariant beside it.", "Use the smallest edge case that still fails; the first divergence is usually earlier than the reported symptom."],
      mentalModel: mentalModels[technique],
      edgeCaseRule: edgeRules[technique],
      executionMode: "static",
      executionNote: "Deterministic answer-key grading only; no code is compiled or executed.",
      versionNote: PROFILES[courseId] ? PROFILES[courseId].version : "Source and target baselines are stated in this kata's artifact.",
      verification: "pending"
    }, fields);
  }

  function codeReviewKata(courseId, title, scenario, lines, issues, decoys, skillIds) {
    return baseKata(courseId, "code-review", title, scenario, skillIds, {
      level: "Advanced",
      artifact: { lines: numbered(lines), instruction: "Select every planted issue and avoid the explained false positives." },
      answerKey: { issues: issues, decoyLines: decoys }
    });
  }

  function refactorChoices(courseId) {
    const choices = {
      javascript: ["return user.active === true && user.age >= 18;", "return user.age >= 18;", "return user.active === true || user.age >= 18;", "return user.active === true && user.age > 18;"],
      typescript: ["return user.active === true && user.age >= 18;", "return user.age >= 18;", "return user.active === true || user.age >= 18;", "return user.active === true && user.age > 18;"],
      python: ["return user.active is True and user.age >= 18", "return user.age >= 18", "return user.active is True or user.age >= 18", "return user.active is True and user.age > 18"],
      sql: ["SELECT id FROM users WHERE active = 1 AND age >= 18;", "SELECT id FROM users WHERE age >= 18;", "SELECT id FROM users WHERE active = 1 OR age >= 18;", "SELECT id FROM users WHERE active = 1 AND age > 18;"],
      rust: ["active && age >= 18", "age >= 18", "active || age >= 18", "active && age > 18"],
      go: ["return active && age >= 18", "return age >= 18", "return active || age >= 18", "return active && age > 18"],
      java: ["return active && age >= 18;", "return age >= 18;", "return active || age >= 18;", "return active && age > 18;"],
      php: ["return $active === true && $age >= 18;", "return $age >= 18;", "return $active === true || $age >= 18;", "return $active === true && $age > 18;"],
      cpp: ["return active && age >= 18;", "return age >= 18;", "return active || age >= 18;", "return active && age > 18;"],
      csharp: ["return active && age >= 18;", "return age >= 18;", "return active || age >= 18;", "return active && age > 18;"],
      ruby: ["active == true && age >= 18", "age >= 18", "active == true || age >= 18", "active == true && age > 18"],
      c: ["return active && age >= 18;", "return age >= 18;", "return active || age >= 18;", "return active && age > 18;"]
    };
    return choices[courseId];
  }

  function makeRefactorKata(courseId, variant) {
    const correct = refactorChoices(courseId);
    const optionIds = ["preserve-and-extract", "drop-active-check", "change-and-to-or", "exclude-age-boundary"];
    const wrong = [
      "This drops the active requirement, so an inactive adult can pass.",
      "This changes AND to OR, so either condition alone can pass.",
      "This changes the inclusive age boundary; age 18 no longer passes."
    ];
    const options = correct.map((code, index) => ({
      id: optionIds[index], code: code,
      whyWrong: index === 0 ? "Not wrong: it preserves both required predicates and the inclusive boundary; extract this expression once, then replace both duplicate branches." : wrong[index - 1]
    }));
    const optionOrder = deterministicOrder(options, courseId + ":refactor:" + variant);
    const stepIds = ["capture-contract", "extract-predicate", "compare-behavior", "replace-duplicate", "run-regressions"];
    return baseKata(courseId, "refactor", variant === 1 ? "Collapse a duplicate eligibility branch" : "Extract the eligibility rule safely", variant === 1
      ? "A working function repeats the same active-and-adult condition. Choose the behavior-preserving expression, then order a safe cleanup sequence."
      : "A teammate wants to name the repeated eligibility rule. Preserve active=false, age=17, age=18, and active=true at the boundary while extracting it.",
    LESSON_SKILL_BY_TECHNIQUE.refactor, {
      artifact: {
        lines: numbered(PROFILES[courseId].refactor),
        contract: "Eligible means active is true AND age is at least 18; age 18 is included.",
        options: optionOrder,
        safeRefactoringSteps: courseId === "sql" ? [
          { id: stepIds[0], text: "Record result rows for inactive, under-age, exact-age-18, and eligible records." },
          { id: stepIds[1], text: "Remove one redundant active predicate without changing the remaining AND conditions." },
          { id: stepIds[2], text: "Compare the before/after row sets on the boundary fixtures." },
          { id: stepIds[3], text: "Review the final query for unchanged columns and filtering semantics." },
          { id: stepIds[4], text: "Run the query regression cases and inspect the plan if performance is part of the contract." }
        ] : [
          { id: stepIds[0], text: "Record the current behavior with tests for inactive, under-age, exact-boundary, and eligible inputs." },
          { id: stepIds[1], text: "Extract the unchanged predicate into one clearly named helper." },
          { id: stepIds[2], text: "Run the boundary tests against the helper and compare with the original behavior." },
          { id: stepIds[3], text: "Replace both duplicated conditions with the helper call." },
          { id: stepIds[4], text: "Run the full regression suite and review the diff for accidental changes." }
        ]
      },
      answerKey: { correctOptionId: "preserve-and-extract", safeStepOrder: stepIds }
    });
  }

  function makePerformanceOptions(correctText, wrongTexts) {
    return deterministicOrder([correctText, ...wrongTexts].map((text, index) => ({
      id: ["dominant-fix", "micro-optimization-a", "micro-optimization-b", "micro-optimization-c"][index],
      text: text,
      whyWrong: index === 0 ? "Not wrong: it removes the dominant cost while keeping the stated result." : "This may change a constant factor, but it leaves the dominant workload or round-trip count unchanged."
    })), correctText);
  }

  function makePerformanceKata(courseId, variant) {
    const profile = PROFILES[courseId];
    if (courseId === "sql") {
      const range = variant === 1;
      const lines = range
        ? ["SELECT id, total_cents FROM orders", "WHERE date(created_at) = :day;", "-- Assume millions of rows and a normal index on created_at."]
        : ["SELECT id, total_cents FROM orders", "WHERE created_at >= :start", "  AND created_at < :end;", "-- The application executes this once for each customer."];
      const options = range
        ? makePerformanceOptions("Use a half-open timestamp range and keep created_at bare so the existing index can be used.", ["Change SELECT id to SELECT * to reduce query planning overhead.", "Convert :day to a string before binding it.", "Add ORDER BY id even though no ordering is needed."])
        : makePerformanceOptions("Fetch all needed customers in one set-based grouped/joined query instead of one round trip per customer.", ["Increase the database connection pool but keep one query per customer.", "Select fewer columns while keeping the same number of round trips.", "Rename the query variable to make the loop clearer."]);
      return baseKata(courseId, "performance", range ? "Keep a date filter index-friendly" : "Remove the query-per-customer bottleneck", range
        ? "For 5,000,000 rows with a normal index on created_at, choose the most impactful fix. The target day is a calendar day in the database's documented timezone."
        : "The application sends this query once for each of 20,000 customers. Choose the change that reduces the dominant database cost.",
      LESSON_SKILL_BY_TECHNIQUE.performance, {
        level: "Advanced", artifact: { lines: numbered(lines), parameters: { rows: range ? 5000000 : 20000, index: range ? "B-tree on created_at" : "customer_id index exists", workload: range ? "select one day" : "fetch aggregates for all customers" }, options: options },
        answerKey: { correctOptionId: "dominant-fix", complexity: range ? "A function on the indexed column commonly forces a scan; a sargable range can use the B-tree (verify with EXPLAIN QUERY PLAN)." : "20,000 network round trips become one set-based request; actual row-processing cost remains data- and plan-dependent." }
      });
    }
    const first = variant === 1;
    const text = first
      ? "Return every input occurrence whose value appears more than once, preserving original order. Predict the dominant time complexity, then choose the best improvement for large N."
      : "A service performs one remote lookup for every one of N identifiers. Pick the highest-impact change; small local formatting tweaks are distractors. ";
    const options = first
      ? makePerformanceOptions("Build seen and repeated hash sets, then filter the original sequence by the repeated set: expected O(N) time and O(N) extra space, with output order and multiplicity preserved.", ["Preallocate the result but keep the nested membership/count scan, which remains O(N^2).", "Cache the sequence length outside the loop; this removes a small repeated operation but keeps O(N^2) membership work.", "Sort once and binary-search repeated values; this is O(N log N) and changes the required original output order unless additional work restores it."])
      : makePerformanceOptions("Use a batch endpoint or bulk query so N remote round trips become one or a small bounded number.", ["Preallocate a small local list but keep one request per identifier.", "Use a faster local string concatenation while preserving N requests.", "Increase the thread count without limiting downstream concurrency."]);
    return baseKata(courseId, "performance", first ? "Replace repeated membership scans" : "Find the dominant remote-call cost", text,
      LESSON_SKILL_BY_TECHNIQUE.performance, {
        level: "Advanced", artifact: { lines: numbered(first ? profile.perf : remoteLoop(courseId)), parameters: { N: first ? 100000 : 20000, inputShape: "mostly distinct values", environment: first ? "in-memory sequence" : "remote service with measurable latency" }, options: options },
        answerKey: first ? { correctOptionId: "dominant-fix", complexity: "The nested membership/count scan is O(N^2) time; a hash-based seen/duplicate set is expected O(N) time and O(N) extra space." } : { correctOptionId: "dominant-fix", highestImpactFix: "Batch requests to reduce network round trips; bounded concurrency can help when batching is unavailable, but unbounded goroutines/threads can overload the dependency." }
      });
  }

  function remoteLoop(courseId) {
    const snippets = {
      javascript: ["for (const id of ids) {", "  results.push(await fetchOne(id));", "}"],
      typescript: ["for (const id of ids) {", "  results.push(await fetchOne(id));", "}"],
      python: ["for identifier in ids:", "    results.append(fetch_one(identifier))"],
      rust: ["for id in ids {", "    results.push(fetch_one(id).await?);", "}"],
      go: ["for _, id := range ids {", "    results = append(results, fetchOne(ctx, id))", "}"],
      java: ["for (String id : ids) {", "    results.add(client.fetch(id));", "}"],
      php: ["foreach ($ids as $id) {", "    $results[] = $client->fetch($id);", "}"],
      cpp: ["for (const auto& id : ids) {", "    results.push_back(client.fetch(id));", "}"],
      csharp: ["foreach (var id in ids) {", "    results.Add(await client.FetchAsync(id));", "}"],
      ruby: ["ids.each do |id|", "  results << client.fetch(id)", "end"],
      c: ["for (size_t i = 0; i < count; ++i) {", "    results[i] = fetch_one(ids[i]);", "}"]
    };
    return snippets[courseId];
  }

  function makeSecurityKata(courseId, variant) {
    const profile = PROFILES[courseId];
    const finding = profile.security[variant - 1];
    const defenses = deterministicOrder([
      { id: "trusted-boundary-defense", text: finding.defense, whyWrong: "Not wrong: it preserves the code/data or trust boundary and addresses the identified sink." },
      { id: "tempting-incomplete-fix", text: finding.insufficient, whyWrong: "This is insufficient: " + finding.insufficient },
      { id: "validate-only", text: "Validate the input's shape, then continue using the vulnerable sink unchanged.", whyWrong: "Validation can reduce bad inputs but does not replace context-safe parameterization, encoding, or authorization." },
      { id: "hide-the-error", text: "Catch the sink error and return a generic message without changing the sink.", whyWrong: "Hiding errors does not prevent exploitation or unauthorized effects at the sink." }
    ], courseId + ":security:" + variant);
    const context = finding.context ? " " + finding.context : "";
    return baseKata(courseId, "security-audit", variant === 1 ? "Trace untrusted data to a dangerous sink" : "Reject the tempting partial defense", variant === 1
      ? "Identify the untrusted source and the sensitive sink, then choose a defense that blocks the actual attack path." + context
      : "A patch proposal sounds reassuring but leaves the core trust boundary open. Find the source-to-sink path and select the complete defense." + context,
    LESSON_SKILL_BY_TECHNIQUE["security-audit"], {
      level: "Advanced",
      answerKey: {
        sourceLine: finding.sourceLine, sinkLine: finding.sinkLine, vulnerableLines: finding.vulnerableLines,
        correctDefenseId: "trusted-boundary-defense", insufficientDefenseId: "tempting-incomplete-fix",
        explanation: finding.explanation, whyTemptingFixFails: finding.insufficient
      },
      // The schema places answer choices under artifact; no code is executed.
      artifact: { lines: numbered(finding.lines), prompt: "Mark the untrusted source and sensitive sink; choose the defense that addresses this exact context.", defenses: defenses }
    });
  }

  function makeDebugChoices(correctLine, lineCount) {
    const labels = ["Line " + correctLine];
    for (let line = 1; line <= lineCount && labels.length < 4; line++) if (line !== correctLine) labels.push("Line " + line);
    ["Input construction before the displayed code", "Output formatting after the displayed code", "A later operation after the first divergence"].forEach((label) => {
      if (labels.length < 4 && !labels.includes(label)) labels.push(label);
    });
    return deterministicOrder(labels.map((label, index) => ({
      id: index === 0 ? "first-divergence" : "possible-divergence-" + index,
      text: label,
      whyWrong: index === 0 ? "Not wrong: this is the earliest operation where the trace no longer follows the stated contract." : "This point is either outside the shown code or occurs after the first divergence."
    })), correctLine + ":divergence");
  }

  function makeReproChoices(correct, alternatives) {
    const options = [correct].concat(alternatives).slice(0, 4);
    return deterministicOrder(options.map((text, index) => ({
      id: index === 0 ? "minimal-repro" : "non-repro-" + index,
      text: text,
      whyWrong: index === 0 ? "Not wrong: this is the smallest input that still triggers the divergence." : "This input is larger or misses the boundary needed to isolate the defect."
    })), correct);
  }

  function makeDebugKata(courseId, variant) {
    if (courseId === "sql" && variant === 1) {
      const lines = ["SELECT id FROM users", "WHERE id NOT IN (SELECT user_id FROM blocked_users);"];
      return baseKata(courseId, "debug-trace", "Trace NOT IN when the subquery contains NULL", "The expected result keeps user 7 because it is not blocked. Instead, the query returns no rows when blocked_users contains a NULL.", LESSON_SKILL_BY_TECHNIQUE["debug-trace"], {
        level: "Advanced", artifact: {
          lines: numbered(lines), input: "users=[7], blocked_users=[NULL]", expectedOutput: "row id=7", failingOutput: "no rows",
          trace: ["For candidate id=7, the subquery result is {NULL}.", "7 NOT IN (NULL) evaluates to UNKNOWN, not TRUE.", "WHERE keeps only TRUE, so the row is filtered out."],
          divergenceOptions: makeDebugChoices(2, lines.length),
          minimalRepros: makeReproChoices("One candidate id plus a subquery containing only NULL.", ["An empty users table plus a NULL subquery.", "Two matching numeric IDs and no NULL values.", "One user blocked by the same non-NULL numeric ID."])
        }, answerKey: { firstDivergenceLine: 2, firstDivergenceOptionId: "first-divergence", minimalReproId: "minimal-repro" }
      });
    }

    if (courseId === "sql") {
      const lines = ["SELECT customer_id, SUM(amount_cents)", "FROM orders", "WHERE status <> 'void'", "GROUP BY customer_id;"];
      return baseKata(courseId, "debug-trace", "Trace a NULL status through WHERE", "The report contract includes every order except explicit voids, including rows whose status is NULL. The NULL-status row disappears.", LESSON_SKILL_BY_TECHNIQUE["debug-trace"], {
        level: "Intermediate", artifact: {
          lines: numbered(lines), input: "same customer rows: ('paid', 500), (NULL, 700)", expectedOutput: "total=1200", failingOutput: "total=500",
          trace: ["status='paid' makes <> 'void' TRUE.", "status=NULL makes the comparison UNKNOWN.", "WHERE discards UNKNOWN, leaving only 500 cents."],
          divergenceOptions: makeDebugChoices(3, lines.length),
          minimalRepros: makeReproChoices("One row with status NULL and one non-void amount.", ["One paid row and no NULLs.", "One void row, which the contract explicitly excludes.", "An empty table with no rows to aggregate."])
        }, answerKey: { firstDivergenceLine: 3, firstDivergenceOptionId: "first-divergence", minimalReproId: "minimal-repro" }
      });
    }

    const profile = PROFILES[courseId];
    if (variant === 1) {
      const lines = profile.avg;
      const trace = ["Input is [2, 4]; the contract's mean is (2 + 4) / 2 = 3."];
      if (["python", "ruby", "rust"].includes(courseId)) {
        trace.push("Line 4 constructs or iterates a prefix slice that ends before the final element.", "The slice therefore contains only 2; the value 4 is never accumulated.", "The function divides total 2 by count 2 and returns 1, not 3.");
      } else {
        trace.push("At the loop condition on line 4, i=0 is less than length-1 (1), so 2 is added.", "At i=1, the condition 1 < 1 is false; the final value 4 is skipped.", "The function divides total 2 by count 2 and returns 1, not 3.");
      }
      return baseKata(courseId, "debug-trace", "Trace the first skipped element", "Given [2, 4], the function returns 1 instead of the expected mean 3. Locate the first divergence and choose the smallest counterexample.", LESSON_SKILL_BY_TECHNIQUE["debug-trace"], {
        level: "Intermediate", artifact: {
          lines: numbered(lines), input: "[2, 4]", expectedOutput: "3", failingOutput: "1", trace: trace,
          divergenceOptions: makeDebugChoices(4, lines.length),
          minimalRepros: makeReproChoices("[2, 4]", ["[1, 2, 3]", "[]", "[2, 2]"])
        }, answerKey: { firstDivergenceLine: 4, firstDivergenceOptionId: "first-divergence", minimalReproId: "minimal-repro" }
      });
    }
    const debug = profile.debug2;
    const lines = debug.lines;
    return baseKata(courseId, "debug-trace", "Isolate the exact boundary mismatch", "The observed result disagrees only at a carefully chosen boundary. Find the first divergence and choose the smallest input that exposes it.", LESSON_SKILL_BY_TECHNIQUE["debug-trace"], {
      level: "Intermediate", artifact: {
        lines: numbered(lines), input: debug.input, expectedOutput: debug.expected, failingOutput: debug.actual,
        trace: debug.trace, divergenceOptions: makeDebugChoices(debug.line, lines.length),
        minimalRepros: makeReproChoices(debug.repro, ["an empty input", "a value one unit below the boundary", "a clearly larger ordinary value"])
      }, answerKey: { firstDivergenceLine: debug.line, firstDivergenceOptionId: "first-divergence", minimalReproId: "minimal-repro" }
    });
  }

  function createKatas() {
    const runnerIds = discoverRunnerIds();
    if (runnerIds.length !== 12) throw new Error("Technique Dojo expects the 12 registered runner tracks; discovered " + runnerIds.length + ".");
    const generated = [];
    runnerIds.forEach((courseId) => {
      const profile = PROFILES[courseId];
      if (!profile || !getCourses()[courseId]) throw new Error("Missing runner profile or registered course for " + courseId + ".");

      if (courseId === "sql") {
        generated.push(codeReviewKata(courseId, "Check aggregate units and filters", "Contract: report the average paid order amount in dollars per customer for the tenant. amount_cents is stored as integer cents.",
          ["SELECT customer_id,", "       AVG(amount_cents) AS average_dollars", "FROM orders", "WHERE tenant_id = :tenant_id", "GROUP BY customer_id;"],
          [
            { line: 2, category: "correctness", severity: "medium", explanation: "The values remain in cents but the result is named average_dollars; convert the aggregate by 100 or name the unit honestly." },
            { line: 4, category: "correctness", severity: "high", explanation: "The contract includes paid orders only, but this filter also aggregates pending and void orders." }
          ],
          [{ line: 5, explanation: "Grouping by customer_id is right for one row per customer within the selected tenant." }],
          LESSON_SKILL_BY_TECHNIQUE["code-review"]));
      } else {
        generated.push(codeReviewKata(courseId, "Review the average boundary trace", "Contract: empty input is an error; otherwise return the mean of every value. The input sum fits the language's chosen numeric type.", profile.avg,
          [
            { line: 2, category: "correctness", severity: "medium", explanation: "The contract requires an error for empty input; silently returning zero makes absence indistinguishable from a real mean of zero." },
            { line: 4, category: "correctness", severity: "high", explanation: "The loop stops before the final element, so every non-empty average except a single-value input omits data." }
          ],
          [{ line: 3, explanation: "A local accumulator is a normal one-pass approach when its range is adequate for the contract." }],
          LESSON_SKILL_BY_TECHNIQUE["code-review"]));
      }

      const secondReview = profile.review;
      generated.push(codeReviewKata(courseId, "Review a language-specific production risk", secondReview.scenario, secondReview.lines, secondReview.issues, secondReview.decoys,
        LESSON_SKILL_BY_TECHNIQUE["code-review"]));
      generated.push(makeRefactorKata(courseId, 1), makeRefactorKata(courseId, 2));
      generated.push(makePerformanceKata(courseId, 1), makePerformanceKata(courseId, 2));
      generated.push(makeSecurityKata(courseId, 1), makeSecurityKata(courseId, 2));
      generated.push(makeDebugKata(courseId, 1), makeDebugKata(courseId, 2));
    });
    return generated;
  }

  const initialKatas = createKatas();
  dojo.registerKatas(initialKatas);
})(typeof window !== "undefined" ? window : globalThis);

