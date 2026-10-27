/* Applied language-specific mastery labs added before each course review. */
(() => {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);

  const labs = [
    {
      course:"typescript", slug:"typed-event-map", title:"Create a type-safe event handler map",
      topics:["Represent event names and payloads in one type map.","Use mapped types to connect each key to its payload.","Keep runtime validation for events from outside the program."],
      concept:"A typed event map catches mismatched payloads during type checking. Mapped types preserve the relationship between an event name and its data, so a saved handler receives an id while a failed handler receives an error message.",
      example:"type Events = { saved: { id: string }; failed: { message: string } };\ntype Handlers<E> = { [K in keyof E]?: (payload: E[K]) => void };\nconst handlers: Handlers<Events> = { saved: event => console.log(event.id) };",
      goal:"Create an event map and handlers whose payload types follow the event key.",
      starter:"type AppEvents = { saved: { id: string }; failed: { message: string } };\n\n// Define EventHandlers<E> as a mapped type from each key to its payload callback.\n\nconst handlers: EventHandlers<AppEvents> = { saved: event => console.log(event.id), failed: event => console.error(event.message) };",
      solution:"type AppEvents = { saved: { id: string }; failed: { message: string } };\ntype EventHandlers<E> = { [K in keyof E]?: (event: E[K]) => void };\nconst handlers: EventHandlers<AppEvents> = { saved: event => console.log(event.id), failed: event => console.error(event.message) };",
      checks:[["Define distinct event payloads.",/saved\s*:\s*\{\s*id\s*:\s*string\s*\}[\s\S]*failed\s*:\s*\{\s*message\s*:\s*string/],["Map over event keys with keyof.",/\[\s*K\s+in\s+keyof\s+E\s*\]/],["Use E[K] for the matching payload.",/E\[K\]/],["Read the correct fields in both handlers.",/event\.id[\s\S]*event\.message/]],
      question:"Why use E[K] instead of one shared handler payload type?", answer:"E[K] preserves the relationship between each event key and its specific payload."
    },
    {
      course:"python", slug:"package-cli-entry-point", title:"Build an importable package with a command-line entry point",
      topics:["Keep reusable operations in importable modules.","Parse arguments at the application boundary.","Use a main guard so importing code does not start the program."],
      concept:"A Python program can be a reusable package and a command-line tool. Separate domain operations from argument parsing so tests and other modules can import behavior without triggering the command-line interface.",
      example:"import argparse\n\ndef count_words(text: str) -> int:\n    return len(text.split())\n\ndef main() -> None:\n    parser = argparse.ArgumentParser()\n    parser.add_argument('text')\n    args = parser.parse_args()\n    print(count_words(args.text))\n\nif __name__ == '__main__':\n    main()",
      goal:"Make a reusable function available to imports and call it through a parsed CLI argument.",
      starter:"import argparse\n\ndef count_words(text: str) -> int:\n    # Return the number of whitespace-separated words.\n    pass\n\ndef main() -> None:\n    parser = argparse.ArgumentParser()\n    # Add a required text argument, parse it, and print the word count.\n\nif __name__ == '__main__':\n    main()",
      solution:"import argparse\n\ndef count_words(text: str) -> int:\n    return len(text.split())\n\ndef main() -> None:\n    parser = argparse.ArgumentParser()\n    parser.add_argument('text')\n    args = parser.parse_args()\n    print(count_words(args.text))\n\nif __name__ == '__main__':\n    main()",
      checks:[["Import argparse.",/import\s+argparse/],["Define a reusable typed function.",/def\s+count_words\s*\(\s*text\s*:\s*str\s*\)\s*->\s*int/],["Add and parse the text argument.",/add_argument\s*\(\s*['"]text['"]\s*\)[\s\S]*parse_args\s*\(\s*\)/],["Use the main guard.",/if\s+__name__\s*==\s*['"]__main__['"]\s*:/]],
      question:"Why put command-line startup behind a main guard?", answer:"Other modules can import reusable functions without unexpectedly parsing arguments or starting the command-line program."
    },
    {
      course:"sql", slug:"many-to-many-schema", title:"Model a many-to-many relationship with a junction table",
      topics:["Use a junction table when both sides can relate to many rows.","Use a composite key to prevent duplicate associations.","Join through the junction table to query the relationship."],
      concept:"A many-to-many relationship cannot be stored cleanly as one scalar foreign key on either table. A junction table stores one row per association and can hold facts about that association, such as the date a learner enrolled.",
      example:"CREATE TABLE enrollments (\n  learner_id INTEGER NOT NULL REFERENCES learners(id),\n  course_id INTEGER NOT NULL REFERENCES courses(id),\n  enrolled_on TEXT NOT NULL,\n  PRIMARY KEY (learner_id, course_id)\n);\nSELECT learners.name, courses.title\nFROM enrollments\nJOIN learners ON learners.id = enrollments.learner_id\nJOIN courses ON courses.id = enrollments.course_id;",
      goal:"Create a constrained association table and query the related learner and course names.",
      starter:"CREATE TABLE enrollments (\n  learner_id INTEGER NOT NULL REFERENCES learners(id),\n  course_id INTEGER NOT NULL REFERENCES courses(id),\n  enrolled_on TEXT NOT NULL,\n  -- Prevent duplicate learner/course pairs.\n);\n-- Join enrollments to learners and courses.\n",
      solution:"CREATE TABLE enrollments (\n  learner_id INTEGER NOT NULL REFERENCES learners(id),\n  course_id INTEGER NOT NULL REFERENCES courses(id),\n  enrolled_on TEXT NOT NULL,\n  PRIMARY KEY (learner_id, course_id)\n);\nSELECT learners.name, courses.title FROM enrollments JOIN learners ON learners.id = enrollments.learner_id JOIN courses ON courses.id = enrollments.course_id;",
      checks:[["Declare learner_id as a foreign key.",/learner_id\s+INTEGER\s+NOT\s+NULL\s+REFERENCES\s+learners\s*\(\s*id\s*\)/i],["Declare course_id as a foreign key.",/course_id\s+INTEGER\s+NOT\s+NULL\s+REFERENCES\s+courses\s*\(\s*id\s*\)/i],["Use a composite key for the association.",/PRIMARY\s+KEY\s*\(\s*learner_id\s*,\s*course_id\s*\)/i],["Join the association to both tables.",/JOIN\s+learners[\s\S]*JOIN\s+courses/i]],
      question:"What does the composite primary key prevent?", answer:"It prevents the same learner and course pair from being inserted more than once."
    },
    {
      course:"rust", slug:"declarative-macros", title:"Write a small declarative macro",
      topics:["Use macro_rules! for a repeated syntax pattern.","Match input tokens and expand them into Rust code.","Keep macros small because they can make errors harder to inspect."],
      concept:"A declarative macro matches tokens and produces code during compilation. It can remove repetitive syntax, but an ordinary function is usually easier when behavior fits normal arguments and return values.",
      example:"macro_rules! report_pair {\n    ($name:expr, $value:expr) => {\n        println!(\"{}: {}\", $name, $value);\n    };\n}\nfn main() { report_pair!(\"lessons\", 32); }",
      goal:"Define and call a macro that accepts a label expression and a value expression.",
      starter:"macro_rules! report_pair {\n    // Match two expressions separated by a comma.\n    // Expand them into a println! call.\n}\nfn main() { report_pair!(\"lessons\", 32); }",
      solution:"macro_rules! report_pair { ($name:expr, $value:expr) => { println!(\"{}: {}\", $name, $value); }; }\nfn main() { report_pair!(\"lessons\", 32); }",
      checks:[["Declare report_pair with macro_rules!.",/macro_rules!\s+report_pair/],["Capture two expressions separated by a comma.",/\(\s*\$name\s*:\s*expr\s*,\s*\$value\s*:\s*expr\s*\)/],["Expand to println!.",/println!\s*\(/],["Invoke the macro with a label and value.",/report_pair!\s*\(\s*['"]lessons['"]\s*,\s*32\s*\)/]],
      question:"When should a normal function be preferred over a macro?", answer:"Prefer a function when ordinary parameters and return values work; functions are easier to read, debug, and type-check."
    },
    {
      course:"go", slug:"database-transaction", title:"Use context-aware database transactions",
      topics:["Pass context so database operations can honor deadlines and cancellation.","Bind query values instead of concatenating SQL text.","Commit related changes only after each operation succeeds."],
      concept:"A transaction groups changes that must succeed together. Go's database/sql package supports context-aware calls, and deferred rollback makes early error returns safe. Placeholder syntax can vary by database driver.",
      example:"func renameUser(ctx context.Context, db *sql.DB, id int, name string) error {\n    tx, err := db.BeginTx(ctx, nil)\n    if err != nil { return err }\n    defer tx.Rollback()\n    _, err = tx.ExecContext(ctx, \"UPDATE users SET name = ? WHERE id = ?\", name, id)\n    if err != nil { return err }\n    return tx.Commit()\n}",
      goal:"Begin a transaction with context, execute a parameterized update, roll back on early return, and commit on success.",
      starter:"func renameUser(ctx context.Context, db *sql.DB, id int, name string) error {\n    tx, err := db.BeginTx(ctx, nil)\n    if err != nil { return err }\n    // Defer rollback for early-return paths.\n    // Run a parameterized UPDATE with ExecContext.\n    // Commit only after the update succeeds.\n    return nil\n}",
      solution:"func renameUser(ctx context.Context, db *sql.DB, id int, name string) error {\n    tx, err := db.BeginTx(ctx, nil)\n    if err != nil { return err }\n    defer tx.Rollback()\n    if _, err := tx.ExecContext(ctx, \"UPDATE users SET name = ? WHERE id = ?\", name, id); err != nil { return err }\n    return tx.Commit()\n}",
      checks:[["Begin the transaction with the request context.",/db\.BeginTx\s*\(\s*ctx\s*,\s*nil\s*\)/],["Defer rollback for early returns.",/defer\s+tx\.Rollback\s*\(\s*\)/],["Use ExecContext with a bound query value.",/tx\.ExecContext\s*\(\s*ctx\s*,\s*['"][^'"]*\?[^'"]*['"]/],["Commit after the update succeeds.",/return\s+tx\.Commit\s*\(\s*\)/]],
      question:"Why defer rollback even when the function later commits?", answer:"If the function returns early before commit, the deferred rollback closes the transaction and discards partial changes."
    },
    {
      course:"javascript", slug:"web-worker-messages", title:"Move CPU-heavy work into a Web Worker",
      topics:["Use a worker so CPU-heavy work does not block browser input and rendering.","Exchange serializable messages between the page and worker.","Handle errors and stop workers when their owner is finished."],
      concept:"The browser main thread handles input and rendering. Long calculations there can freeze the page. A worker runs separately and exchanges messages; it cannot directly manipulate the page DOM.",
      example:"// counter-worker.js\nself.addEventListener(\"message\", event => {\n  const total = event.data.values.reduce((sum, value) => sum + value, 0);\n  self.postMessage({ total });\n});\n// main.js\nconst worker = new Worker(new URL(\"./counter-worker.js\", import.meta.url), { type: \"module\" });\nworker.addEventListener(\"message\", event => showTotal(event.data.total));\nworker.postMessage({ values: [4, 8, 12] });",
      goal:"Create a worker that calculates a total and return it to the page through messages.",
      starter:"// counter-worker.js\nself.addEventListener(\"message\", event => {\n  // Calculate event.data.values and post the result.\n});\n// main.js\nconst worker = new Worker(new URL(\"./counter-worker.js\", import.meta.url), { type: \"module\" });\n// Listen for the result and send input values.\n",
      solution:"self.addEventListener(\"message\", event => { const total = event.data.values.reduce((sum, value) => sum + value, 0); self.postMessage({ total }); });\nconst worker = new Worker(new URL(\"./counter-worker.js\", import.meta.url), { type: \"module\" });\nworker.addEventListener(\"message\", event => showTotal(event.data.total));\nworker.postMessage({ values: [4, 8, 12] });",
      checks:[["Listen for messages inside the worker.",/self\.addEventListener\s*\(\s*['"]message['"]/],["Calculate from the message's values.",/event\.data\.values[\s\S]*reduce\s*\(/],["Send a result back with postMessage.",/self\.postMessage\s*\(\s*\{\s*total/],["Create a module worker and send input.",/new\s+Worker\s*\([\s\S]*worker\.postMessage\s*\(/]],
      question:"Why should a worker not update the page DOM directly?", answer:"The worker runs outside the page's main thread; it sends results to the main thread, which updates the interface."
    },
    {
      course:"java", slug:"jdbc-transaction", title:"Use JDBC transactions and prepared statements",
      topics:["Use PreparedStatement placeholders to separate data from SQL instructions.","Group related writes in one connection transaction.","Use try-with-resources to close JDBC resources reliably."],
      concept:"A JDBC transaction protects related changes from partial completion. Prepared statements bind values safely, while try-with-resources closes connections and statements even when an exception is thrown.",
      example:"try (Connection connection = dataSource.getConnection()) {\n    connection.setAutoCommit(false);\n    try (PreparedStatement update = connection.prepareStatement(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\")) {\n        update.setBigDecimal(1, amount); update.setLong(2, accountId);\n        update.executeUpdate(); connection.commit();\n    } catch (SQLException error) { connection.rollback(); throw error; }\n}",
      goal:"Execute a parameterized update in a transaction and roll back if it fails.",
      starter:"try (Connection connection = dataSource.getConnection()) {\n    connection.setAutoCommit(false);\n    try (PreparedStatement update = connection.prepareStatement(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\")) {\n        // Bind amount and accountId, execute, then commit.\n    } catch (SQLException error) {\n        // Roll back and rethrow.\n    }\n}",
      solution:"try (Connection connection = dataSource.getConnection()) {\n    connection.setAutoCommit(false);\n    try (PreparedStatement update = connection.prepareStatement(\"UPDATE accounts SET balance = balance - ? WHERE id = ?\")) {\n        update.setBigDecimal(1, amount); update.setLong(2, accountId); update.executeUpdate(); connection.commit();\n    } catch (SQLException error) { connection.rollback(); throw error; }\n}",
      checks:[["Disable auto-commit for the transaction.",/setAutoCommit\s*\(\s*false\s*\)/],["Prepare a statement containing placeholders.",/prepareStatement\s*\([\s\S]*\?[^'"]*\?[^'"]*['"]/],["Bind values using setter methods.",/setBigDecimal\s*\(\s*1[\s\S]*setLong\s*\(\s*2/],["Commit success and roll back SQL failures.",/connection\.commit\s*\(\s*\)[\s\S]*connection\.rollback\s*\(\s*\)/]],
      question:"Why bind values instead of concatenating them into SQL?", answer:"Binding separates data from SQL syntax, avoids injection risks, and lets the driver handle value encoding."
    },
    {
      course:"php", slug:"secure-file-upload", title:"Validate uploads and choose safe server-side names",
      topics:["Check the upload error before processing a file.","Inspect file content instead of trusting the browser's MIME type or filename.","Generate a storage name and keep uploads outside executable web paths when possible."],
      concept:"An uploaded file is untrusted input. The original filename and client-supplied type can be forged. Validate size and content, generate a safe name, and control where the server stores it.",
      example:"if ($_FILES['document']['error'] !== UPLOAD_ERR_OK) { throw new RuntimeException('Upload failed'); }\n$mime = (new finfo(FILEINFO_MIME_TYPE))->file($_FILES['document']['tmp_name']);\nif (!in_array($mime, ['application/pdf'], true)) { throw new RuntimeException('Only PDF files are accepted'); }\n$safeName = bin2hex(random_bytes(16)) . '.pdf';\nmove_uploaded_file($_FILES['document']['tmp_name'], $privateDirectory . '/' . $safeName);",
      goal:"Reject failed or unexpected uploads and store an accepted document under a generated name.",
      starter:"if ($_FILES['document']['error'] !== UPLOAD_ERR_OK) {\n    throw new RuntimeException('Upload failed');\n}\n// Inspect the temporary file with finfo.\n// Accept only application/pdf.\n// Generate a random .pdf name and move it to private storage.\n",
      solution:"if ($_FILES['document']['error'] !== UPLOAD_ERR_OK) { throw new RuntimeException('Upload failed'); }\n$mime = (new finfo(FILEINFO_MIME_TYPE))->file($_FILES['document']['tmp_name']);\nif (!in_array($mime, ['application/pdf'], true)) { throw new RuntimeException('Only PDF files are accepted'); }\n$safeName = bin2hex(random_bytes(16)) . '.pdf';\nmove_uploaded_file($_FILES['document']['tmp_name'], $privateDirectory . '/' . $safeName);",
      checks:[["Reject a failed upload status.",/\$_FILES\s*\[\s*['"]document['"]\s*\]\s*\[\s*['"]error['"]\s*\]\s*!==\s*UPLOAD_ERR_OK/],["Inspect the temporary file with finfo.",/new\s+finfo\s*\(\s*FILEINFO_MIME_TYPE\s*\)/],["Allow-list the detected content type.",/in_array\s*\(\s*\$mime\s*,\s*\[\s*['"]application\/pdf['"]/],["Generate a random name and move the upload.",/random_bytes\s*\([\s\S]*move_uploaded_file\s*\(/]],
      question:"Why should the server generate the stored filename?", answer:"It avoids trusting path-like or conflicting client filenames and gives the application control over storage names."
    },
    {
      course:"cpp", slug:"ranges-views", title:"Compose C++20 ranges while respecting lifetimes",
      topics:["Use views to express lazy transformations over a range.","Keep the source collection alive while a view refers to it.","Choose a regular loop when a view obscures control flow."],
      concept:"A view describes a transformation without necessarily copying elements. This can make pipelines expressive, but a view depends on its underlying range's lifetime and may recompute work while iterating.",
      example:"#include <ranges>\n#include <vector>\nstd::vector<int> scores{55, 80, 95};\nauto passing = scores | std::views::filter([](int score) { return score >= 60; }) | std::views::transform([](int score) { return score + 5; });\nfor (int score : passing) { std::cout << score << '\\n'; }",
      goal:"Create a lazy view that filters passing scores and adds five points to each result.",
      starter:"#include <ranges>\n#include <vector>\nstd::vector<int> scores{55, 80, 95};\nauto passing = scores\n    // Filter values >= 60, then add 5 to each kept score.\n    ;\nfor (int score : passing) { std::cout << score << '\\n'; }",
      solution:"#include <ranges>\n#include <vector>\nstd::vector<int> scores{55, 80, 95};\nauto passing = scores | std::views::filter([](int score) { return score >= 60; }) | std::views::transform([](int score) { return score + 5; });\nfor (int score : passing) { std::cout << score << '\\n'; }",
      checks:[["Include the ranges library.",/#include\s*<ranges>/],["Filter values with a predicate.",/std::views::filter\s*\(\s*\[\]\s*\(\s*int\s+score\s*\)[\s\S]*score\s*>=\s*60/],["Transform each kept value.",/std::views::transform\s*\(\s*\[\]\s*\(\s*int\s+score\s*\)[\s\S]*score\s*\+\s*5/],["Iterate while scores remains in scope.",/for\s*\(\s*int\s+score\s*:\s*passing\s*\)/]],
      question:"What lifetime must be respected when using a view over a vector?", answer:"The vector must remain alive while the view is used because the view refers to its underlying range."
    },
    {
      course:"csharp", slug:"minimal-api", title:"Build an ASP.NET Core minimal API",
      topics:["Register services through dependency injection.","Map HTTP routes to focused application operations.","Return clear statuses and pass cancellation to asynchronous work."],
      concept:"ASP.NET Core minimal APIs expose HTTP endpoints with concise route mapping. An endpoint should validate input, delegate business rules to a service, and pass request cancellation to work that can stop safely.",
      example:"var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddScoped<ITaskService, TaskService>();\nvar app = builder.Build();\napp.MapGet(\"/tasks/{id:int}\", async (int id, ITaskService tasks, CancellationToken token) => {\n    var task = await tasks.FindAsync(id, token);\n    return task is null ? Results.NotFound() : Results.Ok(task);\n});\napp.Run();",
      goal:"Register a service and create an endpoint that returns 200 or 404 based on a lookup.",
      starter:"var builder = WebApplication.CreateBuilder(args);\n// Register ITaskService with dependency injection.\nvar app = builder.Build();\n// Map GET /tasks/{id:int}; inject id, service, and CancellationToken.\n// Await FindAsync and return NotFound or Ok.\napp.Run();",
      solution:"var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddScoped<ITaskService, TaskService>();\nvar app = builder.Build();\napp.MapGet(\"/tasks/{id:int}\", async (int id, ITaskService tasks, CancellationToken token) => { var task = await tasks.FindAsync(id, token); return task is null ? Results.NotFound() : Results.Ok(task); });\napp.Run();",
      checks:[["Register the service implementation.",/builder\.Services\.AddScoped\s*<\s*ITaskService\s*,\s*TaskService\s*>/],["Map a route with an integer id.",/MapGet\s*\(\s*['"]\/tasks\/\{id:int\}['"]/],["Pass cancellation to the service.",/CancellationToken\s+token[\s\S]*FindAsync\s*\(\s*id\s*,\s*token\s*\)/],["Return NotFound or Ok based on the lookup.",/Results\.NotFound\s*\(\s*\)[\s\S]*Results\.Ok\s*\(/]],
      question:"Why pass a request's cancellation token to an asynchronous service?", answer:"If the client disconnects or request is cancelled, downstream work can stop instead of wasting resources."
    }
  ];

  const files = { typescript:"main.ts", python:"main.py", sql:"practice.sql", rust:"main.rs", go:"main.go", javascript:"main.js", java:"Main.java", php:"main.php", cpp:"main.cpp", csharp:"Program.cs" };

  labs.forEach((lab, labIndex) => {
    const course = CODECADEMY_COURSES[lab.course];
    const unit = course && course.units.find((candidate) => candidate.id.endsWith("-expert"));
    if (!unit) return;
    const id = lab.course + "-mastery-lab-" + lab.slug;
    const tasks = lab.checks.map(([text, pattern], index) => ({
      id: id + "-task-" + (index + 1),
      text,
      hint: lab.solution.split("\n").find((line) => { pattern.lastIndex = 0; return pattern.test(line); }) || lab.solution,
      test: (code) => { pattern.lastIndex = 0; return pattern.test(code); }
    }));
    const goals = lab.topics.map((topic) => "<li>" + escapeHtml(topic) + "</li>").join("");
    const narrative = "<p><strong>Mastery lab:</strong> connect language features to a practical engineering task. Read the example, trace its behavior, then complete the starter in your own way.</p>" +
      '<div class="theorem-box"><div class="theorem-title">Learning goals</div><ul>' + goals + "</ul></div>" +
      "<p><strong>Core idea:</strong> " + escapeHtml(lab.concept) + "</p><p><strong>Worked example</strong></p><pre><code>" +
      escapeHtml(lab.example) + "</code></pre><p><strong>Practice task:</strong> " + escapeHtml(lab.goal) + "</p>" +
      '<section class="lesson-study-card"><h2>Study routine</h2><ol><li>Predict the example before reading the checks.</li><li>Implement one task at a time and run the source checks.</li><li>Change an input or failure condition and explain what should happen.</li><li>Explain the design choice without copying the example.</li></ol></section>' +
      '<details class="lesson-recall"><summary>Teach it back</summary><p>' + escapeHtml(lab.question) + "</p><p>Try to answer from memory, then compare your explanation with the example.</p></details>";
    const lesson = {
      id, title:lab.title, badge:"EXPERT LAB", learningTopics:lab.topics, filename:files[lab.course],
      command:"Guided mastery lab", runnerMode:"guided", sourceCheckOnly:true, behavioralTests:[], capstone:false,
      narrative, starterCode:lab.starter, solutionCode:lab.solution, tasks
    };
    const checkpoint = unit.lessons.find((candidate) => candidate.assessmentOnly);
    unit.lessons.splice(checkpoint ? unit.lessons.indexOf(checkpoint) : unit.lessons.length, 0, lesson);
    if (!checkpoint) return;
    const correct = lab.answer;
    const options = [correct, "It makes every external value trustworthy without validation.", "It removes the need to handle operations that can fail.", "It guarantees the program is faster on every input."];
    const shift = labIndex % options.length;
    const choices = options.slice(shift).concat(options.slice(0, shift));
    checkpoint.assessment.push({
      prompt:'In "' + lab.title + '", which statement is correct?',
      choices,
      answer:choices.indexOf(correct),
      explanation:correct
    });
    const count = unit.lessons.filter((candidate) => !candidate.assessmentOnly).length;
    checkpoint.narrative = checkpoint.narrative.replace(/reviews \d+ lessons in this stage/, "reviews " + count + " lessons in this stage");
  });
})();
