const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawn, spawnSync } = require("node:child_process");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 4173);
const COURSE_ORIGINS = new Set([
  "http://127.0.0.1:" + PORT,
  "http://localhost:" + PORT
]);
const MAX_SOURCE_BYTES = 64 * 1024;
const MAX_REQUEST_BYTES = MAX_SOURCE_BYTES + 20 * 1024;
const MAX_OUTPUT_BYTES = 48 * 1024;
const MAX_RUNTIME_PROBE_BYTES = 16 * 1024;
// Bound simultaneous learner processes; excess requests are rejected instead of queued.
const MAX_CONCURRENT_CHILD_PROCESSES = 4;
let activeRunnerProcesses = 0;
const RUNTIME_COMMANDS = Object.create(null);
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8", ".svg": "image/svg+xml"
};

function probe(command, args, pattern) {
  try {
    const result = spawnSync(command, args, { encoding: "utf8", timeout: 1800, maxBuffer: MAX_RUNTIME_PROBE_BYTES, windowsHide: true, shell: false });
    return result.status === 0 && pattern.test(`${result.stdout || ""}\n${result.stderr || ""}`);
  } catch { return false; }
}

function probeFirst(runtimeId, candidates, args, pattern) {
  for (const command of candidates) {
    if (probe(command, args, pattern)) {
      RUNTIME_COMMANDS[runtimeId] = command;
      return command;
    }
  }
  return null;
}

function commandResponds(command, args) {
  try {
    const result = spawnSync(command, args, { encoding: "utf8", timeout: 1800, maxBuffer: MAX_RUNTIME_PROBE_BYTES, windowsHide: true, shell: false });
    return !result.error && result.status !== null;
  } catch { return false; }
}

