/* A deliberate bug-fix practicum for every language track. */
(() => {
  const practice = {
    typescript: {
      filename: "debugging.ts", command: "Run the debugging acceptance cases",
      starter: `function sumPassing(scores: number[], cutoff: number): number {\n  let total = 0;\n  for (let index = 0; index < scores.length - 1; index += 1) {\n    if (scores[index] >= cutoff) total += scores[index];\n  }\n  return total;\n}`,
      solution: `function sumPassing(scores: number[], cutoff: number): number {\n  let total = 0;\n  for (const score of scores) {\n    if (score >= cutoff) total += score;\n  }\n  return total;\n}`,
      checks: [["Keep the repair in the sumPassing function.", /function\s+sumPassing\s*\(/], ["Visit every score, including the last item.", /for\s*\(const\s+score\s+of\s+scores\)/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return the accumulated total.", /return\s+total\s*;/]],
      cases: [{ prefix: "", harness: `console.log(sumPassing([55, 80, 95], 60));`, expectedOutput: "175" }, { prefix: "", harness: `console.log(sumPassing([60], 60));`, expectedOutput: "60" }, { prefix: "", harness: `console.log(sumPassing([], 60));`, expectedOutput: "0" }]
    },
    python: {
      filename: "debugging.py", command: "Run the debugging acceptance cases",
      starter: `def sum_passing(scores: list[int], cutoff: int) -> int:\n    total = 0\n    for index in range(len(scores) - 1):\n        if scores[index] >= cutoff:\n            total += scores[index]\n    return total\n`,
      solution: `def sum_passing(scores: list[int], cutoff: int) -> int:\n    return sum(score for score in scores if score >= cutoff)\n`,
      checks: [["Keep the repair in sum_passing.", /def\s+sum_passing\s*\(/], ["Visit each score without truncating the collection.", /for\s+score\s+in\s+scores/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return the total of matching scores.", /return\s+sum\s*\(/]],
      cases: [{ prefix: "", harness: `print(sum_passing([55, 80, 95], 60))`, expectedOutput: "175" }, { prefix: "", harness: `print(sum_passing([60], 60))`, expectedOutput: "60" }, { prefix: "", harness: `print(sum_passing([], 60))`, expectedOutput: "0" }]
    },
    sql: {
      filename: "debugging.sql", command: "Run the SQL boundary and empty-set cases",
      starter: `SELECT COALESCE(SUM(score), 0) AS total\nFROM scores\nWHERE score > 60;`,
      solution: `SELECT COALESCE(SUM(score), 0) AS total\nFROM scores\nWHERE score >= 60;`,
      checks: [["Aggregate the scores into one result.", /SUM\s*\(\s*score\s*\)/i], ["Use COALESCE so an empty input returns zero.", /COALESCE\s*\(\s*SUM\s*\(\s*score\s*\)\s*,\s*0\s*\)/i], ["Include scores exactly at the cutoff.", /score\s*>=\s*60/i], ["Name the output column total.", /AS\s+total\b/i]],
      cases: [
        { prefix: "CREATE TABLE scores (score INTEGER NOT NULL); INSERT INTO scores VALUES (55), (80), (95);", expectedIncludes: ['"total": 175'] },
        { prefix: "CREATE TABLE scores (score INTEGER NOT NULL); INSERT INTO scores VALUES (60);", expectedIncludes: ['"total": 60'] },
        { prefix: "CREATE TABLE scores (score INTEGER NOT NULL);", expectedIncludes: ['"total": 0'] }
      ]
    },
    rust: {
      filename: "debugging.rs", command: "Run the Rust debugging acceptance cases",
      starter: `fn sum_passing(scores: &[i32], cutoff: i32) -> i32 {\n    let mut total = 0;\n    for index in 0..scores.len().saturating_sub(1) {\n        if scores[index] >= cutoff { total += scores[index]; }\n    }\n    total\n}`,
      solution: `fn sum_passing(scores: &[i32], cutoff: i32) -> i32 {\n    scores.iter().copied().filter(|score| *score >= cutoff).sum()\n}`,
      checks: [["Keep the repair in sum_passing.", /fn\s+sum_passing\s*\(/], ["Iterate over the complete score slice.", /scores\.iter\s*\(\)/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return a sum of matching scores.", /\.sum\s*\(\s*\)/]],
      cases: [
        { prefix: `fn main() { println!("{}", sum_passing(&[55, 80, 95], 60)); }`, expectedOutput: "175" },
        { prefix: `fn main() { println!("{}", sum_passing(&[60], 60)); }`, expectedOutput: "60" },
        { prefix: `fn main() { println!("{}", sum_passing(&[], 60)); }`, expectedOutput: "0" }
      ]
    },
    go: {
      filename: "debugging.go", command: "Run the Go debugging acceptance cases",
      starter: `func sumPassing(scores []int, cutoff int) int {\n    total := 0\n    for index := 0; index < len(scores)-1; index++ {\n        if scores[index] >= cutoff { total += scores[index] }\n    }\n    return total\n}`,
      solution: `func sumPassing(scores []int, cutoff int) int {\n    total := 0\n    for _, score := range scores {\n        if score >= cutoff { total += score }\n    }\n    return total\n}`,
      checks: [["Keep the repair in sumPassing.", /func\s+sumPassing\s*\(/], ["Visit every score with a range loop.", /for\s+_,\s*score\s*:=\s*range\s+scores/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return the accumulated total.", /return\s+total/]],
      cases: [
        { prefix: `package main\nimport "fmt"\nfunc main() { fmt.Println(sumPassing([]int{55, 80, 95}, 60)) }`, expectedOutput: "175" },
        { prefix: `package main\nimport "fmt"\nfunc main() { fmt.Println(sumPassing([]int{60}, 60)) }`, expectedOutput: "60" },
        { prefix: `package main\nimport "fmt"\nfunc main() { fmt.Println(sumPassing([]int{}, 60)) }`, expectedOutput: "0" }
      ]
    },
    javascript: {
      filename: "debugging.js", command: "Run the JavaScript debugging acceptance cases",
      starter: `function sumPassing(scores, cutoff) {\n  let total = 0;\n  for (let index = 0; index < scores.length - 1; index += 1) {\n    if (scores[index] >= cutoff) total += scores[index];\n  }\n  return total;\n}`,
      solution: `function sumPassing(scores, cutoff) {\n  let total = 0;\n  for (const score of scores) {\n    if (score >= cutoff) total += score;\n  }\n  return total;\n}`,
      checks: [["Keep the repair in sumPassing.", /function\s+sumPassing\s*\(/], ["Visit every score with an iteration over the array.", /for\s*\(const\s+score\s+of\s+scores\)/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return the accumulated total.", /return\s+total\s*;/]],
      cases: [{ harness: `console.log(sumPassing([55, 80, 95], 60));`, expectedOutput: "175" }, { harness: `console.log(sumPassing([60], 60));`, expectedOutput: "60" }, { harness: `console.log(sumPassing([], 60));`, expectedOutput: "0" }]
    },
    java: {
      filename: "Debugging.java", command: "Run the Java debugging acceptance cases",
      starter: `final class DebugExercise {\n    static int sumPassing(int[] scores, int cutoff) {\n        int total = 0;\n        for (int index = 0; index < scores.length - 1; index++) {\n            if (scores[index] >= cutoff) total += scores[index];\n        }\n        return total;\n    }\n}`,
      solution: `final class DebugExercise {\n    static int sumPassing(int[] scores, int cutoff) {\n        int total = 0;\n        for (int score : scores) if (score >= cutoff) total += score;\n        return total;\n    }\n}`,
      checks: [["Keep the repair in DebugExercise.sumPassing.", /sumPassing\s*\(\s*int\[\]\s+scores/], ["Visit every score with an enhanced for loop.", /for\s*\(int\s+score\s*:\s*scores\)/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return the accumulated total.", /return\s+total\s*;/]],
      cases: [
        { harness: `public class Main { public static void main(String[] args) { System.out.println(DebugExercise.sumPassing(new int[]{55,80,95}, 60)); } }`, expectedOutput: "175" },
        { harness: `public class Main { public static void main(String[] args) { System.out.println(DebugExercise.sumPassing(new int[]{60}, 60)); } }`, expectedOutput: "60" },
        { harness: `public class Main { public static void main(String[] args) { System.out.println(DebugExercise.sumPassing(new int[]{}, 60)); } }`, expectedOutput: "0" }
      ]
    },
    php: {
      filename: "debugging.php", command: "Run the PHP debugging acceptance cases",
      starter: `<?php\nfunction sumPassing(array $scores, int $cutoff): int {\n    $total = 0;\n    for ($index = 0; $index < count($scores) - 1; $index++) {\n        if ($scores[$index] >= $cutoff) $total += $scores[$index];\n    }\n    return $total;\n}\n`,
      solution: `<?php\nfunction sumPassing(array $scores, int $cutoff): int {\n    $total = 0;\n    foreach ($scores as $score) if ($score >= $cutoff) $total += $score;\n    return $total;\n}\n`,
      checks: [["Keep the repair in sumPassing.", /function\s+sumPassing\s*\(/], ["Visit every score with foreach.", /foreach\s*\(\s*\$scores\s+as\s+\$score\s*\)/], ["Apply the inclusive cutoff rule.", /\$score\s*>=\s*\$cutoff/], ["Return the accumulated total.", /return\s+\$total\s*;/]],
      cases: [
        { harness: `echo sumPassing([55, 80, 95], 60);`, expectedOutput: "175" },
        { harness: `echo sumPassing([60], 60);`, expectedOutput: "60" },
        { harness: `echo sumPassing([], 60);`, expectedOutput: "0" }
      ]
    },
    cpp: {
      filename: "debugging.cpp", command: "Run the C++ debugging acceptance cases",
      starter: `int sum_passing(const std::vector<int>& scores, int cutoff) {\n    int total = 0;\n    for (std::size_t index = 0; index + 1 < scores.size(); ++index) {\n        if (scores[index] >= cutoff) total += scores[index];\n    }\n    return total;\n}`,
      solution: `int sum_passing(const std::vector<int>& scores, int cutoff) {\n    int total = 0;\n    for (int score : scores) if (score >= cutoff) total += score;\n    return total;\n}`,
      checks: [["Keep the repair in sum_passing.", /sum_passing\s*\(\s*const\s+std::vector<int>&\s+scores/], ["Visit every score with a range-based loop.", /for\s*\(int\s+score\s*:\s*scores\)/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return the accumulated total.", /return\s+total\s*;/]],
      cases: [
        { prefix: `#include <iostream>\n#include <vector>\nint sum_passing(const std::vector<int>&, int);`, harness: `int main() { std::cout << sum_passing({55, 80, 95}, 60); }`, expectedOutput: "175" },
        { prefix: `#include <iostream>\n#include <vector>\nint sum_passing(const std::vector<int>&, int);`, harness: `int main() { std::cout << sum_passing({60}, 60); }`, expectedOutput: "60" },
        { prefix: `#include <iostream>\n#include <vector>\nint sum_passing(const std::vector<int>&, int);`, harness: `int main() { std::cout << sum_passing({}, 60); }`, expectedOutput: "0" }
      ]
    },
    csharp: {
      filename: "Debugging.cs", command: "Run the C# debugging acceptance cases",
      starter: `public static class DebugExercise {\n    public static int SumPassing(IEnumerable<int> scores, int cutoff) {\n        var values = scores.ToArray();\n        int total = 0;\n        for (int index = 0; index < values.Length - 1; index++) {\n            if (values[index] >= cutoff) total += values[index];\n        }\n        return total;\n    }\n}`,
      solution: `public static class DebugExercise {\n    public static int SumPassing(IEnumerable<int> scores, int cutoff) {\n        int total = 0;\n        foreach (int score in scores) if (score >= cutoff) total += score;\n        return total;\n    }\n}`,
      checks: [["Keep the repair in DebugExercise.SumPassing.", /SumPassing\s*\(\s*IEnumerable<int>\s+scores/], ["Visit every score with foreach.", /foreach\s*\(int\s+score\s+in\s+scores\)/], ["Apply the inclusive cutoff rule.", /score\s*>=\s*cutoff/], ["Return the accumulated total.", /return\s+total\s*;/]],
      cases: [
        { harness: `public static class Program { public static void Main() => Console.WriteLine(DebugExercise.SumPassing(new[] { 55, 80, 95 }, 60)); }`, expectedOutput: "175" },
        { harness: `public static class Program { public static void Main() => Console.WriteLine(DebugExercise.SumPassing(new[] { 60 }, 60)); }`, expectedOutput: "60" },
        { harness: `public static class Program { public static void Main() => Console.WriteLine(DebugExercise.SumPassing(Array.Empty<int>(), 60)); }`, expectedOutput: "0" }
      ]
    }
  };

  const labels = {
    typescript: "TypeScript", python: "Python", sql: "SQL", rust: "Rust", go: "Go",
    javascript: "JavaScript", java: "Java", php: "PHP", cpp: "C++", csharp: "C#"
  };
  const debuggingGuide = `
<section class="lesson-study-card"><h2>A repeatable diagnostic loop</h2><ol><li><strong>Freeze the evidence.</strong> Save the exact input, expected result, actual result, runtime/version, and command that reproduces the failure. Do not edit yet.</li><li><strong>Make one hypothesis.</strong> Point to a specific line or invariant and predict an observation that would prove the hypothesis wrong.</li><li><strong>Narrow the search.</strong> Reduce the input, state range, or commit range while keeping the failure. Change one variable per experiment.</li><li><strong>Trace state.</strong> Record relevant values before and after each branch, mutation, callback, and await.</li><li><strong>Write the regression first.</strong> The smallest test should fail on the old behavior, pass after the repair, and remain in the suite.</li></ol><p>A useful note has four fields: <code>observation</code>, <code>hypothesis</code>, <code>experiment</code>, and <code>result</code>. If an experiment does not separate competing explanations, choose a smaller or more discriminating one.</p></section>
<section class="lesson-study-card"><h2>Drill 1: read a stack trace from callers to failure</h2><p>Stack traces commonly print the throw site first, followed by callers. To reconstruct the call path bottom-to-top, start with the lowest relevant application frame (the last frame printed) and move upward. Then inspect the first application frame after the error header: it is often the immediate failing operation.</p><pre><code>TypeError: Cannot read properties of null
  at formatName (src/format.js:8:12)
  at renderUser (src/view.js:21:10)
  at handleRequest (src/server.js:44:3)</code></pre><p><strong>Active check:</strong> identify the lowest application frame, the first failing operation, and the value to inspect before changing code.</p><details class="lesson-recall"><summary>Reveal the caller path and failure site</summary><p>Trace: <code>handleRequest</code> calls <code>renderUser</code>; <code>renderUser</code> calls <code>formatName</code>; line 8 dereferences a null value. Inspect the value at that boundary and the caller's assumptions. Async runtimes may omit, label, or separate frames across await/callback boundaries, so confirm the path with logs or a debugger instead of assuming every frame is present.</p></details></section>
<section class="lesson-study-card"><h2>Drill 2: isolate a binary-search defect</h2><p>This JavaScript example has a progress bug. It searches a sorted array using an inclusive interval, but its lower bound can stop moving.</p><pre><code>function locate(values, target) {
  let low = 0;
  let high = values.length - 1;
  while (low &lt; high) {
    const middle = Math.floor((low + high) / 2);
    if (values[middle] &lt; target) low = middle;
    else high = middle;
  }
  return values[low] === target ? low : -1;
}</code></pre><details class="lesson-recall"><summary>Reveal the state trace and diagnosis</summary><p>State trace for <code>values = [1, 3, 5]</code>, <code>target = 5</code>: <code>(low, high) = (0, 2)</code>; <code>middle = 1</code>; value 3 is below 5, so code sets <code>low = 1</code>. The next midpoint is still 1, so the interval never shrinks. State the invariant before repairing: every candidate index remains inside the interval, and every iteration strictly reduces its size. For this inclusive lower-bound search, advance with <code>low = middle + 1</code> when the middle value is too small. Also test empty, one-element, first, last, and absent targets.</p></details><p>For an unknown failing input, bisect its sorted index range and retain the half that still contains a counterexample. For a regression introduced by a change, use <code>git bisect start</code>, mark a known-bad revision with <code>git bisect bad</code>, mark a known-good revision with <code>git bisect good &lt;revision&gt;</code>, and test each selected revision. A deterministic command can be automated with <code>git bisect run &lt;test-command&gt;</code>. This assumes results change monotonically between good and bad revisions; flaky tests, environment changes, and multiple independent regressions invalidate that assumption. Finish with <code>git bisect reset</code>.</p></section>
<section class="lesson-study-card"><h2>Drill 3: off-by-one and mutation during iteration</h2><details class="lesson-recall"><summary>Reveal the index trace and root cause</summary><p>The editor's starter deliberately stops before the final score. Trace the loop index for an array of length three: the condition <code>index &lt; length - 1</code> admits 0 and 1 but never 2. An empty array and a one-element array make the defect obvious; the inclusive cutoff test separately checks <code>&gt;=</code> versus <code>&gt;</code>.</p></details><p>Mutation can also shift the next item into an index that the loop has already passed. In JavaScript, this code skips the second even value:</p><pre><code>const values = [2, 4, 5];
for (let index = 0; index &lt; values.length; index += 1) {
  if (values[index] % 2 === 0) values.splice(index, 1);
}
console.log(values); // Predict the final array before tracing</code></pre><details class="lesson-recall"><summary>Reveal the mutation trace and repair choices</summary><p>At index 0, removing 2 shifts 4 from index 1 to index 0. The loop increments to 1 and sees 5. Prefer a new filtered collection when removal is the goal, or iterate backward when in-place deletion is required. Before either repair, decide whether object identity, order, and in-place mutation are part of the caller's contract.</p></details></section>
<section class="lesson-study-card"><h2>Drill 4: async interleaving and lost updates</h2><p>JavaScript does not need multiple CPU threads for a race: asynchronous tasks can interleave around an <code>await</code>.</p><pre><code>let balance = 100;
async function debit() {
  const before = balance;
  await Promise.resolve();
  balance = before - 80;
}
async function run() {
  await Promise.all([debit(), debit()]);
  console.log(balance);
}
run(); // Predict the output before tracing</code></pre><details class="lesson-recall"><summary>Reveal the interleaving trace and root cause</summary><p>Trace: call 1 reads 100 and suspends; call 2 reads 100 and suspends; call 1 resumes and writes 20; call 2 resumes and writes 20. The second write overwrites the first because both used a stale snapshot. A fix must protect the read-check-write invariant (for example, a transaction/atomic conditional update or an appropriate lock), not just add more awaits. In UI requests, attach a request/version identity and ignore stale responses. Test interleavings with controlled promises or barriers rather than timing sleeps.</p></details></section>
<section class="lesson-study-card"><h2>Drill 5: silent coercion and null assumptions</h2><p>JavaScript's dynamic operators can preserve a wrong type without throwing:</p><pre><code>function total(rows) {
  return rows.reduce((sum, row) =&gt; sum + (row.amount || 0), 0);
}
console.log(total([{ amount: "5" }, { amount: 3 }])); // Predict the result before tracing</code></pre><p>A separate JavaScript null-dereference repro; predict the result before opening the diagnosis.</p><pre><code>function displayName(user) {
  return user.profile.name.trim();
}
console.log(displayName({ profile: null }));</code></pre><details class="lesson-recall"><summary>Reveal the coercion result and null diagnosis</summary><p>The first addition changes the accumulator from a number to a string; the next addition concatenates. Also, <code>row.amount || 0</code> treats valid zero and other falsy values as missing. Validate the input type and use a deliberate default rule. A separate null dereference is visible here: <code>user.profile.name</code> fails when <code>profile</code> is null. Add a guard at the boundary when null is valid; use optional chaining only if “missing” is acceptable, not as a substitute for required-data validation. These are JavaScript semantics; translate the diagnostic question, not the operator behavior, to another track.</p></details></section>
<section class="lesson-study-card"><h2>Drill 6: make a minimal reproducible example and regression</h2><ol><li>Copy the exact failing input and expected/actual output.</li><li>Remove unrelated code and dependencies one at a time, rerunning after each reduction; stop as soon as another removal makes the failure disappear.</li><li>Replace network, clock, randomness, and external services with controlled inputs where possible. Never paste production secrets or personal data into a report.</li><li>Write the smallest assertion that fails before the repair. Keep it as a regression test, apply one root-cause fix, then run that test and neighboring boundary cases.</li></ol><p>Do not “fix” an MRE by changing expected output to match the bug. The test must encode the intended contract. Record the final root cause in one sentence that names the violated invariant, such as “the loop excluded the last valid index because the inclusive upper bound was reduced twice.”</p></section>
`;
  Object.entries(practice).forEach(([courseId, lessonData]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return;
    const unitId = `${courseId}-debugging-practice`;
    if (course.units.some((unit) => unit.id === unitId)) return;
    const tasks = lessonData.checks.map(([text, pattern], index) => ({
      id: `${unitId}-source-${index + 1}`,
      phase: index < 2 ? "Reproduce and inspect" : "Fix and prevent recurrence",
      text,
      hint: pattern.source.replace(/\\s\*/g, " ").replace(/\\s\+/g, " "),
      test: (code) => pattern.test(code)
    }));
    lessonData.cases.forEach((test, index) => tasks.push({
      id: `${unitId}-behavior-${index + 1}`,
      phase: "Fix and prevent recurrence",
      text: `Regression case: ${["the missed final score", "the inclusive boundary", "empty input"][index]}.`,
      hint: "Run the failing case, trace the loop bounds and condition, fix the cause, then keep this check as a regression test.",
      test: (_code, _stdout, _logs, result) => Boolean(result?.behaviorResults?.[index]?.passed)
    }));
    const lesson = {
      id: `${unitId}-lab`,
      title: `${labels[courseId]} debugging practicum: find and fix an off-by-one bug`,
      badge: "DEBUGGING LAB",
      filename: lessonData.filename,
      command: lessonData.command,
      runnerMode: "native",
      sourceCheckOnly: false,
      behavioralTests: lessonData.cases,
      learningTopics: ["Reproduce and record a failure before editing code.", "Read stack traces from caller frames toward the failure site.", "Use binary search over input state or revisions and state the required invariant.", "Trace off-by-one and mutation bugs one state change at a time.", "Explain how async interleaving can lose an update without multiple CPU threads.", "Detect silent coercion and validate nullable input at a clear boundary.", "Reduce a failure to an MRE and preserve it with a regression test before fixing."],
      narrative: `<p>This native-runner lab deliberately misses a score. First record the input, expected output, and actual output without editing. Trace the loop's state, write a one-sentence root cause, repair it, then rerun ordinary, boundary, and empty-input cases. The additional JavaScript snippets below are walkthrough examples of specific runtime behaviors; the editor exercise and its acceptance checks use the selected track's language.</p>${debuggingGuide}<details class="lesson-recall"><summary>Hint for the editor exercise</summary><p>Compare the loop's stopping condition with the number of elements. Then check whether the cutoff includes a value exactly equal to it.</p></details>`,
      starterCode: lessonData.starter,
      solutionCode: lessonData.solution,
      tasks
    };
    const review = {
      id: `${unitId}-review`,
      title: "Debugging practice review",
      badge: "REVIEW",
      assessmentOnly: true,
      tasks: [],
      learningTopics: [],
      assessment: [
        { prompt: "What should you do before changing code to fix a bug?", choices: ["Reproduce it and record the input and observed result.", "Rewrite the function from memory.", "Delete the failing example.", "Change several lines at once."], answer: 0, explanation: "A reliable reproduction gives you evidence and a way to check whether the fix worked." },
        { prompt: "Why run a boundary test after fixing a loop?", choices: ["It checks the edge where indexing and inclusion rules often fail.", "It proves the whole program has no defects.", "It replaces tests for ordinary values.", "It makes the loop run faster."], answer: 0, explanation: "Boundary cases expose off-by-one and inclusive-versus-exclusive mistakes." },
        { prompt: "What makes a useful regression test?", choices: ["It fails before the fix and passes after it for the reported behavior.", "It only checks that the program starts.", "It duplicates a test without a distinct purpose.", "It depends on a long sleep to guess the result."], answer: 0, explanation: "A regression test preserves evidence that the repaired behavior stays correct." },
        { prompt: "In a typical printed stack trace, why inspect both the lowest relevant caller frame and the topmost failing frame?", choices: ["The lower frame helps reconstruct the call path; the topmost application frame often identifies the immediate failing operation.", "The lowest frame is always the exact bug and the top frame is irrelevant.", "Stack traces always include every async frame in execution order.", "Frame order proves which source line changed most recently."], answer: 0, explanation: "Use caller frames to understand how the failure was reached, then inspect the throw site and its values. Async boundaries can omit or rearrange context." },
        { prompt: "What assumption must hold for git bisect to identify a single regression reliably?", choices: ["The tested behavior changes consistently between known-good and known-bad revisions, and the test is repeatable.", "Every commit changes exactly one line.", "The repository has no branches.", "The test must pass on all historical revisions."], answer: 0, explanation: "Bisect narrows a good-to-bad range. Flaky outcomes or multiple transitions break the useful monotonic assumption." },
        { prompt: "Why can two JavaScript async functions overwrite each other's updates even on one event-loop thread?", choices: ["Both can read the same old value, suspend, then write results derived from that stale snapshot.", "Await starts a second operating-system thread for every function.", "Promise.all guarantees the writes are atomic.", "JavaScript objects cannot be shared between async functions."], answer: 0, explanation: "Interleaving at suspension points can violate a read-check-write invariant; protect the operation as a unit." },
        { prompt: "What should happen before changing the code while making an MRE?", choices: ["Reduce the example while preserving the failure, then encode the intended behavior in a failing regression check.", "Remove the failing assertion until the example runs.", "Change the expected output to the observed output.", "Replace the input with realistic production records."], answer: 0, explanation: "A small reproducible failure separates evidence from the repair and becomes a durable regression test." }
      ],
      narrative: `<p><strong>Debugging review.</strong> Answer from memory, then return to the practicum and explain the root cause in your own words. Passing the code checks alone is not mastery; you should be able to reproduce, localize, repair, and prevent the bug. For each drill, name the observation to collect before choosing a fix and the regression case that would keep the failure from returning.</p>`
    };
    course.units.push({ id: unitId, title: "Professional Practice: Debugging Lab", lessons: [lesson, review] });
  });
})();
