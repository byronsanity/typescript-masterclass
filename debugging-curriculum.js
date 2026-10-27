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
      learningTopics: ["Reproduce the failure before editing code.", "Trace the loop boundary with a concrete input.", "Fix the underlying cause instead of patching the displayed output.", "Keep the normal, boundary, and empty-input checks as regression coverage."],
      narrative: `<p>This program deliberately misses a score. Run it before making changes. Record the failing input and actual output, trace the loop one step at a time, then write a one-sentence root cause. Fix the cause, keep the acceptance cases, and explain why the boundary case matters.</p><section class="lesson-study-card"><h2>Debugging sequence</h2><ol><li>Reproduce the failure exactly.</li><li>Compare expected and actual values.</li><li>Trace the index and condition for each input item.</li><li>Change one rule and rerun all cases.</li><li>Describe the cause and retain the regression checks.</li></ol></section><details class="lesson-recall"><summary>Hint: where to look</summary><p>Compare the loop's stopping condition with the number of elements. Then check whether the cutoff includes a value exactly equal to it.</p></details>`,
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
        { prompt: "What makes a useful regression test?", choices: ["It fails before the fix and passes after it for the reported behavior.", "It only checks that the program starts.", "It duplicates a test without a distinct purpose.", "It depends on a long sleep to guess the result."], answer: 0, explanation: "A regression test preserves evidence that the repaired behavior stays correct." }
      ],
      narrative: `<p><strong>Debugging review.</strong> Answer from memory, then return to the practicum and explain the root cause in your own words. Passing the code checks alone is not mastery; you should be able to reproduce, localize, repair, and prevent the bug.</p>`
    };
    course.units.push({ id: unitId, title: "Professional Practice: Debugging Lab", lessons: [lesson, review] });
  });
})();