function runtimeInventory() {
  let sqlite = false;
  try { sqlite = typeof require("node:sqlite").DatabaseSync === "function"; } catch { /* Older Node release. */ }
  const tsCompiler = path.join(ROOT, "node_modules", "typescript", "bin", "tsc");
  const lua = probeFirst("lua", ["lua", "lua5.4", "lua54", "luajit"], ["-v"], /Lua(?:\s+5\.(?:[2-9]|\d{2,})|JIT\s+\d)/i);
  const perl = probeFirst("perl", ["perl"], ["-v"], /This is perl/i);
  const rscript = probeFirst("r", ["Rscript"], ["--version"], /Rscript\s+\(R\)\s+version/i);
  const julia = probeFirst("julia", ["julia"], ["--version"], /julia\s+version/i);
  const dart = probeFirst("dart", ["dart"], ["--version"], /Dart SDK version/i);
  const kotlinCompiler = probeFirst("kotlin-compiler", ["kotlinc"], ["-version"], /kotlinc|kotlin compiler/i);
  const javaRuntime = probeFirst("kotlin-java", ["java"], ["-version"], /version\s+\"?\d/i);
  const groovy = probeFirst("groovy", ["groovy"], ["--version"], /Groovy Version:/i);
  const haskell = probeFirst("haskell", ["ghc"], ["--numeric-version"], /^\d+\.\d+/m);
  const elixir = probeFirst("elixir", ["elixir"], ["--version"], /Elixir\s+\d/i);
  const erlang = probeFirst("erlang", ["erl"], ["-noshell", "-eval", "io:format(\"~s~n\", [erlang:system_info(otp_release)]), halt()."], /^\d+/m);
  const erlangCompiler = commandResponds("erlc", ["-version"]) ? "erlc" : null;
  const ocaml = probeFirst("ocaml", ["ocamlc"], ["-version"], /^\d+\.\d+/m);
  const fortran = probeFirst("fortran", ["gfortran", "flang-new", "flang"], ["--version"], /GNU Fortran|flang(?:-new)? version/i);
  const zig = probeFirst("zig", ["zig"], ["version"], /^\d+\.\d+/m);
  const nim = probeFirst("nim", ["nim"], ["--version"], /Nim Compiler Version\s+\d/i);
  const crystal = probeFirst("crystal", ["crystal"], ["--version"], /Crystal\s+\d/i);
  const powershell = probeFirst("powershell", ["pwsh"], ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command", "$PSVersionTable.PSVersion.ToString()"], /^\d+\.\d+/m);
  const kotlinAvailable = Boolean(kotlinCompiler && javaRuntime);
  if (kotlinAvailable) RUNTIME_COMMANDS.kotlin = { compiler: kotlinCompiler, runner: javaRuntime };
  const erlangAvailable = Boolean(erlang && erlangCompiler);
  if (erlangAvailable) RUNTIME_COMMANDS.erlang = { compiler: erlangCompiler, runner: erlang };
  return {
    javascript: { available: true, label: `Node.js ${process.versions.node}`, detail: "JavaScript runs with Node.js." },
    typescript: { available: fs.existsSync(tsCompiler), label: "TypeScript compiler", detail: fs.existsSync(tsCompiler) ? "TypeScript is compiled and type-checked locally." : "Run npm install to add the project's TypeScript compiler." },
    sql: { available: sqlite, label: "SQLite engine", detail: sqlite ? "Queries run against a fresh in-memory SQLite database for each run." : "Use SQLite 3 or a Node.js version that includes node:sqlite." },
    python: { available: probe("py", ["-3", "--version"], /Python 3\./i) || probe("python", ["--version"], /Python 3\./i) || probe("python3", ["--version"], /Python 3\./i), label: "Python 3", detail: "Install Python 3 and make python or py available on PATH." },
    rust: { available: probe("rustc", ["--version"], /rustc\s/i), label: "Rust compiler", detail: "Install Rust with rustup; the rustc command must be on PATH." },
    go: { available: probe("go", ["version"], /go version/i), label: "Go toolchain", detail: "Install Go and make the go command available on PATH." },
    java: { available: probe("javac", ["-version"], /javac\s/i) && probe("java", ["-version"], /version/i), label: "Java JDK", detail: "Install JDK 17 or newer (both java and javac), then restart npm start." },
    php: { available: probe("php", ["-v"], /PHP\s+\d/i), label: "PHP", detail: "Install PHP CLI, add php to PATH, and enable PDO SQLite for the database capstone." },
    cpp: { available: probe("g++", ["--version"], /g\+\+/i) || probe("clang++", ["--version"], /clang version/i), label: "C++ compiler", detail: "Install a C++20 g++ or clang++ compiler, then restart npm start." },
    csharp: { available: (() => { try { return spawnSync("dotnet", ["--list-sdks"], { encoding: "utf8", timeout: 1800, windowsHide: true }).stdout.trim().length > 0; } catch { return false; } })(), label: ".NET SDK", detail: "Install the .NET SDK (8 or newer). A runtime alone cannot compile C# lessons; restart npm start after installation." },
    ruby: { available: probe("ruby", ["--version"], /ruby\s/i), label: "Ruby", detail: "Install Ruby and make the ruby command available on PATH, then restart npm start." },
    c: { available: probe("gcc", ["--version"], /gcc/i) || probe("clang", ["--version"], /clang version/i), label: "C compiler", detail: "Install GCC or Clang and make gcc or clang available on PATH, then restart npm start." },
    lua: { available: Boolean(lua), label: "Lua interpreter", detail: "Install Lua 5.2+ or LuaJIT and make lua available on PATH, then restart npm start." },
    perl: { available: Boolean(perl), label: "Perl interpreter", detail: "Install Perl 5 and make perl available on PATH, then restart npm start." },
    r: { available: Boolean(rscript), label: "Rscript", detail: "Install R and make Rscript available on PATH, then restart npm start." },
    julia: { available: Boolean(julia), label: "Julia", detail: "Install Julia and make julia available on PATH, then restart npm start." },
    dart: { available: Boolean(dart), label: "Dart SDK", detail: "Install the Dart SDK and make dart available on PATH, then restart npm start." },
    kotlin: { available: kotlinAvailable, label: "Kotlin compiler and Java runtime", detail: kotlinAvailable ? "Kotlin sources are compiled to a temporary runnable JAR." : "Install a directly launchable kotlinc compiler and Java runtime, add them to PATH, then restart npm start. Windows batch-only launchers are not invoked through a shell." },
    groovy: { available: Boolean(groovy), label: "Groovy", detail: "Install Groovy with a directly launchable groovy command and make it available on PATH, then restart npm start." },
    haskell: { available: Boolean(haskell), label: "GHC Haskell compiler", detail: "Install GHC and make ghc available on PATH, then restart npm start." },
    elixir: { available: Boolean(elixir), label: "Elixir", detail: "Install Elixir with Erlang/OTP and make elixir available on PATH, then restart npm start." },
    erlang: { available: erlangAvailable, label: "Erlang/OTP compiler and runtime", detail: erlangAvailable ? "Erlang modules are compiled and run in the temporary lesson directory." : "Install Erlang/OTP with erl and erlc available on PATH, then restart npm start." },
    ocaml: { available: Boolean(ocaml), label: "OCaml compiler", detail: "Install OCaml and make ocamlc available on PATH, then restart npm start." },
    fortran: { available: Boolean(fortran), label: "Fortran compiler", detail: "Install gfortran or Flang and make the compiler available on PATH, then restart npm start." },
    zig: { available: Boolean(zig), label: "Zig compiler", detail: "Install Zig and make zig available on PATH, then restart npm start." },
    nim: { available: Boolean(nim), label: "Nim compiler", detail: "Install Nim and a supported C compiler, then make nim available on PATH and restart npm start." },
    crystal: { available: Boolean(crystal), label: "Crystal compiler", detail: "Install Crystal and make crystal available on PATH, then restart npm start." },
    powershell: { available: Boolean(powershell), label: "PowerShell 7 (pwsh)", detail: "Install PowerShell 7 and make pwsh available on PATH, then restart npm start." }
  };
}

const RUNTIMES = runtimeInventory();

function sendJson(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(value));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", chunk => {
      body += chunk;
      if (Buffer.byteLength(body) > MAX_REQUEST_BYTES) {
        reject(Object.assign(new Error("Request is too large."), { status: 413 }));
        request.destroy();
      }
    });
    request.on("end", () => {
      try { resolve(JSON.parse(body || "{}")); }
      catch { reject(Object.assign(new Error("Send a valid JSON request."), { status: 400 })); }
    });
    request.on("error", reject);
  });
}

