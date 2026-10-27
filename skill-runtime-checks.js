/* Executable acceptance checks for tagged skills and core lessons across all ten tracks. */
(() => {
  const check = (name, expectedOutput, options = {}) => ({ name, expectedOutput, ...options });
  const SKILL_RUNTIME_CHECKS = {
    "ts-1-1": { cases: [
      check("print the declared values", "Ada Lovelace 4 true"),
      check("preserve each value's runtime type", "Ada Lovelace 4 true\nstring number boolean", { harness: "console.log(typeof studentName, typeof completedCourses, typeof isEnrolled);" })
    ] },
    "ts-4-1": { cases: [
      check("format a number and a string", "Score: 95.5\nGrade: PASSED"),
      check("format zero without losing its numeric type", "Score: 95.5\nGrade: PASSED\nScore: 0.0", { harness: "console.log(formatOutput(0));" }),
      check("uppercase an empty string safely", "Score: 95.5\nGrade: PASSED\nGrade: ", { harness: "console.log(formatOutput(\"\"));" })
    ] },
    "typescript-path-runtime-validation": { cases: [
      check("accept a string name", "Ada", { harness: "console.log(readName({ name: \"Ada\" }) ?? \"missing\");" }),
      check("reject a name with the wrong type", "missing", { harness: "console.log(readName({ name: 7 }) ?? \"missing\");" }),
      check("reject null input", "missing", { harness: "console.log(readName(null) ?? \"missing\");" })
    ] },
    "ts-4-2": { cases: [
      check("calculate square and circle areas", "36\n12.57", { harness: "console.log(calculateArea({ kind: \"circle\", radius: 2 }).toFixed(2));" }),
      check("handle a zero-sized shape", "36\n0", { harness: "console.log(calculateArea({ kind: \"square\", side: 0 }));" })
    ] },

    "py-2-1": { cases: [
      check("append an item and slice the first two", "['FastAPI', 'Django']"),
      check("keep the full list after slicing", "['FastAPI', 'Django']\n4 Pyramid", { harness: "print(len(frameworks), frameworks[-1])" })
    ] },
    "python-complete-python-1": { cases: [
      check("sum ordinary and empty lists", "5\n0", { harness: "print(total([2, 3])); print(total([]))" }),
      check("sum negative values without special casing", "0", { harness: "print(total([-3, 3]))" }),
      check("handle a single item", "9", { harness: "print(total([9]))" })
    ] },
    "python-master-structured-async-work": { cases: [
      check("return every completed task result", "['ALPHA', 'BETA']\n[]", { harness: "async def verify():\n    print(await load_all([\"alpha\", \"beta\"]))\n    print(await load_all([]))\nasyncio.run(verify())" }),
      check("preserve input order for several tasks", "['GAMMA', 'ALPHA', 'BETA']", { harness: "print(asyncio.run(load_all([\"gamma\", \"alpha\", \"beta\"])))" })
    ] },
    "python-path-functions-scope": { cases: [
      check("recognize an even number", "True", { harness: "print(is_even(8))" }),
      check("recognize an odd number", "False", { harness: "print(is_even(7))" }),
      check("handle zero", "True", { harness: "print(is_even(0))" })
    ] },

    "sql-1-1": { cases: [
      check("return learners at or above the normal cutoff", undefined, { expectedIncludes: ["Ada Lovelace", "Grace Hopper", "Alan Turing"] }),
      check("include the exact GPA boundary and exclude below it", undefined, { prefix: "DELETE FROM students; INSERT INTO students VALUES (201, 'Boundary', 'Math', 3.5, 2025), (202, 'Below', 'Math', 3.49, 2025);", expectedIncludes: ["Boundary"] }),
      check("return no rows for an empty table", "[]", { prefix: "DELETE FROM students;" })
    ] },
    "sql-path-expressions-null-case": { cases: [
      check("label scores and exclude missing emails", undefined, { expectedIncludes: ["Ada Lovelace", "A", "Grace Hopper", "B"] }),
      check("cover each CASE boundary and NULL", undefined, { prefix: "DELETE FROM results; INSERT INTO results VALUES (1, 'Top', 90, 'top@example.test'), (2, 'Middle', 80, 'middle@example.test'), (3, 'Low', 79, 'low@example.test'), (4, 'Private', 99, NULL);", expectedIncludes: ["Top", "A", "Middle", "B", "Low", "Review"] }),
      check("return no rows when every email is missing", "[]", { prefix: "DELETE FROM results; INSERT INTO results VALUES (1, 'Private', 99, NULL);" })
    ] },
    "sql-master-optimistic-concurrency": { cases: [
      check("update the matching version", undefined, { prefix: "CREATE TABLE documents (id INTEGER PRIMARY KEY, body TEXT NOT NULL); INSERT INTO documents VALUES (1, 'before');", bindings: { body: "saved", id: 1, expected_version: 0 }, harness: "SELECT id, body, version FROM documents;", expectedIncludes: ['"body": "saved"', '"version": 1'] }),
      check("leave a stale version unchanged", undefined, { prefix: "CREATE TABLE documents (id INTEGER PRIMARY KEY, body TEXT NOT NULL); INSERT INTO documents VALUES (1, 'before');", bindings: { body: "stale", id: 1, expected_version: 4 }, harness: "SELECT id, body, version FROM documents;", expectedIncludes: ['"body": "before"', '"version": 0'] }),
      check("leave a missing document untouched", "[]", { prefix: "CREATE TABLE documents (id INTEGER PRIMARY KEY, body TEXT NOT NULL);", bindings: { body: "missing", id: 99, expected_version: 0 }, harness: "SELECT id, body, version FROM documents;" })
    ] },
    "sql-2-2": { cases: [
      check("join enrolled students to their courses", undefined, { expectedIncludes: ["Ada Lovelace", "CS101", "A+", "Grace Hopper", "SYS201"] }),
      check("return only the remaining enrollment", undefined, { prefix: "DELETE FROM enrollments; INSERT INTO enrollments (student_id, course_name, grade) VALUES (101, 'CS101', 'A');", expectedIncludes: ["Ada Lovelace", "CS101"] }),
      check("return no rows without enrollments", "[]", { prefix: "DELETE FROM enrollments;" })
    ] },

    "rust-1-1": { cases: [
      check("mutate and print the counter", "Counter: 5")
    ] },
    "rust-path-ownership-borrowing-lifetimes": { cases: [
      check("return the longer left slice", "learning", { prefix: "fn main() { println!(\"{}\", longest(\"learning\", \"Rust\")); }" }),
      check("return the longer right slice", "ownership", { prefix: "fn main() { println!(\"{}\", longest(\"Rust\", \"ownership\")); }" }),
      check("handle equal lengths", "rust", { prefix: "fn main() { println!(\"{}\", longest(\"rust\", \"code\")); }" })
    ] },
    "rust-master-send-sync-boundaries": { cases: [
      check("join a thread that shares a value", "joined", { prefix: "fn main() { let worker = spawn_reader(Arc::new(7_u32)); worker.join().unwrap(); println!(\"joined\"); }" })
    ] },
    "rust-complete-rust-2": { cases: [
      check("count lines from a readable file", "2", { prefix: "fn main() { std::fs::write(\"runtime-lines.txt\", \"one\\ntwo\\n\").unwrap();", harness: "println!(\"{}\", read_count(\"runtime-lines.txt\").unwrap()); }" }),
      check("count zero lines in an empty file", "0", { prefix: "fn main() { std::fs::write(\"runtime-empty.txt\", \"\").unwrap();", harness: "println!(\"{}\", read_count(\"runtime-empty.txt\").unwrap()); }" }),
      check("preserve a missing-file error", "true", { prefix: "fn main() {", harness: "println!(\"{}\", read_count(\"not-created.txt\").is_err()); }" })
    ] },

    "go-1-1": { cases: [
      check("declare and print typed values", "Polyglot Go 5")
    ] },
    "go-complete-go-2": { cases: [
      check("read a real file", "config\nfalse", { prefix: "package main\nimport (\"errors\"; \"fmt\"; \"os\")\n", harness: "func main() { os.WriteFile(\"config.txt\", []byte(\"config\"), 0600); data, err := loadConfig(\"config.txt\"); if err != nil { panic(err) }; fmt.Println(string(data)); fmt.Println(errors.Is(err, os.ErrNotExist)) }" }),
      check("preserve the missing-file cause", "true", { prefix: "package main\nimport (\"errors\"; \"fmt\"; \"os\")\n", harness: "func main() { _, err := loadConfig(\"missing-config.txt\"); fmt.Println(errors.Is(err, os.ErrNotExist)) }" }),
      check("read an empty file", "0", { prefix: "package main\nimport (\"fmt\"; \"os\")\n", harness: "func main() { os.WriteFile(\"empty.txt\", []byte{}, 0600); data, err := loadConfig(\"empty.txt\"); if err != nil { panic(err) }; fmt.Println(len(data)) }" })
    ] },
    "go-complete-go-4": { cases: [
      check("send a context-aware GET request", "GET ok\ncancelled", { prefix: "package main\nimport (\"context\"; \"errors\"; \"fmt\"; \"io\"; \"net/http\"; \"net/http/httptest\")\n", harness: "func main() { server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, r.Method + \" ok\") })); defer server.Close(); response, err := fetch(context.Background(), server.Client(), server.URL); if err != nil { panic(err) }; body, _ := io.ReadAll(response.Body); response.Body.Close(); fmt.Printf(\"%s %s\\n\", response.Method, body); ctx, cancel := context.WithCancel(context.Background()); cancel(); _, err = fetch(ctx, server.Client(), server.URL); fmt.Println(errors.Is(err, context.Canceled)) }" })
    ] },
    "go-complete-go-5": { cases: [
      check("process each queued job before shutting down", "10", { prefix: "package main\nimport (\"fmt\"; \"sync\")\nvar total int\nvar totalLock sync.Mutex\nfunc process(job int) { totalLock.Lock(); total += job; totalLock.Unlock() }\nfunc main() {\n", harness: "for _, job := range []int{2, 3, 5} { jobs <- job }; close(jobs); workers.Wait(); fmt.Println(total) }" }),
      check("shut down an empty worker pool", "0", { prefix: "package main\nimport (\"fmt\"; \"sync\")\nvar total int\nvar totalLock sync.Mutex\nfunc process(job int) { totalLock.Lock(); total += job; totalLock.Unlock() }\nfunc main() {\n", harness: "close(jobs); workers.Wait(); fmt.Println(total) }" })
    ] },

    "js-1-1": { cases: [
      check("filter even numbers and square them", "[ 4, 16, 36, 64 ]"),
      check("leave the source array intact", "[ 4, 16, 36, 64 ]\n1,2,3,4,5,6,7,8", { harness: "console.log(numbers.join(\",\"));" })
    ] },
    "javascript-complete-javascriptCore-1": { cases: [
      check("tax and filter the boundary value", undefined, { expectedIncludes: ["[ 33, 44 ]"] }),
      check("preserve the original prices", undefined, { harness: "console.log(JSON.stringify(prices));", expectedIncludes: ["[10,20,30]"] }),
      check("include values exactly at the threshold", undefined, { harness: "console.log(large.includes(22));", expectedIncludes: ["true"] })
    ] },
    "javascript-master-cancellable-search-pipeline": { cases: [
      check("ignore a slower stale response", "[[\"new\"]]", { prefix: "const rendered = []; const errors = []; const resolveFetch = {}; globalThis.fetch = url => new Promise(resolve => { resolveFetch[url] = resolve; }); function render(rows) { rendered.push(rows); } function showError(error) { errors.push(error.message); }\n", harness: "(async () => { const oldRequest = search(\"old\"); const newRequest = search(\"new\"); resolveFetch.new({ ok: true, json: async () => [\"new\"] }); await newRequest; resolveFetch.old({ ok: true, json: async () => [\"old\"] }); await oldRequest; console.log(JSON.stringify(rendered)); })().catch(error => { console.error(error); process.exitCode = 1; });" }),
      check("show an error for the current failed response", "[\"HTTP 500\"]", { prefix: "const rendered = []; const errors = []; globalThis.fetch = async () => ({ ok: false, status: 500, json: async () => [] }); function render(rows) { rendered.push(rows); } function showError(error) { errors.push(error.message); }\n", harness: "search(\"failed\").then(() => console.log(JSON.stringify(errors))).catch(error => { console.error(error); process.exitCode = 1; });" })
    ] },
    "javascript-complete-javascriptCore-5": { cases: [
      check("insert untrusted markup as text", "[[\"<img src=x onerror=alert(1)>\",\"\"]]", { prefix: "const userSuppliedTitle = \"<img src=x onerror=alert(1)>\"; const items = []; const list = { append(item) { items.push(item); } }; const document = { createElement() { return { textContent: \"\", innerHTML: \"\" }; } };\n", harness: "console.log(JSON.stringify(items.map(item => [item.textContent, item.innerHTML])));" }),
      check("preserve angle brackets literally", "[[\"<b>hello</b>\",\"\"]]", { prefix: "const userSuppliedTitle = \"<b>hello</b>\"; const items = []; const list = { append(item) { items.push(item); } }; const document = { createElement() { return { textContent: \"\", innerHTML: \"\" }; } };\n", harness: "console.log(JSON.stringify(items.map(item => [item.textContent, item.innerHTML])));" })
    ] },

    "java-path-methods-control-arrays": { cases: [
      check("average ordinary and empty arrays", "0.00\n70.00\n80.00", { prefix: "import java.util.Locale;\nclass Main {\n", harness: "public static void main(String[] args) { System.out.printf(Locale.ROOT, \"%.2f%n\", average(new int[]{})); System.out.printf(Locale.ROOT, \"%.2f%n\", average(new int[]{70})); System.out.printf(Locale.ROOT, \"%.2f%n\", average(new int[]{60, 80, 100})); }\n}" }),
      check("retain fractional averages", "75.50", { prefix: "import java.util.Locale;\nclass Main {\n", harness: "public static void main(String[] args) { System.out.printf(Locale.ROOT, \"%.2f\", average(new int[]{75, 76})); }\n}" })
    ] },
    "java-complete-javaCore-2": { cases: [
      check("visit all array values", "240\n3:240", { prefix: "class Main { public static void main(String[] args) {\n", harness: "System.out.println(scores.length + \":\" + total); } }" }),
      check("keep the boundary after the final array index", "240", { prefix: "class Main { public static void main(String[] args) {\n", harness: "if (total != 240) throw new AssertionError(\"wrong total\"); } }" })
    ] },
    "java-complete-javaCore-6": { cases: [
      check("collect results from several tasks", "2\n3\ndone", { prefix: "import java.util.*;\nimport java.util.concurrent.*;\nclass Main { public static void main(String[] args) throws Exception { List<Callable<Integer>> tasks = List.of(() -> 2, () -> 3);\n", harness: "System.out.println(\"done\"); } }" }),
      check("shut down when there are no tasks", "done", { prefix: "import java.util.*;\nimport java.util.concurrent.*;\nclass Main { public static void main(String[] args) throws Exception { List<Callable<Integer>> tasks = List.of();\n", harness: "System.out.println(\"done\"); } }" })
    ] },
    "java-complete-java-1": { cases: [
      check("find an equal record key", "Ada\nfalse", { prefix: "import java.util.*;\nclass Main { public static void main(String[] args) {\n", harness: "System.out.println(names.containsKey(new UserId(\"u-2\"))); } }" }),
      check("retrieve a missing key as null", "Ada\nnull", { prefix: "import java.util.*;\nclass Main { public static void main(String[] args) {\n", harness: "System.out.println(names.get(new UserId(\"missing\"))); } }" })
    ] },

    "php-path-php-values-functions": { cases: [
      check("accept the passing boundary", "true", { harness: "echo isPassing(60) ? 'true' : 'false';" }),
      check("reject the score below the boundary", "false", { harness: "echo isPassing(59) ? 'true' : 'false';" }),
      check("reject a negative score", "false", { harness: "echo isPassing(-1) ? 'true' : 'false';" })
    ] },
    "php-path-php-web-security": { cases: [
      check("escape markup and quotes for HTML", "&lt;img src=x onerror=&#039;1&#039;&gt;", { prefix: "<?php $_POST = ['name' => \"<img src=x onerror='1'>\"]; ?>\n" }),
      check("reject blank names with a client error", "Invalid name|status=400", { prefix: "<?php $_POST = ['name' => '   ']; register_shutdown_function(function () { echo '|status=' . http_response_code(); }); ?>\n" })
    ] },
    "php-path-php-pdo-database": { cases: [
      check("bind a tenant id and return only its rows", "[{\"id\":1,\"title\":\"mine\"}]", { prefix: "<?php\nclass RuntimeStatement { public string $query; public array $params = []; public function __construct(string $query) { $this->query = $query; } public function execute(array $params = []): bool { $this->params = $params; return true; } public function fetchAll(int $mode = PDO::FETCH_DEFAULT): array { $rows = [['id' => 1, 'title' => 'mine', 'owner_id' => 7], ['id' => 2, 'title' => 'other', 'owner_id' => 8]]; $scoped = preg_match('/owner_id\\s*=\\s*:owner/i', $this->query) === 1; return array_values(array_map(fn($row) => ['id' => $row['id'], 'title' => $row['title']], array_filter($rows, fn($row) => !$scoped || ($this->params['owner'] ?? null) === $row['owner_id']))); } } class RuntimePdo { public function prepare(string $query): RuntimeStatement { return new RuntimeStatement($query); } } $pdo = new RuntimePdo(); $ownerId = 7; ?>\n", harness: "echo json_encode($tasks);" }),
      check("return an empty result for an unknown owner", "[]", { prefix: "<?php\nclass RuntimeStatement { public string $query; public array $params = []; public function __construct(string $query) { $this->query = $query; } public function execute(array $params = []): bool { $this->params = $params; return true; } public function fetchAll(int $mode = PDO::FETCH_DEFAULT): array { $rows = [['id' => 1, 'title' => 'mine', 'owner_id' => 7]]; $scoped = preg_match('/owner_id\\s*=\\s*:owner/i', $this->query) === 1; return array_values(array_map(fn($row) => ['id' => $row['id'], 'title' => $row['title']], array_filter($rows, fn($row) => !$scoped || ($this->params['owner'] ?? null) === $row['owner_id']))); } } class RuntimePdo { public function prepare(string $query): RuntimeStatement { return new RuntimeStatement($query); } } $pdo = new RuntimePdo(); $ownerId = 99; ?>\n", harness: "echo json_encode($tasks);" })
    ] },
    "php-master-tenant-isolation-boundary": { cases: [
      check("return a task from the authenticated tenant", undefined, { prefix: "<?php\nclass RuntimeStatement { public string $query; public array $params = []; public function __construct(string $query) { $this->query = $query; } public function execute(array $params = []): bool { $this->params = $params; return true; } public function fetch() { $row = $GLOBALS['rows'][$this->params['id'] ?? 0] ?? false; if ($row === false) return false; $scoped = preg_match('/tenant_id\\s*=\\s*:tenant/i', $this->query) === 1; if ($scoped && ($this->params['tenant'] ?? null) !== $row['tenant_id']) return false; return ['id' => $row['id'], 'title' => $row['title']]; } } class RuntimePdo { public function prepare(string $query): RuntimeStatement { return new RuntimeStatement($query); } } $authenticatedUser = (object)['tenantId' => 7]; $taskId = 7; $rows = [7 => ['id' => 7, 'title' => 'owned', 'tenant_id' => 7], 8 => ['id' => 8, 'title' => 'private', 'tenant_id' => 8]]; $pdo = new RuntimePdo(); ?>\n", harness: "echo json_encode($task);" , expectedIncludes: ['"title":"owned"'] }),
      check("deny another tenant's task before returning it", "|status=404", { prefix: "<?php\nclass RuntimeStatement { public string $query; public array $params = []; public function __construct(string $query) { $this->query = $query; } public function execute(array $params = []): bool { $this->params = $params; return true; } public function fetch() { $row = $GLOBALS['rows'][$this->params['id'] ?? 0] ?? false; if ($row === false) return false; $scoped = preg_match('/tenant_id\\s*=\\s*:tenant/i', $this->query) === 1; if ($scoped && ($this->params['tenant'] ?? null) !== $row['tenant_id']) return false; return ['id' => $row['id'], 'title' => $row['title']]; } } class RuntimePdo { public function prepare(string $query): RuntimeStatement { return new RuntimeStatement($query); } } $authenticatedUser = (object)['tenantId' => 7]; $taskId = 8; $rows = [7 => ['id' => 7, 'title' => 'owned', 'tenant_id' => 7], 8 => ['id' => 8, 'title' => 'private', 'tenant_id' => 8]]; $pdo = new RuntimePdo(); register_shutdown_function(function () { echo '|status=' . http_response_code(); }); ?>\n" })
    ] },

    "cpp-complete-cppCore-2": { cases: [
      check("sum every vector element", "240", { prefix: "#include <iostream>\n#include <vector>\nint main() {\n", harness: "}" })
    ] },
    "cpp-path-references-lifetimes": { cases: [
      check("return a reference to the longer left value", "learning", { prefix: "#include <iostream>\n#include <string>\nconst std::string& longer(const std::string&, const std::string&);\nint main() { std::string left = \"learning\", right = \"C++\"; std::cout << longer(left, right); }\n" }),
      check("return a reference to the longer right value", "ownership", { prefix: "#include <iostream>\n#include <string>\nconst std::string& longer(const std::string&, const std::string&);\nint main() { std::string left = \"C++\", right = \"ownership\"; std::cout << longer(left, right); }\n" }),
      check("keep the left reference on equal lengths", "left", { prefix: "#include <iostream>\n#include <string>\nconst std::string& longer(const std::string&, const std::string&);\nint main() { std::string left = \"left\", right = \"same\"; std::cout << longer(left, right); }\n" })
    ] },
    "cpp-path-classes-raii-smart-pointers": { cases: [
      check("report an owned socket as connected", "connected", { prefix: "#include <iostream>\n#include <memory>\nclass Socket {};\n", harness: "int main() { Session session(std::make_unique<Socket>()); std::cout << (session.connected() ? \"connected\" : \"closed\"); }" }),
      check("allow a session with no socket", "closed", { prefix: "#include <iostream>\n#include <memory>\nclass Socket {};\n", harness: "int main() { Session session(std::unique_ptr<Socket>{}); std::cout << (session.connected() ? \"connected\" : \"closed\"); }" })
    ] },
    "cpp-master-strong-exception-update": { cases: [
      check("commit valid settings", "42\n42", { prefix: "#include <filesystem>\n#include <iostream>\n#include <stdexcept>\n#include <utility>\nstruct Settings { int value; void swap(Settings& other) noexcept { std::swap(value, other.value); } };\nSettings loadSettings(const std::filesystem::path& path) { return path == \"invalid\" ? Settings{-1} : Settings{42}; }\nvoid validate(const Settings& settings) { if (settings.value < 0) throw std::runtime_error(\"invalid settings\"); }\n", harness: "int main() { Settings live{5}; replaceSettings(live, \"valid\"); std::cout << live.value << '\\n'; try { replaceSettings(live, \"invalid\"); } catch (const std::runtime_error&) {} std::cout << live.value; }" }),
      check("preserve the old settings after validation fails", "5", { prefix: "#include <filesystem>\n#include <iostream>\n#include <stdexcept>\n#include <utility>\nstruct Settings { int value; void swap(Settings& other) noexcept { std::swap(value, other.value); } };\nSettings loadSettings(const std::filesystem::path&) { return Settings{-1}; }\nvoid validate(const Settings& settings) { if (settings.value < 0) throw std::runtime_error(\"invalid settings\"); }\n", harness: "int main() { Settings live{5}; try { replaceSettings(live, \"invalid\"); } catch (const std::runtime_error&) {} std::cout << live.value; }" })
    ] },

    "csharp-path-csharp-linq-delegates": { cases: [
      check("group paid orders by customer", "1:30;2:5", { prefix: "using System;\nusing System.Collections.Generic;\nusing System.Globalization;\nusing System.Linq;\nenum OrderStatus { Pending, Paid }\nrecord Order(int CustomerId, OrderStatus Status, decimal Total);\npublic class Program { public static void Main() { var orders = new List<Order> { new(1, OrderStatus.Paid, 10m), new(1, OrderStatus.Paid, 20m), new(1, OrderStatus.Pending, 100m), new(2, OrderStatus.Paid, 5m) };\n", harness: "Console.WriteLine(string.Join(\";\", summary.OrderBy(row => row.CustomerId).Select(row => $\"{row.CustomerId}:{row.Total.ToString(CultureInfo.InvariantCulture)}\"))); } }" }),
      check("exclude pending orders", "2:5", { prefix: "using System;\nusing System.Collections.Generic;\nusing System.Globalization;\nusing System.Linq;\nenum OrderStatus { Pending, Paid }\nrecord Order(int CustomerId, OrderStatus Status, decimal Total);\npublic class Program { public static void Main() { var orders = new List<Order> { new(1, OrderStatus.Pending, 100m), new(2, OrderStatus.Paid, 5m) };\n", harness: "Console.WriteLine(string.Join(\";\", summary.OrderBy(row => row.CustomerId).Select(row => $\"{row.CustomerId}:{row.Total.ToString(CultureInfo.InvariantCulture)}\"))); } }" }),
      check("return no groups when there are no paid orders", "", { prefix: "using System;\nusing System.Collections.Generic;\nusing System.Globalization;\nusing System.Linq;\nenum OrderStatus { Pending, Paid }\nrecord Order(int CustomerId, OrderStatus Status, decimal Total);\npublic class Program { public static void Main() { var orders = new List<Order> { new(1, OrderStatus.Pending, 100m) };\n", harness: "Console.WriteLine(string.Join(\";\", summary.OrderBy(row => row.CustomerId).Select(row => $\"{row.CustomerId}:{row.Total.ToString(CultureInfo.InvariantCulture)}\"))); } }" })
    ] },
    "csharp-complete-csharpCore-1": { cases: [
      check("trim a valid name and reject whitespace", "Ada\nREJECTED", { prefix: "using System;\npublic class Program {\n", harness: "public static void Main() { Console.WriteLine(NormalizeName(\"  Ada  \")); try { NormalizeName(\"   \" ); } catch (ArgumentException) { Console.WriteLine(\"REJECTED\"); } }\n}" }),
      check("reject a null name", "REJECTED", { prefix: "using System;\npublic class Program {\n", harness: "public static void Main() { try { NormalizeName(null); } catch (ArgumentException) { Console.WriteLine(\"REJECTED\"); } }\n}" })
    ] },
    "csharp-master-bounded-async-pipeline": { cases: [
      check("process all channel jobs", "1,3,5", { prefix: "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nusing System.Threading;\nusing System.Threading.Channels;\nusing System.Threading.Tasks;\nrecord Job(int Id);\npublic class Program { public static async Task Main() { var processed = new List<int>(); async Task ProcessAsync(Job job, CancellationToken token) { await Task.Yield(); token.ThrowIfCancellationRequested(); processed.Add(job.Id); }\n", harness: "var consumer = ConsumeAsync(CancellationToken.None); await ProduceAsync(new[] { new Job(1), new Job(3), new Job(5) }, CancellationToken.None); await consumer; Console.WriteLine(string.Join(\",\", processed.OrderBy(value => value))); } }" }),
      check("complete an empty channel cleanly", "", { prefix: "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nusing System.Threading;\nusing System.Threading.Channels;\nusing System.Threading.Tasks;\nrecord Job(int Id);\npublic class Program { public static async Task Main() { var processed = new List<int>(); async Task ProcessAsync(Job job, CancellationToken token) { await Task.Yield(); token.ThrowIfCancellationRequested(); processed.Add(job.Id); }\n", harness: "var consumer = ConsumeAsync(CancellationToken.None); await ProduceAsync(Array.Empty<Job>(), CancellationToken.None); await consumer; Console.WriteLine(string.Join(\",\", processed)); } }" }),
      check("propagate consumer cancellation", "CANCELLED", { prefix: "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nusing System.Threading;\nusing System.Threading.Channels;\nusing System.Threading.Tasks;\nrecord Job(int Id);\npublic class Program { public static async Task Main() { var processed = new List<int>(); async Task ProcessAsync(Job job, CancellationToken token) { await Task.Yield(); token.ThrowIfCancellationRequested(); processed.Add(job.Id); }\n", harness: "using var cancellation = new CancellationTokenSource(); cancellation.Cancel(); try { await ConsumeAsync(cancellation.Token); } catch (OperationCanceledException) { Console.WriteLine(\"CANCELLED\"); } } }" })
    ] },
    "csharp-complete-csharpCore-3": { cases: [
      check("snapshot before the source changes", "70, 90\n70, 90", { prefix: "using System;\nusing System.Linq;\npublic class Program { public static void Main() {\n", harness: "scores[1] = 100; Console.WriteLine(string.Join(\", \", passingSnapshot)); } }" }),
      check("materialize only matching values", "70, 90\n70, 90", { prefix: "using System;\nusing System.Linq;\npublic class Program { public static void Main() {\n", harness: "Console.WriteLine(string.Join(\", \", passingSnapshot)); } }" })
    ] }
  };

  const CORE_LESSON_RUNTIME_CHECKS = {
    "typescript-path-javascript-prerequisites": { cases: [
      check("include the exact passing boundary", "true", { harness: "console.log(isPassing(60));", hint: "Compare with `score >= 60`; the boundary counts as passing." }),
      check("reject the value just below the boundary", "false", { harness: "console.log(isPassing(59));", hint: "Check the value immediately below 60 to catch an off-by-one error." }),
      check("accept a value above the boundary", "true", { harness: "console.log(isPassing(95));", hint: "Return a boolean for the full input range." })
    ] },
    "python-path-functions-scope": { cases: [
      check("recognize an even number", "True", { harness: "print(is_even(8))", hint: "Use the remainder operator; an even integer has remainder zero when divided by two." }),
      check("recognize an odd number", "False", { harness: "print(is_even(7))", hint: "Compare the remainder with zero instead of checking only one example." }),
      check("handle zero", "True", { harness: "print(is_even(0))", hint: "Zero is divisible by two; include it in the rule." })
    ] },
    "sql-path-expressions-null-case": { cases: [
      check("label every score band and exclude a missing email", undefined, {
        prefix: "CREATE TABLE results (name TEXT, score INTEGER, email TEXT); INSERT INTO results VALUES ('Top', 90, 'top@example.test'), ('Middle', 80, 'middle@example.test'), ('Low', 79, 'low@example.test'), ('Private', 99, NULL);",
        expectedIncludes: ['"name": "Top"', '"grade": "A"', '"name": "Middle"', '"grade": "B"', '"name": "Low"', '"grade": "Review"'], expectedExcludes: ['"name": "Private"'],
        hint: "Check CASE conditions from highest to lowest, and use `IS NOT NULL` to exclude missing email values."
      }),
      check("keep the exact lower grade boundary in the B band", undefined, {
        prefix: "CREATE TABLE results (name TEXT, score INTEGER, email TEXT); INSERT INTO results VALUES ('Boundary', 80, 'b@example.test'), ('Below', 79, 'below@example.test');",
        expectedIncludes: ['"name": "Boundary"', '"grade": "B"', '"name": "Below"', '"grade": "Review"'], expectedExcludes: ['"grade": "A"'],
        hint: "The B condition must include 80 (`score >= 80`) and be checked before the fallback."
      }),
      check("return no rows when every email is missing", "[]", {
        prefix: "CREATE TABLE results (name TEXT, score INTEGER, email TEXT); INSERT INTO results VALUES ('Hidden', 90, NULL);",
        hint: "SQL NULL needs an `IS NOT NULL` predicate; equality with NULL does not match rows."
      })
    ] },
    "rust-path-syntax-control-functions": { cases: [
      check("sum positive values and ignore zero and negatives", "8", { harness: "fn main() { println!(\"{}\", sum_positive(&[-4, 0, 3, 5])); }", hint: "Only add a value to the total when it is greater than zero." }),
      check("return zero for an empty slice", "0", { harness: "fn main() { println!(\"{}\", sum_positive(&[])); }", hint: "Initialize the total to zero so an empty input naturally returns zero." }),
      check("return zero when there are no positive values", "0", { harness: "fn main() { println!(\"{}\", sum_positive(&[-2, 0, -1])); }", hint: "Do not add zero or negative values to the sum." })
    ] },
    "go-path-control-functions-types": { cases: [
      check("divide a positive value", "", { harness: "func main() { value, err := divide(8, 2); if err != nil || value != 4 { panic(\"expected 4\") } }", hint: "Return the quotient and a nil error for a nonzero divisor." }),
      check("report division by zero", "", { harness: "func main() { _, err := divide(8, 0); if err == nil { panic(\"expected a division error\") } }", hint: "Check the divisor before dividing and return a non-nil error when it is zero." })
    ] },
    "javascript-path-values-control-flow": { cases: [
      check("count values at or above the inclusive pass mark", "2", { hint: "Count scores with `score >= 60`; the sample has two passing scores." })
    ] },
    "java-path-methods-control-arrays": { cases: [
      check("average an empty array and a normal array", "0.0\n3.0", {
        prefix: "class Main {\n",
        harness: "public static void main(String[] args) { System.out.println(average(new int[]{})); System.out.println(average(new int[]{2, 4})); }\n}",
        hint: "Return zero before dividing when the array is empty; otherwise divide the total by the number of scores."
      }),
      check("average values without truncating the decimal", "2.5", {
        prefix: "class Main {\n",
        harness: "public static void main(String[] args) { System.out.println(average(new int[]{2, 3})); }\n}",
        hint: "Convert the total to `double` before dividing so integer division does not discard the fraction."
      })
    ] },
    "php-path-php-values-functions": { cases: [
      check("include the exact passing boundary", "1", { harness: "echo isPassing(60) ? '1' : '0';", hint: "Use an inclusive comparison so 60 is a passing score." }),
      check("reject a score below the boundary", "0", { harness: "echo isPassing(59) ? '1' : '0';", hint: "Check the value just below 60 as well as the passing boundary." }),
      check("accept a higher score", "1", { harness: "echo isPassing(100) ? '1' : '0';", hint: "Return the result of the score rule for any integer input." })
    ] },
    "cpp-path-types-functions-control": { cases: [
      check("count boundary and above-boundary scores", "2", {
        prefix: "#include <iostream>\n#include <vector>\n",
        harness: "int main() { std::cout << countPassing(std::vector<int>{60, 59, 100}); }",
        hint: "Count scores with `score >= 60`; test 60 and 59 to verify the boundary."
      }),
      check("return zero for an empty collection", "0", {
        prefix: "#include <iostream>\n#include <vector>\n",
        harness: "int main() { std::cout << countPassing(std::vector<int>{}); }",
        hint: "Start the count at zero; an empty vector should need no special case."
      })
    ] },
    "csharp-path-csharp-flow-methods": { cases: [
      check("average an empty list and a normal list", "0\n3", {
        prefix: "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nclass Program {\n",
        harness: "static void Main() { Console.WriteLine(Average(Array.Empty<int>())); Console.WriteLine(Average(new[] { 2, 4 })); }\n}",
        hint: "Handle an empty list before calling Average; otherwise return the arithmetic mean."
      }),
      check("average values without truncating the decimal", "2.5", {
        prefix: "using System;\nusing System.Collections.Generic;\nusing System.Linq;\nclass Program {\n",
        harness: "static void Main() { Console.WriteLine(Average(new[] { 2, 3 })); }\n}",
        hint: "Keep the calculation in `double` so an odd total can produce a fractional average."
      })
    ] }
  };
  Object.entries(CORE_LESSON_RUNTIME_CHECKS).forEach(([lessonId, additionalChecks]) => {
    const existingChecks = SKILL_RUNTIME_CHECKS[lessonId]?.cases || [];
    SKILL_RUNTIME_CHECKS[lessonId] = { ...SKILL_RUNTIME_CHECKS[lessonId], ...additionalChecks, cases: [...existingChecks, ...additionalChecks.cases] };
  });

  globalThis.SKILL_RUNTIME_CHECKS = SKILL_RUNTIME_CHECKS;
})();
