/* Executable data-structure and algorithm practice for every language track. */
(() => {
  const practice = {
    javascript: {
      filename: "algorithm.js", command: "Run the algorithm cases",
      starter: `function firstDuplicate(values) {\n  // This correct baseline checks every earlier value: O(n^2) time.\n  for (let right = 0; right < values.length; right += 1) {\n    for (let left = 0; left < right; left += 1) {\n      if (values[left] === values[right]) return values[right];\n    }\n  }\n  return -1;\n}`,
      solution: `function firstDuplicate(values) {\n  const seen = new Set();\n  for (const value of values) {\n    if (seen.has(value)) return value;\n    seen.add(value);\n  }\n  return -1;\n}`,
      harness: (values) => `console.log(firstDuplicate(${JSON.stringify(values)}));`,
      checks: [
        ["Use a Set to remember values already visited.", /new\s+Set\s*\(/],
        ["Visit the values in their original order with one pass.", /for\s*\(const\s+value\s+of\s+values\)/],
        ["Return the value immediately when it is already in the Set.", /seen\.has\s*\(\s*value\s*\)[\s\S]*?return\s+value/],
        ["Add each new value to the Set and return -1 when none repeats.", /seen\.add\s*\(\s*value\s*\)[\s\S]*return\s+-1/],
        ["Keep firstDuplicate as the function callers use.", /function\s+firstDuplicate\s*\(\s*values\s*\)/]
      ]
    },
    typescript: {
      filename: "algorithm.ts", command: "Run the algorithm cases",
      starter: `function firstDuplicate(values: number[]): number {\n  // This correct baseline checks every earlier value: O(n^2) time.\n  for (let right = 0; right < values.length; right += 1) {\n    for (let left = 0; left < right; left += 1) {\n      if (values[left] === values[right]) return values[right];\n    }\n  }\n  return -1;\n}`,
      solution: `function firstDuplicate(values: number[]): number {\n  const seen = new Set<number>();\n  for (const value of values) {\n    if (seen.has(value)) return value;\n    seen.add(value);\n  }\n  return -1;\n}`,
      harness: (values) => `console.log(firstDuplicate(${JSON.stringify(values)}));`,
      checks: [
        ["Use a typed Set to remember values already visited.", /new\s+Set\s*<\s*number\s*>\s*\(/],
        ["Visit the values in their original order with one pass.", /for\s*\(const\s+value\s+of\s+values\)/],
        ["Return the value immediately when it is already in the Set.", /seen\.has\s*\(\s*value\s*\)[\s\S]*?return\s+value/],
        ["Add each new value to the Set and return -1 when none repeats.", /seen\.add\s*\(\s*value\s*\)[\s\S]*return\s+-1/],
        ["Keep the typed firstDuplicate function contract.", /function\s+firstDuplicate\s*\(\s*values\s*:\s*number\[\]\s*\)\s*:\s*number/]
      ]
    },
    python: {
      filename: "algorithm.py", command: "Run the algorithm cases",
      starter: `def first_duplicate(values: list[int]) -> int:\n    # This correct baseline checks every earlier value: O(n^2) time.\n    for right in range(len(values)):\n        for left in range(right):\n            if values[left] == values[right]:\n                return values[right]\n    return -1`,
      solution: `def first_duplicate(values: list[int]) -> int:\n    seen: set[int] = set()\n    for value in values:\n        if value in seen:\n            return value\n        seen.add(value)\n    return -1`,
      harness: (values) => `print(first_duplicate([${values.join(", ")}]))`,
      checks: [
        ["Use a set to remember values already visited.", /seen\s*:\s*set\[int\]\s*=\s*set\s*\(\s*\)/],
        ["Visit the values in their original order with one pass.", /for\s+value\s+in\s+values\s*:/],
        ["Return the value immediately when it is already in the set.", /if\s+value\s+in\s+seen\s*:[\s\S]*?return\s+value/],
        ["Add each new value to the set and return -1 when none repeats.", /seen\.add\s*\(\s*value\s*\)[\s\S]*return\s+-1/],
        ["Keep first_duplicate as the function callers use.", /def\s+first_duplicate\s*\(\s*values\s*:\s*list\[int\]\s*\)\s*->\s*int/]
      ]
    },
    rust: {
      filename: "algorithm.rs", command: "Run the algorithm cases",
      starter: `fn first_duplicate(values: &[i32]) -> i32 {\n    // This correct baseline checks every earlier value: O(n^2) time.\n    for right in 0..values.len() {\n        for left in 0..right {\n            if values[left] == values[right] { return values[right]; }\n        }\n    }\n    -1\n}`,
      solution: `use std::collections::HashSet;\n\nfn first_duplicate(values: &[i32]) -> i32 {\n    let mut seen = HashSet::new();\n    for &value in values {\n        if !seen.insert(value) { return value; }\n    }\n    -1\n}`,
      harness: (values) => `fn main() { println!("{}", first_duplicate(&[${values.join(", ")}])) }`,
      checks: [
        ["Use HashSet to remember values already visited.", /HashSet\s*::\s*new\s*\(\s*\)/],
        ["Visit the values in their original order with one pass.", /for\s+&value\s+in\s+values/],
        ["Return the value when insertion reports it was already present.", /!seen\.insert\s*\(\s*value\s*\)[\s\S]*?return\s+value/],
        ["Finish with -1 when the full slice has no duplicate.", /-1\s*\n\s*\}/],
        ["Keep first_duplicate accepting a borrowed slice.", /fn\s+first_duplicate\s*\(\s*values\s*:\s*&\[i32\]\s*\)\s*->\s*i32/]
      ]
    },
    go: {
      filename: "algorithm.go", command: "Run the algorithm cases",
      starter: `package main\n\nimport "fmt"\n\nfunc firstDuplicate(values []int) int {\n\t// This correct baseline checks every earlier value: O(n^2) time.\n\tfor right := 0; right < len(values); right++ {\n\t\tfor left := 0; left < right; left++ {\n\t\t\tif values[left] == values[right] { return values[right] }\n\t\t}\n\t}\n\treturn -1\n}`,
      solution: `package main\n\nimport "fmt"\n\nfunc firstDuplicate(values []int) int {\n\tseen := make(map[int]struct{})\n\tfor _, value := range values {\n\t\tif _, exists := seen[value]; exists { return value }\n\t\tseen[value] = struct{}{}\n\t}\n\treturn -1\n}`,
      harness: (values) => `func main() { fmt.Print(firstDuplicate([]int{${values.join(", ")} })) }`,
      checks: [
        ["Use a map as a set of values already visited.", /make\s*\(\s*map\[int\]struct\s*\{\s*\}\s*\)/],
        ["Visit the values in their original order with one pass.", /for\s+_,\s*value\s*:=\s*range\s+values/],
        ["Return the value when the map says it already exists.", /if\s+_,\s*exists\s*:=\s*seen\[value\]\s*;\s*exists\s*\{\s*return\s+value/],
        ["Add each new value to the map and return -1 when none repeats.", /seen\[value\]\s*=\s*struct\s*\{\s*\}\s*\{\s*\}[\s\S]*return\s+-1/],
        ["Keep firstDuplicate as the function callers use.", /func\s+firstDuplicate\s*\(\s*values\s+\[\]int\s*\)\s+int/]
      ]
    },
    java: {
      filename: "Algorithm.java", command: "Run the algorithm cases",
      starter: `final class AlgorithmExercise {\n    static int firstDuplicate(int[] values) {\n        // This correct baseline checks every earlier value: O(n^2) time.\n        for (int right = 0; right < values.length; right++) {\n            for (int left = 0; left < right; left++) {\n                if (values[left] == values[right]) return values[right];\n            }\n        }\n        return -1;\n    }\n}`,
      solution: `import java.util.HashSet;\nimport java.util.Set;\n\nfinal class AlgorithmExercise {\n    static int firstDuplicate(int[] values) {\n        Set<Integer> seen = new HashSet<>();\n        for (int value : values) {\n            if (!seen.add(value)) return value;\n        }\n        return -1;\n    }\n}`,
      harness: (values) => `public class Main { public static void main(String[] args) { System.out.print(AlgorithmExercise.firstDuplicate(new int[]{${values.join(", ")}})); } }`,
      checks: [
        ["Use a HashSet to remember values already visited.", /new\s+HashSet\s*<\s*>\s*\(/],
        ["Visit the values in their original order with an enhanced for loop.", /for\s*\(int\s+value\s*:\s*values\)/],
        ["Return the value when Set.add reports it was already present.", /if\s*\(\s*!seen\.add\s*\(\s*value\s*\)\s*\)\s*return\s+value/],
        ["Return -1 after the full array contains no duplicate.", /return\s+-1\s*;/],
        ["Keep firstDuplicate as the function callers use.", /static\s+int\s+firstDuplicate\s*\(\s*int\[\]\s+values\s*\)/]
      ]
    },
    php: {
      filename: "algorithm.php", command: "Run the algorithm cases",
      starter: `<?php\nfunction firstDuplicate(array $values): int {\n    // This correct baseline checks every earlier value: O(n^2) time.\n    for ($right = 0; $right < count($values); $right++) {\n        for ($left = 0; $left < $right; $left++) {\n            if ($values[$left] === $values[$right]) return $values[$right];\n        }\n    }\n    return -1;\n}`,
      solution: `<?php\nfunction firstDuplicate(array $values): int {\n    $seen = [];\n    foreach ($values as $value) {\n        if (isset($seen[$value])) return $value;\n        $seen[$value] = true;\n    }\n    return -1;\n}`,
      harness: (values) => `echo firstDuplicate([${values.join(", ")}]);`,
      checks: [
        ["Use an associative array as a set of values already visited.", /\$seen\s*=\s*\[\s*\]/],
        ["Visit the values in their original order with foreach.", /foreach\s*\(\s*\$values\s+as\s+\$value\s*\)/],
        ["Return the value immediately when its key already exists.", /isset\s*\(\s*\$seen\s*\[\s*\$value\s*\]\s*\)[\s\S]*?return\s+\$value/],
        ["Record new values and return -1 when none repeats.", /\$seen\s*\[\s*\$value\s*\]\s*=\s*true[\s\S]*return\s+-1/],
        ["Keep the typed firstDuplicate function contract.", /function\s+firstDuplicate\s*\(\s*array\s+\$values\s*\)\s*:\s*int/]
      ]
    },
    cpp: {
      filename: "algorithm.cpp", command: "Run the algorithm cases",
      starter: `#include <vector>\n\nint firstDuplicate(const std::vector<int>& values) {\n    // This correct baseline checks every earlier value: O(n^2) time.\n    for (std::size_t right = 0; right < values.size(); ++right) {\n        for (std::size_t left = 0; left < right; ++left) {\n            if (values[left] == values[right]) return values[right];\n        }\n    }\n    return -1;\n}`,
      solution: `#include <unordered_set>\n#include <vector>\n\nint firstDuplicate(const std::vector<int>& values) {\n    std::unordered_set<int> seen;\n    for (int value : values) {\n        if (!seen.insert(value).second) return value;\n    }\n    return -1;\n}`,
      harness: (values) => `int main() { std::vector<int> values{${values.join(", ")}}; std::cout << firstDuplicate(values); }`,
      checks: [
        ["Use unordered_set to remember values already visited.", /std::unordered_set\s*<\s*int\s*>\s+seen/],
        ["Visit the values in their original order with a range-based loop.", /for\s*\(int\s+value\s*:\s*values\)/],
        ["Return the value when insertion reports it was already present.", /!seen\.insert\s*\(\s*value\s*\)\.second[\s\S]*?return\s+value/],
        ["Return -1 when the full vector contains no duplicate.", /return\s+-1\s*;/],
        ["Keep firstDuplicate accepting a const vector reference.", /int\s+firstDuplicate\s*\(\s*const\s+std::vector<int>&\s+values\s*\)/]
      ]
    },
    csharp: {
      filename: "Algorithm.cs", command: "Run the algorithm cases",
      starter: `using System.Collections.Generic;\n\npublic static class AlgorithmExercise {\n    public static int FirstDuplicate(int[] values) {\n        // This correct baseline checks every earlier value: O(n^2) time.\n        for (int right = 0; right < values.Length; right++) {\n            for (int left = 0; left < right; left++) {\n                if (values[left] == values[right]) return values[right];\n            }\n        }\n        return -1;\n    }\n}`,
      solution: `using System.Collections.Generic;\n\npublic static class AlgorithmExercise {\n    public static int FirstDuplicate(int[] values) {\n        var seen = new HashSet<int>();\n        foreach (int value in values) {\n            if (!seen.Add(value)) return value;\n        }\n        return -1;\n    }\n}`,
      harness: (values) => `public class Program { public static void Main() { Console.Write(AlgorithmExercise.FirstDuplicate(new int[] { ${values.join(", ")} })); } }`,
      checks: [
        ["Use HashSet<int> to remember values already visited.", /new\s+HashSet\s*<\s*int\s*>\s*\(/],
        ["Visit the values in their original order with foreach.", /foreach\s*\(int\s+value\s+in\s+values\)/],
        ["Return the value when HashSet.Add reports it was already present.", /if\s*\(\s*!seen\.Add\s*\(\s*value\s*\)\s*\)\s*return\s+value/],
        ["Return -1 when the full array contains no duplicate.", /return\s+-1\s*;/],
        ["Keep FirstDuplicate as the public operation.", /FirstDuplicate\s*\(\s*int\[\]\s+values\s*\)/]
      ]
    },
    sql: {
      filename: "algorithm.sql", command: "Run the ordered-duplicate query cases",
      starter: `-- sequence_values(position, item_id) has one row per input position.\n-- This correct baseline searches earlier rows for each current row.\nSELECT COALESCE((\n    SELECT current.item_id\n    FROM sequence_values AS current\n    WHERE EXISTS (\n        SELECT 1\n        FROM sequence_values AS earlier\n        WHERE earlier.item_id = current.item_id\n          AND earlier.position < current.position\n    )\n    ORDER BY current.position\n    LIMIT 1\n), -1) AS first_duplicate;`,
      solution: `WITH occurrences AS (\n    SELECT position, item_id,\n           ROW_NUMBER() OVER (PARTITION BY item_id ORDER BY position) AS occurrence_number\n    FROM sequence_values\n)\nSELECT COALESCE((\n    SELECT item_id\n    FROM occurrences\n    WHERE occurrence_number = 2\n    ORDER BY position\n    LIMIT 1\n), -1) AS first_duplicate;`,
      checks: [
        ["Number each item's appearances in position order.", /ROW_NUMBER\s*\(\s*\)\s+OVER\s*\(\s*PARTITION\s+BY\s+item_id\s+ORDER\s+BY\s+position\s*\)/i],
        ["Identify the second appearance of each item.", /occurrence_number\s*=\s*2/i],
        ["Choose the duplicate whose second appearance came first.", /WHERE\s+occurrence_number\s*=\s*2[\s\S]*ORDER\s+BY\s+position\s+LIMIT\s+1/i],
        ["Return -1 when no duplicate exists.", /COALESCE\s*\([\s\S]*?,\s*-1\s*\)\s+AS\s+first_duplicate/i],
        ["Read the provided sequence_values input table.", /FROM\s+sequence_values/i],
        ["Keep the first_duplicate result column.", /AS\s+first_duplicate/i]
      ]
    }
  };

  const labels = {
    typescript: "TypeScript", python: "Python", sql: "SQL", rust: "Rust", go: "Go",
    javascript: "JavaScript", java: "Java", php: "PHP", cpp: "C++", csharp: "C#"
  };
  const problems = [
    { name: "first repeated by encounter order", values: [8, 3, 4, 8, 3], expected: 8 },
    { name: "a later value repeats before an earlier value", values: [1, 2, 3, 2, 1], expected: 2 },
    { name: "empty input", values: [], expected: -1 },
    { name: "no duplicate", values: [7, 8, 9], expected: -1 },
    { name: "two equal adjacent values", values: [5, 5], expected: 5 }
  ];

  Object.entries(practice).forEach(([courseId, lessonData]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return;
    const unitId = `${courseId}-algorithm-practice`;
    if (course.units.some((unit) => unit.id === unitId)) return;

    const cases = courseId === "sql"
      ? problems.map((problem) => {
          const setup = problem.values.map((itemId, index) => `(${index + 1}, ${itemId})`).join(", ");
          const prefix = `CREATE TABLE sequence_values (position INTEGER NOT NULL, item_id INTEGER NOT NULL);${setup ? ` INSERT INTO sequence_values VALUES ${setup};` : ""}`;
          return {
            name: problem.name,
            prefix,
            expectedIncludes: [`"first_duplicate": ${problem.expected}`]
          };
        })
      : problems.map((problem) => ({
          name: problem.name,
          harness: lessonData.harness(problem.values),
          expectedOutput: String(problem.expected)
        }));

    const tasks = lessonData.checks.map(([text, pattern], index) => ({
      id: `${unitId}-source-${index + 1}`,
      phase: index < 2 ? "Choose a data structure" : "Preserve the algorithm contract",
      text,
      hint: "Track what has already appeared, and preserve input order so you return the first repeated encounter.",
      test: (code) => pattern.test(code)
    }));
    cases.forEach((test, index) => tasks.push({
      id: `${unitId}-behavior-${index + 1}`,
      phase: "Preserve the algorithm contract",
      text: `Run the algorithm case: ${test.name}.`,
      hint: "Check whether the function returns the first value whose second appearance occurs earliest, not the smallest repeated value.",
      test: (_code, _stdout, _logs, result) => Boolean(result?.behaviorResults?.[index]?.passed)
    }));

    const lesson = {
      id: `${unitId}-lab`,
      title: `${labels[courseId]} algorithm lab: find the first repeated value`,
      badge: "ALGORITHM LAB",
      filename: lessonData.filename,
      command: lessonData.command,
      runnerMode: "native",
      sourceCheckOnly: false,
      behavioralTests: cases,
      learningTopics: [
        "Translate an algorithm prompt into a precise input and output contract.",
        "Trace nested-loop baseline code and estimate its quadratic work.",
        "Choose a set or map for fast membership checks.",
        "Preserve encounter order so the result is the first repeated value.",
        "Explain the expected O(n) time and O(n) additional space trade-off.",
        "Compare a sorting-based approach with a one-pass index while preserving the problem's ordering contract.",
        "State worst-case and average-case assumptions rather than treating Big O as exact runtime."
      ],
      narrative: `<p>Given a sequence of non-negative integer IDs, return the value whose second appearance happens first. If every value is unique, return <code>-1</code>. For example, in <code>[8, 3, 4, 8, 3]</code>, return <code>8</code>: its second appearance comes before the second <code>3</code>. The supplied nested-loop solution is correct, but it can compare every pair.</p><section class="lesson-study-card"><h2>Design before coding</h2><ol><li>Trace the example and mark each value's first and second positions.</li><li>Read the baseline loops and estimate how the comparisons grow as the input doubles.</li><li>Pick a set or map that answers “have I seen this value?”</li><li>Scan left to right; return as soon as a value is already present.</li><li>Run the duplicate-order, empty, no-duplicate, and adjacent-duplicate cases.</li><li>Explain the expected average time and extra memory cost of the chosen data structure.</li></ol></section><p>With a hash set, the algorithm uses expected <code>O(n)</code> time and <code>O(n)</code> extra space. Hash operations can have worst-case behavior, so describe this as an expected bound rather than a guarantee for every implementation and input.</p><section class="lesson-study-card"><h2>Compare a sorting alternative</h2><p>A comparison sort usually costs <code>O(n log n)</code> time, with extra space and stability depending on the algorithm. Sorting the values changes their encounter order, so a sorted list alone cannot answer which duplicate's second appearance happened first. You would need to preserve original positions and reason about ties. The set scan fits the contract directly, but uses <code>O(n)</code> extra space. Write time and extra space separately before choosing.</p><p>As a rough growth sketch, a quadratic baseline can do about 100, 10,000, and 1,000,000 pair checks for n=10, 100, and 1,000; an expected linear scan grows with n, subject to the hash set's assumptions.</p></section><details class="lesson-recall"><summary>Hint: which duplicate wins?</summary><p>Do not search for the smallest repeated number. Walk the input in order and return the first value that is already in the set.</p></details>`,
      starterCode: lessonData.starter,
      solutionCode: lessonData.solution,
      tasks
    };
    const review = {
      id: `${unitId}-review`,
      title: "Algorithm practice review",
      badge: "REVIEW",
      assessmentOnly: true,
      tasks: [],
      learningTopics: [],
      assessment: [
        { prompt: "Why does the algorithm scan values from left to right?", choices: ["The first value already present is the one whose second encounter occurs earliest.", "Sorted order is required by a hash set.", "It makes the result the smallest duplicate.", "It prevents using additional memory."], answer: 0, explanation: "Encounter order defines which repeated value should be returned, independent of its numeric size." },
        { prompt: "What is the expected cost of checking membership in a hash set?", choices: ["Usually constant time per lookup, making one pass expected O(n).", "Always O(n) per lookup, so one pass is O(n²).", "Always constant time for every possible input and implementation.", "It depends only on the number of distinct values, never on input length."], answer: 0, explanation: "Hash-set lookup is expected O(1), so scanning n values is expected O(n), with implementation and collision caveats." },
        { prompt: "What trade-off does the set-based algorithm make?", choices: ["It uses O(n) extra space to reduce expected time from O(n²) to O(n).", "It uses no extra memory and sorts the input in place.", "It changes which duplicate is returned to improve speed.", "It guarantees constant time for the whole input."], answer: 0, explanation: "Remembering visited values costs additional memory and avoids repeatedly comparing each value with all earlier values." },
        { prompt: "Why can sorting the values alone fail to solve this contract?", choices: ["Sorting can discard encounter order, which determines whose second appearance occurs first.", "Sorting is impossible for integer IDs.", "Every comparison sort uses O(n²) time.", "A set requires the values to be sorted first."], answer: 0, explanation: "The required result depends on original positions. A sort-based design must preserve those positions and handle ties, while a left-to-right set scan directly preserves encounter order." }
      ],
      narrative: `<p><strong>Algorithm review.</strong> State the function's contract, explain why the set is the right structure, and compare the baseline's time and space costs with your one-pass version. Include the expected-bound caveat for hash lookup.</p>`
    };
    course.units.push({ id: unitId, title: "Algorithms: Data Structures and Complexity Lab", lessons: [lesson, review] });
  });
})();
