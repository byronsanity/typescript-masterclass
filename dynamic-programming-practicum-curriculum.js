/* A bottom-up dynamic-programming lab for all ten language tracks. */
(() => {
  const practice = {
    javascript: {
      filename: "dynamic-programming.js", command: "Run the dynamic-programming cases",
      starter: `function minCoins(coins, target) {\n  // TODO: build a table of the best answer for every amount from 0 to target.\n  return -1;\n}`,
      solution: `function minCoins(coins, target) {\n  const dp = Array(target + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let amount = 1; amount <= target; amount += 1) {\n    for (const coin of coins) {\n      if (coin <= amount) dp[amount] = Math.min(dp[amount], dp[amount - coin] + 1);\n    }\n  }\n  return Number.isFinite(dp[target]) ? dp[target] : -1;\n}`,
      harness: (p) => `console.log(minCoins(${JSON.stringify(p.coins)}, ${p.target}));`,
      checks: [
        ["Initialize one table entry for every amount, using Infinity for unknown answers.", /Array\s*\(\s*target\s*\+\s*1\s*\)\.fill\s*\(\s*Infinity\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /dp\s*\[\s*amount\s*\]\s*=\s*Math\.min\s*\(\s*dp\s*\[\s*amount\s*\]\s*,\s*dp\s*\[\s*amount\s*-\s*coin\s*\]\s*\+\s*1/],
        ["Return -1 when the target amount remains unreachable.", /Number\.isFinite\s*\(\s*dp\s*\[\s*target\s*\]\s*\)[\s\S]*?-1/],
        ["Keep minCoins as the public function contract.", /function\s+minCoins\s*\(\s*coins\s*,\s*target\s*\)/]
      ]
    },
    typescript: {
      filename: "dynamic-programming.ts", command: "Run the dynamic-programming cases",
      starter: `function minCoins(coins: number[], target: number): number {\n  // TODO: build a table of the best answer for every amount from 0 to target.\n  return -1;\n}`,
      solution: `function minCoins(coins: number[], target: number): number {\n  const dp: number[] = Array(target + 1).fill(Number.POSITIVE_INFINITY);\n  dp[0] = 0;\n  for (let amount = 1; amount <= target; amount += 1) {\n    for (const coin of coins) {\n      if (coin <= amount) dp[amount] = Math.min(dp[amount], dp[amount - coin] + 1);\n    }\n  }\n  return Number.isFinite(dp[target]) ? dp[target] : -1;\n}`,
      harness: (p) => `console.log(minCoins(${JSON.stringify(p.coins)}, ${p.target}));`,
      checks: [
        ["Initialize a typed table with one entry per amount and infinity for unknown answers.", /const\s+dp\s*:\s*number\[\]\s*=\s*Array\s*\(\s*target\s*\+\s*1\s*\)\.fill\s*\(\s*Number\.POSITIVE_INFINITY\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /dp\s*\[\s*amount\s*\]\s*=\s*Math\.min\s*\(\s*dp\s*\[\s*amount\s*\]\s*,\s*dp\s*\[\s*amount\s*-\s*coin\s*\]\s*\+\s*1/],
        ["Return -1 when the target amount remains unreachable.", /Number\.isFinite\s*\(\s*dp\s*\[\s*target\s*\]\s*\)[\s\S]*?-1/],
        ["Keep the typed minCoins function contract.", /function\s+minCoins\s*\(\s*coins\s*:\s*number\[\]\s*,\s*target\s*:\s*number\s*\)\s*:\s*number/]
      ]
    },
    python: {
      filename: "dynamic-programming.py", command: "Run the dynamic-programming cases",
      starter: `def min_coins(coins: list[int], target: int) -> int:\n    # TODO: build a table of the best answer for every amount from 0 to target.\n    return -1`,
      solution: `def min_coins(coins: list[int], target: int) -> int:\n    infinity = float("inf")\n    dp = [infinity] * (target + 1)\n    dp[0] = 0\n    for amount in range(1, target + 1):\n        for coin in coins:\n            if coin <= amount:\n                dp[amount] = min(dp[amount], dp[amount - coin] + 1)\n    return -1 if dp[target] == infinity else int(dp[target])`,
      harness: (p) => `print(min_coins([${p.coins.join(", ")}], ${p.target}))`,
      checks: [
        ["Initialize one table entry for every amount, using infinity for unknown answers.", /infinity\s*=\s*float\s*\(\s*["']inf["']\s*\)[\s\S]*dp\s*=\s*\[\s*infinity\s*\]\s*\*\s*\(\s*target\s*\+\s*1\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /dp\s*\[\s*amount\s*\]\s*=\s*min\s*\(\s*dp\s*\[\s*amount\s*\]\s*,\s*dp\s*\[\s*amount\s*-\s*coin\s*\]\s*\+\s*1/],
        ["Return -1 when the target amount remains unreachable.", /return\s+-1\s+if\s+dp\s*\[\s*target\s*\]\s*==\s*infinity/],
        ["Keep min_coins as the typed function contract.", /def\s+min_coins\s*\(\s*coins\s*:\s*list\[int\]\s*,\s*target\s*:\s*int\s*\)\s*->\s*int/]
      ]
    },
    rust: {
      filename: "dynamic-programming.rs", command: "Run the dynamic-programming cases",
      starter: `fn min_coins(coins: &[usize], target: usize) -> i32 {\n    // TODO: build a table of the best answer for every amount from 0 to target.\n    -1\n}`,
      solution: `fn min_coins(coins: &[usize], target: usize) -> i32 {\n    let mut dp = vec![usize::MAX; target + 1];\n    dp[0] = 0;\n    for amount in 1..=target {\n        for &coin in coins {\n            if coin <= amount && dp[amount - coin] != usize::MAX {\n                dp[amount] = dp[amount].min(dp[amount - coin] + 1);\n            }\n        }\n    }\n    if dp[target] == usize::MAX { -1 } else { dp[target] as i32 }\n}`,
      harness: (p) => `fn main() { let coins: Vec<usize> = vec![${p.coins.join(", ")}]; println!("{}", min_coins(&coins, ${p.target})); }`,
      checks: [
        ["Initialize one table entry per amount with a sentinel for unreachable answers.", /vec!\s*\[\s*usize::MAX\s*;\s*target\s*\+\s*1\s*\]/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a reachable smaller amount plus one coin.", /dp\s*\[\s*amount\s*-\s*coin\s*\][\s\S]*?dp\s*\[\s*amount\s*\]\s*=\s*dp\s*\[\s*amount\s*\]\.min/],
        ["Return -1 when the target amount remains unreachable.", /if\s+dp\s*\[\s*target\s*\]\s*==\s*usize::MAX\s*\{\s*-1/],
        ["Keep min_coins accepting borrowed coin denominations.", /fn\s+min_coins\s*\(\s*coins\s*:\s*&\[usize\]\s*,\s*target\s*:\s*usize\s*\)\s*->\s*i32/]
      ]
    },
    go: {
      filename: "dynamic-programming.go", command: "Run the dynamic-programming cases",
      starter: `package main\n\nimport "fmt"\n\nfunc minCoins(coins []int, target int) int {\n\t// TODO: build a table of the best answer for every amount from 0 to target.\n\treturn -1\n}`,
      solution: `package main\n\nimport "fmt"\n\nfunc minCoins(coins []int, target int) int {\n\tunreachable := target + 1\n\tdp := make([]int, target+1)\n\tfor index := range dp { dp[index] = unreachable }\n\tdp[0] = 0\n\tfor amount := 1; amount <= target; amount++ {\n\t\tfor _, coin := range coins {\n\t\t\tif coin <= amount && dp[amount-coin]+1 < dp[amount] {\n\t\t\t\tdp[amount] = dp[amount-coin] + 1\n\t\t\t}\n\t\t}\n\t}\n\tif dp[target] == unreachable { return -1 }\n\treturn dp[target]\n}`,
      harness: (p) => `func main() { coins := []int{${p.coins.join(", ")}}; fmt.Print(minCoins(coins, ${p.target})) }`,
      checks: [
        ["Initialize one table entry per amount with a sentinel for unreachable answers.", /unreachable\s*:=\s*target\s*\+\s*1[\s\S]*dp\s*:=\s*make\s*\(\s*\[\]int\s*,\s*target\s*\+\s*1\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /dp\s*\[\s*amount\s*-\s*coin\s*\]\s*\+\s*1\s*<\s*dp\s*\[\s*amount\s*\]/],
        ["Return -1 when the target amount remains unreachable.", /dp\s*\[\s*target\s*\]\s*==\s*unreachable[\s\S]*?return\s+-1/],
        ["Keep minCoins as the function callers use.", /func\s+minCoins\s*\(\s*coins\s+\[\]int\s*,\s*target\s+int\s*\)\s+int/]
      ]
    },
    java: {
      filename: "DynamicProgramming.java", command: "Run the dynamic-programming cases",
      starter: `final class DynamicProgrammingExercise {\n    static int minCoins(int[] coins, int target) {\n        // TODO: build a table of the best answer for every amount from 0 to target.\n        return -1;\n    }\n}`,
      solution: `import java.util.Arrays;\n\nfinal class DynamicProgrammingExercise {\n    static int minCoins(int[] coins, int target) {\n        int unreachable = target + 1;\n        int[] dp = new int[target + 1];\n        Arrays.fill(dp, unreachable);\n        dp[0] = 0;\n        for (int amount = 1; amount <= target; amount++) {\n            for (int coin : coins) {\n                if (coin <= amount) dp[amount] = Math.min(dp[amount], dp[amount - coin] + 1);\n            }\n        }\n        return dp[target] == unreachable ? -1 : dp[target];\n    }\n}`,
      harness: (p) => `public class Main { public static void main(String[] args) { int[] coins = new int[]{${p.coins.join(", ")}}; System.out.print(DynamicProgrammingExercise.minCoins(coins, ${p.target})); } }`,
      checks: [
        ["Initialize one table entry per amount and fill unknown answers with a sentinel.", /int\s+unreachable\s*=\s*target\s*\+\s*1[\s\S]*Arrays\.fill\s*\(\s*dp\s*,\s*unreachable\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /Math\.min\s*\(\s*dp\s*\[\s*amount\s*\]\s*,\s*dp\s*\[\s*amount\s*-\s*coin\s*\]\s*\+\s*1/],
        ["Return -1 when the target amount remains unreachable.", /dp\s*\[\s*target\s*\]\s*==\s*unreachable\s*\?\s*-1/],
        ["Keep minCoins as the function callers use.", /static\s+int\s+minCoins\s*\(\s*int\[\]\s+coins\s*,\s*int\s+target\s*\)/]
      ]
    },
    php: {
      filename: "dynamic-programming.php", command: "Run the dynamic-programming cases",
      starter: `<?php\nfunction minCoins(array $coins, int $target): int {\n    // TODO: build a table of the best answer for every amount from 0 to target.\n    return -1;\n}`,
      solution: `<?php\nfunction minCoins(array $coins, int $target): int {\n    $unreachable = $target + 1;\n    $dp = array_fill(0, $target + 1, $unreachable);\n    $dp[0] = 0;\n    for ($amount = 1; $amount <= $target; $amount++) {\n        foreach ($coins as $coin) {\n            if ($coin <= $amount) $dp[$amount] = min($dp[$amount], $dp[$amount - $coin] + 1);\n        }\n    }\n    return $dp[$target] === $unreachable ? -1 : $dp[$target];\n}`,
      harness: (p) => `echo minCoins([${p.coins.join(", ")}], ${p.target});`,
      checks: [
        ["Initialize one table entry per amount with a sentinel for unreachable answers.", /\$unreachable\s*=\s*\$target\s*\+\s*1[\s\S]*\$dp\s*=\s*array_fill\s*\(\s*0\s*,\s*\$target\s*\+\s*1\s*,\s*\$unreachable\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /\$dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /\$dp\s*\[\s*\$amount\s*\]\s*=\s*min\s*\(\s*\$dp\s*\[\s*\$amount\s*\]\s*,\s*\$dp\s*\[\s*\$amount\s*-\s*\$coin\s*\]\s*\+\s*1/],
        ["Return -1 when the target amount remains unreachable.", /\$dp\s*\[\s*\$target\s*\]\s*===\s*\$unreachable\s*\?\s*-1/],
        ["Keep the typed minCoins function contract.", /function\s+minCoins\s*\(\s*array\s+\$coins\s*,\s*int\s+\$target\s*\)\s*:\s*int/]
      ]
    },
    cpp: {
      filename: "dynamic-programming.cpp", command: "Run the dynamic-programming cases",
      starter: `#include <vector>\n\nint minCoins(const std::vector<int>& coins, int target) {\n    // TODO: build a table of the best answer for every amount from 0 to target.\n    return -1;\n}`,
      solution: `#include <algorithm>\n#include <vector>\n\nint minCoins(const std::vector<int>& coins, int target) {\n    const int unreachable = target + 1;\n    std::vector<int> dp(target + 1, unreachable);\n    dp[0] = 0;\n    for (int amount = 1; amount <= target; ++amount) {\n        for (int coin : coins) {\n            if (coin <= amount) dp[amount] = std::min(dp[amount], dp[amount - coin] + 1);\n        }\n    }\n    return dp[target] == unreachable ? -1 : dp[target];\n}`,
      harness: (p) => `#include <iostream>\nint main() { std::vector<int> coins{${p.coins.join(", ")}}; std::cout << minCoins(coins, ${p.target}); }`,
      checks: [
        ["Initialize one table entry per amount with a sentinel for unreachable answers.", /const\s+int\s+unreachable\s*=\s*target\s*\+\s*1[\s\S]*std::vector<int>\s+dp\s*\(\s*target\s*\+\s*1\s*,\s*unreachable\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /std::min\s*\(\s*dp\s*\[\s*amount\s*\]\s*,\s*dp\s*\[\s*amount\s*-\s*coin\s*\]\s*\+\s*1/],
        ["Return -1 when the target amount remains unreachable.", /dp\s*\[\s*target\s*\]\s*==\s*unreachable\s*\?\s*-1/],
        ["Keep minCoins accepting a const vector reference.", /int\s+minCoins\s*\(\s*const\s+std::vector<int>&\s+coins\s*,\s*int\s+target\s*\)/]
      ]
    },
    csharp: {
      filename: "DynamicProgramming.cs", command: "Run the dynamic-programming cases",
      starter: `public static class DynamicProgrammingExercise {\n    public static int MinCoins(int[] coins, int target) {\n        // TODO: build a table of the best answer for every amount from 0 to target.\n        return -1;\n    }\n}`,
      solution: `using System;\n\npublic static class DynamicProgrammingExercise {\n    public static int MinCoins(int[] coins, int target) {\n        int unreachable = target + 1;\n        int[] dp = new int[target + 1];\n        Array.Fill(dp, unreachable);\n        dp[0] = 0;\n        for (int amount = 1; amount <= target; amount++) {\n            foreach (int coin in coins) {\n                if (coin <= amount) dp[amount] = Math.Min(dp[amount], dp[amount - coin] + 1);\n            }\n        }\n        return dp[target] == unreachable ? -1 : dp[target];\n    }\n}`,
      harness: (p) => `public class Program { public static void Main() { int[] coins = new int[] { ${p.coins.join(", ")} }; Console.Write(DynamicProgrammingExercise.MinCoins(coins, ${p.target})); } }`,
      checks: [
        ["Initialize one table entry per amount and fill unknown answers with a sentinel.", /int\s+unreachable\s*=\s*target\s*\+\s*1[\s\S]*Array\.Fill\s*\(\s*dp\s*,\s*unreachable\s*\)/],
        ["Use zero coins as the base answer for amount zero.", /dp\s*\[\s*0\s*\]\s*=\s*0/],
        ["Build each answer from a smaller amount plus one coin.", /Math\.Min\s*\(\s*dp\s*\[\s*amount\s*\]\s*,\s*dp\s*\[\s*amount\s*-\s*coin\s*\]\s*\+\s*1/],
        ["Return -1 when the target amount remains unreachable.", /dp\s*\[\s*target\s*\]\s*==\s*unreachable\s*\?\s*-1/],
        ["Keep MinCoins as the public function contract.", /static\s+int\s+MinCoins\s*\(\s*int\[\]\s+coins\s*,\s*int\s+target\s*\)/]
      ]
    },
    sql: {
      filename: "dynamic-programming.sql", command: "Run the recursive coin-state cases",
      starter: `-- coin_values(denomination) contains positive integer coin values.\n-- search_settings(target) contains one target amount.\nSELECT -1 AS minimum_coins;`,
      solution: `WITH RECURSIVE possibilities(amount, coins_used) AS (\n    SELECT 0, 0\n    UNION\n    SELECT possibilities.amount + coin_values.denomination, possibilities.coins_used + 1\n    FROM possibilities\n    CROSS JOIN coin_values\n    WHERE possibilities.amount + coin_values.denomination <= (SELECT target FROM search_settings)\n)\nSELECT COALESCE((\n    SELECT MIN(coins_used)\n    FROM possibilities\n    WHERE amount = (SELECT target FROM search_settings)\n), -1) AS minimum_coins;`,
      checks: [
        ["Use a recursive CTE whose initial state is amount zero with zero coins.", /WITH\s+RECURSIVE\s+possibilities[\s\S]*SELECT\s+0\s*,\s*0/i],
        ["Expand a state by adding one positive coin denomination.", /possibilities\.amount\s*\+\s*coin_values\.denomination[\s\S]*coins_used\s*\+\s*1/i],
        ["Keep recursive amounts at or below the configured target.", /WHERE\s+possibilities\.amount\s*\+\s*coin_values\.denomination\s*<=\s*\(SELECT\s+target\s+FROM\s+search_settings\)/i],
        ["Find the smallest coin count that reaches the target.", /SELECT\s+MIN\s*\(\s*coins_used\s*\)[\s\S]*amount\s*=\s*\(SELECT\s+target\s+FROM\s+search_settings\)/i],
        ["Return -1 when no combination reaches the target.", /COALESCE\s*\([\s\S]*?-1\s*\)\s+AS\s+minimum_coins/i]
      ]
    }
  };

  const labels = {
    typescript: "TypeScript", python: "Python", sql: "SQL", rust: "Rust", go: "Go",
    javascript: "JavaScript", java: "Java", php: "PHP", cpp: "C++", csharp: "C#"
  };
  const problems = [
    { name: "greedy choice is not optimal", coins: [1, 3, 4], target: 6, expected: 2 },
    { name: "zero target", coins: [2, 5], target: 0, expected: 0 },
    { name: "unreachable target", coins: [2, 4], target: 3, expected: -1 },
    { name: "combine equal denominations", coins: [1, 4, 5], target: 8, expected: 2 },
    { name: "exact single coin", coins: [3, 7], target: 7, expected: 1 }
  ];

  Object.entries(practice).forEach(([courseId, lessonData]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return;
    const unitId = `${courseId}-dynamic-programming-practice`;
    if (course.units.some((unit) => unit.id === unitId)) return;

    const cases = courseId === "sql"
      ? problems.map((problem) => {
          const coinRows = problem.coins.map((coin) => `(${coin})`).join(", ");
          const prefix = `CREATE TABLE coin_values (denomination INTEGER NOT NULL CHECK (denomination > 0));${coinRows ? ` INSERT INTO coin_values VALUES ${coinRows};` : ""} CREATE TABLE search_settings (target INTEGER NOT NULL CHECK (target >= 0)); INSERT INTO search_settings VALUES (${problem.target});`;
          return { name: problem.name, prefix, expectedIncludes: [`"minimum_coins": ${problem.expected}`] };
        })
      : problems.map((problem) => ({
          name: problem.name,
          harness: lessonData.harness(problem),
          expectedOutput: String(problem.expected)
        }));

    const tasks = lessonData.checks.map(([text, pattern], index) => ({
      id: `${unitId}-source-${index + 1}`,
      phase: index < 2 ? "Define the recurrence" : "Handle unreachable states and verify",
      text,
      hint: "Define dp[amount] as the fewest coins needed to make that amount. Start from dp[0] = 0 and reuse smaller answers.",
      test: (code) => pattern.test(code)
    }));
    cases.forEach((test, index) => tasks.push({
      id: `${unitId}-behavior-${index + 1}`,
      phase: "Handle unreachable states and verify",
      text: `Run the dynamic-programming case: ${test.name}.`,
      hint: "The greedy largest-coin choice fails for some denominations. Compare all usable smaller subproblems and keep the minimum.",
      test: (_code, _stdout, _logs, result) => Boolean(result?.behaviorResults?.[index]?.passed)
    }));

    const lesson = {
      id: `${unitId}-lab`,
      title: `${labels[courseId]} dynamic programming lab: minimum coin change`,
      badge: "DYNAMIC PROGRAMMING LAB",
      filename: lessonData.filename,
      command: lessonData.command,
      runnerMode: "native",
      sourceCheckOnly: false,
      behavioralTests: cases,
      learningTopics: [
        "Recognize overlapping subproblems in a change-making problem.",
        "Define dp[amount] as the minimum coins required for that amount.",
        "Set the base state and build each answer from smaller amounts.",
        "Represent unreachable states without confusing them with valid answers.",
        "Explain why greedy choice can fail and estimate O(target × coin count) time."
      ],
      narrative: `<p>Given positive coin denominations and a non-negative target, return the fewest coins needed to make the target exactly, or <code>-1</code> if it cannot be made. For coins <code>[1, 3, 4]</code> and target <code>6</code>, choosing the largest coin first gives 4 + 1 + 1 (three coins), while the best answer is 3 + 3 (two coins). So a greedy choice is not always correct.</p><section class="lesson-study-card"><h2>Bottom-up dynamic programming</h2><ol><li>Define <code>dp[x]</code> as the fewest coins needed to make amount <code>x</code>.</li><li>Set the base case: <code>dp[0] = 0</code>.</li><li>Initialize every other amount as unreachable.</li><li>For each amount, try every coin no larger than it. A candidate uses <code>dp[amount - coin] + 1</code> coins.</li><li>Keep the minimum candidate. If the target remains unreachable, return <code>-1</code>.</li><li>Trace the table for target 6 before trusting the implementation.</li></ol></section><p>The table takes <code>O(target × number of denominations)</code> time and <code>O(target)</code> space. The SQL version explores reachable states with a recursive CTE and takes the minimum; it demonstrates recursive state search, but is not an efficient substitute for the iterative DP table on large targets.</p><details class="lesson-recall"><summary>Hint: what does one table cell mean?</summary><p>Write down the meaning of <code>dp[x]</code> in one sentence first. Then every transition must reach a smaller amount whose answer is already known.</p></details>`,
      starterCode: lessonData.starter,
      solutionCode: lessonData.solution,
      tasks
    };
    const review = {
      id: `${unitId}-review`,
      title: "Dynamic programming review",
      badge: "REVIEW",
      assessmentOnly: true,
      tasks: [],
      learningTopics: [],
      assessment: [
        { prompt: "What does dp[x] represent in this solution?", choices: ["The minimum number of coins needed to make amount x.", "The largest coin smaller than x.", "The number of denominations provided.", "The total number of ways to order all coins."], answer: 0, explanation: "A precise state definition makes the recurrence and base case understandable." },
        { prompt: "Why can choosing the largest coin first give the wrong answer?", choices: ["A local choice can prevent a globally minimal combination, as coins 1, 3, 4 show for target 6.", "Coins must always be tried in ascending order.", "Dynamic programming only works when all coins are equal.", "The target amount must be prime."], answer: 0, explanation: "Greedy choice needs a proof; it is not correct for every denomination system." },
        { prompt: "What is the running time of the bottom-up algorithm?", choices: ["O(target × number of denominations).", "O(log target) for any coin set.", "O(number of denominations) regardless of target.", "O(target squared × number of denominations) for this recurrence."], answer: 0, explanation: "The algorithm visits each amount and tries each denomination once." }
      ],
      narrative: `<p><strong>Dynamic programming review.</strong> Explain the state, base case, recurrence, and unreachable sentinel. Then give a denomination set where greedy fails and compare the table's time and space costs.</p>`
    };
    course.units.push({ id: unitId, title: "Algorithms: Dynamic Programming and State", lessons: [lesson, review] });
  });
})();