function runProcess(command, args, options = {}) {
  return new Promise(resolve => {
    const startedAt = process.hrtime.bigint();
    const durationMs = () => Math.max(0, Number((process.hrtime.bigint() - startedAt) / 1_000_000n));
    let stdout = "";
    let stderr = "";
    let outputTooLarge = false;
    let timedOut = false;
    let finished = false;
    let slotReleased = false;
    const releaseSlot = () => {
      if (slotReleased) return;
      slotReleased = true;
      activeRunnerProcesses = Math.max(0, activeRunnerProcesses - 1);
    };
    if (activeRunnerProcesses >= MAX_CONCURRENT_CHILD_PROCESSES) {
      const message = `The local runner is busy (maximum ${MAX_CONCURRENT_CHILD_PROCESSES} concurrent child processes). Retry shortly.`;
      resolve({ ok: false, stdout, stderr: message, exitCode: -1, error: message, durationMs: durationMs(), timedOut: false, outputTruncated: false });
      return;
    }
    activeRunnerProcesses += 1;
    let child;
    try {
      child = spawn(command, args, {
        cwd: options.cwd,
        windowsHide: true,
        shell: false,
        env: options.env || process.env,
        stdio: ["pipe", "pipe", "pipe"]
      });
    } catch (error) {
      releaseSlot();
      resolve({ ok: false, stdout, stderr: error.message, exitCode: -1, error: error.message, durationMs: durationMs(), timedOut: false, outputTruncated: false });
      return;
    }
    const stop = (reason) => {
      if (finished) return;
      if (reason === "timeout") timedOut = true;
      if (reason === "output") outputTooLarge = true;
      try { child.kill(); } catch { /* Process may have exited. */ }
    };
    const collect = (target, chunk) => {
      const next = target + chunk.toString("utf8");
      if (Buffer.byteLength(stdout) + Buffer.byteLength(stderr) > MAX_OUTPUT_BYTES || Buffer.byteLength(next) > MAX_OUTPUT_BYTES) {
        stop("output");
        return target;
      }
      return next;
    };
    child.stdout.on("data", chunk => { stdout = collect(stdout, chunk); });
    child.stderr.on("data", chunk => { stderr = collect(stderr, chunk); });
    const timer = setTimeout(() => stop("timeout"), options.timeout || 5000);
    const finish = exitCode => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      releaseSlot();
      if (timedOut) stderr += "\nStopped after the lesson runner time limit.";
      if (outputTooLarge) stderr += "\nStopped because output exceeded the lesson runner limit.";
      resolve({ ok: exitCode === 0 && !timedOut && !outputTooLarge, stdout, stderr, exitCode, durationMs: durationMs(), timedOut, outputTruncated: outputTooLarge });
    };
    child.on("error", error => { stderr += `${error.message}\n`; });
    child.on("close", exitCode => finish(exitCode ?? -1));
    child.stdin.end(options.stdin || "");
  });
}

function safeEnv(directory) {
  const env = {
    PATH: process.env.PATH || "", TEMP: directory, TMP: directory, TMPDIR: directory,
    HOME: directory, USERPROFILE: directory, APPDATA: directory, LOCALAPPDATA: directory,
    DOTNET_CLI_HOME: directory, NUGET_PACKAGES: path.join(directory, ".nuget"),
    JULIA_DEPOT_PATH: path.join(directory, ".julia"), PUB_CACHE: path.join(directory, ".pub-cache"),
    DART_SUPPRESS_ANALYTICS: "true", ERL_CRASH_DUMP: path.join(directory, "erl_crash.dump")
  };
  ["SystemRoot", "WINDIR", "DOTNET_ROOT", "JAVA_HOME", "GOROOT", "GOPATH", "RUSTUP_HOME", "CARGO_HOME", "VCToolsInstallDir", "INCLUDE", "LIB"].forEach(key => {
    if (process.env[key]) env[key] = process.env[key];
  });
  return env;
}

