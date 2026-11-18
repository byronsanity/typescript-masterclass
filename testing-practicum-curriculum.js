/* A test-writing practicum for every language track. */
(() => {
  const practice = {
    javascript: {
      filename: "testing.js", command: "Run your test suite and hidden acceptance checks",
      functionName: "isPassing", call: (score) => `isPassing(${score})`, run: "runTests();", print: (message) => `console.log(${JSON.stringify(message)});`,
      assertion: (call, expected, label) => `assertEqual(${call}, ${expected}, ${JSON.stringify(label)});`,
      starter: `function isPassing(score) {\n  return score > 60 && score <= 100; // Deliberate boundary bug: 60 should pass.\n}\n\nfunction assertEqual(actual, expected, label) {\n  if (actual !== expected) throw new Error(label + ": expected " + expected + ", got " + actual);\n}\n\nfunction runTests() {\n  assertEqual(isPassing(60), true, "includes the exact pass mark");\n  // Add tests for 59, an ordinary passing score, and a score above 100.\n}`,
      solution: `function isPassing(score) {\n  return score >= 60 && score <= 100;\n}\n\nfunction assertEqual(actual, expected, label) {\n  if (actual !== expected) throw new Error(label + ": expected " + expected + ", got " + actual);\n}\n\nfunction runTests() {\n  assertEqual(isPassing(60), true, "includes the exact pass mark");\n  assertEqual(isPassing(59), false, "rejects the value below the pass mark");\n  assertEqual(isPassing(95), true, "accepts an ordinary passing score");\n  assertEqual(isPassing(101), false, "rejects a score above the valid range");\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /function\s+isPassing\s*\([\s\S]*?score\s*>=\s*60[\s\S]*?score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /assertEqual\s*\(\s*isPassing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*59\s*\))(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /assertEqual\s*\(\s*isPassing\s*\(\s*101\s*\)/]
      ]
    },
    typescript: {
      filename: "testing.ts", command: "Run your test suite and hidden acceptance checks",
      functionName: "isPassing", call: (score) => `isPassing(${score})`, run: "runTests();", print: (message) => `console.log(${JSON.stringify(message)});`,
      assertion: (call, expected, label) => `assertEqual(${call}, ${expected}, ${JSON.stringify(label)});`,
      starter: `function isPassing(score: number): boolean {\n  return score > 60 && score <= 100; // Deliberate boundary bug: 60 should pass.\n}\n\nfunction assertEqual(actual: boolean, expected: boolean, label: string): void {\n  if (actual !== expected) throw new Error(label + ": expected " + expected + ", got " + actual);\n}\n\nfunction runTests(): void {\n  assertEqual(isPassing(60), true, "includes the exact pass mark");\n  // Add tests for 59, an ordinary passing score, and a score above 100.\n}`,
      solution: `function isPassing(score: number): boolean {\n  return score >= 60 && score <= 100;\n}\n\nfunction assertEqual(actual: boolean, expected: boolean, label: string): void {\n  if (actual !== expected) throw new Error(label + ": expected " + expected + ", got " + actual);\n}\n\nfunction runTests(): void {\n  assertEqual(isPassing(60), true, "includes the exact pass mark");\n  assertEqual(isPassing(59), false, "rejects the value below the pass mark");\n  assertEqual(isPassing(95), true, "accepts an ordinary passing score");\n  assertEqual(isPassing(101), false, "rejects a score above the valid range");\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /function\s+isPassing\s*\([\s\S]*?score\s*>=\s*60[\s\S]*?score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /assertEqual\s*\(\s*isPassing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*59\s*\))(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /assertEqual\s*\(\s*isPassing\s*\(\s*101\s*\)/]
      ]
    },
    python: {
      filename: "testing.py", command: "Run your test suite and hidden acceptance checks",
      functionName: "is_passing", call: (score) => `is_passing(${score})`, run: "run_tests()", print: (message) => `print(${JSON.stringify(message)})`,
      assertion: (call, expected, label) => `assert_equal(${call}, ${expected}, ${JSON.stringify(label)})`,
      starter: `def is_passing(score: int) -> bool:\n    return score > 60 and score <= 100  # Deliberate boundary bug: 60 should pass.\n\ndef assert_equal(actual: bool, expected: bool, label: str) -> None:\n    if actual != expected:\n        raise AssertionError(f"{label}: expected {expected}, got {actual}")\n\ndef run_tests() -> None:\n    assert_equal(is_passing(60), True, "includes the exact pass mark")\n    # Add tests for 59, an ordinary passing score, and a score above 100.`,
      solution: `def is_passing(score: int) -> bool:\n    return 60 <= score <= 100\n\ndef assert_equal(actual: bool, expected: bool, label: str) -> None:\n    if actual != expected:\n        raise AssertionError(f"{label}: expected {expected}, got {actual}")\n\ndef run_tests() -> None:\n    assert_equal(is_passing(60), True, "includes the exact pass mark")\n    assert_equal(is_passing(59), False, "rejects the value below the pass mark")\n    assert_equal(is_passing(95), True, "accepts an ordinary passing score")\n    assert_equal(is_passing(101), False, "rejects a score above the valid range")`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /def\s+is_passing\s*\([\s\S]*?60\s*<=\s*score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /assert_equal\s*\(\s*is_passing\s*\(\s*60\s*\)\s*,\s*True/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?assert_equal\s*\(\s*is_passing\s*\(\s*59\s*\))(?=[\s\S]*?assert_equal\s*\(\s*is_passing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /assert_equal\s*\(\s*is_passing\s*\(\s*101\s*\)/]
      ]
    },
    rust: {
      filename: "testing.rs", command: "Run your test suite and hidden acceptance checks",
      functionName: "is_passing", call: (score) => `is_passing(${score})`, run: "run_tests();", print: (message) => `println!(${JSON.stringify(message)});`,
      assertion: (call, expected, label) => `assert_equal(${call}, ${expected}, ${JSON.stringify(label)});`,
      starter: `fn is_passing(score: i32) -> bool {\n    score > 60 && score <= 100 // Deliberate boundary bug: 60 should pass.\n}\n\nfn assert_equal(actual: bool, expected: bool, label: &str) {\n    assert_eq!(actual, expected, "{}", label);\n}\n\nfn run_tests() {\n    assert_equal(is_passing(60), true, "includes the exact pass mark");\n    // Add tests for 59, an ordinary passing score, and a score above 100.\n}`,
      solution: `fn is_passing(score: i32) -> bool {\n    (60..=100).contains(&score)\n}\n\nfn assert_equal(actual: bool, expected: bool, label: &str) {\n    assert_eq!(actual, expected, "{}", label);\n}\n\nfn run_tests() {\n    assert_equal(is_passing(60), true, "includes the exact pass mark");\n    assert_equal(is_passing(59), false, "rejects the value below the pass mark");\n    assert_equal(is_passing(95), true, "accepts an ordinary passing score");\n    assert_equal(is_passing(101), false, "rejects a score above the valid range");\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /fn\s+is_passing\s*\([\s\S]*?(?:60\s*<=\s*score|60\.\.=100)[\s\S]*?(?:score\s*<=\s*100|60\.\.=100)/],
        ["Keep a test for the exact boundary score 60.", /assert_equal\s*\(\s*is_passing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?assert_equal\s*\(\s*is_passing\s*\(\s*59\s*\))(?=[\s\S]*?assert_equal\s*\(\s*is_passing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /assert_equal\s*\(\s*is_passing\s*\(\s*101\s*\)/]
      ]
    },
    go: {
      filename: "testing.go", command: "Run your test suite and hidden acceptance checks",
      functionName: "isPassing", call: (score) => `isPassing(${score})`, run: "runTests()", print: (message) => `fmt.Println(${JSON.stringify(message)})`,
      assertion: (call, expected, label) => `assertEqual(${call}, ${expected}, ${JSON.stringify(label)})`,
      starter: `package main\n\nimport "fmt"\n\nfunc isPassing(score int) bool {\n\treturn score > 60 && score <= 100 // Deliberate boundary bug: 60 should pass.\n}\n\nfunc assertEqual(actual bool, expected bool, label string) {\n\tif actual != expected { panic(fmt.Sprintf("%s: expected %t, got %t", label, expected, actual)) }\n}\n\nfunc runTests() {\n\tassertEqual(isPassing(60), true, "includes the exact pass mark")\n\t// Add tests for 59, an ordinary passing score, and a score above 100.\n}`,
      solution: `package main\n\nimport "fmt"\n\nfunc isPassing(score int) bool {\n\treturn score >= 60 && score <= 100\n}\n\nfunc assertEqual(actual bool, expected bool, label string) {\n\tif actual != expected { panic(fmt.Sprintf("%s: expected %t, got %t", label, expected, actual)) }\n}\n\nfunc runTests() {\n\tassertEqual(isPassing(60), true, "includes the exact pass mark")\n\tassertEqual(isPassing(59), false, "rejects the value below the pass mark")\n\tassertEqual(isPassing(95), true, "accepts an ordinary passing score")\n\tassertEqual(isPassing(101), false, "rejects a score above the valid range")\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /func\s+isPassing\s*\([\s\S]*?score\s*>=\s*60[\s\S]*?score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /assertEqual\s*\(\s*isPassing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*59\s*\))(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /assertEqual\s*\(\s*isPassing\s*\(\s*101\s*\)/]
      ]
    },
    java: {
      filename: "Testing.java", command: "Run your test suite and hidden acceptance checks",
      functionName: "isPassing", call: (score) => `TestingExercise.isPassing(${score})`, run: "TestingExercise.runTests();", print: (message) => `System.out.println(${JSON.stringify(message)});`,
      assertion: (call, expected, label) => `TestingExercise.assertEqual(${call}, ${expected}, ${JSON.stringify(label)});`,
      starter: `final class TestingExercise {\n    static boolean isPassing(int score) {\n        return score > 60 && score <= 100; // Deliberate boundary bug: 60 should pass.\n    }\n\n    static void assertEqual(boolean actual, boolean expected, String label) {\n        if (actual != expected) throw new AssertionError(label + ": expected " + expected + ", got " + actual);\n    }\n\n    static void runTests() {\n        assertEqual(isPassing(60), true, "includes the exact pass mark");\n        // Add tests for 59, an ordinary passing score, and a score above 100.\n    }\n}`,
      solution: `final class TestingExercise {\n    static boolean isPassing(int score) {\n        return score >= 60 && score <= 100;\n    }\n\n    static void assertEqual(boolean actual, boolean expected, String label) {\n        if (actual != expected) throw new AssertionError(label + ": expected " + expected + ", got " + actual);\n    }\n\n    static void runTests() {\n        assertEqual(isPassing(60), true, "includes the exact pass mark");\n        assertEqual(isPassing(59), false, "rejects the value below the pass mark");\n        assertEqual(isPassing(95), true, "accepts an ordinary passing score");\n        assertEqual(isPassing(101), false, "rejects a score above the valid range");\n    }\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /static\s+boolean\s+isPassing\s*\([\s\S]*?score\s*>=\s*60[\s\S]*?score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /assertEqual\s*\(\s*isPassing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*59\s*\))(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /assertEqual\s*\(\s*isPassing\s*\(\s*101\s*\)/]
      ]
    },
    php: {
      filename: "testing.php", command: "Run your test suite and hidden acceptance checks",
      functionName: "isPassing", call: (score) => `isPassing(${score})`, run: "runTests();", print: (message) => `echo ${JSON.stringify(message)};`,
      assertion: (call, expected, label) => `assertEqual(${call}, ${expected}, ${JSON.stringify(label)});`,
      starter: `<?php\nfunction isPassing(int $score): bool {\n    return $score > 60 && $score <= 100; // Deliberate boundary bug: 60 should pass.\n}\n\nfunction assertEqual(bool $actual, bool $expected, string $label): void {\n    if ($actual !== $expected) throw new RuntimeException($label . ": expected " . ($expected ? "true" : "false") . ", got " . ($actual ? "true" : "false"));\n}\n\nfunction runTests(): void {\n    assertEqual(isPassing(60), true, "includes the exact pass mark");\n    // Add tests for 59, an ordinary passing score, and a score above 100.\n}`,
      solution: `<?php\nfunction isPassing(int $score): bool {\n    return $score >= 60 && $score <= 100;\n}\n\nfunction assertEqual(bool $actual, bool $expected, string $label): void {\n    if ($actual !== $expected) throw new RuntimeException($label . ": expected " . ($expected ? "true" : "false") . ", got " . ($actual ? "true" : "false"));\n}\n\nfunction runTests(): void {\n    assertEqual(isPassing(60), true, "includes the exact pass mark");\n    assertEqual(isPassing(59), false, "rejects the value below the pass mark");\n    assertEqual(isPassing(95), true, "accepts an ordinary passing score");\n    assertEqual(isPassing(101), false, "rejects a score above the valid range");\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /function\s+isPassing\s*\([\s\S]*?\$score\s*>=\s*60[\s\S]*?\$score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /assertEqual\s*\(\s*isPassing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*59\s*\))(?=[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /assertEqual\s*\(\s*isPassing\s*\(\s*101\s*\)/]
      ]
    },
    cpp: {
      filename: "testing.cpp", command: "Run your test suite and hidden acceptance checks",
      functionName: "isPassing", call: (score) => `isPassing(${score})`, run: "runTests();", print: (message) => `std::cout << ${JSON.stringify(message)} << '\\n';`,
      assertion: (call, expected, label) => `assertEqual(${call}, ${expected}, ${JSON.stringify(label)});`,
      starter: `#include <iostream>\n#include <stdexcept>\n#include <string>\n\nbool isPassing(int score) {\n    return score > 60 && score <= 100; // Deliberate boundary bug: 60 should pass.\n}\n\nvoid assertEqual(bool actual, bool expected, const std::string& label) {\n    if (actual != expected) throw std::runtime_error(label + ": expected " + (expected ? "true" : "false") + ", got " + (actual ? "true" : "false"));\n}\n\nvoid runTests() {\n    assertEqual(isPassing(60), true, "includes the exact pass mark");\n    // Add tests for 59, an ordinary passing score, and a score above 100.\n}`,
      solution: `#include <iostream>\n#include <stdexcept>\n#include <string>\n\nbool isPassing(int score) {\n    return score >= 60 && score <= 100;\n}\n\nvoid assertEqual(bool actual, bool expected, const std::string& label) {\n    if (actual != expected) throw std::runtime_error(label + ": expected " + (expected ? "true" : "false") + ", got " + (actual ? "true" : "false"));\n}\n\nvoid runTests() {\n    assertEqual(isPassing(60), true, "includes the exact pass mark");\n    assertEqual(isPassing(59), false, "rejects the value below the pass mark");\n    assertEqual(isPassing(95), true, "accepts an ordinary passing score");\n    assertEqual(isPassing(101), false, "rejects a score above the valid range");\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /bool\s+isPassing\s*\([\s\S]*?score\s*>=\s*60[\s\S]*?score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /assertEqual\s*\(\s*isPassing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /assertEqual\s*\(\s*isPassing\s*\(\s*59\s*\)[\s\S]*?assertEqual\s*\(\s*isPassing\s*\(\s*95\s*\)/],
        ["Test rejection above the valid range.", /assertEqual\s*\(\s*isPassing\s*\(\s*101\s*\)/]
      ]
    },
    csharp: {
      filename: "Testing.cs", command: "Run your test suite and hidden acceptance checks",
      functionName: "IsPassing", call: (score) => `TestingExercise.IsPassing(${score})`, run: "TestingExercise.RunTests();", print: (message) => `Console.WriteLine(${JSON.stringify(message)});`,
      assertion: (call, expected, label) => `TestingExercise.AssertEqual(${call}, ${expected}, ${JSON.stringify(label)});`,
      starter: `public static class TestingExercise {\n    public static bool IsPassing(int score) {\n        return score > 60 && score <= 100; // Deliberate boundary bug: 60 should pass.\n    }\n\n    public static void AssertEqual(bool actual, bool expected, string label) {\n        if (actual != expected) throw new InvalidOperationException($"{label}: expected {expected}, got {actual}");\n    }\n\n    public static void RunTests() {\n        AssertEqual(IsPassing(60), true, "includes the exact pass mark");\n        // Add tests for 59, an ordinary passing score, and a score above 100.\n    }\n}`,
      solution: `public static class TestingExercise {\n    public static bool IsPassing(int score) {\n        return score >= 60 && score <= 100;\n    }\n\n    public static void AssertEqual(bool actual, bool expected, string label) {\n        if (actual != expected) throw new InvalidOperationException($"{label}: expected {expected}, got {actual}");\n    }\n\n    public static void RunTests() {\n        AssertEqual(IsPassing(60), true, "includes the exact pass mark");\n        AssertEqual(IsPassing(59), false, "rejects the value below the pass mark");\n        AssertEqual(IsPassing(95), true, "accepts an ordinary passing score");\n        AssertEqual(IsPassing(101), false, "rejects a score above the valid range");\n    }\n}`,
      checks: [
        ["Define the score rule with an inclusive lower bound and a maximum of 100.", /IsPassing\s*\([\s\S]*?score\s*>=\s*60[\s\S]*?score\s*<=\s*100/],
        ["Keep a test for the exact boundary score 60.", /AssertEqual\s*\(\s*IsPassing\s*\(\s*60\s*\)\s*,\s*true/],
        ["Add tests for 59 and an ordinary passing score of 95.", /(?=[\s\S]*?AssertEqual\s*\(\s*IsPassing\s*\(\s*59\s*\))(?=[\s\S]*?AssertEqual\s*\(\s*IsPassing\s*\(\s*95\s*\))/],
        ["Test rejection above the valid range.", /AssertEqual\s*\(\s*IsPassing\s*\(\s*101\s*\)/]
      ]
    },
    sql: {
      filename: "testing.sql", command: "Run each SQL assertion against the score cases",
      starter: `-- Test rows: (score, expected_pass)\nWITH test_cases(score, expected_pass) AS (\n    VALUES (60, 1) -- The exact boundary currently fails. Add 59, 95, 0, 100, and 101.\n),\nresults AS (\n    SELECT score, expected_pass,\n           CASE WHEN score > 60 AND score <= 100 THEN 1 ELSE 0 END AS actual_pass\n    FROM test_cases\n)\nSELECT score, expected_pass, actual_pass,\n       CASE WHEN expected_pass = actual_pass THEN 'PASS' ELSE 'FAIL' END AS result\nFROM results\nORDER BY score;`,
      solution: `WITH test_cases(score, expected_pass) AS (\n    VALUES (60, 1), (59, 0), (95, 1), (0, 0), (100, 1), (101, 0)\n),\nresults AS (\n    SELECT score, expected_pass,\n           CASE WHEN score >= 60 AND score <= 100 THEN 1 ELSE 0 END AS actual_pass\n    FROM test_cases\n)\nSELECT score, expected_pass, actual_pass,\n       CASE WHEN expected_pass = actual_pass THEN 'PASS' ELSE 'FAIL' END AS result\nFROM results\nORDER BY score;`,
      checks: [
        ["Keep the exact boundary case (60, 1).", /\(\s*60\s*,\s*1\s*\)/],
        ["Add the just-below and ordinary passing cases (59, 0) and (95, 1).", /(?=[\s\S]*?\(\s*59\s*,\s*0\s*\))(?=[\s\S]*?\(\s*95\s*,\s*1\s*\))/],
        ["Add an out-of-range case (101, 0).", /\(\s*101\s*,\s*0\s*\)/],
        ["Compare the actual rule with the inclusive 60-to-100 range and return PASS or FAIL.", /score\s*>=\s*60\s+AND\s+score\s*<=\s*100[\s\S]*?CASE\s+WHEN\s+expected_pass\s*=\s*actual_pass\s+THEN\s+'PASS'\s+ELSE\s+'FAIL'/i]
      ]
    }
  };

  const labels = {
    typescript: "TypeScript", python: "Python", sql: "SQL", rust: "Rust", go: "Go",
    javascript: "JavaScript", java: "Java", php: "PHP", cpp: "C++", csharp: "C#"
  };
  const rangeCases = [
    { score: 0, expected: false }, { score: 59, expected: false },
    { score: 60, expected: true }, { score: 100, expected: true },
    { score: 101, expected: false }, { score: -1, expected: false }
  ];

  Object.entries(practice).forEach(([courseId, lessonData]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return;
    const unitId = `${courseId}-testing-practice`;
    if (course.units.some((unit) => unit.id === unitId)) return;

    const cases = courseId === "sql"
      ? rangeCases.filter(({ score }) => [0, 59, 60, 100, 101].includes(score)).map(({ score }) => ({
          name: `score ${score} has a passing assertion`,
          expectedIncludes: [`"score": ${score}`, '"result": "PASS"'],
          expectedExcludes: ['"result": "FAIL"']
        }))
      : [
          {
            name: "the learner-authored test suite passes",
            harness: `${lessonData.run}\n${lessonData.print("Student tests passed")}`,
            expectedOutput: "Student tests passed"
          },
          ...rangeCases.map(({ score, expected }) => ({
            name: `score ${score} returns ${expected}`,
            harness: `${lessonData.assertion(lessonData.call(score), expected, `acceptance score ${score}`)}\n${lessonData.print("Acceptance check passed")}`,
            expectedOutput: "Acceptance check passed"
          }))
        ];

    const tasks = lessonData.checks.map(([text, pattern], index) => ({
      id: `${unitId}-source-${index + 1}`,
      phase: index < 2 ? "Write and run focused tests" : "Cover edges and verify the rule",
      text,
      hint: "Name the input, expected result, and the rule that makes the result correct.",
      test: (code) => pattern.test(code)
    }));
    cases.forEach((test, index) => tasks.push({
      id: `${unitId}-behavior-${index + 1}`,
      phase: "Cover edges and verify the rule",
      text: `Run acceptance case: ${test.name}.`,
      hint: "A test should fail when actual behavior differs from its stated expectation. Check the test input and the inclusive boundary.",
      test: (_code, _stdout, _logs, result) => Boolean(result?.behaviorResults?.[index]?.passed)
    }));

    const lesson = {
      id: `${unitId}-lab`,
      title: `${labels[courseId]} testing practicum: write tests before fixing the rule`,
      badge: "TESTING LAB",
      filename: lessonData.filename,
      command: lessonData.command,
      runnerMode: "native",
      sourceCheckOnly: false,
      behavioralTests: cases,
      learningTopics: [
        "Turn a written rule into concrete input and expected-output pairs.",
        "Use a failing test to reveal an exact-boundary defect.",
        "Use red-green-refactor and boundary-value cases below, at, and above the rule edge.",
        "Keep assertions focused so a failure tells you what behavior broke.",
        "Keep regression cases and use test doubles only at useful dependency boundaries.",
        "Use the same test ideas with a language's standard testing framework."
      ],
      narrative: `<p>Testing is a way to describe what code promises and to check that promise with evidence. Start by running the supplied test; it should fail at the exact score boundary. Read the failure before editing the rule. Then add the missing tests, repair the function, and run your own suite followed by separate acceptance cases.</p><section class="lesson-study-card"><h2>Red, green, refactor</h2><ol><li><strong>Red:</strong> add or run the smallest assertion that exposes the missing inclusive boundary.</li><li><strong>Green:</strong> make the smallest behavior change that passes the assertion and existing checks.</li><li><strong>Refactor:</strong> improve names or structure while keeping the suite green.</li><li>For a threshold at 60, test 59, 60, and 61; also test the valid minimum and maximum and rejected out-of-range values.</li><li>Keep the defect case as a regression test so the repair stays protected.</li></ol></section><section class="lesson-study-card"><h2>Choose test boundaries deliberately</h2><p>This lab uses a tiny built-in assertion helper so it runs without installing a package. In a real project, translate the same cases to your language's test framework (for example, Go's <code>testing</code>, Python's <code>unittest</code> or pytest, Java's JUnit, or C#'s xUnit). Use a fake clock or service only when a test crosses a slow or nondeterministic boundary; keep a separate integration or contract check for the real adapter. Avoid mocking private helpers that are part of the implementation rather than the public behavior.</p></section><details class="lesson-recall"><summary>Hint: why does the first check fail?</summary><p>The pass mark is inclusive. Compare the current condition with the written rule for a score equal to 60. A useful suite also checks 59 and a value above the valid maximum.</p></details>`,
      starterCode: lessonData.starter,
      solutionCode: lessonData.solution,
      tasks
    };
    const review = {
      id: `${unitId}-review`,
      title: "Testing practice review",
      badge: "REVIEW",
      assessmentOnly: true,
      tasks: [],
      learningTopics: [],
      assessment: [
        { prompt: "Why should a test include the exact value at a rule boundary?", choices: ["It distinguishes inclusive rules from exclusive ones.", "It proves every input is correct.", "It replaces ordinary-value tests.", "It makes the function execute faster."], answer: 0, explanation: "An exact boundary case reveals whether the condition includes or excludes that value." },
        { prompt: "What makes an assertion useful when it fails?", choices: ["It names the behavior and compares a clear expected value with the actual value.", "It only checks that the program starts.", "It catches every possible defect in one check.", "It hides the input to keep the output short."], answer: 0, explanation: "A focused assertion and useful label make a failure easier to reproduce and diagnose." },
        { prompt: "After a test exposes a bug, what should remain in the test suite?", choices: ["A regression case that fails before the repair and passes after it.", "Only the corrected implementation.", "A larger random input with no expected result.", "No test, because the code now works."], answer: 0, explanation: "Keeping the case protects the repaired behavior from future regressions." },
        { prompt: "When is a fake or mock most useful?", choices: ["At a slow or nondeterministic external boundary, while a separate check still covers the real adapter contract.", "For every private helper so the test never runs production behavior.", "Whenever a test assertion is difficult to write.", "To replace all integration tests permanently."], answer: 0, explanation: "Test doubles make focused unit behavior predictable, but a separate integration or contract check is needed to verify that real components work together." }
      ],
      narrative: `<p><strong>Testing review.</strong> Explain how the failing boundary case exposed the defect, and why your suite includes values below, at, and above the boundary. Then identify one input you would add if the score range changed.</p>`
    };
    course.units.push({ id: unitId, title: "Professional Practice: Test-Writing Lab", lessons: [lesson, review] });
  });
})();
