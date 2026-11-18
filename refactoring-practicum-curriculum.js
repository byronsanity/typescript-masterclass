/* Safe refactoring practice for every language track. */
(() => {
  const practice = {
    javascript: {
      filename: "refactoring.js", command: "Run the behavior-preservation checks",
      starter: `function countPassing(scores) {\n  let count = 0;\n  for (let index = 0; index < scores.length; index += 1) {\n    if (scores[index] >= 60) count += 1;\n  }\n  return count;\n}\n\nfunction hasPassingScore(scores) {\n  for (let index = 0; index < scores.length; index += 1) {\n    if (scores[index] >= 60) return true;\n  }\n  return false;\n}`,
      solution: `const PASS_MARK = 60;\n\nfunction isPassing(score) {\n  return score >= PASS_MARK;\n}\n\nfunction countPassing(scores) {\n  return scores.filter(isPassing).length;\n}\n\nfunction hasPassingScore(scores) {\n  return scores.some(isPassing);\n}`,
      functionCall: (values) => `countPassing(${JSON.stringify(values)}) + "|" + hasPassingScore(${JSON.stringify(values)})`,
      checks: [
        ["Give the pass mark one named constant.", /const\s+PASS_MARK\s*=\s*60\s*;/],
        ["Extract the shared inclusive rule into isPassing.", /function\s+isPassing\s*\(\s*score\s*\)[\s\S]*?score\s*>=\s*PASS_MARK/],
        ["Reuse isPassing in both public summary functions.", /(?=[\s\S]*countPassing\s*\([\s\S]*?isPassing)(?=[\s\S]*hasPassingScore\s*\([\s\S]*?isPassing)/],
        ["Keep both countPassing and hasPassingScore as the public operations.", /function\s+countPassing\s*\([\s\S]*function\s+hasPassingScore\s*\(/]
      ]
    },
    typescript: {
      filename: "refactoring.ts", command: "Run the behavior-preservation checks",
      starter: `function countPassing(scores: number[]): number {\n  let count = 0;\n  for (let index = 0; index < scores.length; index += 1) {\n    if (scores[index] >= 60) count += 1;\n  }\n  return count;\n}\n\nfunction hasPassingScore(scores: number[]): boolean {\n  for (let index = 0; index < scores.length; index += 1) {\n    if (scores[index] >= 60) return true;\n  }\n  return false;\n}`,
      solution: `const PASS_MARK: number = 60;\n\nfunction isPassing(score: number): boolean {\n  return score >= PASS_MARK;\n}\n\nfunction countPassing(scores: number[]): number {\n  return scores.filter(isPassing).length;\n}\n\nfunction hasPassingScore(scores: number[]): boolean {\n  return scores.some(isPassing);\n}`,
      functionCall: (values) => `countPassing(${JSON.stringify(values)}) + "|" + hasPassingScore(${JSON.stringify(values)})`,
      checks: [
        ["Give the pass mark one named constant.", /const\s+PASS_MARK\s*:\s*number\s*=\s*60\s*;/],
        ["Extract the shared inclusive rule into isPassing.", /function\s+isPassing\s*\(\s*score\s*:\s*number\s*\)\s*:\s*boolean\s*\{[\s\S]*?score\s*>=\s*PASS_MARK/],
        ["Reuse isPassing in both public summary functions.", /(?=[\s\S]*countPassing\s*\([\s\S]*?isPassing)(?=[\s\S]*hasPassingScore\s*\([\s\S]*?isPassing)/],
        ["Keep both typed summary operations available.", /function\s+countPassing\s*\([\s\S]*function\s+hasPassingScore\s*\(/]
      ]
    },
    python: {
      filename: "refactoring.py", command: "Run the behavior-preservation checks",
      starter: `def count_passing(scores: list[int]) -> int:\n    count = 0\n    for index in range(len(scores)):\n        if scores[index] >= 60:\n            count += 1\n    return count\n\ndef has_passing_score(scores: list[int]) -> bool:\n    for index in range(len(scores)):\n        if scores[index] >= 60:\n            return True\n    return False`,
      solution: `PASS_MARK = 60\n\ndef is_passing(score: int) -> bool:\n    return score >= PASS_MARK\n\ndef count_passing(scores: list[int]) -> int:\n    return sum(is_passing(score) for score in scores)\n\ndef has_passing_score(scores: list[int]) -> bool:\n    return any(is_passing(score) for score in scores)`,
      functionCall: (values) => `str(count_passing(${JSON.stringify(values)})) + "|" + str(has_passing_score(${JSON.stringify(values)}))`,
      checks: [
        ["Give the pass mark one named constant.", /PASS_MARK\s*=\s*60/],
        ["Extract the shared inclusive rule into is_passing.", /def\s+is_passing\s*\(\s*score\s*:[\s\S]*?score\s*>=\s*PASS_MARK/],
        ["Reuse is_passing in both public summary functions.", /(?=[\s\S]*count_passing\s*\([\s\S]*?is_passing)(?=[\s\S]*has_passing_score\s*\([\s\S]*?is_passing)/],
        ["Keep both count_passing and has_passing_score available.", /def\s+count_passing\s*\([\s\S]*def\s+has_passing_score\s*\(/]
      ]
    },
    rust: {
      filename: "refactoring.rs", command: "Run the behavior-preservation checks",
      starter: `fn count_passing(scores: &[i32]) -> usize {\n    let mut count = 0;\n    for index in 0..scores.len() {\n        if scores[index] >= 60 { count += 1; }\n    }\n    count\n}\n\nfn has_passing_score(scores: &[i32]) -> bool {\n    for index in 0..scores.len() {\n        if scores[index] >= 60 { return true; }\n    }\n    false\n}`,
      solution: `const PASS_MARK: i32 = 60;\n\nfn is_passing(score: i32) -> bool {\n    score >= PASS_MARK\n}\n\nfn count_passing(scores: &[i32]) -> usize {\n    scores.iter().filter(|&&score| is_passing(score)).count()\n}\n\nfn has_passing_score(scores: &[i32]) -> bool {\n    scores.iter().any(|&score| is_passing(score))\n}`,
      functionCall: (values) => `let scores = vec![${values.join(", ")}]; println!("{}|{}", count_passing(&scores), has_passing_score(&scores));`,
      checks: [
        ["Give the pass mark one named constant.", /const\s+PASS_MARK\s*:\s*i32\s*=\s*60\s*;/],
        ["Extract the shared inclusive rule into is_passing.", /fn\s+is_passing\s*\(\s*score\s*:\s*i32\s*\)\s*->\s*bool\s*\{[\s\S]*?score\s*>=\s*PASS_MARK/],
        ["Reuse is_passing in both public summary functions.", /(?=[\s\S]*count_passing\s*\([\s\S]*?is_passing)(?=[\s\S]*has_passing_score\s*\([\s\S]*?is_passing)/],
        ["Keep both slice-based summary operations available.", /fn\s+count_passing\s*\([\s\S]*fn\s+has_passing_score\s*\(/]
      ]
    },
    go: {
      filename: "refactoring.go", command: "Run the behavior-preservation checks",
      starter: `package main\n\nimport "fmt"\n\nfunc countPassing(scores []int) int {\n\tcount := 0\n\tfor index := 0; index < len(scores); index++ {\n\t\tif scores[index] >= 60 { count++ }\n\t}\n\treturn count\n}\n\nfunc hasPassingScore(scores []int) bool {\n\tfor index := 0; index < len(scores); index++ {\n\t\tif scores[index] >= 60 { return true }\n\t}\n\treturn false\n}`,
      solution: `package main\n\nimport "fmt"\n\nconst passMark = 60\n\nfunc isPassing(score int) bool {\n\treturn score >= passMark\n}\n\nfunc countPassing(scores []int) int {\n\tcount := 0\n\tfor _, score := range scores { if isPassing(score) { count++ } }\n\treturn count\n}\n\nfunc hasPassingScore(scores []int) bool {\n\tfor _, score := range scores { if isPassing(score) { return true } }\n\treturn false\n}`,
      functionCall: (values) => `scores := []int{${values.join(", ")}}; fmt.Printf("%d|%t", countPassing(scores), hasPassingScore(scores))`,
      checks: [
        ["Give the pass mark one named constant.", /const\s+passMark\s*=\s*60/],
        ["Extract the shared inclusive rule into isPassing.", /func\s+isPassing\s*\(\s*score\s+int\s*\)\s+bool\s*\{[\s\S]*?score\s*>=\s*passMark/],
        ["Reuse isPassing in both public summary functions.", /(?=[\s\S]*countPassing\s*\([\s\S]*?isPassing)(?=[\s\S]*hasPassingScore\s*\([\s\S]*?isPassing)/],
        ["Keep both countPassing and hasPassingScore available.", /func\s+countPassing\s*\([\s\S]*func\s+hasPassingScore\s*\(/]
      ]
    },
    java: {
      filename: "Refactoring.java", command: "Run the behavior-preservation checks",
      starter: `final class RefactorExercise {\n    static int countPassing(int[] scores) {\n        int count = 0;\n        for (int index = 0; index < scores.length; index++) {\n            if (scores[index] >= 60) count++;\n        }\n        return count;\n    }\n\n    static boolean hasPassingScore(int[] scores) {\n        for (int index = 0; index < scores.length; index++) {\n            if (scores[index] >= 60) return true;\n        }\n        return false;\n    }\n}`,
      solution: `final class RefactorExercise {\n    private static final int PASS_MARK = 60;\n\n    static boolean isPassing(int score) {\n        return score >= PASS_MARK;\n    }\n\n    static int countPassing(int[] scores) {\n        int count = 0;\n        for (int score : scores) if (isPassing(score)) count++;\n        return count;\n    }\n\n    static boolean hasPassingScore(int[] scores) {\n        for (int score : scores) if (isPassing(score)) return true;\n        return false;\n    }\n}`,
      functionCall: (values) => `int[] scores = new int[]{${values.join(", ")}}; System.out.print(RefactorExercise.countPassing(scores) + "|" + RefactorExercise.hasPassingScore(scores));`,
      checks: [
        ["Give the pass mark one named constant.", /(?:private\s+)?static\s+final\s+int\s+PASS_MARK\s*=\s*60\s*;/],
        ["Extract the shared inclusive rule into isPassing.", /static\s+boolean\s+isPassing\s*\(\s*int\s+score\s*\)\s*\{[\s\S]*?score\s*>=\s*PASS_MARK/],
        ["Reuse isPassing in both public summary functions.", /(?=[\s\S]*countPassing\s*\([\s\S]*?isPassing)(?=[\s\S]*hasPassingScore\s*\([\s\S]*?isPassing)/],
        ["Keep both countPassing and hasPassingScore available.", /static\s+int\s+countPassing\s*\([\s\S]*static\s+boolean\s+hasPassingScore\s*\(/]
      ]
    },
    php: {
      filename: "refactoring.php", command: "Run the behavior-preservation checks",
      starter: `<?php\nfunction countPassing(array $scores): int {\n    $count = 0;\n    for ($index = 0; $index < count($scores); $index++) {\n        if ($scores[$index] >= 60) $count++;\n    }\n    return $count;\n}\n\nfunction hasPassingScore(array $scores): bool {\n    for ($index = 0; $index < count($scores); $index++) {\n        if ($scores[$index] >= 60) return true;\n    }\n    return false;\n}`,
      solution: `<?php\nconst PASS_MARK = 60;\n\nfunction isPassing(int $score): bool {\n    return $score >= PASS_MARK;\n}\n\nfunction countPassing(array $scores): int {\n    return count(array_filter($scores, 'isPassing'));\n}\n\nfunction hasPassingScore(array $scores): bool {\n    foreach ($scores as $score) if (isPassing($score)) return true;\n    return false;\n}`,
      functionCall: (values) => `echo countPassing([${values.join(", ")}]) . "|" . (hasPassingScore([${values.join(", ")}]) ? "true" : "false");`,
      checks: [
        ["Give the pass mark one named constant.", /const\s+PASS_MARK\s*=\s*60\s*;/],
        ["Extract the shared inclusive rule into isPassing.", /function\s+isPassing\s*\(\s*int\s+\$score\s*\)\s*:\s*bool\s*\{[\s\S]*?\$score\s*>=\s*PASS_MARK/],
        ["Reuse isPassing in both public summary functions.", /(?=[\s\S]*countPassing\s*\([\s\S]*?isPassing)(?=[\s\S]*hasPassingScore\s*\([\s\S]*?isPassing)/],
        ["Keep both typed array summary operations available.", /function\s+countPassing\s*\([\s\S]*function\s+hasPassingScore\s*\(/]
      ]
    },
    cpp: {
      filename: "refactoring.cpp", command: "Run the behavior-preservation checks",
      starter: `#include <vector>\n\nbool hasPassingScore(const std::vector<int>& scores) {\n    for (std::size_t index = 0; index < scores.size(); ++index) {\n        if (scores[index] >= 60) return true;\n    }\n    return false;\n}\n\nint countPassing(const std::vector<int>& scores) {\n    int count = 0;\n    for (std::size_t index = 0; index < scores.size(); ++index) {\n        if (scores[index] >= 60) ++count;\n    }\n    return count;\n}`,
      solution: `#include <algorithm>\n#include <vector>\n\nconstexpr int PASS_MARK = 60;\n\nbool isPassing(int score) {\n    return score >= PASS_MARK;\n}\n\nint countPassing(const std::vector<int>& scores) {\n    return static_cast<int>(std::count_if(scores.begin(), scores.end(), isPassing));\n}\n\nbool hasPassingScore(const std::vector<int>& scores) {\n    return std::any_of(scores.begin(), scores.end(), isPassing);\n}`,
      functionCall: (values) => `std::vector<int> scores{${values.join(", ")}}; std::cout << countPassing(scores) << "|" << std::boolalpha << hasPassingScore(scores);`,
      checks: [
        ["Give the pass mark one constexpr constant.", /constexpr\s+int\s+PASS_MARK\s*=\s*60\s*;/],
        ["Extract the shared inclusive rule into isPassing.", /bool\s+isPassing\s*\(\s*int\s+score\s*\)\s*\{[\s\S]*?score\s*>=\s*PASS_MARK/],
        ["Reuse isPassing in both public summary functions.", /(?=[\s\S]*countPassing\s*\([\s\S]*?isPassing)(?=[\s\S]*hasPassingScore\s*\([\s\S]*?isPassing)/],
        ["Keep both vector-based summary operations available.", /int\s+countPassing\s*\([\s\S]*bool\s+hasPassingScore\s*\(/]
      ]
    },
    csharp: {
      filename: "Refactoring.cs", command: "Run the behavior-preservation checks",
      starter: `using System.Collections.Generic;\n\npublic static class RefactorExercise {\n    public static int CountPassing(IEnumerable<int> scores) {\n        int count = 0;\n        foreach (int score in scores) { if (score >= 60) count++; }\n        return count;\n    }\n\n    public static bool HasPassingScore(IEnumerable<int> scores) {\n        foreach (int score in scores) { if (score >= 60) return true; }\n        return false;\n    }\n}`,
      solution: `using System.Collections.Generic;\nusing System.Linq;\n\npublic static class RefactorExercise {\n    private const int PassMark = 60;\n\n    public static bool IsPassing(int score) {\n        return score >= PassMark;\n    }\n\n    public static int CountPassing(IEnumerable<int> scores) {\n        return scores.Count(IsPassing);\n    }\n\n    public static bool HasPassingScore(IEnumerable<int> scores) {\n        return scores.Any(IsPassing);\n    }\n}`,
      functionCall: (values) => `var scores = new int[] { ${values.join(", ")} }; Console.Write(RefactorExercise.CountPassing(scores) + "|" + RefactorExercise.HasPassingScore(scores).ToString().ToLowerInvariant());`,
      checks: [
        ["Give the pass mark one named constant.", /(?:private\s+)?const\s+int\s+PassMark\s*=\s*60\s*;/],
        ["Extract the shared inclusive rule into IsPassing.", /(?:public\s+)?static\s+bool\s+IsPassing\s*\(\s*int\s+score\s*\)\s*\{[\s\S]*?score\s*>=\s*PassMark/],
        ["Reuse IsPassing in both public summary functions.", /(?=[\s\S]*CountPassing\s*\([\s\S]*?IsPassing)(?=[\s\S]*HasPassingScore\s*\([\s\S]*?IsPassing)/],
        ["Keep both public summary operations available.", /CountPassing\s*\([\s\S]*HasPassingScore\s*\(/]
      ]
    },
    sql: {
      filename: "refactoring.sql", command: "Run the behavior-preservation checks",
      starter: `WITH scores(score) AS (\n    VALUES (0), (59), (60), (95), (100)\n),\nclassified AS (\n    SELECT score,\n           CASE WHEN score >= 60 THEN 1 ELSE 0 END AS is_passing,\n           CASE WHEN score >= 60 THEN 'Pass' ELSE 'Review' END AS decision\n    FROM scores\n)\nSELECT score, is_passing, decision\nFROM classified\nORDER BY score;`,
      solution: `WITH settings(pass_mark) AS (\n    VALUES (60)\n),\nscores(score) AS (\n    VALUES (0), (59), (60), (95), (100)\n),\nclassified AS (\n    SELECT score,\n           CASE WHEN score >= pass_mark THEN 1 ELSE 0 END AS is_passing,\n           CASE WHEN score >= pass_mark THEN 'Pass' ELSE 'Review' END AS decision\n    FROM scores CROSS JOIN settings\n)\nSELECT score, is_passing, decision\nFROM classified\nORDER BY score;`,
      checks: [
        ["Move the threshold into a named settings CTE.", /settings\s*\(\s*pass_mark\s*\)\s+AS\s*\(\s*VALUES\s*\(\s*60\s*\)\s*\)/i],
        ["Use the named threshold in both CASE expressions.", /score\s*>=\s*pass_mark[\s\S]*score\s*>=\s*pass_mark/i],
        ["Join the settings row into the classification query.", /FROM\s+scores\s+CROSS\s+JOIN\s+settings/i],
        ["Preserve the existing output columns and ordering.", /SELECT\s+score\s*,\s*is_passing\s*,\s*decision[\s\S]*ORDER\s+BY\s+score/i]
      ]
    }
  };

  const labels = {
    typescript: "TypeScript", python: "Python", sql: "SQL", rust: "Rust", go: "Go",
    javascript: "JavaScript", java: "Java", php: "PHP", cpp: "C++", csharp: "C#"
  };
  const behaviorCases = [
    { name: "mixed scores and the exact boundary", values: [59, 60, 95], expected: "2|true" },
    { name: "empty input", values: [], expected: "0|false" },
    { name: "values below the boundary", values: [0, 59], expected: "0|false" },
    { name: "values at the boundary and maximum", values: [60, 100], expected: "2|true" }
  ];
  const sqlCases = [
    { name: "score 0 remains Review", includes: ['"score": 0', '"is_passing": 0', '"decision": "Review"'] },
    { name: "score 59 remains Review", includes: ['"score": 59', '"is_passing": 0', '"decision": "Review"'] },
    { name: "score 60 is Pass", includes: ['"score": 60', '"is_passing": 1', '"decision": "Pass"'] },
    { name: "score 95 is Pass", includes: ['"score": 95', '"is_passing": 1', '"decision": "Pass"'] },
    { name: "score 100 is Pass", includes: ['"score": 100', '"is_passing": 1', '"decision": "Pass"'] }
  ];

  Object.entries(practice).forEach(([courseId, lessonData]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return;
    const unitId = `${courseId}-refactoring-practice`;
    if (course.units.some((unit) => unit.id === unitId)) return;

    const cases = courseId === "sql"
      ? sqlCases.map((test) => ({ name: test.name, expectedIncludes: test.includes }))
      : behaviorCases.map((test) => ({
          name: test.name,
          harness: courseId === "python"
            ? `scores = [${test.values.join(", ")}]\nprint(f"{count_passing(scores)}|{has_passing_score(scores)}")`
            : courseId === "rust"
              ? `fn main() { ${lessonData.functionCall(test.values)} }`
              : courseId === "go"
                ? `func main() { ${lessonData.functionCall(test.values)} }`
                : courseId === "java"
                  ? `public class Main { public static void main(String[] args) { ${lessonData.functionCall(test.values)} } }`
                  : courseId === "php"
                    ? lessonData.functionCall(test.values)
                    : courseId === "cpp"
                      ? `#include <iostream>\n#include <vector>\nint main() { ${lessonData.functionCall(test.values)} }`
                      : courseId === "csharp"
                        ? `public class Program { public static void Main() { ${lessonData.functionCall(test.values)} } }`
                        : `console.log(${lessonData.functionCall(test.values)});`,
          expectedOutput: courseId === "python" ? test.expected.replace("true", "True").replace("false", "False") : test.expected
        }));

    const tasks = lessonData.checks.map(([text, pattern], index) => ({
      id: `${unitId}-source-${index + 1}`,
      phase: index < 2 ? "Read and simplify" : "Preserve the public behavior",
      text,
      hint: "Find the repeated rule, give it one name, then make both operations use the shared definition.",
      test: (code) => pattern.test(code)
    }));
    cases.forEach((test, index) => tasks.push({
      id: `${unitId}-behavior-${index + 1}`,
      phase: "Preserve the public behavior",
      text: `Run the regression check for ${test.name}.`,
      hint: "Compare the refactored program with the original contract. Check empty input and the exact threshold before changing the public results.",
      test: (_code, _stdout, _logs, result) => Boolean(result?.behaviorResults?.[index]?.passed)
    }));

    const lesson = {
      id: `${unitId}-lab`,
      title: `${labels[courseId]} refactoring practicum: remove duplicated rules safely`,
      badge: "REFACTORING LAB",
      filename: lessonData.filename,
      command: lessonData.command,
      runnerMode: "native",
      sourceCheckOnly: false,
      behavioralTests: cases,
      learningTopics: [
        "Recognize duplicated business rules and unexplained numeric literals.",
        "Extract one named constant and a small helper with one responsibility.",
        "Keep existing public function names and output behavior stable.",
        "Use regression checks before and after structural changes.",
        "Use code smells and SOLID principles to reason about a boundary without applying them mechanically.",
        "Choose language idioms that keep collection operations clear and predictable."
      ],
      narrative: `<p>This code works, but it repeats the pass rule in two operations. Repeated rules can drift: a future change may update one copy and miss the other. First run the supplied examples and note the public results. Then extract the threshold and the shared decision into named pieces, update both operations, and run the same checks again.</p><section class="lesson-study-card"><h2>Safe refactoring sequence</h2><ol><li>Read the code and state what each public operation promises.</li><li>Run the existing behavior checks and record the results.</li><li>Make one structural change: name the rule and extract the decision.</li><li>Update every call site without changing the public contract.</li><li>Run the regression checks again and review the diff for unrelated changes.</li></ol></section><section class="lesson-study-card"><h2>Use design principles as questions</h2><p>Duplicated rules are a code smell because copies can drift. Single Responsibility asks whether the rule and its callers change for one coherent reason. Dependency Inversion is useful when a stable business rule is tied directly to a volatile dependency; put a small interface at that real boundary and test the rule with a fake. Open/Closed, Liskov Substitution, and Interface Segregation help when extension or substitutability is an actual requirement. Do not add layers just to satisfy a checklist.</p><p>Refactoring changes internal organization while preserving observable behavior. Regression checks provide evidence; a shorter diff or a new interface alone does not prove the change is safe.</p></section><details class="lesson-recall"><summary>Hint: what is duplicated?</summary><p>Both functions compare a score with the same literal. Give that threshold a name and route both comparisons through one helper. For SQL, place the threshold in a one-row settings CTE and join it into the query.</p></details>`,
      starterCode: lessonData.starter,
      solutionCode: lessonData.solution,
      tasks
    };
    const review = {
      id: `${unitId}-review`,
      title: "Refactoring practice review",
      badge: "REVIEW",
      assessmentOnly: true,
      tasks: [],
      learningTopics: [],
      assessment: [
        { prompt: "What is the defining goal of a behavior-preserving refactor?", choices: ["Improve internal structure while keeping observable behavior stable.", "Change outputs so the code looks newer.", "Rewrite every file in one pass.", "Remove tests after the code becomes shorter."], answer: 0, explanation: "Refactoring improves internal organization while preserving the contract callers rely on." },
        { prompt: "Why extract a rule that appears in two places?", choices: ["One named implementation reduces the chance that copies drift apart.", "A helper always makes code run faster.", "Two copies make the code more type safe.", "It removes the need to test both callers."], answer: 0, explanation: "Centralizing a shared decision makes future changes easier to apply consistently." },
        { prompt: "Which evidence is most useful after a refactor?", choices: ["Regression checks still pass and the diff contains only intended structural changes.", "The new code has fewer lines.", "The editor reports no syntax coloring errors.", "The helper has a longer name."], answer: 0, explanation: "Passing behavior checks and a focused diff provide evidence that the refactor preserved the contract." },
        { prompt: "When is a small interface useful during refactoring?", choices: ["When it isolates a real dependency boundary so policy can be tested without the volatile implementation.", "When every function needs a matching interface.", "When a class name should be longer.", "When it lets the code skip regression checks."], answer: 0, explanation: "A focused abstraction can separate stable policy from a changing dependency; unnecessary interfaces add indirection without useful flexibility." }
      ],
      narrative: `<p><strong>Refactoring review.</strong> Explain the code smell you removed, which contract you kept stable, and what evidence shows that the change preserved behavior. Name one further refactor you would make only after adding the test needed to protect it.</p>`
    };
    course.units.push({ id: unitId, title: "Professional Practice: Safe Refactoring Lab", lessons: [lesson, review] });
  });
})();