function normalizeSqlBindings(value) {
  if (value === undefined) return {};
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw Object.assign(new Error("SQL bindings must be a named object."), { status: 400 });
  }
  const bindings = Object.create(null);
  Object.entries(value).forEach(([name, item]) => {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name) || !(item === null || typeof item === "string" || (typeof item === "number" && Number.isFinite(item)))) {
      throw Object.assign(new Error("SQL bindings must use named string, number, or null values."), { status: 400 });
    }
    bindings[name] = item;
  });
  return bindings;
}

// Keep SQL text intact while separating statements, comments, literals, and bindings.
function scanSql(sql) {
  const source = String(sql ?? "");
  const statements = [];
  let statementStart = 0;
  let withoutComments = "";
  let code = "";
  let parameters = new Set();
  let state = "normal";
  const append = (raw, visible = raw) => {
    withoutComments += raw;
    code += visible;
  };
  const finishStatement = (end) => {
    const statement = source.slice(statementStart, end).trim();
    if (code.trim()) statements.push({ sql: statement, withoutComments: withoutComments.trim(), code: code.trim(), parameters });
    statementStart = end + 1;
    withoutComments = "";
    code = "";
    parameters = new Set();
  };

  for (let index = 0; index < source.length;) {
    const character = source[index];
    const next = source[index + 1];
    if (state === "normal") {
      if (character === "-" && next === "-") {
        append("  ");
        index += 2;
        state = "line-comment";
      } else if (character === "/" && next === "*") {
        append("  ");
        index += 2;
        state = "block-comment";
      } else if (character === ";") {
        finishStatement(index);
        index += 1;
      } else {
        append(character, ["'", '"', "`", "["].includes(character) ? " " : character);
        if (character === "'") state = "single-quote";
        else if (character === '"') state = "double-quote";
        else if (character === "`") state = "backtick-quote";
        else if (character === "[") state = "bracket-quote";
        else if ([":", "@", "$"].includes(character) && /[A-Za-z_]/.test(next || "")) {
          let end = index + 2;
          while (/[A-Za-z0-9_]/.test(source[end] || "")) end += 1;
          parameters.add(source.slice(index, end));
        }
        index += 1;
      }
    } else if (state === "line-comment") {
      if (character === "\n" || character === "\r") {
        append(character);
        state = "normal";
      } else append(" ");
      index += 1;
    } else if (state === "block-comment") {
      if (character === "*" && next === "/") {
        append("  ");
        index += 2;
        state = "normal";
      } else {
        const visible = character === "\n" || character === "\r" ? character : " ";
        append(visible);
        index += 1;
      }
    } else {
      const closing = state === "single-quote" ? "'"
        : state === "double-quote" ? '"'
          : state === "backtick-quote" ? "`" : "]";
      append(character, " ");
      if (character === closing) {
        if (state !== "bracket-quote" && next === closing) {
          append(next, " ");
          index += 2;
          continue;
        }
        state = "normal";
      }
      index += 1;
    }
  }
  const statement = source.slice(statementStart).trim();
  if (code.trim()) statements.push({ sql: statement, withoutComments: withoutComments.trim(), code: code.trim(), parameters });
  return statements;
}

