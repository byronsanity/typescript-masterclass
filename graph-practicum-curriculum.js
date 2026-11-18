/* Hands-on breadth-first search practice for all ten language tracks. */
(() => {
  const practice = {
    javascript: {
      filename: "graph.js", command: "Run the graph cases",
      starter: `function shortestPathDistance(vertexCount, edges, start, target) {\n  const graph = Array.from({ length: vertexCount }, () => []);\n  for (const [from, to] of edges) graph[from].push(to);\n  // TODO: use breadth-first search; return -1 when target cannot be reached.\n  return -1;\n}`,
      solution: `function shortestPathDistance(vertexCount, edges, start, target) {\n  const graph = Array.from({ length: vertexCount }, () => []);\n  for (const [from, to] of edges) graph[from].push(to);\n  const distance = Array(vertexCount).fill(-1);\n  const queue = [start];\n  let head = 0;\n  distance[start] = 0;\n  while (head < queue.length) {\n    const node = queue[head++];\n    if (node === target) return distance[node];\n    for (const neighbor of graph[node]) {\n      if (distance[neighbor] !== -1) continue;\n      distance[neighbor] = distance[node] + 1;\n      queue.push(neighbor);\n    }\n  }\n  return -1;\n}`,
      harness: (p) => `console.log(shortestPathDistance(${p.vertexCount}, ${JSON.stringify(p.edges)}, ${p.start}, ${p.target}));`,
      checks: [
        ["Track visited vertices with a distance array initialized to -1.", /const\s+distance\s*=\s*Array\s*\(\s*vertexCount\s*\)\.fill\s*\(\s*-1\s*\)/],
        ["Use a FIFO queue and process it until empty.", /const\s+queue\s*=\s*\[\s*start\s*\][\s\S]*?while\s*\(\s*head\s*<\s*queue\.length\s*\)/],
        ["Set the start distance to zero and expand neighbors by distance layers.", /distance\s*\[\s*start\s*\]\s*=\s*0[\s\S]*?distance\s*\[\s*node\s*\]\s*\+\s*1/],
        ["Visit each vertex once and add newly discovered neighbors to the queue.", /distance\s*\[\s*neighbor\s*\]\s*!==\s*-1[\s\S]*?queue\.push\s*\(\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*;/]
      ]
    },
    typescript: {
      filename: "graph.ts", command: "Run the graph cases",
      starter: `function shortestPathDistance(vertexCount: number, edges: [number, number][], start: number, target: number): number {\n  const graph: number[][] = Array.from({ length: vertexCount }, () => []);\n  for (const [from, to] of edges) graph[from].push(to);\n  // TODO: use breadth-first search; return -1 when target cannot be reached.\n  return -1;\n}`,
      solution: `function shortestPathDistance(vertexCount: number, edges: [number, number][], start: number, target: number): number {\n  const graph: number[][] = Array.from({ length: vertexCount }, () => []);\n  for (const [from, to] of edges) graph[from].push(to);\n  const distance: number[] = Array(vertexCount).fill(-1);\n  const queue: number[] = [start];\n  let head = 0;\n  distance[start] = 0;\n  while (head < queue.length) {\n    const node = queue[head++];\n    if (node === target) return distance[node];\n    for (const neighbor of graph[node]) {\n      if (distance[neighbor] !== -1) continue;\n      distance[neighbor] = distance[node] + 1;\n      queue.push(neighbor);\n    }\n  }\n  return -1;\n}`,
      harness: (p) => `console.log(shortestPathDistance(${p.vertexCount}, ${JSON.stringify(p.edges)}, ${p.start}, ${p.target}));`,
      checks: [
        ["Track visited vertices with a typed distance array initialized to -1.", /const\s+distance\s*:\s*number\[\]\s*=\s*Array\s*\(\s*vertexCount\s*\)\.fill\s*\(\s*-1\s*\)/],
        ["Use a FIFO queue and process it until empty.", /const\s+queue\s*:\s*number\[\]\s*=\s*\[\s*start\s*\][\s\S]*?while\s*\(\s*head\s*<\s*queue\.length\s*\)/],
        ["Set the start distance to zero and expand neighbors by distance layers.", /distance\s*\[\s*start\s*\]\s*=\s*0[\s\S]*?distance\s*\[\s*node\s*\]\s*\+\s*1/],
        ["Visit each vertex once and add newly discovered neighbors to the queue.", /distance\s*\[\s*neighbor\s*\]\s*!==\s*-1[\s\S]*?queue\.push\s*\(\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*;/]
      ]
    },
    python: {
      filename: "graph.py", command: "Run the graph cases",
      starter: `from collections import deque\n\ndef shortest_path_distance(vertex_count: int, edges: list[tuple[int, int]], start: int, target: int) -> int:\n    graph = [[] for _ in range(vertex_count)]\n    for source, destination in edges:\n        graph[source].append(destination)\n    # TODO: use breadth-first search; return -1 when target cannot be reached.\n    return -1`,
      solution: `from collections import deque\n\ndef shortest_path_distance(vertex_count: int, edges: list[tuple[int, int]], start: int, target: int) -> int:\n    graph = [[] for _ in range(vertex_count)]\n    for source, destination in edges:\n        graph[source].append(destination)\n    distance = [-1] * vertex_count\n    distance[start] = 0\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        if node == target:\n            return distance[node]\n        for neighbor in graph[node]:\n            if distance[neighbor] != -1:\n                continue\n            distance[neighbor] = distance[node] + 1\n            queue.append(neighbor)\n    return -1`,
      harness: (p) => `print(shortest_path_distance(${p.vertexCount}, [${p.edges.map(([a, b]) => `(${a}, ${b})`).join(", ")}], ${p.start}, ${p.target}))`,
      checks: [
        ["Use deque as the breadth-first FIFO queue.", /queue\s*=\s*deque\s*\(\s*\[\s*start\s*\]\s*\)/],
        ["Track visited vertices with distances initialized to -1.", /distance\s*=\s*\[-1\]\s*\*\s*vertex_count/],
        ["Remove the next vertex from the front of the queue.", /queue\.popleft\s*\(\s*\)/],
        ["Mark a neighbor once and append it with distance plus one.", /distance\s*\[\s*neighbor\s*\]\s*!=\s*-1[\s\S]*?queue\.append\s*\(\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*$/m]
      ]
    },
    rust: {
      filename: "graph.rs", command: "Run the graph cases",
      starter: `use std::collections::VecDeque;\n\nfn shortest_path_distance(vertex_count: usize, edges: &[(usize, usize)], start: usize, target: usize) -> i32 {\n    let mut graph = vec![Vec::new(); vertex_count];\n    for &(source, destination) in edges { graph[source].push(destination); }\n    // TODO: use breadth-first search; return -1 when target cannot be reached.\n    -1\n}`,
      solution: `use std::collections::VecDeque;\n\nfn shortest_path_distance(vertex_count: usize, edges: &[(usize, usize)], start: usize, target: usize) -> i32 {\n    let mut graph = vec![Vec::new(); vertex_count];\n    for &(source, destination) in edges { graph[source].push(destination); }\n    let mut distance = vec![-1_i32; vertex_count];\n    let mut queue = VecDeque::new();\n    queue.push_back(start);\n    distance[start] = 0;\n    while let Some(node) = queue.pop_front() {\n        if node == target { return distance[node]; }\n        for &neighbor in &graph[node] {\n            if distance[neighbor] != -1 { continue; }\n            distance[neighbor] = distance[node] + 1;\n            queue.push_back(neighbor);\n        }\n    }\n    -1\n}`,
      harness: (p) => `fn main() { let edges: Vec<(usize, usize)> = vec![${p.edges.map(([a, b]) => `(${a}, ${b})`).join(", ")}]; println!("{}", shortest_path_distance(${p.vertexCount}, &edges, ${p.start}, ${p.target})); }`,
      checks: [
        ["Use VecDeque for the breadth-first FIFO queue.", /let\s+mut\s+queue\s*=\s*VecDeque\s*::\s*new\s*\(\s*\)[\s\S]*?queue\.push_back\s*\(\s*start\s*\)/],
        ["Track visited vertices with distances initialized to -1.", /vec!\s*\[\s*-1_i32\s*;\s*vertex_count\s*\]/],
        ["Remove the next vertex from the front of the queue.", /queue\.pop_front\s*\(\s*\)/],
        ["Mark unseen neighbors with distance plus one and enqueue them.", /distance\s*\[\s*neighbor\s*\]\s*!=\s*-1[\s\S]*?queue\.push_back\s*\(\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /-1\s*\n\s*\}/]
      ]
    },
    go: {
      filename: "graph.go", command: "Run the graph cases",
      starter: `package main\n\nimport "fmt"\n\nfunc shortestPathDistance(vertexCount int, edges [][2]int, start int, target int) int {\n\tgraph := make([][]int, vertexCount)\n\tfor _, edge := range edges { graph[edge[0]] = append(graph[edge[0]], edge[1]) }\n\t// TODO: use breadth-first search; return -1 when target cannot be reached.\n\treturn -1\n}`,
      solution: `package main\n\nimport "fmt"\n\nfunc shortestPathDistance(vertexCount int, edges [][2]int, start int, target int) int {\n\tgraph := make([][]int, vertexCount)\n\tfor _, edge := range edges { graph[edge[0]] = append(graph[edge[0]], edge[1]) }\n\tdistance := make([]int, vertexCount)\n\tfor index := range distance { distance[index] = -1 }\n\tqueue := []int{start}\n\thead := 0\n\tdistance[start] = 0\n\tfor head < len(queue) {\n\t\tnode := queue[head]\n\t\thead++\n\t\tif node == target { return distance[node] }\n\t\tfor _, neighbor := range graph[node] {\n\t\t\tif distance[neighbor] != -1 { continue }\n\t\t\tdistance[neighbor] = distance[node] + 1\n\t\t\tqueue = append(queue, neighbor)\n\t\t}\n\t}\n\treturn -1\n}`,
      harness: (p) => `func main() { edges := [][2]int{${p.edges.map(([a, b]) => `[2]int{${a}, ${b}}`).join(", ")}}; fmt.Print(shortestPathDistance(${p.vertexCount}, edges, ${p.start}, ${p.target})) }`,
      checks: [
        ["Use a FIFO slice queue and a head index.", /queue\s*:=\s*\[\]int\s*\{\s*start\s*\}[\s\S]*?head\s*<\s*len\s*\(\s*queue\s*\)/],
        ["Initialize every distance to -1 and the start distance to zero.", /distance\[index\]\s*=\s*-1[\s\S]*distance\[start\]\s*=\s*0/],
        ["Process queued vertices in breadth-first order.", /node\s*:=\s*queue\[head\][\s\S]*head\+\+/],
        ["Mark unseen neighbors with distance plus one and enqueue them.", /distance\[neighbor\]\s*!=\s*-1[\s\S]*?queue\s*=\s*append\s*\(\s*queue\s*,\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*\n\s*\}/]
      ]
    },
    java: {
      filename: "Graph.java", command: "Run the graph cases",
      starter: `import java.util.ArrayList;\nimport java.util.List;\n\nfinal class GraphExercise {\n    static int shortestPathDistance(int vertexCount, int[][] edges, int start, int target) {\n        List<List<Integer>> graph = new ArrayList<>();\n        for (int index = 0; index < vertexCount; index++) graph.add(new ArrayList<>());\n        for (int[] edge : edges) graph.get(edge[0]).add(edge[1]);\n        // TODO: use breadth-first search; return -1 when target cannot be reached.\n        return -1;\n    }\n}`,
      solution: `import java.util.ArrayDeque;\nimport java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;\nimport java.util.Queue;\n\nfinal class GraphExercise {\n    static int shortestPathDistance(int vertexCount, int[][] edges, int start, int target) {\n        List<List<Integer>> graph = new ArrayList<>();\n        for (int index = 0; index < vertexCount; index++) graph.add(new ArrayList<>());\n        for (int[] edge : edges) graph.get(edge[0]).add(edge[1]);\n        int[] distance = new int[vertexCount];\n        Arrays.fill(distance, -1);\n        Queue<Integer> queue = new ArrayDeque<>();\n        queue.add(start);\n        distance[start] = 0;\n        while (!queue.isEmpty()) {\n            int node = queue.remove();\n            if (node == target) return distance[node];\n            for (int neighbor : graph.get(node)) {\n                if (distance[neighbor] != -1) continue;\n                distance[neighbor] = distance[node] + 1;\n                queue.add(neighbor);\n            }\n        }\n        return -1;\n    }\n}`,
      harness: (p) => `public class Main { public static void main(String[] args) { int[][] edges = new int[][]{${p.edges.map(([a, b]) => `new int[]{${a}, ${b}}`).join(", ")}}; System.out.print(GraphExercise.shortestPathDistance(${p.vertexCount}, edges, ${p.start}, ${p.target})); } }`,
      checks: [
        ["Use a FIFO Queue backed by ArrayDeque.", /Queue\s*<\s*Integer\s*>\s+queue\s*=\s*new\s+ArrayDeque\s*<\s*>\s*\(\s*\)/],
        ["Track visited vertices with distances initialized to -1.", /Arrays\.fill\s*\(\s*distance\s*,\s*-1\s*\)/],
        ["Remove the next vertex from the front of the queue.", /queue\.remove\s*\(\s*\)/],
        ["Mark unseen neighbors with distance plus one and enqueue them.", /distance\[neighbor\]\s*!=\s*-1[\s\S]*?queue\.add\s*\(\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*;/]
      ]
    },
    php: {
      filename: "graph.php", command: "Run the graph cases",
      starter: `<?php\nfunction shortestPathDistance(int $vertexCount, array $edges, int $start, int $target): int {\n    $graph = array_fill(0, $vertexCount, []);\n    foreach ($edges as [$from, $to]) $graph[$from][] = $to;\n    // TODO: use breadth-first search; return -1 when target cannot be reached.\n    return -1;\n}`,
      solution: `<?php\nfunction shortestPathDistance(int $vertexCount, array $edges, int $start, int $target): int {\n    $graph = array_fill(0, $vertexCount, []);\n    foreach ($edges as [$from, $to]) $graph[$from][] = $to;\n    $distance = array_fill(0, $vertexCount, -1);\n    $distance[$start] = 0;\n    $queue = new SplQueue();\n    $queue->enqueue($start);\n    while (!$queue->isEmpty()) {\n        $node = $queue->dequeue();\n        if ($node === $target) return $distance[$node];\n        foreach ($graph[$node] as $neighbor) {\n            if ($distance[$neighbor] !== -1) continue;\n            $distance[$neighbor] = $distance[$node] + 1;\n            $queue->enqueue($neighbor);\n        }\n    }\n    return -1;\n}`,
      harness: (p) => `echo shortestPathDistance(${p.vertexCount}, ${JSON.stringify(p.edges)}, ${p.start}, ${p.target});`,
      checks: [
        ["Use SplQueue as the breadth-first FIFO queue.", /new\s+SplQueue\s*\(\s*\)/],
        ["Track visited vertices with distances initialized to -1.", /array_fill\s*\(\s*0\s*,\s*\$vertexCount\s*,\s*-1\s*\)/],
        ["Remove the next vertex from the front of the queue.", /\$queue->dequeue\s*\(\s*\)/],
        ["Mark unseen neighbors with distance plus one and enqueue them.", /\$distance\s*\[\s*\$neighbor\s*\]\s*!==\s*-1[\s\S]*?\$queue->enqueue\s*\(\s*\$neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*;/]
      ]
    },
    cpp: {
      filename: "graph.cpp", command: "Run the graph cases",
      starter: `#include <utility>\n#include <vector>\n\nint shortestPathDistance(int vertexCount, const std::vector<std::pair<int, int>>& edges, int start, int target) {\n    std::vector<std::vector<int>> graph(vertexCount);\n    for (const auto& [from, to] : edges) graph[from].push_back(to);\n    // TODO: use breadth-first search; return -1 when target cannot be reached.\n    return -1;\n}`,
      solution: `#include <queue>\n#include <utility>\n#include <vector>\n\nint shortestPathDistance(int vertexCount, const std::vector<std::pair<int, int>>& edges, int start, int target) {\n    std::vector<std::vector<int>> graph(vertexCount);\n    for (const auto& [from, to] : edges) graph[from].push_back(to);\n    std::vector<int> distance(vertexCount, -1);\n    std::queue<int> queue;\n    queue.push(start);\n    distance[start] = 0;\n    while (!queue.empty()) {\n        int node = queue.front();\n        queue.pop();\n        if (node == target) return distance[node];\n        for (int neighbor : graph[node]) {\n            if (distance[neighbor] != -1) continue;\n            distance[neighbor] = distance[node] + 1;\n            queue.push(neighbor);\n        }\n    }\n    return -1;\n}`,
      harness: (p) => `#include <iostream>\nint main() { std::vector<std::pair<int, int>> edges{${p.edges.map(([a, b]) => `{${a}, ${b}}`).join(", ")}}; std::cout << shortestPathDistance(${p.vertexCount}, edges, ${p.start}, ${p.target}); }`,
      checks: [
        ["Use std::queue as the breadth-first FIFO queue.", /std::queue\s*<\s*int\s*>\s+queue/],
        ["Track visited vertices with distances initialized to -1.", /std::vector<int>\s+distance\s*\(\s*vertexCount\s*,\s*-1\s*\)/],
        ["Remove the next vertex from the front of the queue.", /queue\.front\s*\(\s*\)[\s\S]*?queue\.pop\s*\(\s*\)/],
        ["Mark unseen neighbors with distance plus one and enqueue them.", /distance\[neighbor\]\s*!=\s*-1[\s\S]*?queue\.push\s*\(\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*;/]
      ]
    },
    csharp: {
      filename: "Graph.cs", command: "Run the graph cases",
      starter: `using System.Collections.Generic;\n\npublic static class GraphExercise {\n    public static int ShortestPathDistance(int vertexCount, int[][] edges, int start, int target) {\n        var graph = new List<int>[vertexCount];\n        for (int index = 0; index < vertexCount; index++) graph[index] = new List<int>();\n        foreach (int[] edge in edges) graph[edge[0]].Add(edge[1]);\n        // TODO: use breadth-first search; return -1 when target cannot be reached.\n        return -1;\n    }\n}`,
      solution: `using System.Collections.Generic;\n\npublic static class GraphExercise {\n    public static int ShortestPathDistance(int vertexCount, int[][] edges, int start, int target) {\n        var graph = new List<int>[vertexCount];\n        for (int index = 0; index < vertexCount; index++) graph[index] = new List<int>();\n        foreach (int[] edge in edges) graph[edge[0]].Add(edge[1]);\n        var distance = new int[vertexCount];\n        Array.Fill(distance, -1);\n        var queue = new Queue<int>();\n        queue.Enqueue(start);\n        distance[start] = 0;\n        while (queue.Count > 0) {\n            int node = queue.Dequeue();\n            if (node == target) return distance[node];\n            foreach (int neighbor in graph[node]) {\n                if (distance[neighbor] != -1) continue;\n                distance[neighbor] = distance[node] + 1;\n                queue.Enqueue(neighbor);\n            }\n        }\n        return -1;\n    }\n}`,
      harness: (p) => `public class Program { public static void Main() { int[][] edges = new int[][] { ${p.edges.map(([a, b]) => `new int[] { ${a}, ${b} }`).join(", ")} }; Console.Write(GraphExercise.ShortestPathDistance(${p.vertexCount}, edges, ${p.start}, ${p.target})); } }`,
      checks: [
        ["Use Queue<int> as the breadth-first FIFO queue.", /new\s+Queue\s*<\s*int\s*>\s*\(\s*\)/],
        ["Track visited vertices with distances initialized to -1.", /Array\.Fill\s*\(\s*distance\s*,\s*-1\s*\)/],
        ["Remove the next vertex from the front of the queue.", /queue\.Dequeue\s*\(\s*\)/],
        ["Mark unseen neighbors with distance plus one and enqueue them.", /distance\[neighbor\]\s*!=\s*-1[\s\S]*?queue\.Enqueue\s*\(\s*neighbor\s*\)/],
        ["Return -1 if the target is unreachable.", /return\s+-1\s*;/]
      ]
    },
    sql: {
      filename: "graph.sql", command: "Run the recursive graph query cases",
      starter: `-- Use a recursive CTE to follow directed edges from start_node.\nSELECT -1 AS distance;`,
      solution: `WITH RECURSIVE walk(node, distance, visited) AS (\n    SELECT start_node, 0, printf(',%d,', start_node)\n    FROM search_settings\n    UNION ALL\n    SELECT edge.to_node, walk.distance + 1, walk.visited || printf('%d,', edge.to_node)\n    FROM walk\n    JOIN edges AS edge ON edge.from_node = walk.node\n    WHERE instr(walk.visited, printf(',%d,', edge.to_node)) = 0\n)\nSELECT COALESCE(MIN(walk.distance), -1) AS distance\nFROM walk\nJOIN search_settings AS settings ON walk.node = settings.target_node;`,
      checks: [
        ["Start a recursive walk from the configured node at distance zero.", /WITH\s+RECURSIVE\s+walk[\s\S]*SELECT\s+start_node\s*,\s*0[\s\S]*FROM\s+search_settings/i],
        ["Extend each path by following a directed edge.", /UNION\s+ALL[\s\S]*FROM\s+walk[\s\S]*JOIN\s+edges[\s\S]*edge\.from_node\s*=\s*walk\.node/i],
        ["Track visited nodes in the path and block cycles.", /visited[\s\S]*instr\s*\(\s*walk\.visited[\s\S]*=\s*0/i],
        ["Return the smallest discovered distance to the target.", /MIN\s*\(\s*walk\.distance\s*\)[\s\S]*target_node/i],
        ["Return -1 when the target cannot be reached.", /COALESCE\s*\([\s\S]*?-1\s*\)\s+AS\s+distance/i]
      ]
    }
  };

  const labels = {
    typescript: "TypeScript", python: "Python", sql: "SQL", rust: "Rust", go: "Go",
    javascript: "JavaScript", java: "Java", php: "PHP", cpp: "C++", csharp: "C#"
  };
  const problems = [
    { name: "directed shortest path", vertexCount: 2, edges: [[0, 1]], start: 0, target: 1, expected: 1 },
    { name: "choose a shortest route in a diamond", vertexCount: 4, edges: [[0, 1], [1, 3], [0, 2], [2, 3]], start: 0, target: 3, expected: 2 },
    { name: "unreachable target", vertexCount: 4, edges: [[0, 1], [2, 3]], start: 0, target: 3, expected: -1 },
    { name: "cycle without revisiting forever", vertexCount: 3, edges: [[0, 1], [1, 0], [1, 2]], start: 0, target: 2, expected: 2 },
    { name: "start node equals target node", vertexCount: 1, edges: [], start: 0, target: 0, expected: 0 }
  ];

  Object.entries(practice).forEach(([courseId, lessonData]) => {
    const course = CODECADEMY_COURSES[courseId];
    if (!course) return;
    const unitId = `${courseId}-graph-practice`;
    if (course.units.some((unit) => unit.id === unitId)) return;

    const cases = courseId === "sql"
      ? problems.map((problem) => {
          const edgeRows = problem.edges.map(([from, to]) => `(${from}, ${to})`).join(", ");
          const prefix = `CREATE TABLE edges (from_node INTEGER NOT NULL, to_node INTEGER NOT NULL);${edgeRows ? ` INSERT INTO edges VALUES ${edgeRows};` : ""} CREATE TABLE search_settings (start_node INTEGER NOT NULL, target_node INTEGER NOT NULL); INSERT INTO search_settings VALUES (${problem.start}, ${problem.target});`;
          return { name: problem.name, prefix, expectedIncludes: [`"distance": ${problem.expected}`] };
        })
      : problems.map((problem) => ({
          name: problem.name,
          harness: lessonData.harness(problem),
          expectedOutput: String(problem.expected)
        }));

    const tasks = lessonData.checks.map(([text, pattern], index) => ({
      id: `${unitId}-source-${index + 1}`,
      phase: index < 2 ? "Model and search the graph" : "Handle cycles and unreachable targets",
      text,
      hint: "BFS uses a FIFO queue. Mark a vertex visited when you add it so another path cannot queue it again.",
      test: (code) => pattern.test(code)
    }));
    cases.forEach((test, index) => tasks.push({
      id: `${unitId}-behavior-${index + 1}`,
      phase: "Handle cycles and unreachable targets",
      text: `Run the graph case: ${test.name}.`,
      hint: "Check directed edge orientation, mark the start at distance zero, and stop revisiting nodes.",
      test: (_code, _stdout, _logs, result) => Boolean(result?.behaviorResults?.[index]?.passed)
    }));

    const lesson = {
      id: `${unitId}-lab`,
      title: `${labels[courseId]} graph lab: shortest paths with breadth-first search`,
      badge: "GRAPH ALGORITHM LAB",
      filename: lessonData.filename,
      command: lessonData.command,
      runnerMode: "native",
      sourceCheckOnly: false,
      behavioralTests: cases,
      learningTopics: [
        "Represent a directed graph with an adjacency list.",
        "Use breadth-first search to find the shortest path by number of edges.",
        "Compare BFS queue order with DFS stack or recursion order for reachability tasks.",
        "Track visited vertices and distances to prevent cycles.",
        "Handle unreachable targets and the zero-edge start-equals-target case.",
        "Reason about O(V + E) traversal time and O(V) extra state for an adjacency-list graph."
      ],
      narrative: `<p>Find the minimum number of directed edges from <code>start</code> to <code>target</code>, or return <code>-1</code> if no route exists. This lab uses an unweighted directed graph. A path with fewer edges is shorter; edge costs are not part of this problem.</p><section class="lesson-study-card"><h2>Breadth-first search</h2><ol><li>Store each vertex's outgoing neighbors in an adjacency list.</li><li>Put the start vertex in a first-in, first-out queue and set its distance to zero.</li><li>Remove the oldest queued vertex and inspect each outgoing neighbor.</li><li>When a neighbor is unseen, set its distance to the current distance plus one and enqueue it.</li><li>Return the target's distance when reached. If the queue empties first, return -1.</li></ol></section><section class="lesson-study-card"><h2>Compare depth-first search</h2><p>DFS uses a stack (explicit or recursive) to follow one path before backtracking. It is useful for reachability, connected components, and exploring dependencies; it does not guarantee a shortest path. Both BFS and DFS visit each vertex and edge at most a bounded number of times when visited state is tracked. For an adjacency list that is <code>O(V + E)</code> time and <code>O(V)</code> additional traversal state, plus the graph's own <code>O(V + E)</code> storage.</p><p>To find every component in a disconnected graph, start a traversal from each vertex that is still unseen.</p></section><p>The SQL version uses a recursive CTE with path tracking to prevent cycles; that approach is useful for small graph queries, but can enumerate many simple paths and does not inherit the same performance bound as a queue-based BFS.</p><details class="lesson-recall"><summary>Hint: when is a node visited?</summary><p>Mark a node as visited when it is enqueued for BFS or added to the DFS stack. This keeps cycles and multiple incoming edges from adding it repeatedly.</p></details>`,
      starterCode: lessonData.starter,
      solutionCode: lessonData.solution,
      tasks
    };
    const review = {
      id: `${unitId}-review`,
      title: "Graph algorithms review",
      badge: "REVIEW",
      assessmentOnly: true,
      tasks: [],
      learningTopics: [],
      assessment: [
        { prompt: "Why does BFS find a shortest path in an unweighted graph?", choices: ["A FIFO queue processes vertices in increasing distance from the start.", "It always visits the numerically smallest vertex first.", "It sorts every adjacency list before searching.", "It follows one branch as deeply as possible before backtracking."], answer: 0, explanation: "FIFO expansion visits all vertices at distance d before any vertex at distance d + 1." },
        { prompt: "When should a vertex be marked visited?", choices: ["When it is enqueued, so cycles and repeated edges cannot enqueue it again.", "Only after the whole search finishes.", "Only if it is the target.", "Before the start node is selected."], answer: 0, explanation: "Marking at enqueue time ensures each vertex enters the queue once." },
        { prompt: "When is ordinary BFS insufficient for a shortest-path problem?", choices: ["When edges have different costs and shortest means minimum total cost.", "When the graph contains a cycle.", "When the graph is directed.", "When the start equals the target."], answer: 0, explanation: "BFS minimizes edge count, not weighted path cost. Weighted graphs need an algorithm whose assumptions match their weights, such as Dijkstra for non-negative costs." },
        { prompt: "Which statement correctly distinguishes DFS from BFS?", choices: ["DFS follows a path deeply before backtracking; BFS explores by increasing edge distance.", "DFS always returns the shortest route; BFS only checks reachability.", "DFS needs no visited state when graphs contain cycles.", "BFS is only valid for undirected graphs."], answer: 0, explanation: "A stack or recursion drives depth-first exploration, while a FIFO queue visits distance layers and supports fewest-edge paths on unweighted graphs." }
      ],
      narrative: `<p><strong>Graph algorithms review.</strong> Explain why a FIFO queue gives shortest paths in an unweighted graph, how visited state handles cycles, and when a weighted graph needs a different algorithm.</p>`
    };
    course.units.push({ id: unitId, title: "Algorithms: Graph Traversal and Shortest Paths", lessons: [lesson, review] });
  });
})();
