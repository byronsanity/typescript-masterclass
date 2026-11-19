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
  const dpDerivationGuide = `
<section class="lesson-study-card">
  <h2>Derive the recurrence before writing a table</h2>
  <ol>
  <li>
  <strong>Brute-force recurrence.</strong> Let <code>F(a)</code> be the fewest unlimited positive-denomination coins that make amount <code>a</code>. Set <code>F(0)=0</code>. For positive <code>a</code>, use <code>F(a) = min(1 + F(a-c))</code> over denominations satisfying <code>0 &lt; c &lt;= a</code>. If there are no reachable candidates, <code>F(a)</code> is unreachable. This follows from the last coin in any optimal solution: remove that coin and the remaining coins must be an optimal solution for the smaller amount.</li>
  <li>
  <strong>See overlap in the recursion tree.</strong> For coins <code>[1, 3, 4]</code>, <code>F(6)</code> branches to <code>F(5)</code>, <code>F(3)</code>, and <code>F(2)</code>. The <code>F(5)</code> branch itself asks for <code>F(4)</code>, <code>F(2)</code>, and <code>F(1)</code>; <code>F(4)</code> asks for <code>F(3)</code>, <code>F(1)</code>, and <code>F(0)</code>. The same amounts recur along different paths. Plain recursion repeats their work, producing an exponentially growing call tree in the worst case.</li>
  <li>
  <strong>Define state and bases.</strong> In the implementation, <code>dp[a]</code> means the minimum number of coins for exactly amount <code>a</code>. <code>dp[0]=0</code>. All other states begin unreachable, not zero: zero would falsely claim every amount is already solved. The input contract is integer target at least zero and strictly positive integer denominations. The runnable functions assume this contract; validate external input before table allocation in a production API.</li>
  <li>
  <strong>Compare memoization and tabulation.</strong> Top-down memoization applies the recurrence only when a state is first requested and caches it; bottom-up tabulation fills amounts in increasing order, so every smaller dependency is ready. For <code>[1,3,4]</code>, both yield this same value table:</li>
  <li>
  <strong>Inspect space before compressing.</strong> This problem already stores one dimension, <code>0…target</code>, so the normal implementation uses <code>O(target)</code> space and there is no second row to discard. Every earlier amount may be a dependency. A bounded rolling window is possible only when the maximum denomination is bounded and value-only output is enough; retaining reconstruction choices needs predecessor data too. Compression is valid only after proving no future state needs an overwritten value.</li>
  </ol>
  <table>
  <thead>
  <tr>
  <th>Amount a</th>
  <th>0</th>
  <th>1</th>
  <th>2</th>
  <th>3</th>
  <th>4</th>
  <th>5</th>
  <th>6</th>
  </tr>
  </thead>
  <tbody>
  <tr>
  <th>dp[a]</th>
  <td>0</td>
  <td>1</td>
  <td>2</td>
  <td>1</td>
  <td>1</td>
  <td>2</td>
  <td>2</td>
  </tr>
  <tr>
  <th>One optimal last coin</th>
  <td>—</td>
  <td>1</td>
  <td>1</td>
  <td>3</td>
  <td>4</td>
  <td>1</td>
  <td>3</td>
  </tr>
  </tbody>
  </table>
  <p>
  <strong>Bottom-up trace:</strong> amount 0 is the base. At 1, coin 1 gives 1. At 2, <code>dp[1]+1=2</code>. At 3, coin 3 gives <code>dp[0]+1=1</code>. At 4, coin 4 gives 1. At 5, coin 1 after amount 4 gives 2. At 6, coin 3 after amount 3 gives 2. Following the stored last coin for 6 gives 6→3→0, or coins [3,3].</p>
  <p>
  <strong>Top-down trace:</strong> call <code>F(6)</code>; request smaller amounts; the first request for <code>F(2)</code> computes and stores 2; a later branch reads that cached value instead of expanding its subtree again. Memoization changes repeated work, not the recurrence or answer. Both approaches take <code>O(target × numberOfCoins)</code> time and <code>O(target)</code> table space. Top-down also uses call-stack depth proportional to the longest dependency chain; bottom-up avoids recursion depth.</p>
  </section>
  <section class="lesson-study-card">
  <h2>Boundary traps and proof obligations</h2>
  <ul>
  <li>
  <strong>Empty inputs:</strong> no denominations with target 0 returns 0; no denominations with a positive target is unreachable (<code>-1</code>). An empty input collection is not the same as a zero answer for every target.</li>
  <li>
  <strong>Negative or zero values:</strong> reject negative targets and non-positive/non-integer denominations at the boundary. Zero creates a self-transition; a negative denomination moves away from the smaller-state ordering and can cause invalid indexing or destroy termination. If a different DP problem permits negative costs, prove its state graph is still acyclic or handle cycles explicitly.</li>
  <li>
  <strong>Sentinel arithmetic:</strong> never assume an unreachable marker is safe to add to. Check that the predecessor is reachable before adding one; otherwise a maximum integer sentinel can overflow, wrap, trap, or trigger language-specific undefined behavior. Also ensure <code>target + 1</code> and table allocation fit the runtime's integer and memory limits. JavaScript's <code>Infinity + 1</code> remains infinity, but that does not make an enormous array feasible.</li>
  <li>
  <strong>Unreachable states:</strong> distinguish a real answer from the sentinel at every transition and at the return boundary. Test a denomination set such as <code>[2,4]</code> with target 3.</li>
  <li>
  <strong>Value versus path:</strong> the minimum count alone does not identify which coins were chosen. Store <code>choice[a] = c</code> whenever a candidate improves <code>dp[a]</code>; then start at the target and repeatedly subtract <code>choice[a]</code> until zero. Validate that each choice is present and that following it reaches the base. Define deterministic tie-breaking if callers expect a stable plan.</li>
  <li>
  <strong>Unlimited versus one-use items:</strong> this recurrence allows reusing a denomination. A 0/1 variant needs an item dimension or a carefully ordered one-dimensional update; the loop direction changes which items may be reused.</li>
  </ul>
  <p>
  <strong>Transfer drill:</strong> before coding a new DP problem, write (a) the brute-force recurrence, (b) one repeated subtree, (c) a sentence defining each state and its bases, (d) a short memo/table trace, and (e) the live dependency frontier that makes a proposed compression safe. Then add empty, boundary, unreachable, and reconstruction tests before optimizing.</p>
  </section>
`;
  const problems = [
    { name: "greedy choice is not optimal", coins: [1, 3, 4], target: 6, expected: 2 },
    { name: "zero target", coins: [2, 5], target: 0, expected: 0 },
    { name: "empty denominations and zero target", coins: [], target: 0, expected: 0 },
    { name: "empty denominations and positive target", coins: [], target: 5, expected: -1 },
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
        "Derive a brute-force recurrence by conditioning on the last coin.",
        "Trace overlapping recursive states and explain why memoization avoids repeated expansion.",
        "Define dp[amount], base cases, and unreachable states precisely.",
        "Trace top-down memoization and bottom-up tabulation for the same input.",
        "Prove which stored states can be discarded before applying space optimization.",
        "Test empty inputs, invalid negative values, overflow boundaries, and unreachable targets.",
        "Store predecessor choices when the required output is an actual solution path, not only its value."
      ],
      narrative: `<p>Given positive integer coin denominations and a non-negative target, return the fewest coins needed to make the target exactly, or <code>-1</code> if it cannot be made. For coins <code>[1, 3, 4]</code> and target <code>6</code>, choosing the largest coin first gives 4 + 1 + 1 (three coins), while the best answer is 3 + 3 (two coins). A greedy choice therefore needs a proof and does not work for every denomination set. The editor examples use the selected track's native runner; the recurrence and tables below are walkthrough material.</p>${dpDerivationGuide}<p>The implementation runs in <code>O(target &times; number of denominations)</code> time and <code>O(target)</code> space. The SQL version explores reachable states with a recursive CTE; it demonstrates the state relation, but is not an efficient substitute for an iterative DP table on large targets.</p><details class="lesson-recall"><summary>Hint: what does one table cell mean?</summary><p>Write down the meaning of <code>dp[x]</code> in one sentence first. Then justify why each transition moves to a smaller amount that is already solved.</p></details>`,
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
        { prompt: "What is the running time of the bottom-up algorithm?", choices: ["O(target x number of denominations).", "O(log target) for any coin set.", "O(number of denominations) regardless of target.", "O(target squared x number of denominations) for this recurrence."], answer: 0, explanation: "The algorithm visits each amount and tries each denomination once." },

        { prompt: "Why is dp[0] equal to zero while other states begin unreachable?", choices: ["Making amount zero needs no coins, while an uncomputed positive amount must not be mistaken for a valid zero-cost answer.", "Every positive amount also has a zero-coin answer until visited.", "The first denomination must always be zero.", "It allows negative targets to index the table."], answer: 0, explanation: "A state definition and base case encode the problem's contract; the sentinel distinguishes unknown or impossible states." },
        { prompt: "What does a value-only DP table omit when asked to return an actual coin sequence?", choices: ["The predecessor choice for each improved amount; store a chosen coin or parent state and follow it back to zero.", "The target amount itself.", "The number of denominations.", "The time complexity."], answer: 0, explanation: "Optimal values do not retain which transition produced them unless choices or predecessor links are recorded." },
        { prompt: "Why must a transition check whether its predecessor is reachable before adding one to a sentinel?", choices: ["A fixed-width sentinel may overflow or wrap, and unreachable must not become a candidate answer.", "All integer additions are prohibited in DP.", "The sentinel is always smaller than every valid answer.", "It changes an unlimited-coin recurrence into a 0/1 recurrence."], answer: 0, explanation: "Sentinel arithmetic is language- and representation-dependent; guard it and preserve the unreachable meaning." },
        { prompt: "What should the empty-denomination cases return for this contract?", choices: ["0 for target 0 and -1 for a positive target.", "-1 for both targets.", "0 for every target.", "An arbitrary result because the table has no states."], answer: 0, explanation: "The base amount is reachable with zero coins; a positive amount cannot be made without any denomination." }
      ],
      narrative: `<p><strong>Dynamic programming review.</strong> Re-derive the recurrence without looking, draw one repeated subtree, define the state and bases, trace both evaluation orders, then justify any proposed compression from the dependency frontier. Explain how you would reconstruct choices and which empty, invalid, overflow, and unreachable cases your tests cover.</p>`
    };
    course.units.push({ id: unitId, title: "Algorithms: Dynamic Programming and State", lessons: [lesson, review] });
  });
})();