async function runSql(code, harness = "", prefix = "", suppliedBindings) {
  const startedAt = process.hrtime.bigint();
  const finish = result => ({
    ...result,
    durationMs: Math.max(0, Number((process.hrtime.bigint() - startedAt) / 1_000_000n)),
    timedOut: false,
    outputTruncated: false
  });
  let DatabaseSync;
  try { ({ DatabaseSync } = require("node:sqlite")); }
  catch { return finish({ ok: false, stdout: "", stderr: "SQLite support is unavailable in this Node.js version. Install SQLite 3 or use Node.js 22.13+.", exitCode: -1 }); }
  let db;
  try {
    const bindings = normalizeSqlBindings(suppliedBindings);
    const codeWithHarness = [prefix, code, harness].filter(Boolean).join("\n");
    const statements = scanSql(codeWithHarness);
    db = new DatabaseSync(":memory:");
    db.exec("PRAGMA foreign_keys = ON;");
    const creates = name => {
      const tableName = `(?:"${name}"|'${name}'|\\x60${name}\\x60|\\[${name}\\]|${name})`;
      const pattern = new RegExp(`^\\s*CREATE\\s+(?:(?:TEMP|TEMPORARY)\\s+)?TABLE\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?${tableName}(?=\\s|\\(|;|$)`, "i");
      return statements.some(statement => pattern.test(statement.withoutComments));
    };
    if (!creates("learners")) {
      db.exec("CREATE TABLE learners (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL, gpa REAL NOT NULL);");
      db.exec("INSERT INTO learners (name, city, gpa) VALUES ('Ada Lovelace', 'London', 3.9), ('Grace Hopper', 'New York', 4.0), ('Alan Turing', 'Manchester', 3.7);");
    }
    if (!creates("students")) {
      db.exec("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, major TEXT, gpa REAL, year INTEGER);");
      db.exec("INSERT INTO students VALUES (101, 'Ada Lovelace', 'Computer Science', 3.95, 2024), (102, 'Alan Turing', 'Mathematics', 3.98, 2024), (103, 'Grace Hopper', 'Systems Engineering', 3.88, 2023), (104, 'Claude Shannon', 'Information Theory', 3.65, 2025), (105, 'Katherine Johnson', 'Mathematics', 3.92, 2023);");
    }
    if (!creates("enrollments")) {
      db.exec("CREATE TABLE enrollments (id INTEGER PRIMARY KEY, student_id INTEGER, course_name TEXT, grade TEXT);");
      db.exec("INSERT INTO enrollments (student_id, course_name, grade) VALUES (101, 'CS101', 'A+'), (102, 'MATH301', 'A+'), (103, 'SYS201', 'A'), (104, 'INFO400', 'A'), (105, 'MATH301', 'A+');");
    }
    if (!creates("results")) {
      db.exec("CREATE TABLE results (id INTEGER PRIMARY KEY, name TEXT, score INTEGER, email TEXT);");
      db.exec("INSERT INTO results (name, score, email) VALUES ('Ada Lovelace', 95, 'ada@example.test'), ('Grace Hopper', 82, 'grace@example.test'), ('Alan Turing', 58, NULL);");
    }
    if (!creates("customers")) {
      db.exec("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);");
      db.exec("INSERT INTO customers VALUES (1, 'Ada Lovelace'), (2, 'Grace Hopper'), (3, 'Alan Turing');");
    }
    if (!creates("orders")) {
      db.exec("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, total REAL);");
      db.exec("INSERT INTO orders VALUES (1, 1, '2025-01-10', 40.0), (2, 1, '2025-02-15', 25.0), (3, 2, '2025-03-01', 80.0);");
    }
    if (!creates("employees")) {
      db.exec("CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, department TEXT, salary REAL, manager_id INTEGER);");
      db.exec("INSERT INTO employees VALUES (1, 'Ada', 'Engineering', 120000, NULL), (2, 'Grace', 'Engineering', 110000, 1), (3, 'Alan', 'Research', 105000, NULL), (4, 'Katherine', 'Research', 98000, 3);");
    }
    if (!statements.length) return finish({ ok: false, stdout: "", stderr: "Write a SQL statement first.", exitCode: 1 });
    let lastRows = [];
    let returnedRows = false;
    const bindingsFor = parameters => {
      const matched = {};
      Object.entries(bindings).forEach(([name, value]) => {
        parameters.forEach(parameter => {
          if (parameter.slice(1) === name) matched[parameter] = value;
        });
      });
      return matched;
    };
    statements.forEach(statement => {
      const statementBindings = bindingsFor(statement.parameters);
      if (/^(?:SELECT|WITH|PRAGMA|EXPLAIN)\b/i.test(statement.code) || /\bRETURNING\b/i.test(statement.code)) {
        const prepared = db.prepare(statement.sql);
        lastRows = Object.keys(statementBindings).length ? prepared.all(statementBindings) : prepared.all();
        returnedRows = true;
      } else {
        if (Object.keys(statementBindings).length) db.prepare(statement.sql).run(statementBindings);
        else db.exec(statement.sql);
        returnedRows = false;
      }
    });
    return finish({ ok: true, stdout: returnedRows ? JSON.stringify(lastRows, null, 2) : "Statement executed successfully.", stderr: "", exitCode: 0 });
  } catch (error) {
    return finish({ ok: false, stdout: "", stderr: `${error.message}\n\nSQL was run in a temporary in-memory database; changes are discarded when this run ends.`, exitCode: 1 });
  } finally { if (db) db.close(); }
}

function getExtension(language, filename) {
  const extensions = {
    javascript: ".js", typescript: ".ts", python: ".py", sql: ".sql", rust: ".rs", go: ".go", java: ".java",
    php: ".php", cpp: ".cpp", csharp: ".cs", ruby: ".rb", c: ".c", lua: ".lua", perl: ".pl", r: ".R",
    julia: ".jl", dart: ".dart", kotlin: ".kt", groovy: ".groovy", haskell: ".hs", elixir: ".exs",
    erlang: ".erl", ocaml: ".ml", fortran: ".f90", zig: ".zig", nim: ".nim", crystal: ".cr", powershell: ".ps1"
  };
  const ext = path.extname(String(filename || ""));
  return ext === extensions[language] ? ext : extensions[language];
}

async function executeLesson(language, source, filename, stdin, harness = "", prefix = "") {
  const startedAt = process.hrtime.bigint();
  const elapsedMs = () => Math.max(0, Number((process.hrtime.bigint() - startedAt) / 1_000_000n));
  const directory = await fs.promises.mkdtemp(path.join(os.tmpdir(), "polyglot-lesson-"));
  const env = safeEnv(directory);
  const extension = getExtension(language, filename);
  // Erlang module names must match their source file basename; keep this generated.
  const file = path.join(directory, language === "erlang" ? `main${extension}` : `Main${extension}`);
  const write = (name, contents) => fs.promises.writeFile(path.join(directory, name), contents, "utf8");
  const execute = async (command, args, options = {}) => {
    const result = await runProcess(command, args, { cwd: directory, env, stdin, timeout: options.timeout || 5000 });
    return { ...result, durationMs: elapsedMs() };
  };
  const outputFile = path.join(directory, process.platform === "win32" ? "lesson.exe" : "lesson");
  const compileAndRun = async (compiler, compileArgs, runner, runArgs, compileTimeout = 15000) => {
    const compiled = await execute(compiler, compileArgs, { timeout: compileTimeout });
    if (!compiled.ok) return { ...compiled, stage: "compile" };
    const result = await execute(runner, runArgs);
    return { ...result, stage: "run" };
  };
  try {
    const phpPrefix = language === "php" && /\?>\s*$/.test(prefix) && !/^\s*<\?php/i.test(source) ? `${prefix}\n<?php\n` : prefix;
    await write(path.basename(file), `${phpPrefix}${source}${harness ? `\n\n${harness}` : ""}`);
    if (language === "javascript") return await execute(process.execPath, [file]);
    if (language === "ruby") return await execute("ruby", [file]);
    if (language === "lua") return { ...(await execute(RUNTIME_COMMANDS.lua, [file])), stage: "run" };
    if (language === "perl") return { ...(await execute(RUNTIME_COMMANDS.perl, [file])), stage: "run" };
    if (language === "r") return { ...(await execute(RUNTIME_COMMANDS.r, ["--vanilla", file])), stage: "run" };
    if (language === "julia") return { ...(await execute(RUNTIME_COMMANDS.julia, ["--startup-file=no", "--history-file=no", file])), stage: "run" };
    if (language === "groovy") return { ...(await execute(RUNTIME_COMMANDS.groovy, [file])), stage: "run" };
    if (language === "elixir") return { ...(await execute(RUNTIME_COMMANDS.elixir, [file])), stage: "run" };
    if (language === "powershell") return { ...(await execute(RUNTIME_COMMANDS.powershell, ["-NoLogo", "-NoProfile", "-NonInteractive", "-File", file])), stage: "run" };
    if (language === "kotlin") {
      const jarFile = path.join(directory, "lesson.jar");
      return await compileAndRun(RUNTIME_COMMANDS.kotlin.compiler, [file, "-include-runtime", "-d", jarFile], RUNTIME_COMMANDS.kotlin.runner, ["-jar", jarFile]);
    }
    if (language === "haskell") {
      return await compileAndRun(RUNTIME_COMMANDS.haskell, ["-v0", "-outputdir", directory, "-o", outputFile, file], outputFile, []);
    }
    if (language === "erlang") {
      const compiled = await execute(RUNTIME_COMMANDS.erlang.compiler, ["-o", directory, file], { timeout: 15000 });
      if (!compiled.ok) return { ...compiled, stage: "compile" };
      const result = await execute(RUNTIME_COMMANDS.erlang.runner, ["-noshell", "-pa", directory, "-s", "main", "start", "-s", "init", "stop"]);
      return { ...result, stage: "run" };
    }
    if (language === "ocaml") {
      return await compileAndRun(RUNTIME_COMMANDS.ocaml, ["-o", outputFile, file], outputFile, []);
    }
    if (language === "fortran") {
      return await compileAndRun(RUNTIME_COMMANDS.fortran, [file, "-o", outputFile], outputFile, [], 20000);
    }
    if (language === "zig") {
      const localCache = path.join(directory, ".zig-cache");
      const globalCache = path.join(directory, ".zig-global-cache");
      return await compileAndRun(RUNTIME_COMMANDS.zig, ["build-exe", file, `--cache-dir=${localCache}`, `--global-cache-dir=${globalCache}`, `-femit-bin=${outputFile}`], outputFile, [], 30000);
    }
    if (language === "nim") {
      return await compileAndRun(RUNTIME_COMMANDS.nim, ["c", "--hints:off", "--warnings:off", `--nimcache:${path.join(directory, ".nimcache")}`, `--out:${outputFile}`, file], outputFile, [], 20000);
    }
    if (language === "crystal") {
      return await compileAndRun(RUNTIME_COMMANDS.crystal, ["build", file, "-o", outputFile], outputFile, [], 20000);
    }
    if (language === "dart") {
      const compiled = await execute(RUNTIME_COMMANDS.dart, ["compile", "exe", file, "-o", outputFile], { timeout: 30000 });
      if (!compiled.ok) return { ...compiled, stage: "compile" };
      const result = await execute(outputFile, []);
      return { ...result, stage: "run" };
    }
    if (language === "typescript") {
      if (!RUNTIMES.typescript.available) return { ok: false, stdout: "", stderr: RUNTIMES.typescript.detail, exitCode: -1, durationMs: elapsedMs(), timedOut: false, outputTruncated: false };
      const tsc = path.join(ROOT, "node_modules", "typescript", "bin", "tsc");
      const compiled = await execute(process.execPath, [tsc, "--pretty", "false", "--target", "ES2022", "--module", "commonjs", "--skipLibCheck", "--outDir", directory, file]);
      if (!compiled.ok) return { ...compiled, stage: "compile" };
      const result = await execute(process.execPath, [path.join(directory, `Main.js`) ]);
      return { ...result, stage: "run" };
    }
    if (language === "python") {
      const pythonCommand = probe("py", ["-3", "--version"], /Python 3\./i) ? "py" : (probe("python", ["--version"], /Python 3\./i) ? "python" : "python3");
      return await execute(pythonCommand, pythonCommand === "py" ? ["-3", "-I", file] : ["-I", file]);
    }
    if (language === "php") return await execute("php", [file]);
    if (language === "java") {
      const compiled = await execute("javac", ["-encoding", "UTF-8", "-d", directory, file]);
      if (!compiled.ok) return { ...compiled, stage: "compile" };
      const mainClass = /\bpublic\s+class\s+([A-Za-z_$][\w$]*)/.exec(source)?.[1] || path.basename(file, ".java");
      const result = await execute("java", ["-cp", directory, mainClass]);
      return { ...result, stage: "run" };
    }
    if (language === "c") {
      const compiler = probe("gcc", ["--version"], /gcc/i) ? "gcc" : "clang";
      const compiled = await execute(compiler, ["-std=c17", "-Wall", "-Wextra", "-Wpedantic", file, "-o", outputFile], { timeout: 10000 });
      if (!compiled.ok) return { ...compiled, stage: "compile" };
      const result = await execute(outputFile, []);
      return { ...result, stage: "run" };
    }
    if (language === "cpp") {
      const compiler = probe("g++", ["--version"], /g\+\+/i) ? "g++" : "clang++";
      const compiled = await execute(compiler, ["-std=c++20", "-Wall", "-Wextra", "-pedantic", file, "-o", outputFile], { timeout: 10000 });
      if (!compiled.ok) return { ...compiled, stage: "compile" };
      const result = await execute(outputFile, []);
      return { ...result, stage: "run" };
    }
    if (language === "rust") {
      const compiled = await execute("rustc", ["--edition=2021", file, "-o", outputFile], { timeout: 10000 });
      if (!compiled.ok) return { ...compiled, stage: "compile" };
      const result = await execute(outputFile, []);
      return { ...result, stage: "run" };
    }
    if (language === "go") return await execute("go", ["run", file], { timeout: 10000 });
    if (language === "csharp") {
      const sdkOutput = spawnSync("dotnet", ["--list-sdks"], { encoding: "utf8", timeout: 1800, windowsHide: true }).stdout || "";
      const sdkVersion = sdkOutput.trim().split(/\s+/)[0];
      const major = Number((sdkVersion.match(/^\d+/) || ["8"])[0]);
      const framework = `net${major}.0`;
      await write("Lesson.csproj", `<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>${framework}</TargetFramework><ImplicitUsings>enable</ImplicitUsings><Nullable>enable</Nullable></PropertyGroup></Project>`);
      await fs.promises.rename(file, path.join(directory, "Program.cs"));
      return await execute("dotnet", ["run", "--project", path.join(directory, "Lesson.csproj"), "--verbosity", "quiet"], { timeout: 20000 });
    }
    return { ok: false, stdout: "", stderr: "This language is not supported by the local runner.", exitCode: -1, durationMs: elapsedMs(), timedOut: false, outputTruncated: false };
  } catch (error) {
    return { ok: false, stdout: "", stderr: error.message, exitCode: -1, durationMs: elapsedMs(), timedOut: false, outputTruncated: false };
  } finally {
    const resolvedTempRoot = path.resolve(os.tmpdir());
    const resolvedDirectory = path.resolve(directory);
    if (path.dirname(resolvedDirectory) === resolvedTempRoot && path.basename(resolvedDirectory).startsWith("polyglot-lesson-")) {
      await fs.promises.rm(resolvedDirectory, { recursive: true, force: true }).catch(() => {});
    }
  }
}

function staticFile(request, response) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host || "localhost"}`).pathname); }
  catch { response.writeHead(400).end("Bad request"); return; }
  if (pathname === "/") pathname = "/index.html";
  const absolute = path.resolve(ROOT, `.${pathname}`);
  if (!absolute.startsWith(`${ROOT}${path.sep}`) || !fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
    response.writeHead(404).end("Not found"); return;
  }
  response.writeHead(200, { "Content-Type": MIME_TYPES[path.extname(absolute)] || "application/octet-stream", "X-Content-Type-Options": "nosniff" });
  fs.createReadStream(absolute).pipe(response);
}

const server = http.createServer(async (request, response) => {
  const host = String(request.headers.host || "").split(":")[0].toLowerCase();
  if (!["127.0.0.1", "localhost", "[::1]"].includes(host)) {
    response.writeHead(403).end("This learning runner only accepts local requests."); return;
  }
  if (request.url === "/api/runtimes" && request.method === "GET") {
    sendJson(response, 200, { runtimes: RUNTIMES, note: "Programs run as your current Windows user. Only run code you trust." }); return;
  }
  if (request.url === "/api/run" && request.method === "POST") {
    const origin = request.headers.origin;
    let hostOrigin = "";
    try { hostOrigin = new URL("http://" + String(request.headers.host || "")).origin; } catch { /* Invalid host header. */ }
    if (!origin || !COURSE_ORIGINS.has(origin) || origin !== hostOrigin) {
      sendJson(response, 403, { error: "Requests must come from the configured local course origin." }); return;
    }
    try {
      const payload = await readJson(request);
      const { language, code, filename, stdin, harness, prefix, bindings } = payload;
      if (!Object.hasOwn(RUNTIMES, language)) { sendJson(response, 400, { error: "Unknown language." }); return; }
      if (typeof code !== "string" || Buffer.byteLength(code) > MAX_SOURCE_BYTES) { sendJson(response, 413, { error: "Code must be text under 64 KB." }); return; }
      if (typeof stdin === "string" && Buffer.byteLength(stdin) > 8 * 1024) { sendJson(response, 413, { error: "Input must be under 8 KB." }); return; }
      if (typeof harness === "string" && Buffer.byteLength(harness) > 8 * 1024) { sendJson(response, 413, { error: "Behavioral check is too large." }); return; }
      if (typeof prefix === "string" && Buffer.byteLength(prefix) > 8 * 1024) { sendJson(response, 413, { error: "Runner setup is too large." }); return; }
      if (!RUNTIMES[language].available) { sendJson(response, 200, { ok: false, unavailable: true, error: `${RUNTIMES[language].label} is unavailable. ${RUNTIMES[language].detail}`, durationMs: 0, timedOut: false, outputTruncated: false }); return; }
      const result = language === "sql" ? await runSql(code, harness, prefix, bindings) : await executeLesson(language, code, filename, stdin, harness, prefix);
      sendJson(response, 200, result);
    } catch (error) { sendJson(response, error.status || 500, { error: error.message || "Runner error." }); }
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") { response.writeHead(405).end("Method not allowed"); return; }
  staticFile(request, response);
});

server.listen(PORT, "127.0.0.1", () => {
  const courseUrl = `http://127.0.0.1:${PORT}`;
  console.log(`Polyglot Programming School: ${courseUrl}`);
  console.log("Local code runner started. Programs execute with your Windows user permissions.");
  if (process.argv.includes("--open")) {
    const opener = process.platform === "win32" ? "cmd.exe" : (process.platform === "darwin" ? "open" : "xdg-open");
    const args = process.platform === "win32" ? ["/c", "start", "", courseUrl] : [courseUrl];
    const child = spawn(opener, args, { windowsHide: true, stdio: "ignore", shell: false });
    child.unref();
  }
});
