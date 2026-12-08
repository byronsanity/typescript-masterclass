/* Modular HackerRank-style challenge packs for Polyglot Programming School. */
(() => {
  "use strict";

  const register = window.POLYGLOT_REGISTER_CODING_CHALLENGES;
  const catalog = window.POLYGLOT_CODING_CHALLENGES;
  const packs = window.POLYGLOT_CODING_CHALLENGE_PACKS;
  if (typeof register !== "function" || !Array.isArray(catalog) || !Array.isArray(packs)) {
    throw new Error("Load coding-challenges-catalog.js before coding-challenge-packs.js.");
  }

  const runnerTracks = ["javascript", "typescript", "python", "rust", "go", "java", "php", "cpp", "csharp", "ruby", "c"];
  const trackInfo = {
    javascript:{ext:"js", lessons:["js-1-1","javascript-path-functions-closures","javascript-complete-javascriptCore-1","javascript-complete-javascriptCore-3"]},
    typescript:{ext:"ts", lessons:["ts-2-1","typescript-path-functions-api-design","typescript-complete-typescript-2","typescript-complete-typescript-3"]},
    python:{ext:"py", lessons:["py-1-2","python-path-functions-scope","python-complete-python-2","python-path-iterators-generators"]},
    rust:{ext:"rs", lessons:["rust-path-syntax-control-functions","rust-complete-rust-3","rust-path-ownership-borrowing-lifetimes","rust-path-generics-traits-iterators"]},
    go:{ext:"go", lessons:["go-path-control-functions-types","go-path-slices-maps-memory","go-complete-go-3","go-path-http-json-performance-capstone"]},
    java:{ext:"java", lessons:["java-path-methods-control-arrays","java-path-collections-generics","java-complete-javaCore-3","java-path-errors-files-tests"]},
    php:{ext:"php", lessons:["php-path-php-values-functions","php-complete-additional-3","php-path-php-pdo-database","php-path-php-testing-performance"]},
    cpp:{ext:"cpp", lessons:["cpp-path-types-functions-control","cpp-path-stl-templates-lambdas","cpp-complete-cppCore-2","cpp-complete-cppCore-5"]},
    csharp:{ext:"cs", lessons:["csharp-path-csharp-flow-methods","csharp-path-csharp-linq-delegates","csharp-complete-csharpCore-3","csharp-complete-csharp-2"]},
    ruby:{ext:"rb", lessons:["ruby-topic-beginner-06","ruby-topic-intermediate-02","ruby-topic-advanced-02","ruby-topic-expert-05"]},
    c:{ext:"c", lessons:["c-topic-beginner-07","c-topic-intermediate-01","c-topic-advanced-03","c-topic-expert-04"]}
  };

  const implementations = {
    javascript:{
      partition:`function partitionValues(values, lower, upper) {
  let below = 0, inside = 0, above = 0;
  for (const value of values) {
    if (value < lower) below++;
    else if (value <= upper) inside++;
    else above++;
  }
  return [below, inside, above];
}`,
      lowerBound:`function lowerBound(values, target) {
  let low = 0, high = values.length;
  while (low < high) {
    const middle = low + Math.floor((high - low) / 2);
    if (values[middle] < target) low = middle + 1;
    else high = middle;
  }
  return low;
}`,
      bfs:`function shortestPath(graph, start, target) {
  const n = graph.length;
  if (start < 0 || start >= n || target < 0 || target >= n) return -1;
  const distance = Array(n).fill(-1), queue = [start];
  distance[start] = 0;
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (node === target) return distance[node];
    for (const next of graph[node]) if (distance[next] === -1) {
      distance[next] = distance[node] + 1;
      queue.push(next);
    }
  }
  return -1;
}`,
      dp:`function maxNonAdjacentSum(values) {
  let twoBack = 0, oneBack = 0;
  for (const value of values) {
    const current = Math.max(oneBack, twoBack + value);
    twoBack = oneBack;
    oneBack = current;
  }
  return oneBack;
}`
    },
    typescript:{
      partition:`function partitionValues(values: number[], lower: number, upper: number): [number, number, number] {
  let below = 0, inside = 0, above = 0;
  for (const value of values) {
    if (value < lower) below++;
    else if (value <= upper) inside++;
    else above++;
  }
  return [below, inside, above];
}`,
      lowerBound:`function lowerBound(values: number[], target: number): number {
  let low = 0, high = values.length;
  while (low < high) {
    const middle = low + Math.floor((high - low) / 2);
    if (values[middle] < target) low = middle + 1;
    else high = middle;
  }
  return low;
}`,
      bfs:`function shortestPath(graph: number[][], start: number, target: number): number {
  const n = graph.length;
  if (start < 0 || start >= n || target < 0 || target >= n) return -1;
  const distance: number[] = Array(n).fill(-1), queue: number[] = [start];
  distance[start] = 0;
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (node === target) return distance[node];
    for (const next of graph[node]) if (distance[next] === -1) {
      distance[next] = distance[node] + 1;
      queue.push(next);
    }
  }
  return -1;
}`,
      dp:`function maxNonAdjacentSum(values: number[]): number {
  let twoBack = 0, oneBack = 0;
  for (const value of values) {
    const current = Math.max(oneBack, twoBack + value);
    twoBack = oneBack;
    oneBack = current;
  }
  return oneBack;
}`
    },
    python:{
      partition:`def partition_values(values, lower, upper):
    below = inside = above = 0
    for value in values:
        if value < lower:
            below += 1
        elif value <= upper:
            inside += 1
        else:
            above += 1
    return [below, inside, above]`,
      lowerBound:`def lower_bound(values, target):
    low, high = 0, len(values)
    while low < high:
        middle = low + (high - low) // 2
        if values[middle] < target:
            low = middle + 1
        else:
            high = middle
    return low`,
      bfs:`from collections import deque

def shortest_path(graph, start, target):
    n = len(graph)
    if not 0 <= start < n or not 0 <= target < n:
        return -1
    distance = [-1] * n
    distance[start] = 0
    queue = deque([start])
    while queue:
        node = queue.popleft()
        if node == target:
            return distance[node]
        for neighbor in graph[node]:
            if distance[neighbor] == -1:
                distance[neighbor] = distance[node] + 1
                queue.append(neighbor)
    return -1`,
      dp:`def max_non_adjacent_sum(values):
    two_back = one_back = 0
    for value in values:
        current = max(one_back, two_back + value)
        two_back, one_back = one_back, current
    return one_back`
    },
    rust:{
      partition:`fn partition_values(values: &[i64], lower: i64, upper: i64) -> [usize; 3] {
    let mut counts = [0, 0, 0];
    for &value in values {
        if value < lower { counts[0] += 1; }
        else if value <= upper { counts[1] += 1; }
        else { counts[2] += 1; }
    }
    counts
}`,
      lowerBound:`fn lower_bound(values: &[i64], target: i64) -> usize {
    let (mut low, mut high) = (0, values.len());
    while low < high {
        let middle = low + (high - low) / 2;
        if values[middle] < target { low = middle + 1; }
        else { high = middle; }
    }
    low
}`,
      bfs:`use std::collections::VecDeque;

fn shortest_path(graph: &[Vec<usize>], start: usize, target: usize) -> i64 {
    let n = graph.len();
    if start >= n || target >= n { return -1; }
    let mut distance = vec![-1_i64; n];
    let mut queue = VecDeque::new();
    queue.push_back(start);
    distance[start] = 0;
    while let Some(node) = queue.pop_front() {
        if node == target { return distance[node]; }
        for &next in &graph[node] {
            if distance[next] == -1 {
                distance[next] = distance[node] + 1;
                queue.push_back(next);
            }
        }
    }
    -1
}`,
      dp:`fn max_non_adjacent_sum(values: &[i64]) -> i64 {
    let (mut two_back, mut one_back) = (0_i64, 0_i64);
    for &value in values {
        let current = one_back.max(two_back + value);
        two_back = one_back;
        one_back = current;
    }
    one_back
}`
    },
    go:{
      partition:`func partitionValues(values []int64, lower, upper int64) [3]int {
    counts := [3]int{}
    for _, value := range values {
        if value < lower { counts[0]++ } else if value <= upper { counts[1]++ } else { counts[2]++ }
    }
    return counts
}`,
      lowerBound:`func lowerBound(values []int64, target int64) int {
    low, high := 0, len(values)
    for low < high {
        middle := low + (high-low)/2
        if values[middle] < target { low = middle + 1 } else { high = middle }
    }
    return low
}`,
      bfs:`func shortestPath(graph [][]int, start, target int) int {
    n := len(graph)
    if start < 0 || start >= n || target < 0 || target >= n { return -1 }
    distance := make([]int, n)
    for i := range distance { distance[i] = -1 }
    queue := []int{start}
    distance[start] = 0
    for head := 0; head < len(queue); head++ {
        node := queue[head]
        if node == target { return distance[node] }
        for _, next := range graph[node] {
            if distance[next] == -1 { distance[next] = distance[node] + 1; queue = append(queue, next) }
        }
    }
    return -1
}`,
      dp:`func maxNonAdjacentSum(values []int64) int64 {
    var twoBack, oneBack int64
    for _, value := range values {
        current := oneBack
        if candidate := twoBack + value; candidate > current { current = candidate }
        twoBack, oneBack = oneBack, current
    }
    return oneBack
}`
    },
    java:{
      partition:`static int[] partitionValues(long[] values, long lower, long upper) {
    int[] counts = new int[3];
    for (long value : values) {
        if (value < lower) counts[0]++;
        else if (value <= upper) counts[1]++;
        else counts[2]++;
    }
    return counts;
}`,
      lowerBound:`static int lowerBound(long[] values, long target) {
    int low = 0, high = values.length;
    while (low < high) {
        int middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`,
      bfs:`static int shortestPath(List<List<Integer>> graph, int start, int target) {
    int n = graph.size();
    if (start < 0 || start >= n || target < 0 || target >= n) return -1;
    int[] distance = new int[n];
    Arrays.fill(distance, -1);
    Queue<Integer> queue = new ArrayDeque<>();
    queue.add(start);
    distance[start] = 0;
    while (!queue.isEmpty()) {
        int node = queue.remove();
        if (node == target) return distance[node];
        for (int next : graph.get(node)) if (distance[next] == -1) {
            distance[next] = distance[node] + 1;
            queue.add(next);
        }
    }
    return -1;
}`,
      dp:`static long maxNonAdjacentSum(long[] values) {
    long twoBack = 0, oneBack = 0;
    for (long value : values) {
        long current = Math.max(oneBack, twoBack + value);
        twoBack = oneBack;
        oneBack = current;
    }
    return oneBack;
}`
    },
    php:{
      partition:`function partitionValues(array $values, int $lower, int $upper): array {
    $counts = [0, 0, 0];
    foreach ($values as $value) {
        if ($value < $lower) $counts[0]++;
        elseif ($value <= $upper) $counts[1]++;
        else $counts[2]++;
    }
    return $counts;
}`,
      lowerBound:`function lowerBound(array $values, int $target): int {
    $low = 0; $high = count($values);
    while ($low < $high) {
        $middle = $low + intdiv($high - $low, 2);
        if ($values[$middle] < $target) $low = $middle + 1;
        else $high = $middle;
    }
    return $low;
}`,
      bfs:`function shortestPath(array $graph, int $start, int $target): int {
    $n = count($graph);
    if ($start < 0 || $start >= $n || $target < 0 || $target >= $n) return -1;
    $distance = array_fill(0, $n, -1);
    $queue = [$start]; $head = 0; $distance[$start] = 0;
    while ($head < count($queue)) {
        $node = $queue[$head++];
        if ($node === $target) return $distance[$node];
        foreach ($graph[$node] as $next) if ($distance[$next] === -1) {
            $distance[$next] = $distance[$node] + 1;
            $queue[] = $next;
        }
    }
    return -1;
}`,
      dp:`function maxNonAdjacentSum(array $values): int {
    $twoBack = 0; $oneBack = 0;
    foreach ($values as $value) {
        $current = max($oneBack, $twoBack + $value);
        $twoBack = $oneBack;
        $oneBack = $current;
    }
    return $oneBack;
}`
    },
    cpp:{
      partition:`std::array<int, 3> partitionValues(const std::vector<long long>& values, long long lower, long long upper) {
    std::array<int, 3> counts{};
    for (long long value : values) {
        if (value < lower) ++counts[0];
        else if (value <= upper) ++counts[1];
        else ++counts[2];
    }
    return counts;
}`,
      lowerBound:`int lowerBound(const std::vector<long long>& values, long long target) {
    int low = 0, high = static_cast<int>(values.size());
    while (low < high) {
        int middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`,
      bfs:`int shortestPath(const std::vector<std::vector<int>>& graph, int start, int target) {
    int n = static_cast<int>(graph.size());
    if (start < 0 || start >= n || target < 0 || target >= n) return -1;
    std::vector<int> distance(n, -1);
    std::queue<int> pending;
    pending.push(start); distance[start] = 0;
    while (!pending.empty()) {
        int node = pending.front(); pending.pop();
        if (node == target) return distance[node];
        for (int next : graph[node]) if (distance[next] == -1) {
            distance[next] = distance[node] + 1;
            pending.push(next);
        }
    }
    return -1;
}`,
      dp:`long long maxNonAdjacentSum(const std::vector<long long>& values) {
    long long twoBack = 0, oneBack = 0;
    for (long long value : values) {
        long long current = std::max(oneBack, twoBack + value);
        twoBack = oneBack;
        oneBack = current;
    }
    return oneBack;
}`
    },
    csharp:{
      partition:`static int[] partitionValues(int[] values, int lower, int upper) {
    int below = 0, inside = 0, above = 0;
    foreach (int value in values) {
        if (value < lower) below++;
        else if (value <= upper) inside++;
        else above++;
    }
    return new[] { below, inside, above };
}`,
      lowerBound:`static int lowerBound(long[] values, long target) {
    int low = 0, high = values.Length;
    while (low < high) {
        int middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`,
      bfs:`static int shortestPath(int[][] graph, int start, int target) {
    int n = graph.Length;
    if (start < 0 || start >= n || target < 0 || target >= n) return -1;
    int[] distance = Enumerable.Repeat(-1, n).ToArray();
    var queue = new Queue<int>();
    queue.Enqueue(start); distance[start] = 0;
    while (queue.Count > 0) {
        int node = queue.Dequeue();
        if (node == target) return distance[node];
        foreach (int next in graph[node]) if (distance[next] == -1) {
            distance[next] = distance[node] + 1;
            queue.Enqueue(next);
        }
    }
    return -1;
}`,
      dp:`static long maxNonAdjacentSum(long[] values) {
    long twoBack = 0, oneBack = 0;
    foreach (long value in values) {
        long current = Math.Max(oneBack, twoBack + value);
        twoBack = oneBack;
        oneBack = current;
    }
    return oneBack;
}`
    },
    ruby:{
      partition:`def partition_values(values, lower, upper)
  counts = [0, 0, 0]
  values.each do |value|
    if value < lower
      counts[0] += 1
    elsif value <= upper
      counts[1] += 1
    else
      counts[2] += 1
    end
  end
  counts
end`,
      lowerBound:`def lower_bound(values, target)
  low = 0
  high = values.length
  while low < high
    middle = low + (high - low) / 2
    if values[middle] < target
      low = middle + 1
    else
      high = middle
    end
  end
  low
end`,
      bfs:`def shortest_path(graph, start, target)
  n = graph.length
  return -1 unless start >= 0 && start < n && target >= 0 && target < n
  distance = Array.new(n, -1)
  queue = [start]
  head = 0
  distance[start] = 0
  while head < queue.length
    node = queue[head]
    head += 1
    return distance[node] if node == target
    graph[node].each do |neighbor|
      if distance[neighbor] == -1
        distance[neighbor] = distance[node] + 1
        queue << neighbor
      end
    end
  end
  -1
end`,
      dp:`def max_non_adjacent_sum(values)
  two_back = 0
  one_back = 0
  values.each do |value|
    current = [one_back, two_back + value].max
    two_back = one_back
    one_back = current
  end
  one_back
end`
    },
    c:{
      partition:`struct Counts { int below; int inside; int above; };

struct Counts partitionValues(const int values[], size_t length, int lower, int upper) {
    struct Counts counts = {0, 0, 0};
    for (size_t i = 0; i < length; ++i) {
        if (values[i] < lower) ++counts.below;
        else if (values[i] <= upper) ++counts.inside;
        else ++counts.above;
    }
    return counts;
}`,
      lowerBound:`size_t lowerBound(const long long values[], size_t length, long long target) {
    size_t low = 0, high = length;
    while (low < high) {
        size_t middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`,
      bfs:`int shortestPath(int nodeCount, int *const adjacency[], const int degree[], int start, int target) {
    if (nodeCount <= 0 || start < 0 || start >= nodeCount || target < 0 || target >= nodeCount) return -1;
    int *distance = (int *)malloc((size_t)nodeCount * sizeof(int));
    int *queue = (int *)malloc((size_t)nodeCount * sizeof(int));
    if (distance == NULL || queue == NULL) { free(distance); free(queue); return -1; }
    for (int i = 0; i < nodeCount; ++i) distance[i] = -1;
    int head = 0, tail = 0;
    queue[tail++] = start; distance[start] = 0;
    while (head < tail) {
        int node = queue[head++];
        if (node == target) { int answer = distance[node]; free(distance); free(queue); return answer; }
        for (int i = 0; i < degree[node]; ++i) {
            int next = adjacency[node][i];
            if (next < 0 || next >= nodeCount || distance[next] != -1) continue;
            distance[next] = distance[node] + 1;
            queue[tail++] = next;
        }
    }
    free(distance); free(queue);
    return -1;
}`,
      dp:`long long maxNonAdjacentSum(const long long values[], size_t length) {
    long long twoBack = 0, oneBack = 0;
    for (size_t i = 0; i < length; ++i) {
        long long current = oneBack;
        if (twoBack + values[i] > current) current = twoBack + values[i];
        twoBack = oneBack;
        oneBack = current;
    }
    return oneBack;
}`
    }
  };

  const functionNames = {
    javascript:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"},
    typescript:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"},
    python:{partition:"partition_values",lowerBound:"lower_bound",bfs:"shortest_path",dp:"max_non_adjacent_sum"},
    rust:{partition:"partition_values",lowerBound:"lower_bound",bfs:"shortest_path",dp:"max_non_adjacent_sum"},
    go:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"},
    java:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"},
    php:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"},
    cpp:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"},
    csharp:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"},
    ruby:{partition:"partition_values",lowerBound:"lower_bound",bfs:"shortest_path",dp:"max_non_adjacent_sum"},
    c:{partition:"partitionValues",lowerBound:"lowerBound",bfs:"shortestPath",dp:"maxNonAdjacentSum"}
  };

  const lowerBoundBug = {
    javascript:`function lowerBound(values, target) {
  let low = 0, high = values.length - 1;
  while (low < high) {
    const middle = low + Math.floor((high - low) / 2);
    if (values[middle] < target) low = middle + 1;
    else high = middle;
  }
  return low;
}`,
    typescript:`function lowerBound(values: number[], target: number): number {
  let low = 0, high = values.length - 1;
  while (low < high) {
    const middle = low + Math.floor((high - low) / 2);
    if (values[middle] < target) low = middle + 1;
    else high = middle;
  }
  return low;
}`,
    python:`def lower_bound(values, target):
    low, high = 0, len(values) - 1
    while low < high:
        middle = low + (high - low) // 2
        if values[middle] < target:
            low = middle + 1
        else:
            high = middle
    return low`,
    rust:`fn lower_bound(values: &[i64], target: i64) -> usize {
    let (mut low, mut high) = (0, values.len() - 1);
    while low < high {
        let middle = low + (high - low) / 2;
        if values[middle] < target { low = middle + 1; }
        else { high = middle; }
    }
    low
}`,
    go:`func lowerBound(values []int64, target int64) int {
    low, high := 0, len(values)-1
    for low < high {
        middle := low + (high-low)/2
        if values[middle] < target { low = middle + 1 } else { high = middle }
    }
    return low
}`,
    java:`static int lowerBound(long[] values, long target) {
    int low = 0, high = values.length - 1;
    while (low < high) {
        int middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`,
    php:`function lowerBound(array $values, int $target): int {
    $low = 0; $high = count($values) - 1;
    while ($low < $high) {
        $middle = $low + intdiv($high - $low, 2);
        if ($values[$middle] < $target) $low = $middle + 1;
        else $high = $middle;
    }
    return $low;
}`,
    cpp:`int lowerBound(const std::vector<long long>& values, long long target) {
    int low = 0, high = static_cast<int>(values.size()) - 1;
    while (low < high) {
        int middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`,
    csharp:`static int lowerBound(long[] values, long target) {
    int low = 0, high = values.Length - 1;
    while (low < high) {
        int middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`,
    ruby:`def lower_bound(values, target)
  low = 0
  high = values.length - 1
  while low < high
    middle = low + (high - low) / 2
    if values[middle] < target
      low = middle + 1
    else
      high = middle
    end
  end
  low
end`,
    c:`size_t lowerBound(const long long values[], size_t length, long long target) {
    size_t low = 0, high = length - 1;
    while (low < high) {
        size_t middle = low + (high - low) / 2;
        if (values[middle] < target) low = middle + 1;
        else high = middle;
    }
    return low;
}`
  };

  const stubReturns = {
    javascript:{partition:"return [0, 0, 0];",lowerBound:"return 0;",bfs:"return -1;",dp:"return 0;"},
    typescript:{partition:"return [0, 0, 0];",lowerBound:"return 0;",bfs:"return -1;",dp:"return 0;"},
    python:{partition:"return [0, 0, 0]",lowerBound:"return 0",bfs:"return -1",dp:"return 0"},
    rust:{partition:"[0, 0, 0]",lowerBound:"0",bfs:"-1",dp:"0"},
    go:{partition:"return [3]int{}",lowerBound:"return 0",bfs:"return -1",dp:"return 0"},
    java:{partition:"return new int[3];",lowerBound:"return 0;",bfs:"return -1;",dp:"return 0;"},
    php:{partition:"return [0, 0, 0];",lowerBound:"return 0;",bfs:"return -1;",dp:"return 0;"},
    cpp:{partition:"return {};",lowerBound:"return 0;",bfs:"return -1;",dp:"return 0;"},
    csharp:{partition:"return new[] { 0, 0, 0 };",lowerBound:"return 0;",bfs:"return -1;",dp:"return 0;"},
    ruby:{partition:"[0, 0, 0]",lowerBound:"0",bfs:"-1",dp:"0"},
    c:{partition:"return (struct Counts){0, 0, 0};",lowerBound:"return 0;",bfs:"return -1;",dp:"return 0;"}
  };

  const makeFunctionStub = (trackId, kind, reference) => {
    const name = functionNames[trackId][kind];
    const sourceLines = reference.split("\n");
    const index = sourceLines.findIndex((line) => line.includes(name + "("));
    if (index < 0) throw new Error("Cannot find function signature for " + trackId + "/" + kind);
    const preamble = sourceLines.slice(0, index).join("\n");
    let signature = sourceLines[index].trim();
    if (signature.endsWith("{")) signature = signature.slice(0, -1).trimEnd();
    const body = stubReturns[trackId][kind];
    let stub;
    if (trackId === "python") stub = signature + "\n    # TODO: implement the contract and boundary cases.\n    " + body;
    else if (trackId === "ruby") stub = signature + "\n  # TODO: implement the contract and boundary cases.\n  " + body + "\nend";
    else if (trackId === "rust") stub = signature + " {\n    // TODO: implement the contract and boundary cases.\n    " + body + "\n}";
    else stub = signature + " {\n    // TODO: implement the contract and boundary cases.\n    " + body + "\n}";
    return (preamble ? preamble + "\n\n" : "") + stub;
  };

  const phpLiteral = (value) => Array.isArray(value)
    ? "[" + value.map(phpLiteral).join(", ") + "]"
    : String(value);
  const rustVector = (values, type) => "vec![" + values.map((value) => Array.isArray(value) ? rustVector(value, "usize") : String(value) + (type || "")).join(", ") + "]";
  const javaList = (values) => "List.of(" + values.map((value) => Array.isArray(value) ? javaList(value) : String(value)).join(", ") + ")";
  const csharpGraph = (graph) => graph.length === 0 ? "Array.Empty<int[]>()" : "new int[][] { " + graph.map((row) => "new int[] { " + row.join(", ") + " }").join(", ") + " }";
  const languagePrefix = {
    javascript:"",typescript:"",python:"",rust:"",go:"package main\nimport \"fmt\"\n",
    java:"import java.util.*;\nclass Main {\n",php:"<?php\n",
    cpp:"#include <algorithm>\n#include <array>\n#include <iostream>\n#include <queue>\n#include <vector>\n",
    csharp:"",ruby:"",c:"#include <stddef.h>\n#include <stdio.h>\n#include <stdlib.h>\n"
  };

  const literal = (trackId, kind, value) => {
    if (["javascript","typescript","python","ruby"].includes(trackId)) return JSON.stringify(value);
    if (!Array.isArray(value)) return String(value);
    if (trackId === "php") return phpLiteral(value);
    if (trackId === "rust") return "&" + rustVector(value, kind === "bfs" ? "usize" : "_i64");
    if (trackId === "go") return kind === "bfs"
      ? "[][]int{" + value.map((row) => "{" + row.join(", ") + "}").join(", ") + "}"
      : "[]int64{" + value.join(", ") + "}";
    if (trackId === "java") return kind === "bfs" ? javaList(value) : "new long[] { " + value.join(", ") + " }";
    if (trackId === "cpp") return kind === "bfs"
      ? "std::vector<std::vector<int>>{" + value.map((row) => "std::vector<int>{" + row.join(", ") + "}").join(", ") + "}"
      : "std::vector<long long>{" + value.join(", ") + "}";
    if (trackId === "csharp") return kind === "bfs" ? csharpGraph(value) : kind === "partition" ? "new int[] { " + value.join(", ") + " }" : "new long[] { " + value.join(", ") + " }";
    return "";
  };

  const cArray = (name, values, type) => type + " " + name + "[" + Math.max(1, values.length) + "] = { " + (values.length ? values.join(", ") : "0") + " };";
  const cGraphHarness = (graph, start, target) => {
    if (graph.length === 0) return "int *adjacency[1] = { NULL }; int degree[1] = { 0 }; printf(\"%d\\n\", shortestPath(0, adjacency, degree, " + start + ", " + target + "));";
    const arrays = graph.map((row, index) => cArray("neighbors" + index, row, "int")).join(" ");
    const pointers = graph.map((_, index) => "neighbors" + index).join(", ");
    const degree = graph.map((row) => String(row.length)).join(", ");
    return arrays + " int *adjacency[] = { " + pointers + " }; int degree[] = { " + degree + " }; printf(\"%d\\n\", shortestPath(" + graph.length + ", adjacency, degree, " + start + ", " + target + "));";
  };

  const renderHarness = (trackId, kind, args) => {
    const fn = functionNames[trackId][kind];
    if (trackId === "c") {
      if (kind === "partition") {
        const values = args[0];
        return "int main(void) { " + cArray("values", values, "int") + " struct Counts result = partitionValues(values, " + values.length + ", " + args[1] + ", " + args[2] + "); printf(\"%d,%d,%d\\n\", result.below, result.inside, result.above); return 0; }";
      }
      if (kind === "lowerBound") {
        const values = args[0];
        return "int main(void) { " + cArray("values", values, "long long") + " printf(\"%zu\\n\", lowerBound(values, " + values.length + ", " + args[1] + ")); return 0; }";
      }
      if (kind === "bfs") return "int main(void) { " + cGraphHarness(args[0], args[1], args[2]) + " return 0; }";
      const values = args[0];
      return "int main(void) { " + cArray("values", values, "long long") + " printf(\"%lld\\n\", maxNonAdjacentSum(values, " + values.length + ")); return 0; }";
    }
    const call = fn + "(" + args.map((arg) => literal(trackId, kind, arg)).join(", ") + ")";
    if (["javascript","typescript"].includes(trackId)) return kind === "partition" ? "console.log(" + call + ".join(\",\"));" : "console.log(" + call + ");";
    if (trackId === "python") return kind === "partition" ? "print(\",\".join(map(str, " + call + ")))" : "print(" + call + ")";
    if (trackId === "rust") return kind === "partition"
      ? "let result = " + call + "; println!(\"{},{},{}\", result[0], result[1], result[2]);"
      : "println!(\"{}\", " + call + ");";
    if (trackId === "go") return kind === "partition"
      ? "result := " + call + "; fmt.Printf(\"%d,%d,%d\\n\", result[0], result[1], result[2])"
      : "fmt.Println(" + call + ")";
    if (trackId === "java") return kind === "partition"
      ? "int[] result = " + call + "; System.out.printf(\"%d,%d,%d%n\", result[0], result[1], result[2]);"
      : "System.out.println(" + call + ");";
    if (trackId === "php") return kind === "partition"
      ? "echo implode(',', " + call + "), PHP_EOL;"
      : "echo " + call + ", PHP_EOL;";
    if (trackId === "cpp") return kind === "partition"
      ? "auto result = " + call + "; std::cout << result[0] << ',' << result[1] << ',' << result[2] << '\\n';"
      : "std::cout << " + call + " << '\\n';";
    if (trackId === "csharp") return "Console.WriteLine(" + (kind === "partition" ? "string.Join(\",\", " + call + ")" : call) + ");";
    if (trackId === "ruby") return kind === "partition" ? "puts " + call + ".join(\",\")" : "puts " + call;
    throw new Error("No harness renderer for " + trackId);
  };

  const test = (trackId, kind, example, ordinal) => ({
    id:(example.hidden ? "edge-" : "sample-") + ordinal,
    name:example.name,
    hidden:example.hidden,
    prefix:languagePrefix[trackId],
    harness:trackId === "java"
      ? "public static void main(String[] args) { " + renderHarness(trackId, kind, example.args) + " }\n}"
      : trackId === "go" ? "func main() { " + renderHarness(trackId, kind, example.args) + " }"
      : trackId === "cpp" ? "int main() { " + renderHarness(trackId, kind, example.args) + " return 0; }"
      : trackId === "csharp" ? renderHarness(trackId, kind, example.args)
      : trackId === "rust" ? "fn main() { " + renderHarness(trackId, kind, example.args) + " }"
      : renderHarness(trackId, kind, example.args),
    expectedOutput:example.expected
  });

  const trackLesson = (trackId, ordinal) => {
    const existing = catalog.filter((challenge) => challenge.courseId === trackId && Array.isArray(challenge.relatedLessonIds));
    const linkedIds = [...new Set(existing.flatMap((challenge) => challenge.relatedLessonIds))];
    return linkedIds[Math.min(ordinal, linkedIds.length - 1)] || trackInfo[trackId]?.lessons[Math.min(ordinal, 3)];
  };

  const functionChallenge = (trackId, kind, spec) => {
    const referenceSolution = implementations[trackId][kind];
    return {
      id:"pack-" + trackId + "-" + spec.slug,
      courseId:trackId,
      title:spec.title,
      difficulty:spec.difficulty,
      points:spec.points,
      topics:spec.topics,
      packId:spec.packId,
      challengeStyle:spec.challengeStyle || "function",
      executionMode:"runner",
      filename:"Main." + trackInfo[trackId].ext,
      relatedLessonIds:[trackLesson(trackId, spec.lessonIndex || 0)],
      statement:spec.statement
        .replace(/partitionValues/g, functionNames[trackId].partition)
        .replace(/lowerBound/g, functionNames[trackId].lowerBound)
        .replace(/shortestPath/g, functionNames[trackId].bfs)
        .replace(/maxNonAdjacentSum/g, functionNames[trackId].dp),
      inputFormat:spec.inputFormat,
      outputFormat:spec.outputFormat,
      constraints:spec.constraints,
      samples:spec.examples.filter((example) => !example.hidden).map((example) => ({input:example.input,output:example.expected,explanation:example.explanation})),
      starterCode:spec.buggy ? lowerBoundBug[trackId] : makeFunctionStub(trackId, kind, referenceSolution),
      referenceSolution,
      testCases:spec.examples.map((example, index) => test(trackId, kind, example, index + 1)),
      hints:spec.hints,
      editorial:{approach:spec.approach,timeComplexity:spec.timeComplexity,spaceComplexity:spec.spaceComplexity,pitfalls:spec.pitfalls}
    };
  };

  const warmupSpec = {
    slug:"partition-bounds",
    title:"Partition Values Around Inclusive Bounds",
    difficulty:"Easy",points:10,packId:"pack-warmup-contracts",lessonIndex:0,
    topics:["Functions","Boundary Contracts","Collections"],
    statement:"Implement partitionValues(values, lower, upper). Return three counts in this order: values below lower, values inside the inclusive range [lower, upper], and values above upper. The input may be empty or contain negative numbers. Bounds satisfy lower <= upper. Return a value; do not print from the function.",
    inputFormat:"A list or slice of signed 32-bit integers and two signed integer bounds.",
    outputFormat:"Three comma-separated counts in the order below, inside, above.",
    constraints:["0 <= values.length <= 200000.","-1000000000 <= each value, lower, upper <= 1000000000.","lower <= upper.","Values equal to either bound belong to the inside count."],
    examples:[
      {name:"separates below, inside, and above values",input:"values=[-3, 0, 2, 5, 9], lower=0, upper=5",args:[[-3,0,2,5,9],0,5],expected:"1,3,1",explanation:"Zero and both in-range interior/boundary values count inside."},
      {name:"returns three zero counts for empty input",input:"values=[], lower=-2, upper=4",args:[[],-2,4],expected:"0,0,0",explanation:"No iteration means no category count changes."},
      {name:"counts all values below a negative interval",input:"values=[-9,-7], lower=-5, upper=-1",args:[[-9,-7],-5,-1],expected:"2,0,0",hidden:true},
      {name:"includes repeated values exactly on one bound",input:"values=[3,3,3], lower=3, upper=3",args:[[3,3,3],3,3],expected:"0,3,0",hidden:true},
      {name:"partitions a mixed negative and positive sequence",input:"values=[1,2,9], lower=4, upper=7",args:[[1,2,9],4,7],expected:"2,0,1",hidden:true}
    ],
    hints:["Use three counters whose meaning stays fixed throughout the loop.","Check value < lower first, then value <= upper; the remaining case is above.","Try an empty list and values exactly equal to both bounds before you finish."],
    approach:"Scan once and place each value into exactly one of three disjoint categories. The inclusive upper test is what keeps a value equal to upper inside.",
    timeComplexity:"O(n)",spaceComplexity:"O(1) auxiliary space",
    pitfalls:["Using <= lower moves a boundary value into the wrong bucket.","Returning early for empty input must still produce three zero counts.","Sorting is unnecessary and would change the task's memory and time costs."]
  };

  const bugSpec = {
    slug:"binary-search-boundary",
    title:"Bug Hunt: Repair a Lower-Bound Search",
    difficulty:"Medium",points:25,packId:"pack-bug-hunt",challengeStyle:"bug-hunt",lessonIndex:1,buggy:true,
    topics:["Binary Search","Off-by-One Errors","Regression Tests"],
    statement:"The supplied lowerBound(values, target) implementation looks plausible but uses an incorrect inclusive search interval. Repair the smallest defect so it returns the first index whose value is >= target, or values.length when no value qualifies. Input is sorted in nondecreasing order. Do not change the contract or print from the function.",
    inputFormat:"A sorted list of signed 64-bit integers and a signed 64-bit target.",
    outputFormat:"The zero-based first qualifying index, or the length of the list if every value is smaller.",
    constraints:["0 <= values.length <= 200000.","-1000000000000 <= values[i], target <= 1000000000000.","The list is sorted in nondecreasing order and may contain duplicates."],
    examples:[
      {name:"returns the first index among duplicates",input:"values=[1,2,2,4], target=2",args:[[1,2,2,4],2],expected:"1",explanation:"The result is the first position containing a value not smaller than two."},
      {name:"returns length when target exceeds every value",input:"values=[1,3,5], target=8",args:[[1,3,5],8],expected:"3",explanation:"There is no qualifying element, so the insertion point is the end."},
      {name:"handles an empty sequence",input:"values=[], target=3",args:[[],3],expected:"0",hidden:true},
      {name:"returns the first slot when target is below the minimum",input:"values=[4,6,9], target=-2",args:[[4,6,9],-2],expected:"0",hidden:true},
      {name:"does not skip equal values in a duplicate run",input:"values=[1,2,4,4,4,7], target=4",args:[[1,2,4,4,4,7],4],expected:"2",hidden:true},
      {name:"returns the insertion point after a longer array",input:"values=[0,1,2,3,4,5,6,7,8,9], target=10",args:[[0,1,2,3,4,5,6,7,8,9],10],expected:"10",hidden:true}
    ],
    hints:["Write the invariant in terms of a half-open range [low, high).", "The answer may be one past the final element, so the right boundary must be able to equal length.","Keep a visible test where target is larger than every value; it exposes the interval bug."],
    approach:"Maintain a half-open candidate interval. If values[middle] is too small, move low past it; otherwise retain middle as a possible answer by moving high to middle.",
    timeComplexity:"O(log n)",spaceComplexity:"O(1)",
    pitfalls:["An inclusive high initialized to length - 1 cannot represent the insertion point after the final item.","Empty arrays can underflow in unsigned-index languages if length - 1 is computed first.","Returning any matching duplicate is not the lower-bound contract."]
  };

  const bfsSpec = {
    slug:"bfs-shortest-path",
    title:"Shortest Path in an Unweighted Directed Graph",
    difficulty:"Medium",points:25,packId:"pack-search-graph-dp",lessonIndex:2,
    topics:["Graphs","Breadth-First Search","Queues"],
    statement:"Implement shortestPath(adjacency, start, target) for a directed, unweighted graph stored as an adjacency list. Return the minimum number of edges from start to target, zero when start equals target, and -1 when target cannot be reached. Vertices are numbered from zero.",
    inputFormat:"An adjacency list of integer neighbor lists followed by start and target vertex IDs.",
    outputFormat:"One integer: shortest edge distance, or -1 if unreachable or either endpoint is outside the graph.",
    constraints:["0 <= vertex count <= 200000.","0 <= edge count <= 500000.","Every listed neighbor is a valid vertex ID.","Edges are directed; do not invent reverse edges."],
    examples:[
      {name:"chooses the fewest edges",input:"adjacency=[[1,2],[3],[3],[]], start=0, target=3",args:[[[1,2],[3],[3],[]],0,3],expected:"2",explanation:"Both routes have two edges, and BFS discovers the target at distance two."},
      {name:"returns zero for the same start and target",input:"adjacency=[[1],[]], start=1, target=1",args:[[[1],[]],1,1],expected:"0",explanation:"No edge traversal is needed to reach the starting vertex."},
      {name:"returns negative one for a disconnected target",input:"adjacency=[[1],[],[3],[]], start=0, target=3",args:[[[1],[],[3],[]],0,3],expected:"-1",hidden:true},
      {name:"handles a one-vertex graph",input:"adjacency=[[]], start=0, target=0",args:[[[]],0,0],expected:"0",hidden:true},
      {name:"rejects an endpoint outside the graph",input:"adjacency=[[],[]], start=0, target=2",args:[[[],[]],0,2],expected:"-1",hidden:true},
      {name:"handles an empty graph",input:"adjacency=[], start=0, target=0",args:[[],0,0],expected:"-1",hidden:true}
    ],
    hints:["Keep a distance array initialized to -1; marking a vertex when enqueued prevents duplicate work.","Use a FIFO queue so vertices are processed in nondecreasing distance order.","Test start == target and an unreachable target separately from ordinary paths."],
    approach:"Run breadth-first search from start. The first visit to each vertex gives its minimum edge count in an unweighted graph.",
    timeComplexity:"O(V + E)",spaceComplexity:"O(V)",
    pitfalls:["A stack or recursive depth-first search does not guarantee the shortest path.","Treating the graph as undirected invents edges that are not in the input.","Marking visited only after dequeue can enqueue the same vertex many times."]
  };

  const dpSpec = {
    slug:"dp-non-adjacent-sum",
    title:"Maximum Sum Without Adjacent Values",
    difficulty:"Hard",points:50,packId:"pack-search-graph-dp",lessonIndex:3,
    topics:["Dynamic Programming","State Compression","64-Bit Arithmetic"],
    statement:"Implement maxNonAdjacentSum(values). Choose any subset of positions with no two adjacent and return the largest possible sum. Choosing no positions is allowed, so empty and all-negative inputs return zero. Explain the recurrence in your notes, then use constant space in the submitted function.",
    inputFormat:"A list or slice of signed integer values.",
    outputFormat:"One signed 64-bit maximum sum.",
    constraints:["0 <= values.length <= 200000.","-1000000000 <= values[i] <= 1000000000.","The optimum fits in a signed 64-bit integer.","The empty subset is permitted."],
    examples:[
      {name:"chooses a non-adjacent combination",input:"values=[2,7,9,3,1]",args:[[2,7,9,3,1]],expected:"12",explanation:"Choosing 2, 9, and 1 gives the best legal sum."},
      {name:"returns zero for no values",input:"values=[]",args:[[]],expected:"0",explanation:"The allowed empty choice has sum zero."},
      {name:"does not force a negative selection",input:"values=[-8,-2,-5]",args:[[-8,-2,-5]],expected:"0",hidden:true},
      {name:"supports zero values and ties",input:"values=[4,4,4]",args:[[4,4,4]],expected:"8",hidden:true},
      {name:"uses a wide sum for large values",input:"values=[1000000000,1000000000,1000000000,1000000000,1000000000]",args:[[1000000000,1000000000,1000000000,1000000000,1000000000]],expected:"3000000000",hidden:true},
      {name:"uses the previous two states",input:"values=[-3,4,-1,5]",args:[[-3,4,-1,5]],expected:"9",hidden:true}
    ],
    hints:["For each position, compare skipping it with taking it plus the best result two positions earlier.","Define the initial state so an empty selection is legal.","Only the best values for the previous two prefixes are needed; update them after computing current."],
    approach:"Use dp[i] = max(dp[i-1], dp[i-2] + values[i]) with a zero-valued empty prefix. Keep only the previous two DP values.",
    timeComplexity:"O(n)",spaceComplexity:"O(1) auxiliary space",
    pitfalls:["Initializing the answer to the first value violates the empty-subset rule on all-negative data.","A 32-bit accumulator can overflow even when each input is in range.","Updating the previous-two state in the wrong order reuses the current value and may select adjacent positions."]
  };

  const runnerChallenges = [];
  for (const trackId of runnerTracks) {
    runnerChallenges.push(functionChallenge(trackId, "partition", warmupSpec));
    runnerChallenges.push(functionChallenge(trackId, "lowerBound", bugSpec));
    runnerChallenges.push(functionChallenge(trackId, "bfs", bfsSpec));
    runnerChallenges.push(functionChallenge(trackId, "dp", dpSpec));
  }

  const sqlValue = (value) => value === null ? "NULL" : typeof value === "number" ? String(value) : "'" + String(value).replace(/'/g, "''") + "'";
  const sqlTests = (rows) => rows.map((row, index) => ({
    id:(row.hidden ? "edge-" : "sample-") + (index + 1),
    name:row.name,
    hidden:Boolean(row.hidden),
    prefix:row.prefix,
    bindings:row.bindings,
    expectedJson:row.expected
  }));
  const sqlChallenge = (record) => ({
    id:"pack-sql-" + record.slug,
    courseId:"sql",
    title:record.title,
    difficulty:record.difficulty,
    points:record.points,
    topics:record.topics,
    packId:record.packId,
    challengeStyle:record.challengeStyle || "sql",
    executionMode:"runner",
    filename:"Main.sql",
    relatedLessonIds:record.relatedLessonIds,
    statement:record.statement,
    inputFormat:record.inputFormat,
    outputFormat:record.outputFormat,
    constraints:record.constraints,
    samples:record.tests.filter((item) => !item.hidden).map((item) => ({input:item.input,output:JSON.stringify(item.expected),explanation:item.explanation})),
    starterCode:record.starterCode,
    referenceSolution:record.referenceSolution,
    testCases:sqlTests(record.tests),
    hints:record.hints,
    editorial:{approach:record.approach,timeComplexity:record.timeComplexity,spaceComplexity:record.spaceComplexity,pitfalls:record.pitfalls}
  });

  const fanoutTests = [
    {name:"does not multiply an order by its line items",input:"Ada has orders totaling 15 with 3 line items; Ben has one order totaling 7 with one line item.",expected:[{customer_id:1,total_spend:15,item_count:3},{customer_id:2,total_spend:7,item_count:1}],explanation:"Pre-aggregating line counts avoids duplicating order amounts.",prefix:"CREATE TABLE customers(customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL); INSERT INTO customers VALUES (1,'Ada'),(2,'Ben'); CREATE TABLE orders(order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, amount INTEGER); INSERT INTO orders VALUES (10,1,10),(11,1,5),(12,2,7); CREATE TABLE line_items(item_id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL); INSERT INTO line_items VALUES (100,10),(101,10),(102,11),(103,12);",bindings:{min_customer_id:1}},
    {name:"keeps customers with no orders and orders with no lines",input:"Amy has a 12-unit order with no lines; Bo has no order.",expected:[{customer_id:3,total_spend:12,item_count:0},{customer_id:4,total_spend:0,item_count:0}],explanation:"The customer-side LEFT JOIN preserves both zero-line and no-order cases.",prefix:"CREATE TABLE customers(customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL); INSERT INTO customers VALUES (3,'Amy'),(4,'Bo'); CREATE TABLE orders(order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, amount INTEGER); INSERT INTO orders VALUES (30,3,12); CREATE TABLE line_items(item_id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL);",bindings:{min_customer_id:0}},
    {name:"handles an empty customer relation",input:"No customers or orders exist.",expected:[],hidden:true,explanation:"The outer query has no customer rows to return.",prefix:"CREATE TABLE customers(customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL); CREATE TABLE orders(order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, amount INTEGER); CREATE TABLE line_items(item_id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL);",bindings:{min_customer_id:0}},
    {name:"applies the bound customer floor",input:"Customer 5 is before the requested floor; customer 6 has an order with two lines.",expected:[{customer_id:6,total_spend:9,item_count:2}],hidden:true,explanation:"The lower bound is applied without interpolating it into SQL text.",prefix:"CREATE TABLE customers(customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL); INSERT INTO customers VALUES (5,'Old'),(6,'New'); CREATE TABLE orders(order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, amount INTEGER); INSERT INTO orders VALUES (60,6,9); CREATE TABLE line_items(item_id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL); INSERT INTO line_items VALUES (601,60),(602,60);",bindings:{min_customer_id:6}},
    {name:"treats an all-NULL order amount as zero",input:"One customer has an order whose amount is NULL and two line items.",expected:[{customer_id:8,total_spend:0,item_count:2}],hidden:true,explanation:"COALESCE handles the aggregate while pre-aggregation keeps the line count correct.",prefix:"CREATE TABLE customers(customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL); INSERT INTO customers VALUES (8,'Null'); CREATE TABLE orders(order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, amount INTEGER); INSERT INTO orders VALUES (80,8,NULL); CREATE TABLE line_items(item_id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL); INSERT INTO line_items VALUES (801,80),(802,80);",bindings:{min_customer_id:0}}
  ];
  runnerChallenges.push(sqlChallenge({
    slug:"repair-join-fanout-totals",title:"Bug Hunt: Repair Join Fan-Out Totals",difficulty:"Medium",points:25,
    topics:["SQL Joins","Aggregation","Fan-Out Bugs","Bound Parameters"],packId:"pack-bug-hunt",challengeStyle:"bug-hunt",
    relatedLessonIds:["sql-path-joins-set-ops","sql-complete-sql-6"],
    statement:"The query joins customers to orders and then to line_items. That join can produce several rows for one order, so SUM(o.amount) may count the same order more than once. Repair the query so it returns each customer once with total_spend and item_count. Keep customers with no orders, treat a NULL-only spend as zero, and filter using the bound $min_customer_id.",
    inputFormat:"The runner creates customers(customer_id,name), orders(order_id,customer_id,amount), and line_items(item_id,order_id) in prefix SQL. Supply min_customer_id using bindings.",
    outputFormat:"Rows ordered by customer_id with customer_id, total_spend, and item_count.",
    constraints:["Amounts and item counts may be zero; amount may be NULL.","A customer without orders is returned with zero total and zero items.","Do not count the same order amount once per line item.","Use the bound $min_customer_id parameter."],
    tests:fanoutTests,
    starterCode:"SELECT c.customer_id, COALESCE(SUM(o.amount), 0) AS total_spend,\n       COUNT(li.item_id) AS item_count\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.customer_id\nLEFT JOIN line_items AS li ON li.order_id = o.order_id\nWHERE c.customer_id >= $min_customer_id\nGROUP BY c.customer_id\nORDER BY c.customer_id;",
    referenceSolution:"WITH items_per_order AS (\n  SELECT order_id, COUNT(*) AS item_count\n  FROM line_items\n  GROUP BY order_id\n), customer_totals AS (\n  SELECT o.customer_id, SUM(o.amount) AS total_spend,\n         SUM(COALESCE(i.item_count, 0)) AS item_count\n  FROM orders AS o\n  LEFT JOIN items_per_order AS i ON i.order_id = o.order_id\n  GROUP BY o.customer_id\n)\nSELECT c.customer_id, COALESCE(t.total_spend, 0) AS total_spend,\n       COALESCE(t.item_count, 0) AS item_count\nFROM customers AS c\nLEFT JOIN customer_totals AS t ON t.customer_id = c.customer_id\nWHERE c.customer_id >= $min_customer_id\nORDER BY c.customer_id;",
    hints:["Ask how many rows each join produces for a single order with two items.","Aggregate line_items to one row per order before joining that count to orders.","Aggregate orders per customer separately, then LEFT JOIN the customer-level result."],
    approach:"Pre-aggregate child rows to the key of their parent, aggregate order amounts at customer grain, and only then join the customer-level totals back to customers.",
    timeComplexity:"O(C + O + I) expected scan and grouping work, plus ordering the C result rows.",spaceComplexity:"O(O + C) for grouped intermediate rows and result ordering.",
    pitfalls:["Joining two one-to-many child tables before aggregating multiplies both measures.","COUNT(*) on a LEFT JOIN counts the synthetic unmatched row; count a nullable child key instead.","A bound parameter protects the value boundary but does not correct incorrect aggregation grain."]
  }));

  const streakSetup = (rows) => "CREATE TABLE activity(user_id INTEGER NOT NULL, activity_date TEXT);" +
    (rows.length ? " INSERT INTO activity(user_id,activity_date) VALUES " + rows.map((row) => "(" + row[0] + "," + sqlValue(row[1]) + ")").join(",") + ";" : "");
  const streakQuery = "WITH distinct_days AS (\n  SELECT DISTINCT user_id, activity_date\n  FROM activity\n  WHERE activity_date >= $from_date AND activity_date <= $to_date\n), numbered AS (\n  SELECT user_id, activity_date,\n         CAST(julianday(activity_date) AS INTEGER) - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY activity_date) AS island\n  FROM distinct_days\n), streaks AS (\n  SELECT user_id, MIN(activity_date) AS start_date, MAX(activity_date) AS end_date, COUNT(*) AS day_count\n  FROM numbered\n  GROUP BY user_id, island\n)\nSELECT user_id, start_date, end_date, day_count\nFROM streaks\nWHERE day_count >= $min_days\nORDER BY user_id, start_date;";
  runnerChallenges.push(sqlChallenge({
    slug:"consecutive-activity-streaks",title:"Find Consecutive Activity Streaks",difficulty:"Medium",points:25,
    topics:["Common Table Expressions","Window Functions","Date Boundaries"],packId:"pack-search-graph-dp",
    relatedLessonIds:["sql-path-subqueries-windows","sql-complete-sql-6"],
    statement:"Return every per-user streak of at least $min_days consecutive calendar dates inside the inclusive bound date range. Duplicate activity rows on one date count as one active day. Return user_id, start_date, end_date, and day_count ordered by user and start date.",
    inputFormat:"The runner creates activity(user_id, activity_date) in prefix SQL. Bind from_date, to_date, and min_days.",
    outputFormat:"One row per qualifying consecutive-date streak; no qualifying streaks produce an empty result.",
    constraints:["Dates use ISO YYYY-MM-DD text and are interpreted as UTC-independent calendar dates.","Duplicate user/date rows are deduplicated.","The date range is inclusive and min_days is a positive integer.","NULL dates are ignored."],
    tests:[
      {name:"returns separate consecutive runs",input:"User 1 is active Jan 1, 2, 4, and 5; minimum 2 days.",expected:[{user_id:1,start_date:"2025-01-01",end_date:"2025-01-02",day_count:2},{user_id:1,start_date:"2025-01-04",end_date:"2025-01-05",day_count:2}],explanation:"The row-number date island changes at the one-day gap.",prefix:streakSetup([[1,"2025-01-01"],[1,"2025-01-02"],[1,"2025-01-04"],[1,"2025-01-05"]]),bindings:{from_date:"2025-01-01",to_date:"2025-01-10",min_days:2}},
      {name:"deduplicates a user's repeated day",input:"User 9 has duplicate May 1 rows and one May 2 row; minimum 2 days.",expected:[{user_id:9,start_date:"2025-05-01",end_date:"2025-05-02",day_count:2}],explanation:"DISTINCT ensures the same calendar day contributes only once.",prefix:streakSetup([[9,"2025-05-01"],[9,"2025-05-01"],[9,"2025-05-02"]]),bindings:{from_date:"2025-05-01",to_date:"2025-05-31",min_days:2}},
      {name:"returns no rows for empty activity",input:"No activity rows are present.",expected:[],hidden:true,prefix:streakSetup([]),bindings:{from_date:"2025-01-01",to_date:"2025-01-31",min_days:2}},
      {name:"excludes a streak shorter than the threshold",input:"User 3 has two consecutive days; minimum is three.",expected:[],hidden:true,prefix:streakSetup([[3,"2025-02-01"],[3,"2025-02-02"]]),bindings:{from_date:"2025-02-01",to_date:"2025-02-28",min_days:3}},
      {name:"honors inclusive date bounds and leap day",input:"User 4 is active Feb 28 through Mar 1 in leap year; those three days are exactly bounded.",expected:[{user_id:4,start_date:"2024-02-28",end_date:"2024-03-01",day_count:3}],hidden:true,prefix:streakSetup([[4,"2024-02-27"],[4,"2024-02-28"],[4,"2024-02-29"],[4,"2024-03-01"],[4,"2024-03-02"]]),bindings:{from_date:"2024-02-28",to_date:"2024-03-01",min_days:3}}
    ],
    starterCode:"-- TODO: deduplicate user/date rows inside the bound range.\n-- TODO: assign consecutive dates to islands with a window function.\n-- TODO: return qualifying streaks using $from_date, $to_date, and $min_days.",
    referenceSolution:streakQuery,
    hints:["First deduplicate user_id/date pairs and apply both inclusive bounds.","For each user's ordered dates, subtract a row number from the Julian day number; consecutive dates share an island key.","Group each island, then filter by its count in the outer query."],
    approach:"Deduplicate active calendar dates, use ROW_NUMBER and julianday to assign gaps-and-islands groups, aggregate each group, then apply the minimum length.",
    timeComplexity:"O(N log N) due to sorting each user's dates for the window function.",spaceComplexity:"O(N) for the deduplicated and ranked date sets.",
    pitfalls:["Duplicate events on a date must not inflate the streak length.","Filter the activity date before constructing islands or out-of-range rows can extend a streak.","A calendar day is not a fixed local-time duration; keep the supplied ISO date convention explicit."]
  }));

  const productSetup = (rows) => "CREATE TABLE products(category TEXT NOT NULL, product_id INTEGER PRIMARY KEY, name TEXT NOT NULL, score REAL);" +
    (rows.length ? " INSERT INTO products(category,product_id,name,score) VALUES " + rows.map((row) => "(" + row.map(sqlValue).join(",") + ")").join(",") + ";" : "");
  const topNQuery = "WITH ranked AS (\n  SELECT category, product_id, name, score,\n         ROW_NUMBER() OVER (PARTITION BY category ORDER BY score DESC, product_id ASC) AS position\n  FROM products\n  WHERE score IS NOT NULL\n)\nSELECT category, product_id, name, score\nFROM ranked\nWHERE position <= $limit_per_category\nORDER BY category, position;";
  runnerChallenges.push(sqlChallenge({
    slug:"top-products-per-category",title:"Select Top Products Per Category",difficulty:"Medium",points:25,
    topics:["Window Functions","Top-N Queries","NULL Ordering","Tie-Breaking"],packId:"pack-track-idioms",
    relatedLessonIds:["sql-path-subqueries-windows","sql-complete-sql-6"],
    statement:"Return up to $limit_per_category products in each category, ranked by score descending. Exclude products whose score is NULL. Break equal-score ties by the smaller product_id. Return category, product_id, name, and score ordered by category and rank.",
    inputFormat:"The runner creates products(category, product_id, name, score) in prefix SQL. Bind limit_per_category.",
    outputFormat:"Zero to N rows per category with deterministic tie order; NULL scores are absent.",
    constraints:["product_id is unique and category is non-NULL.","score may be NULL or any signed numeric value.","limit_per_category is a positive integer.","Do not rely on incidental database row order."],
    tests:[
      {name:"keeps one deterministic winner from a tie",input:"North has two products tied at 9 and one at 5; top limit is 1.",expected:[{category:"North",product_id:1,name:"A",score:9}],explanation:"The lower product ID breaks the score tie reproducibly.",prefix:productSetup([["North",1,"A",9],["North",2,"B",9],["North",3,"C",5]]),bindings:{limit_per_category:1}},
      {name:"skips NULL scores and ranks each category separately",input:"East has NULL and 4; West has 3 and 2; top limit is 2.",expected:[{category:"East",product_id:5,name:"E",score:4},{category:"West",product_id:6,name:"F",score:3},{category:"West",product_id:7,name:"G",score:2}],explanation:"NULL rows are filtered before ranking, and each category gets its own rank sequence.",prefix:productSetup([["East",4,"D",null],["East",5,"E",4],["West",6,"F",3],["West",7,"G",2]]),bindings:{limit_per_category:2}},
      {name:"handles an empty table",input:"There are no products.",expected:[],hidden:true,prefix:productSetup([]),bindings:{limit_per_category:2}},
      {name:"returns no rows for an all-NULL category",input:"The only category contains NULL scores.",expected:[],hidden:true,prefix:productSetup([["North",1,"A",null],["North",2,"B",null]]),bindings:{limit_per_category:3}},
      {name:"orders negative scores without changing their sign",input:"Tools has scores -2 and -7; limit is 1.",expected:[{category:"Tools",product_id:9,name:"Better",score:-2}],hidden:true,prefix:productSetup([["Tools",9,"Better",-2],["Tools",10,"Worse",-7]]),bindings:{limit_per_category:1}}
    ],
    starterCode:"-- TODO: exclude NULL scores before assigning row numbers.\n-- TODO: partition by category and sort by score descending, product_id ascending.\n-- TODO: keep at most $limit_per_category rows per category.",
    referenceSolution:topNQuery,
    hints:["Filter NULL scores before the window is evaluated.","ROW_NUMBER gives each row a unique position; include product_id as a deterministic tie-breaker.","Partition by category, then apply the bound row limit outside the window query."],
    approach:"Filter unusable scores, assign a deterministic ROW_NUMBER within each category, and retain positions up to the bound limit.",
    timeComplexity:"O(N log N) for partition ordering.",spaceComplexity:"O(N) for the window sort state.",
    pitfalls:["RANK can return more than N rows when ties occur; the contract asks for at most N.","Filtering NULL after ranking can leave fewer rows than expected even when later valid rows exist.","Without an explicit secondary key, tied rows have nondeterministic order."]
  }));

  const walkthroughTracks = [
    {
      courseId:"laravel",ext:"php",packId:"pack-track-idioms",title:"Bug Hunt: Enforce Tenant Ownership at the Query Boundary",docs:"https://laravel.com/docs/11.x/authorization",command:"php artisan test --filter=TenantOrderAccessTest",instructions:"Place this query in the authenticated controller or policy-backed service of a Laravel 11 application. Add a feature test with two tenants and confirm a foreign order returns 404 or 403 without exposing its data.",
      statement:"Review the order lookup. Authentication proves who the caller is, but the current query does not scope the order to that caller's tenant. Repair the access boundary and add a Laravel feature test that proves a foreign tenant cannot read the record.",inputFormat:"An authenticated User model and an order ID from a route parameter.",outputFormat:"The caller's tenant order is returned; a different tenant's order is not disclosed.",constraints:["Use Laravel 11 and Eloquent conventions.","The tenant ID comes from the authenticated user, never a request field.","Keep the lookup and authorization failure observable in a feature test."],starterCode:"public function show(User $user, int $orderId): Order\n{\n    return Order::query()->findOrFail($orderId);\n}",referenceSolution:"public function show(User $user, int $orderId): Order\n{\n    return Order::query()\n        ->where('tenant_id', $user->tenant_id)\n        ->findOrFail($orderId);\n}",
      samples:[{input:"User belongs to tenant 7; order 42 belongs to tenant 7.",output:"Order 42 is returned.",explanation:"The tenant-scoped query finds an authorized row."},{input:"User belongs to tenant 7; order 99 belongs to tenant 8.",output:"The response is 404 or 403 and contains no order data.",explanation:"The lookup cannot retrieve an out-of-scope row."}],acceptance:["The trusted tenant key comes from the authenticated principal.","A feature test proves same-tenant success and cross-tenant denial.","The denial response does not reveal another tenant's record fields."],hints:["Authentication does not automatically scope an Eloquent query.","Add the tenant predicate before findOrFail.","Test both a matching tenant and a foreign-tenant ID with actingAs and database fixtures."],approach:"Apply tenant authorization at the data lookup boundary, then verify both access paths with an HTTP feature test.",timeComplexity:"O(log n) with an index on tenant_id and order primary key; otherwise database-plan dependent.",spaceComplexity:"O(1) application state beyond the returned model.",pitfalls:["A client-supplied tenant_id is not an authorization source.","Checking tenancy only in a view leaves API and alternate call paths exposed.","A global scope can help but must be tested for bypasses and background jobs."]
    },
    {
      courseId:"html",ext:"html",packId:"pack-bug-hunt",title:"Bug Hunt: Render Untrusted Profile Data as Text",docs:"https://html.spec.whatwg.org/",command:"Open the page in a browser and verify with the browser developer console and an HTML validator.",instructions:"Use a local browser fixture with a harmless payload such as <img src=x onerror=alert(1)>. Confirm the text appears literally and no element is created. Review the surrounding URL handling separately.",
      statement:"The application writes a user-controlled display name into innerHTML. Repair the DOM update so text is displayed as text, and explain why HTML escaping and URL validation are separate context-specific defenses.",inputFormat:"A display name string supplied by a profile record and an existing element with id profile-name.",outputFormat:"The element displays the name as literal text; markup supplied in the name does not become a DOM node.",constraints:["Do not interpret the profile name as HTML.","Do not treat a text-safe name as proof that an href URL is safe.","Keep the element's existing content update behavior."],starterCode:"const profileName = userRecord.displayName;\ndocument.querySelector('#profile-name').innerHTML = profileName;",referenceSolution:"const profileName = userRecord.displayName;\ndocument.querySelector('#profile-name').textContent = profileName;",
      samples:[{input:"profileName is <b>Ada</b>.",output:"The page visibly shows the literal characters <b>Ada</b>.",explanation:"textContent creates text content rather than parsing markup."},{input:"profileName contains an image tag with an event attribute.",output:"No image element or event handler is created.",explanation:"Untrusted profile text does not enter an HTML parsing sink."}],acceptance:["The updated value is assigned through textContent or an equivalent text-only API.","The harmless markup payload stays literal and creates no element.","Any separate link destination uses an explicit allowed-protocol policy."],hints:["Identify whether the sink parses markup or assigns character data.","Use textContent for a plain display name.","Test with a string containing tags and attributes, then inspect the DOM tree."],approach:"Keep untrusted plain text out of HTML parsing sinks. Validate navigation URLs independently because URL contexts have different rules.",timeComplexity:"O(length of displayed text)",spaceComplexity:"O(length of displayed text) DOM text storage.",pitfalls:["Replacing innerHTML with an ad hoc string escape may miss HTML context rules.","A safe text node does not make javascript: URLs safe.","Browser tests should verify the DOM, not only the pixels shown on screen."]
    },
    {
      courseId:"css",ext:"css",packId:"pack-bug-hunt",title:"Bug Hunt: Restore a Visible Keyboard Focus Indicator",docs:"https://www.w3.org/TR/selectors-4/",command:"Inspect the page in a browser and navigate every control with Tab and Shift+Tab.",instructions:"Apply the stylesheet to a fixture containing links, buttons, and inputs. Test focus in both themes and confirm the indicator is visible against adjacent colors.",
      statement:"A global outline reset removed the browser's focus indicator, leaving keyboard users unable to see the current control. Replace the reset with a high-visibility keyboard focus style while preserving a clear focus state for interactive controls.",inputFormat:"A stylesheet applied to a page with links, buttons, and form controls.",outputFormat:"Keyboard-focused controls have a visible indicator with adequate contrast.",constraints:["Use :focus-visible for the keyboard indicator.","Do not remove focus styling without an equally visible replacement.","Test actual rendered colors in light and dark surfaces."],starterCode:"*:focus {\n  outline: none;\n}",referenceSolution:":where(a, button, input, select, textarea, [tabindex]):focus-visible {\n  outline: 3px solid #005fcc;\n  outline-offset: 3px;\n}",
      samples:[{input:"Tab from the address bar through the page controls.",output:"Each interactive control shows a clear outline when keyboard-focused.",explanation:"The focus-visible pseudo-class expresses the keyboard focus state."},{input:"Use Shift+Tab to move backward to a text field.",output:"The text field still has a visible focus indicator.",explanation:"The style covers reverse keyboard navigation and form controls."}],acceptance:["The blanket outline removal is removed.","Keyboard focus is visibly distinct for all interactive control types.","The ring contrasts with each tested theme and is not clipped by overflow."],hints:["A CSS reset should not erase an interaction state without a replacement.","Use :focus-visible and include form controls as well as buttons and links.","Check outline offset and ancestor overflow in the browser, not only the selector."],approach:"Style keyboard focus explicitly, then verify visibility and contrast in the real layout.",timeComplexity:"O(1) stylesheet rule evaluation per matching focus state.",spaceComplexity:"O(1) stylesheet rules.",pitfalls:["A selector that omits custom controls can leave keyboard targets invisible.","An outline can be clipped by an ancestor with overflow hidden.","Color contrast should be checked against every surface where the control appears."]
    },
    {
      courseId:"bash",ext:"sh",packId:"pack-bug-hunt",title:"Bug Hunt: Process Paths Without Word Splitting",docs:"https://www.gnu.org/software/bash/manual/bash.html",command:"shellcheck Main.sh && bash -n Main.sh && bash Main.sh 'report draft.txt'",instructions:"Run ShellCheck and Bash syntax validation. Use filenames containing spaces and leading hyphens in a temporary directory; confirm no path is split or interpreted as an option.",
      statement:"This loop iterates over a scalar path list using unquoted expansion. Paths with spaces split, wildcard characters expand, and leading hyphens can become options. Change the interface to accept path arguments safely and protect the destructive command boundary.",inputFormat:"One or more path arguments supplied to a Bash script.",outputFormat:"Each argument is processed as one path; no shell re-evaluation or option confusion occurs.",constraints:["Target Bash 4+.","Use quoted expansions and an option terminator for rm.","Reject an empty argument list before doing work."],starterCode:"#!/usr/bin/env bash\nset -euo pipefail\nfiles=$*\nfor file in $files; do\n  rm -rf $file\ndone",referenceSolution:"#!/usr/bin/env bash\nset -euo pipefail\nif (( $# == 0 )); then\n  printf '%s\\n' 'provide at least one path' >&2\n  exit 2\nfi\nfor file in \"$@\"; do\n  [[ -n $file ]] || { printf '%s\\n' 'empty path is not allowed' >&2; exit 2; }\n  rm -rf -- \"$file\"\ndone",
      samples:[{input:"Pass one existing file named 'report draft.txt'.",output:"The path remains one argument and is processed once.",explanation:"Quoted $@ preserves argument boundaries."},{input:"Pass a file whose name begins with '-cache'.",output:"rm treats it as a path after --.",explanation:"The option terminator prevents an operand from becoming an option."}],acceptance:["The script iterates over the quoted argument vector rather than joining and re-splitting paths.","The destructive command includes -- before path operands.","An empty invocation fails with a diagnostic before any deletion."],hints:["Once arguments are joined into a string, their original boundaries cannot be recovered reliably.","Iterate directly over each preserved argument.","Validate the list and use -- at the command that interprets options."],approach:"Preserve the operating system argument vector from entry to command execution and validate destructive operands.",timeComplexity:"O(total path text and filesystem work)",spaceComplexity:"O(number of arguments) if copied; otherwise O(1) loop state.",pitfalls:["set -euo pipefail does not repair splitting or option injection.","eval introduces a second shell parse and should not be used for path handling.","Path validation policy should constrain which roots may be deleted, not only quote strings."]
    },
    {
      courseId:"powershell",ext:"ps1",packId:"pack-bug-hunt",title:"Bug Hunt: Remove Dynamic Command Evaluation",docs:"https://learn.microsoft.com/powershell/",command:"pwsh -NoProfile -File Main.ps1 -Path '.\\report draft.txt'",instructions:"Run in PowerShell 7 with harmless test files, including a name with spaces and a value containing a semicolon. Review the command AST or trace output to confirm the path is data, not executable syntax.",
      statement:"The script builds a command string from an externally supplied path and passes it to Invoke-Expression. A value containing PowerShell syntax can execute as a second command. Replace dynamic evaluation with a direct cmdlet call and validate the expected file boundary.",inputFormat:"A path argument supplied as a PowerShell string.",outputFormat:"The contents of the selected literal path are read; embedded punctuation is not evaluated as code.",constraints:["Use PowerShell 7 syntax.","Use -LiteralPath for paths containing wildcard characters.","Do not use Invoke-Expression or concatenate a command string."],starterCode:"param([string]$Path)\n$command = \"Get-Content $Path\"\nInvoke-Expression $command",referenceSolution:"param([Parameter(Mandatory)][string]$Path)\nif (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {\n    throw 'Path must name an existing file.'\n}\nGet-Content -LiteralPath $Path",
      samples:[{input:"Path is '.\\report draft.txt'.",output:"The file is read as one literal path.",explanation:"The cmdlet receives the path as a parameter rather than reparsing a command string."},{input:"Path contains '; Get-Process'.",output:"The punctuation remains part of the path and no process command runs.",explanation:"Direct parameter binding does not execute embedded PowerShell syntax."}],acceptance:["Invoke-Expression is removed.","The file check and read use -LiteralPath.","A harmless semicolon payload is never treated as an additional command."],hints:["Command strings have a second parser boundary.","Call Get-Content directly with a named -LiteralPath argument.","Test with a filename containing punctuation rather than executing a destructive payload."],approach:"Pass untrusted values as cmdlet parameters instead of reconstructing executable syntax.",timeComplexity:"O(file size)",spaceComplexity:"O(file content) when Get-Content materializes all lines.",pitfalls:["Quoting a string passed to Invoke-Expression does not make arbitrary commands safe.","-Path interprets wildcard characters; use -LiteralPath for literal path semantics.","Path existence checks can have time-of-check/time-of-use races; handle read failures too."]
    },
    {
      courseId:"kotlin",ext:"kt",packId:"pack-track-idioms",title:"Review: Protect Shared State Under Kotlin Coroutines",docs:"https://kotlinlang.org/docs/shared-mutable-state-and-concurrency.html",command:"./gradlew test --tests '*ResultStoreTest'",instructions:"Use a Kotlin/JVM Gradle project with kotlinx-coroutines. Launch concurrent writers and a reader repeatedly; then run the stress test under the project's normal test runner. The local challenge runner does not provide this dependency.",
      statement:"Multiple coroutines call add concurrently on a shared mutable list. Explain why coroutine suspension and multithreaded dispatch can expose a race, then replace the mutable public state with a safe ownership boundary. Preserve snapshot semantics for readers.",inputFormat:"Concurrent integer updates and a request for a read-only snapshot.",outputFormat:"Every submitted value is retained exactly once, and readers receive a stable copy.",constraints:["Use Kotlin/JVM and kotlinx-coroutines when writing the stress test.","Do not expose the mutable backing list.","Choose a synchronization primitive that matches the dispatcher and access pattern."],starterCode:"class ResultStore {\n    private val values = mutableListOf<Int>()\n\n    fun add(value: Int) {\n        values.add(value)\n    }\n\n    fun snapshot(): List<Int> = values\n}",referenceSolution:"class ResultStore {\n    private val lock = Any()\n    private val values = mutableListOf<Int>()\n\n    fun add(value: Int) {\n        synchronized(lock) { values.add(value) }\n    }\n\n    fun snapshot(): List<Int> = synchronized(lock) {\n        values.toList()\n    }\n}",
      samples:[{input:"Launch 100 concurrent additions of distinct values.",output:"The snapshot contains 100 values, each exactly once.",explanation:"Both mutation and snapshot copying use the same lock."},{input:"Read a snapshot, then add another value.",output:"The earlier snapshot stays unchanged.",explanation:"toList returns a snapshot rather than the backing mutable collection."}],acceptance:["Shared mutation is serialized or confined to a single owner.","The backing MutableList is not returned to callers.","A concurrency test covers simultaneous writers and snapshot reads."],hints:["A MutableList is not automatically safe because calls are launched from coroutines.","Synchronization must match all readers and writers, not just add.","Return a copy or immutable view with clearly documented consistency semantics."],approach:"Establish one synchronization/ownership boundary around both updates and snapshot creation, then stress it with concurrent callers.",timeComplexity:"O(1) append on average; O(n) snapshot copy.",spaceComplexity:"O(n) stored values plus O(n) snapshot while it is held.",pitfalls:["A read-only List interface can still wrap mutable backing state.","A lock held across suspension is unsafe; this example's synchronized block does not suspend.","For highly contended state, consider an actor, Mutex, or single-threaded owner and measure contention."]
    },
    {
      courseId:"swift",ext:"swift",packId:"pack-track-idioms",title:"Review: Isolate Mutable State with a Swift Actor",docs:"https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/",command:"swiftc -parse-as-library Main.swift -o Main && ./Main",instructions:"Use Swift 6 language mode in a small package, call the actor from concurrent Tasks, and compile with strict concurrency checking. Check diagnostics rather than suppressing Sendable warnings.",
      statement:"This class is shared across concurrent tasks and mutates an array without synchronization. Convert the ownership boundary to an actor and update call sites to await actor-isolated operations. Explain where Sendable matters when values cross actor boundaries.",inputFormat:"Concurrent integer writes and asynchronous snapshots.",outputFormat:"Actor-isolated state updates are serialized; snapshot callers receive a value copy.",constraints:["Use Swift 6 concurrency semantics.","Do not mark the mutable class @unchecked Sendable to silence the race.","Actor calls from outside isolation are asynchronous."],starterCode:"final class ResultStore {\n    private var values: [Int] = []\n\n    func add(_ value: Int) {\n        values.append(value)\n    }\n\n    func snapshot() -> [Int] {\n        values\n    }\n}",referenceSolution:"actor ResultStore {\n    private var values: [Int] = []\n\n    func add(_ value: Int) {\n        values.append(value)\n    }\n\n    func snapshot() -> [Int] {\n        values\n    }\n}\n\n@main\nstruct Demo {\n    static func main() async {\n        let store = ResultStore()\n        await store.add(7)\n        let snapshot = await store.snapshot()\n        print(snapshot.sorted())\n    }\n}",
      samples:[{input:"Two concurrent Tasks call await store.add with different values.",output:"Actor-isolated calls are serialized and both values remain present.",explanation:"Actor isolation prevents concurrent unsynchronized access to its mutable state."},{input:"A caller asks for a snapshot outside the actor.",output:"The caller awaits an independent [Int] value.",explanation:"The actor method is asynchronous across isolation and returns a value snapshot."}],acceptance:["Mutable state is actor-isolated.","Outside actor calls use await where required.","Cross-actor values meet the project's Sendable requirements without unchecked escape hatches."],hints:["An actor owns its mutable state and serializes isolated access.","Changing class to actor changes call-site isolation semantics.","Compile in Swift 6 strict concurrency mode and fix the real Sendable boundary."],approach:"Give the mutable collection one actor owner, use asynchronous actor calls, and test under strict concurrency checking.",timeComplexity:"O(1) append amortized; O(n) snapshot copy.",spaceComplexity:"O(n) actor state plus a copied snapshot.",pitfalls:["Actors prevent data races but do not make a multi-call workflow atomic across await points.","Sendable describes safe transfer across concurrency domains; it is not a lock.","A returned mutable reference could reintroduce shared-state hazards; return value snapshots."]
    },
    {
      courseId:"dart",ext:"dart",packId:"pack-track-idioms",title:"Review: Await Persistence Before Returning Success",docs:"https://dart.dev/language/async",command:"dart analyze Main.dart && dart run Main.dart",instructions:"Place this function in a Dart 3 project with a fake asynchronous repository. Make the fake save complete after a controlled delay and assert that the response is not produced before persistence completes.",
      statement:"The async method starts persistence but returns a success response immediately. A save failure can be lost and the client may observe success before the record exists. Await the operation and define how failures reach the caller.",inputFormat:"A record value and an asynchronous save operation returning Future<void>.",outputFormat:"The method returns success only after save completes; save errors propagate to the caller.",constraints:["Use Dart 3 Future semantics.","Do not detach a state-changing operation with unawaited().","Keep failure handling at an explicit boundary."],starterCode:"class AuditEntry {}\nabstract interface class Repository {\n  Future<void> save(AuditEntry record);\n}\n\nFuture<String> submit(Repository repository, AuditEntry record) async {\n  repository.save(record);\n  return 'saved';\n}\n\nclass DemoRepository implements Repository {\n  @override\n  Future<void> save(AuditEntry record) async {\n    await Future<void>.delayed(Duration.zero);\n    print('persisted');\n  }\n}\n\nFuture<void> main() async {\n  print(await submit(DemoRepository(), AuditEntry()));\n}",referenceSolution:"class AuditEntry {}\nabstract interface class Repository {\n  Future<void> save(AuditEntry record);\n}\n\nFuture<String> submit(Repository repository, AuditEntry record) async {\n  await repository.save(record);\n  return 'saved';\n}\n\nclass DemoRepository implements Repository {\n  @override\n  Future<void> save(AuditEntry record) async {\n    await Future<void>.delayed(Duration.zero);\n    print('persisted');\n  }\n}\n\nFuture<void> main() async {\n  print(await submit(DemoRepository(), AuditEntry()));\n}",
      samples:[{input:"The repository save completes successfully after 20 ms.",output:"submit completes after the save and then returns saved.",explanation:"await suspends this async function until the Future settles."},{input:"The repository Future completes with an error.",output:"submit completes with that error unless a deliberate recovery policy handles it.",explanation:"Awaiting preserves the error path instead of silently detaching it."}],acceptance:["The persistence Future is awaited before success is returned.","A delayed fake proves completion ordering.","A failed save is observed as an error or mapped by an explicit failure policy."],hints:["Calling a Future-returning method does not wait for it.","Add await at the state-changing boundary.","Test both a delayed success and a failed Future."],approach:"Await the write before acknowledging success and preserve the asynchronous error for the caller or an explicit recovery layer.",timeComplexity:"O(save latency)",spaceComplexity:"O(1) additional state beyond the in-flight operation.",pitfalls:["Unawaited work can be lost when a request scope ends.","Catching and ignoring a save error creates false success.","Retries require idempotency to avoid duplicate writes."]
    },
    {
      courseId:"scala",ext:"scala",packId:"pack-track-idioms",title:"Review: Make Concurrent Aggregation Atomic",docs:"https://docs.scala-lang.org/overviews/core/futures.html",command:"scala Main.scala",instructions:"Use Scala 3 on the JVM. Run many concurrent updates against the same key and verify the total; run repeatedly under the project's concurrency test harness rather than relying on one lucky schedule.",
      statement:"Several Futures update a shared mutable Map with read-modify-write operations. The map is not a concurrent accumulator, and increments can be lost. Replace it with an atomic per-key update strategy and explain the consistency trade-off.",inputFormat:"Concurrent key and delta pairs.",outputFormat:"Each key's final total includes every submitted delta exactly once.",constraints:["Use Scala 3/JVM standard concurrency APIs.","Updates to a key must be atomic.","Do not assume Future callbacks run on one thread."],starterCode:"import scala.collection.mutable\n\nval totals = mutable.Map.empty[String, Long]\ndef add(key: String, delta: Long): Unit = {\n  totals(key) = totals.getOrElse(key, 0L) + delta\n}",referenceSolution:"import java.util.concurrent.ConcurrentHashMap\n\nval totals = new ConcurrentHashMap[String, Long]()\ndef add(key: String, delta: Long): Unit = {\n  totals.merge(key, delta, (left: Long, right: Long) => left + right)\n}",
      samples:[{input:"100 concurrent updates add 1 to key alpha.",output:"alpha totals 100.",explanation:"ConcurrentHashMap.merge performs an atomic per-key merge."},{input:"Two keys receive independent updates.",output:"Each key contains only its own summed deltas.",explanation:"The map maintains a distinct atomic value per key."}],acceptance:["No unsynchronized mutable Map is shared across Futures.","The per-key update is atomic and preserves every delta.","A repeated concurrent test checks both contention on one key and independent keys."],hints:["A get followed by an update is two operations and can lose a concurrent write.","Use an atomic merge operation for the shared key.","Test with a barrier or a large concurrent batch so contention is real."],approach:"Use ConcurrentHashMap.merge to make each key's read-combine-write atomic while keeping unrelated keys independent.",timeComplexity:"Expected O(1) per update, subject to contention and hash behavior.",spaceComplexity:"O(k) for k distinct keys.",pitfalls:["Atomicity per key does not make a multi-key transaction atomic.","A hot key can still serialize updates and become a bottleneck.","If exact overflow behavior matters, define a checked addition policy instead of relying on Long wraparound."]
    },
    {
      courseId:"r",ext:"R",packId:"pack-bug-hunt",title:"Bug Hunt: Define Missing-Value Aggregation",docs:"https://cran.r-project.org/manuals.html",command:"Rscript Main.R",instructions:"Run in R with vectors containing numeric values, NA, and no values. Confirm the chosen policy for an all-missing vector and include that policy in the function's documentation.",
      statement:"The aggregate returns NA when one amount is missing, causing a report to lose otherwise valid totals. Repair the function so missing measurements are excluded and an empty or all-missing input returns zero under the stated report contract.",inputFormat:"An integer or double vector that may contain NA values.",outputFormat:"One numeric sum with NA entries ignored; empty and all-NA input returns zero.",constraints:["Use base R.","Do not mutate the input vector.","The report contract treats missing amounts as absent observations, not as a failed computation."],starterCode:"safe_total <- function(amount) {\n  sum(amount)\n}",referenceSolution:"safe_total <- function(amount) {\n  sum(amount, na.rm = TRUE)\n}",
      samples:[{input:"safe_total(c(2, NA, 5))",output:"7",explanation:"na.rm excludes the missing observation while retaining known values."},{input:"safe_total(c(NA, NA))",output:"0",explanation:"With no observed numeric values, sum returns the contract's additive identity."}],acceptance:["NA values are excluded from the total.","Empty and all-NA vectors return zero.","Documentation states that missing values are omitted rather than treated as zero per row."],hints:["Base sum has an explicit missing-value policy argument.","Try a vector mixing one value with NA before testing all-NA input.","Separate the business choice to omit missing observations from generic NA propagation behavior."],approach:"Apply the report's explicit missing-value policy through sum(..., na.rm = TRUE), then verify empty and all-missing vectors.",timeComplexity:"O(n)",spaceComplexity:"O(1) extra accumulator space.",pitfalls:["na.rm=TRUE is correct only when missing observations should be omitted by domain policy.","Replacing every NA with zero can hide data-quality problems in other calculations.","A zero total does not distinguish no observations from observed values summing to zero unless a count is reported too."]
    },
    {
      courseId:"matlab",ext:"m",filename:"totalCost.m",packId:"pack-bug-hunt",title:"Bug Hunt: Include Every Measurement in a Vector Total",docs:"https://www.mathworks.com/help/matlab/",command:"matlab -batch \"disp(totalCost([3 4 5]))\"",instructions:"Save the function as totalCost.m and run in MATLAB with row vectors, column vectors, a single element, and an empty vector. Verify that the function returns a scalar and does not omit the last measurement.",
      statement:"The totalCost function slices through end-1, dropping the final measurement and failing on some empty cases. Repair the reduction so every element is included for row and column vectors and empty input has a documented identity value.",inputFormat:"A numeric row vector or column vector of costs.",outputFormat:"One scalar equal to the sum of every element; empty input returns zero.",constraints:["Use MATLAB syntax.","Input is a real numeric vector.","Do not assume a row orientation."],starterCode:"function total = totalCost(values)\n    total = sum(values(1:end-1));\nend",referenceSolution:"function total = totalCost(values)\n    total = sum(values(:));\nend",
      samples:[{input:"totalCost([3 4 5])",output:"12",explanation:"The final vector element is included."},{input:"totalCost([3; 4; 5])",output:"12",explanation:"Linear indexing handles column orientation too."}],acceptance:["The last element is included for vectors of length one or more.","Row and column vectors produce the same scalar sum.","Empty input returns zero without indexing an invalid element."],hints:["The expression end-1 is a boundary choice; trace a one-element vector.","MATLAB's colon indexing can linearize a vector with values(:).", "Test empty, singleton, row, and column inputs."],approach:"Reduce the entire vector through linear indexing so orientation does not change which values are visited.",timeComplexity:"O(n)",spaceComplexity:"O(1) additional reduction state.",pitfalls:["Using end-1 silently omits the final value.","sum on matrices reduces along a dimension by default; values(:) makes the scalar contract explicit.","For empty input, document whether zero is the desired additive identity."]
    },
    {
      courseId:"lua",ext:"lua",packId:"pack-bug-hunt",title:"Bug Hunt: Copy Defaults Before Per-User Mutation",docs:"https://www.lua.org/manual/5.4/",command:"lua Main.lua",instructions:"Run with two independently configured users. Mutate one user's theme and inspect the other user's settings and the defaults table after each operation.",
      statement:"Each profile begins with the same table reference, so changing one profile's theme changes the shared defaults and other users. Create a fresh settings table before applying per-user overrides and explain the difference between assignment and copying a table.",inputFormat:"A defaults table and one theme override for a new profile.",outputFormat:"The profile receives the requested theme while defaults and other profiles keep their original values.",constraints:["Use Lua 5.4 table semantics.","A shallow copy is sufficient because the changed field is a scalar string.","Do not mutate the defaults table."],starterCode:"local defaults = { theme = 'light', density = 'comfortable' }\nlocal function profileFor(theme)\n  local profile = defaults\n  profile.theme = theme\n  return profile\nend",referenceSolution:"local defaults = { theme = 'light', density = 'comfortable' }\nlocal function profileFor(theme)\n  local profile = {}\n  for key, value in pairs(defaults) do\n    profile[key] = value\n  end\n  profile.theme = theme\n  return profile\nend",
      samples:[{input:"Create a dark profile, then read defaults.theme.",output:"The profile theme is dark and defaults.theme remains light.",explanation:"A fresh table prevents scalar field reassignment from changing the source table."},{input:"Create a dark and a light profile.",output:"Each profile keeps its own theme value.",explanation:"Each call allocates an independent settings table."}],acceptance:["profileFor creates a distinct table for each profile.","Changing one profile does not mutate defaults or a second profile.","The explanation states that this copy is shallow and nested tables would still be shared."],hints:["Lua tables are reference objects; assigning defaults does not copy its entries.","Copy the key/value pairs into a new table before applying overrides.","Add a nested-table example to explain when a deeper copy policy is needed."],approach:"Allocate a new table and copy scalar defaults before applying caller-specific fields.",timeComplexity:"O(k) per copy for k default keys.",spaceComplexity:"O(k) per independent profile table.",pitfalls:["A shallow copy does not recursively copy nested tables.","Mutating the defaults table makes later behavior order-dependent.","A generic deep-copy helper must define behavior for metatables, cycles, and shared references."]
    },
    {
      courseId:"perl",ext:"pl",packId:"pack-bug-hunt",title:"Bug Hunt: Invoke Git Without a Shell",docs:"https://perldoc.perl.org/perlfunc",command:"perl -c Main.pl && perl Main.pl",instructions:"Use a temporary Git repository and a fixed hexadecimal commit ID. Test malformed input and inspect the command invocation; never test by executing arbitrary user-supplied shell text.",
      statement:"The code interpolates a revision into a backtick command, causing the shell to parse user-controlled text. Replace it with list-form process invocation, validate the accepted revision syntax, and preserve the child's failure status.",inputFormat:"A user-supplied hexadecimal Git commit identifier.",outputFormat:"The selected commit's show output is returned; invalid IDs and command failures produce explicit errors.",constraints:["Use Perl 5.30+ syntax.","Do not invoke a shell with interpolated input.","Accept only 7 to 40 hexadecimal characters for this exercise."],starterCode:"use strict;\nuse warnings;\nsub show_revision {\n    my ($revision) = @_;\n    return `git show $revision`;\n}",referenceSolution:"use strict;\nuse warnings;\nsub show_revision {\n    my ($revision) = @_;\n    die 'invalid revision' unless defined $revision && $revision =~ /\\A[0-9a-f]{7,40}\\z/i;\n    open my $fh, '-|', 'git', 'show', $revision or die \"git show failed: $!\";\n    local $/;\n    my $output = <$fh>;\n    close $fh or die 'git show exited unsuccessfully';\n    return $output;\n}",
      samples:[{input:"Call show_revision with a valid 40-character commit hash.",output:"Git receives separate argv items and returns the selected commit output.",explanation:"List-form open bypasses shell parsing."},{input:"Call show_revision with a semicolon and a second command.",output:"The revision fails validation and no second command is run.",explanation:"The allow-list rejects non-hex characters before process creation."}],acceptance:["Revision input is validated before spawning a process.","The command uses list-form arguments and no shell interpolation.","The child exit status is checked and surfaced to the caller."],hints:["Backticks invoke a shell and interpolate the command string.","Perl open's list form passes each command argument separately.","Restrict accepted revision syntax and check close's exit status."],approach:"Validate a narrow revision identifier, invoke git with an argument list, and treat a nonzero child exit as a failure.",timeComplexity:"O(git output size plus Git's object lookup)",spaceComplexity:"O(output size) for this returned-string interface.",pitfalls:["List-form process invocation prevents shell parsing but does not replace input validation.","A valid-looking hash may still refer to no object; check process failure.","Capturing all output in memory may be inappropriate for very large objects."]
    },
    {
      courseId:"haskell",ext:"hs",packId:"pack-track-idioms",title:"Review: Replace Partial Empty-List Access with Maybe",docs:"https://www.haskell.org/documentation/",command:"ghc -Wall Main.hs -o Main && ./Main",instructions:"Compile with GHC and -Wall. Evaluate the function with empty, singleton, and multi-element lists; ensure callers must handle the empty case explicitly.",
      statement:"head throws a runtime exception on an empty list. Replace the partial operation with an explicit Maybe result and show how a caller handles Nothing without hiding a legitimate zero value.",inputFormat:"A list of integers whose first element may be absent.",outputFormat:"Nothing for an empty list or Just firstValue for a non-empty list.",constraints:["Use idiomatic Haskell and an explicit Maybe type.","Do not use error, head, or an arbitrary sentinel.","Keep the function total for every finite input list."],starterCode:"firstValue :: [Int] -> Int\nfirstValue values = head values\n\nmain :: IO ()\nmain = print (firstValue [])",referenceSolution:"firstValue :: [Int] -> Maybe Int\nfirstValue [] = Nothing\nfirstValue (value : _) = Just value\n\nmain :: IO ()\nmain = print (firstValue [])",
      samples:[{input:"firstValue []",output:"Nothing",explanation:"Pattern matching covers the empty constructor explicitly."},{input:"firstValue [0, 4]",output:"Just 0",explanation:"Maybe distinguishes a present zero from absence."}],acceptance:["The function returns Maybe Int.","Empty and non-empty list patterns are both covered.","A caller pattern-matches Nothing and Just instead of using a numeric sentinel."],hints:["Lists have [] and value : rest constructors.","Change the result type so absence can be represented.","Test a list beginning with zero to prove zero is not confused with absence."],approach:"Use exhaustive pattern matching to turn partial list access into a total function with an explicit absence case.",timeComplexity:"O(1) for the first constructor.",spaceComplexity:"O(1) additional allocation for the Maybe result.",pitfalls:["Maybe is not the same as returning zero for missing data.","A lazy result does not remove the need to handle Nothing.","Avoid broad exception catches around partial functions when a total type can express the case."]
    },
    {
      courseId:"elixir",ext:"ex",packId:"pack-track-idioms",title:"Review: Supervise Background Tasks",docs:"https://hexdocs.pm/elixir/supervisor-and-application.html",command:"elixir Main.ex",instructions:"Put the task supervisor in the application's supervision tree, then start work through it. Use ExUnit or an application integration test to check child restart and shutdown behavior under the configured strategy.",
      statement:"The function starts a background process without a supervisor. A crash is not restarted and shutdown is not coordinated with the application. Route work through a named Task.Supervisor that is itself started beneath the application supervisor, and explain whether the task should be retried or reported as failed.",inputFormat:"A zero-arity function representing one bounded background task.",outputFormat:"The task starts through a supervised Task.Supervisor and returns a tagged start result.",constraints:["Use Elixir/OTP supervision conventions.","The Task.Supervisor must be part of the application's supervision tree before tasks are dispatched.","Do not claim that task supervision alone provides durable job delivery."],starterCode:"defmodule Jobs do\n  def start(work) do\n    Task.start(work)\n  end\nend",referenceSolution:"defmodule Jobs do\n  def children do\n    [{Task.Supervisor, name: MyApp.TaskSupervisor}]\n  end\n\n  def start(work) when is_function(work, 0) do\n    Task.Supervisor.start_child(MyApp.TaskSupervisor, work)\n  end\nend",
      samples:[{input:"The application supervisor starts before Jobs.start/1 is called.",output:"Task.Supervisor.start_child returns {:ok, pid} when the child starts.",explanation:"The task supervisor owns the child lifecycle and monitors task process failures."},{input:"The task raises after starting.",output:"The task is reported as failed; the application remains alive under its configured supervision strategy.",explanation:"A task supervisor manages process lifecycle but is not a durable queue."}],acceptance:["Task.Supervisor is started as an application child before dispatch.","Background work is started via Task.Supervisor rather than Task.start.","The design documents failure reporting, retries, and idempotency separately from process supervision."],hints:["Task.start creates an unlinked task outside a supervisor tree.","A named Task.Supervisor can manage task process lifecycle.","Use a durable job system when jobs must survive VM restarts or be retried from persisted state."],approach:"Register a Task.Supervisor as an OTP child and dispatch tasks through it while defining separate durability and retry policy.",timeComplexity:"O(1) dispatch overhead plus task work.",spaceComplexity:"O(number of active tasks) process state.",pitfalls:["Supervision restarts processes, not necessarily the work item or its side effects.","Retries can duplicate writes unless the operation is idempotent.","Task.Supervisor must be started before its name is called."]
    },
    {
      courseId:"fsharp",ext:"fsx",packId:"pack-bug-hunt",title:"Bug Hunt: Preserve Parse Failure in a Result",docs:"https://learn.microsoft.com/dotnet/fsharp/language-reference/results",command:"dotnet fsi Main.fsx",instructions:"Run in F# Interactive with valid, blank, malformed, zero, and out-of-range strings. Ensure invalid input remains an error value and never silently becomes a valid default.",
      statement:"The parser maps every failed conversion to zero, which can make malformed input look like a valid value. Return Result<int,string>, distinguish parse failure from range failure, and require the caller to handle the error branch.",inputFormat:"A string that is intended to represent a TCP/UDP port.",outputFormat:"Ok port for integers from 1 through 65535; Error with a useful message otherwise.",constraints:["Use F# and Int32.TryParse.","Reject blank, malformed, zero, and values above 65535.","Do not use zero as an error sentinel."],starterCode:"let parsePort (raw: string) : int =\n    match System.Int32.TryParse(raw) with\n    | true, port -> port\n    | false, _ -> 0",referenceSolution:"let parsePort (raw: string) : Result<int, string> =\n    match System.Int32.TryParse(raw.Trim()) with\n    | true, port when port >= 1 && port <= 65535 -> Ok port\n    | true, _ -> Error \"port is out of range\"\n    | false, _ -> Error \"port must be an integer\"",
      samples:[{input:"parsePort \"443\"",output:"Ok 443",explanation:"The value parses and falls inside the accepted port interval."},{input:"parsePort \"not-a-port\"",output:"Error \"port must be an integer\"",explanation:"Malformed text remains distinguishable from a legitimate numeric value."}],acceptance:["The result type is Result<int,string>.","Valid endpoints 1 and 65535 are accepted; 0 and 65536 are rejected.","Malformed input is not converted to a successful zero."],hints:["TryParse already returns a success flag and the parsed value.","Validate the numeric range only after a successful parse.","Use distinct Error values for conversion and domain-range failures."],approach:"Parse without exceptions for expected user input, then validate the domain range and preserve failure in Result.",timeComplexity:"O(n) in input text length.",spaceComplexity:"O(1) additional state.",pitfalls:["Zero may be a valid domain value in another field, so it is a poor universal error sentinel.","Int32.TryParse can accept whitespace; trim deliberately and document culture if text may contain locale-specific forms.","A parsed number can still violate the business range."]
    },
    {
      courseId:"objectivec",ext:"m",packId:"pack-bug-hunt",title:"Bug Hunt: Break an ARC Block Retain Cycle",docs:"https://developer.apple.com/documentation/objectivec",command:"clang -fsyntax-only -fobjc-arc -framework Foundation Main.m",instructions:"Compile in an ARC-enabled Foundation target. Use a weak reference or memory graph debugger to verify the owner and completion block can be released after the operation finishes.",
      statement:"The object stores a block that captures self strongly. Since self owns the block, the pair retain each other and may never deallocate. Change the capture to a weak reference, promote it safely when used, and explain the object's lifetime requirement.",inputFormat:"An Objective-C object with a copied completion block that calls one instance method.",outputFormat:"The block does not strongly retain its owning object; it safely does nothing if the object has already deallocated.",constraints:["Use ARC and Foundation.","Do not use __unsafe_unretained.","Keep the block's behavior when the owner is alive."],starterCode:"#import <Foundation/Foundation.h>\n\n@interface Controller : NSObject\n@property (nonatomic, copy) void (^completion)(void);\n- (void)refresh;\n@end\n\n@implementation Controller\n- (void)configure {\n    self.completion = ^{ [self refresh]; };\n}\n- (void)refresh {}\n@end",referenceSolution:"#import <Foundation/Foundation.h>\n\n@interface Controller : NSObject\n@property (nonatomic, copy) void (^completion)(void);\n- (void)refresh;\n@end\n\n@implementation Controller\n- (void)configure {\n    __weak typeof(self) weakSelf = self;\n    self.completion = ^{\n        __strong typeof(weakSelf) strongSelf = weakSelf;\n        [strongSelf refresh];\n    };\n}\n- (void)refresh {}\n@end",
      samples:[{input:"Controller is alive when completion runs.",output:"refresh is called on the controller.",explanation:"The block temporarily promotes the weak reference while invoking the method."},{input:"Controller is released before completion runs.",output:"The weak reference is nil and the message has no effect.",explanation:"A weak capture does not keep the controller alive."}],acceptance:["The stored block does not strongly capture self.","The weak reference is promoted to a strong local during use.","ARC compilation succeeds and a memory graph or ownership test confirms deallocation."],hints:["Draw the ownership edges: Controller owns completion, and completion owns captured objects.","Capture a weak reference before assigning the block.","Promote weakSelf inside the block so it stays alive for the duration of refresh."],approach:"Break the strong ownership cycle with a weak capture and temporarily retain the object only for the duration of the callback.",timeComplexity:"O(1) block setup and callback overhead.",spaceComplexity:"O(1) additional reference storage.",pitfalls:["A weak reference can become nil between asynchronous steps; promote once for a required multi-step operation.","A weak capture is not suitable when the callback itself must guarantee owner lifetime.","ARC compile success alone does not prove there is no retain cycle; inspect ownership or release behavior."]
    },
    {
      courseId:"plc",ext:"st",packId:"pack-bug-hunt",title:"Bug Hunt: Repair a Conditional TON Timer and Unsafe E-Stop Auto-Restart",docs:"https://plcopen.org/iec-61131-3",command:"OpenPLC Editor or CODESYS Development System simulator: inspect each scan, timer ET/Q state, and restart interlock; do not connect to live equipment.",instructions:"This walkthrough-only challenge is not executed or graded by the Polyglot runner. Repair the Structured Text in an IEC 61131-3 simulator, confirm the selected vendor's timer and task semantics, and review any real machine safety design with qualified functional-safety engineers. A certified relay or safety PLC performs the E-stop cutoff; this code only handles standard control and restart permission.",
      statement:"The starter has two realistic defects. First, the TON instance is called only while Start is TRUE, so releasing Start skips the false-input call that should reset its state. Second, motor request logic starts whenever the timer's stale Q is TRUE and safety feedback returns, without a deliberate reset and a fresh Start rising edge. Repair both defects and provide a scan table covering timer start, Start release, E-stop trip, E-stop release with Start held, reset, and a new Start edge. Do not implement or claim a safety-rated E-stop in standard logic.",
      inputFormat:"One input sample per task scan: xStartPB, xManualResetPB, xStopCircuitHealthy, xSafetyRelayReady, plus the previous timer instance, latch, and motor-request state.",
      outputFormat:"For every scan, state timer IN/ET/Q, xRestartPermitted, xMotorCommand, and the reason for each transition.",
      constraints:["Use IEC 61131-3 ST and call each stateful R_TRIG/TON instance predictably every scan.","A false timer IN must be delivered to the TON instance so its state resets according to its semantics.","Loss of stop-circuit health or safety-relay-ready status clears the standard motor request and restart permission.","Returning safety feedback while Start is held must not restart; require deliberate manual reset with Start released, then a fresh Start rising edge.","The certified safety relay/PLC remains the independent energy-cutoff path; standard PLC logic is not an E-stop."],
      samples:[{input:"TON has Q=TRUE. Scan A safety feedback becomes FALSE and Start remains TRUE. Scan B safety feedback returns TRUE while Start remains held.",output:"The unsafe starter can reassert xMotorCommand from stale Q. The corrected design keeps it FALSE because safety loss cleared restart permission and no new Start edge occurred.",explanation:"A safety status returning is not a new Start command; stale timer state and level-sensitive restart logic must not restore motion."},{input:"After safety is ready, Start is released; the operator makes a manual reset edge; then Start produces a new rising edge.",output:"Reset arms one restart attempt, the timer receives a true input and accumulates for the configured delay, then the normal motor request may latch.",explanation:"Each step is explicit and traceable. The physical safety chain is still responsible for the certified cutoff."}],
      starterCode:"PROGRAM UnsafeMotorStart\nVAR_INPUT\n    xStartPB : BOOL;\n    xManualResetPB : BOOL;\n    xStopCircuitHealthy : BOOL;\n    xSafetyRelayReady : BOOL;\nEND_VAR\nVAR_OUTPUT\n    xMotorCommand : BOOL;\nEND_VAR\nVAR\n    startDelay : TON;\nEND_VAR\n\nIF xStartPB THEN\n    startDelay(IN := TRUE, PT := T#2s);\nEND_IF;\n\nIF NOT xStopCircuitHealthy OR NOT xSafetyRelayReady THEN\n    xMotorCommand := FALSE;\nELSIF startDelay.Q THEN\n    xMotorCommand := TRUE;\nEND_IF;\nEND_PROGRAM",
      referenceSolution:"PROGRAM SafeRestartRequest\nVAR_INPUT\n    xStartPB : BOOL;\n    xManualResetPB : BOOL;\n    xStopCircuitHealthy : BOOL;\n    xSafetyRelayReady : BOOL;\nEND_VAR\nVAR_OUTPUT\n    xMotorCommand : BOOL;\nEND_VAR\nVAR\n    startEdge : R_TRIG;\n    resetEdge : R_TRIG;\n    startDelay : TON;\n    xRestartPermitted : BOOL := FALSE;\n    xStartDelayActive : BOOL := FALSE;\nEND_VAR\n\nstartEdge(CLK := xStartPB);\nresetEdge(CLK := xManualResetPB);\n\nIF NOT xStopCircuitHealthy OR NOT xSafetyRelayReady THEN\n    xMotorCommand := FALSE;\n    xRestartPermitted := FALSE;\n    xStartDelayActive := FALSE;\nELSIF resetEdge.Q AND NOT xStartPB THEN\n    xRestartPermitted := TRUE;\nEND_IF;\n\nIF startEdge.Q AND xRestartPermitted\n   AND xStopCircuitHealthy AND xSafetyRelayReady THEN\n    xStartDelayActive := TRUE;\n    xRestartPermitted := FALSE;\nEND_IF;\n\nstartDelay(\n    IN := xStartDelayActive AND xStopCircuitHealthy AND xSafetyRelayReady,\n    PT := T#2s\n);\n\nIF NOT xStopCircuitHealthy OR NOT xSafetyRelayReady THEN\n    xMotorCommand := FALSE;\nELSIF startDelay.Q THEN\n    xMotorCommand := TRUE;\n    xStartDelayActive := FALSE;\nEND_IF;\nEND_PROGRAM",
      acceptance:["The TON instance is invoked once each scan with a real Boolean IN, including FALSE when timing should stop/reset.","A stop-circuit or safety-feedback loss clears motor request, pending delay, and restart permission.","Safety restoration while Start is held does not start; reset requires Start released and a deliberate reset edge, followed by a new Start edge.","The scan trace includes ET/Q and the before/after state for all required cases.","The explanation explicitly keeps certified cutoff in safety-rated hardware and treats this standard PLC program as an unverified process-control example."],
      hints:["First mark every scan where startDelay is called; add the missing calls with IN=FALSE.","Use R_TRIG instances for both reset and Start and call them every scan.","Clear all restart state on safety loss; safety feedback returning must not itself authorize motion."],
      approach:"Make timer updates cyclic, separate safety feedback from operator intent, clear permission on any stop/safety loss, and require a deliberate reset followed by a fresh Start edge.",
      timeComplexity:"O(1) function-block calls and Boolean work per scan.",
      spaceComplexity:"O(1) state for two edge detectors, one timer, and restart latches.",
      pitfalls:["Conditionally omitted FB calls can preserve stale ET/Q state.","A held Start level is not a fresh Start edge after a stop.","Do not treat standard code, simulator tests, or a safety-ready status bit as a certified E-stop implementation."]
    }
  ];

  const walkthroughChallenges = walkthroughTracks.map((spec) => {
    const base = catalog.find((challenge) => challenge.courseId === spec.courseId && challenge.executionMode === "walkthrough");
    if (!base || !base.relatedLessonIds?.length) throw new Error("Missing lesson link for walkthrough track " + spec.courseId);
    return {
      id:"pack-" + spec.courseId + "-" + spec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      courseId:spec.courseId,
      title:spec.title,
      difficulty:"Hard",
      points:50,
      topics:spec.topics || ["Defensive Engineering","Failure Analysis","Production Readiness"],
      packId:spec.packId,
      challengeStyle:"walkthrough",
      executionMode:"walkthrough",
      walkthroughOnly:true,
      filename:spec.filename || "Main." + spec.ext,
      relatedLessonIds:[base.relatedLessonIds[0]],
      statement:spec.statement,
      inputFormat:spec.inputFormat,
      outputFormat:spec.outputFormat,
      constraints:spec.constraints,
      samples:spec.samples,
      starterCode:spec.starterCode,
      referenceSolution:spec.referenceSolution,
      testCases:[],
      externalAcceptance:spec.acceptance,
      officialToolGuidance:{command:spec.command,documentationUrl:spec.docs,instructions:spec.instructions},
      hints:spec.hints,
      editorial:{approach:spec.approach,timeComplexity:spec.timeComplexity,spaceComplexity:spec.spaceComplexity,pitfalls:spec.pitfalls}
    };
  });

  // Systems/HDL packs are opt-in by curriculum registration so this module remains
  // compatible with pages that have not yet loaded the separate track module.
  const systemsPackTracks = [
    {
      id:"zig", ext:"zig", docs:"https://ziglang.org/documentation/", lessons:["zig-beginner-2","zig-intermediate-2","zig-advanced-3"],
      command:"zig test src/challenge.zig",
      setup:"Use a Zig release matching the documentation version; record zig version and run zig test with a testing allocator.",
      problems:[
        {difficulty:"Easy", points:10, packId:"pack-warmup-contracts", title:"Find the First Matching Byte", topics:["Slices","Optionals","Bounds"], statement:"Given a byte slice and a target byte, describe or implement a helper that returns the first matching index as an optional usize. It must handle empty input without indexing it.", inputFormat:"A []const u8 byte slice and one target byte.", outputFormat:"?usize: the first matching index or null.", constraints:["Do not assume a zero sentinel.","Return the earliest index.","State behavior for an empty slice."], samples:[{input:"bytes=[3,8,8], target=8",output:"some index 1",explanation:"The scan stops at the first equal byte."}], starterCode:"fn findFirst(bytes: []const u8, target: u8) ?usize {\n    // Check bounds and return the earliest matching index.\n    return null;\n}", referenceSolution:"fn findFirst(bytes: []const u8, target: u8) ?usize {\n    for (bytes, 0..) |value, index| {\n        if (value == target) return index;\n    }\n    return null;\n}", hints:["A slice provides both a pointer and a length.","Use an indexed iteration and return null after the full scan."], acceptance:["Empty input returns null without indexing.","The earliest matching index is returned.","The helper uses the slice length rather than sentinel scanning."], approach:"Scan once from left to right and model absence with an optional index.", time:"O(n)", space:"O(1)", pitfalls:["Using bytes[0] before checking length fails for empty input.","Returning the last match changes the contract."]},
        {difficulty:"Medium", points:25, packId:"pack-track-idioms", title:"Parse a Port Without Sentinels", topics:["Error Unions","Input Validation","Integer Bounds"], statement:"Design a Zig parser that accepts decimal ports 1 through 65535, propagates malformed input, and rejects zero with a domain error. Explain the distinction between parse failure and an absent optional value.", inputFormat:"A byte slice containing decimal text.", outputFormat:"A `!u16` result or an explicit error.", constraints:["Use checked parsing.","Reject zero and overflow.","Do not use zero as an error sentinel."], samples:[{input:"\"443\"",output:"443",explanation:"The value parses and lies in range."}], starterCode:"fn parsePort(text: []const u8) !u16 {\n    // Parse, validate, then return.\n    return 0;\n}", referenceSolution:"fn parsePort(text: []const u8) !u16 {\n    const value = try std.fmt.parseInt(u16, text, 10);\n    if (value == 0) return error.InvalidPort;\n    return value;\n}", hints:["`!u16` can carry either an error or a value.","Use `try` to propagate parse errors, then validate the domain range."], acceptance:["Malformed or overflowing text is not accepted.","Zero is rejected with a domain error.","The successful result is between 1 and 65535."], approach:"Separate conversion errors from domain validation and use an error union.", time:"O(n) in text length", space:"O(1)", pitfalls:["A `?u16` does not preserve parse-error detail.","Never read a parse result before checking its error path."]},
        {difficulty:"Hard", points:50, packId:"pack-bug-hunt", style:"bug-hunt", title:"Bug Hunt: Release Every Allocated Buffer Exactly Once", topics:["Allocator Ownership","errdefer","Failure Paths"], statement:"Assume parse(allocator, input) returns a distinct allocated copy. The starter leaks the temporary on parse failure and frees the parsed result before returning it on success. Repair both paths so the temporary is always freed and the returned copy remains caller-owned.", inputFormat:"An allocator and untrusted byte slice.", outputFormat:"A caller-owned allocation or a returned parse error, with no leak or use-after-free.", constraints:["Use an explicit allocator.","Handle every error exit.","Do not free after ownership transfer."], samples:[{input:"Allocation succeeds, parse fails",output:"Temporary memory is released",explanation:"An error cleanup is required."}], starterCode:"const std = @import(\"std\");\n\nfn parse(allocator: std.mem.Allocator, input: []const u8) ![]u8 {\n    return try allocator.dupe(u8, input);\n}\n\nfn decode(allocator: std.mem.Allocator, bytes: []const u8) ![]u8 {\n    const owned = try allocator.dupe(u8, bytes);\n    const parsed = try parse(allocator, owned);\n    allocator.free(owned);\n    allocator.free(parsed);\n    return parsed;\n}", referenceSolution:"const std = @import(\"std\");\n\nfn parse(allocator: std.mem.Allocator, input: []const u8) ![]u8 {\n    return try allocator.dupe(u8, input);\n}\n\nfn decode(allocator: std.mem.Allocator, bytes: []const u8) ![]u8 {\n    const owned = try allocator.dupe(u8, bytes);\n    defer allocator.free(owned);\n    return try parse(allocator, owned);\n}", hints:["Mark the temporary allocation for cleanup only on error.","Confirm whether `parse` borrows or takes ownership before changing the code."], acceptance:["The error path frees the temporary allocation.","The successful return has one documented owner.","No path double-frees or returns a pointer to freed storage."], approach:"Trace ownership on both the success and error paths; encode failure cleanup with errdefer.", time:"O(n) parse work", space:"O(n) temporary bytes", pitfalls:["This reference assumes parse borrows owned and returns an independently owned result; document that API contract.","If parse returns an alias into owned, the owner must instead be transferred."]}
      ]
    },
    {
      id:"assembly", ext:"s", docs:"https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html", lessons:["assembly-beginner-2","assembly-intermediate-2","assembly-advanced-3"],
      command:"as --64 Main.s -o Main.o && objdump -d Main.o",
      setup:"State target and ABI on every example: x86-64 System V AMD64 or AArch64 AAPCS64. Use the matching assembler, linker, and debugger; AArch64 ABI reference: https://developer.arm.com/documentation/102374/latest.",
      problems:[
        {difficulty:"Easy", points:10, packId:"pack-warmup-contracts", title:"Trace a Decrement Loop", topics:["Flags","Branches","Loop Invariants"], statement:"For x86-64 System V AMD64 ABI in GNU AT&T syntax, trace a loop that decrements a nonnegative counter until zero. State how many times the body executes for initial values 0 and 3.", inputFormat:"Initial 32-bit counter in ecx.", outputFormat:"Body iteration count and final ecx value.", constraints:["Architecture: x86-64.","ABI: System V AMD64.","The body decrements exactly once per iteration."], samples:[{input:"ecx=3",output:"3 iterations; ecx=0",explanation:"Each pass decreases the loop invariant by one."}], starterCode:"# x86-64, System V AMD64 ABI, GNU as AT&T syntax\n.Lloop:\n  testl %ecx, %ecx\n  jz .Ldone\n  decl %ecx\n  jmp .Lloop\n.Ldone:", referenceSolution:"# x86-64, System V AMD64 ABI, GNU as AT&T syntax\n# ecx=0 executes zero body passes; ecx=3 executes three.\n.Lloop:\n  testl %ecx, %ecx\n  jz .Ldone\n  decl %ecx\n  jmp .Lloop\n.Ldone:", hints:["Read the zero test before the decrement.","The invariant is the number of remaining iterations."], acceptance:["Initial zero exits without a body pass.","Initial three reaches zero after exactly three passes.","The target architecture, ABI, and assembler syntax are stated."], approach:"Trace the branch condition and counter mutation one pass at a time.", time:"O(n)", space:"O(1)", pitfalls:["This is x86-64 GNU AT&T syntax; it is not AArch64 code.","A missing decrement breaks termination."]},
        {difficulty:"Medium", points:25, packId:"pack-track-idioms", title:"Preserve ABI State Across a Call", topics:["Calling Convention","Stack Frames","Register Preservation"], statement:"For x86-64 System V AMD64 ABI, a function uses rbx as scratch state. Explain and sketch the required save/restore around a nested call, including stack alignment responsibilities.", inputFormat:"A leaf or non-leaf function that uses rbx.", outputFormat:"An ABI-conforming prologue/epilogue explanation.", constraints:["Name x86-64 and System V AMD64 ABI.","Distinguish caller-saved and callee-saved registers.","Account for stack alignment at call sites."], samples:[{input:"callee modifies rbx and returns",output:"Save and restore rbx",explanation:"rbx is callee-saved under this ABI."}], starterCode:"# x86-64, System V AMD64 ABI, GNU as AT&T syntax\nwork:\n  call helper\n  ret", referenceSolution:"# x86-64, System V AMD64 ABI, GNU as AT&T syntax\nwork:\n  pushq %rbx\n  # adjust stack if needed to preserve call-site alignment\n  call helper\n  popq %rbx\n  ret", hints:["Check the ABI preservation table.","A push changes stack alignment; calculate it before a nested call."], acceptance:["rbx is restored before return.","Stack alignment at every call follows the selected ABI.","The answer does not mix AArch64 register rules."], approach:"Use the ABI as an explicit contract for saved state and stack alignment.", time:"O(1)", space:"O(1) stack slots", pitfalls:["The snippet is illustrative: alignment depends on entry state and frame layout.","Do not reuse this prologue on AArch64."]},
        {difficulty:"Hard", points:50, packId:"pack-bug-hunt", style:"bug-hunt", title:"Bug Hunt: Restore the Callee-Saved Register", topics:["ABI Compliance","Register Preservation","Debugging"], statement:"This x86-64 System V AMD64 function changes rbx and returns without restoring it. Repair the ABI violation and describe a caller-visible failure that could result.", inputFormat:"An x86-64 System V function using rbx as scratch state.", outputFormat:"A conforming function preserving the caller's rbx value.", constraints:["Architecture: x86-64.","ABI: System V AMD64.","Use GNU AT&T syntax."], samples:[{input:"caller stores live value in rbx before call",output:"caller observes same rbx after return",explanation:"Callee-saved state is preserved."}], starterCode:"# x86-64, System V AMD64 ABI, GNU as AT&T syntax\nwork:\n  movq $9, %rbx\n  ret", referenceSolution:"# x86-64, System V AMD64 ABI, GNU as AT&T syntax\nwork:\n  pushq %rbx\n  movq $9, %rbx\n  popq %rbx\n  ret", hints:["Identify whether rbx is caller-saved or callee-saved.","Save the incoming value and restore it before ret."], acceptance:["The incoming rbx value is restored.","The stack is balanced on every return path.","The explanation names the exact ABI."], approach:"Compare the function's register effects with the ABI preservation rules.", time:"O(1)", space:"O(1) stack storage", pitfalls:["The minimal example omits unwind metadata and full prologue policy.","A register convention violation may surface far from the call site."]}
      ]
    },
    {
      id:"verilog", ext:"sv", docs:"https://www.accellera.org/downloads/standards/systemverilog", lessons:["verilog-beginner-2","verilog-intermediate-1","verilog-advanced-2"],
      command:"verilator --lint-only --timing --top-module top Main.sv",
      setup:"Use a SystemVerilog-2012-capable simulator and synthesis flow; verify construct support and inspect latch/synthesis warnings.",
      problems:[
        {difficulty:"Easy", points:10, packId:"pack-warmup-contracts", title:"Complete the Combinational Mux", topics:["always_comb","Combinational Logic","Latch Avoidance"], statement:"Complete a 2:1 mux in SystemVerilog. Every path must assign y so no storage element is inferred.", inputFormat:"logic a, b, sel", outputFormat:"y equals a when sel is 1, otherwise b.", constraints:["Use SystemVerilog always_comb.","Assign y on every path.","Do not add a clock."], samples:[{input:"a=0,b=1,sel=0",output:"y=1",explanation:"The default/else branch selects b."}], starterCode:"module top(input logic a,b,sel, output logic y);\nalways_comb begin\n  if (sel) y = a;\n  // complete the missing path\nend\nendmodule", referenceSolution:"module top(input logic a,b,sel, output logic y);\nalways_comb begin\n  y = b;\n  if (sel) y = a;\nend\nendmodule", hints:["Use a default output value before the conditional.","Then override it on the selected branch."], acceptance:["Both selector values assign y.","No latch is inferred by lint/synthesis.","The implementation remains combinational."], approach:"Provide a default assignment and override only for the alternate selection.", time:"O(1) logic depth", space:"O(1) hardware state", pitfalls:["A latch stores prior y when a path omits assignment.","always_comb is SystemVerilog, not Verilog-2001."]},
        {difficulty:"Medium", points:25, packId:"pack-data-structures", title:"Trace a Two-Register Pipeline", topics:["always_ff","Nonblocking Assignment","Clocked State"], statement:"Trace a two-register pipeline over two rising edges using nonblocking assignment. Show old and new q1/q2 values on each edge.", inputFormat:"Initial q1=0, q2=0; d is 1 at edge 1 and 0 at edge 2.", outputFormat:"A two-row old/new state trace.", constraints:["Use SystemVerilog always_ff.","Use nonblocking <= for flops.","Explain the NBA update phase."], samples:[{input:"edge 1 d=1; edge 2 d=0",output:"after edge1 (q1,q2)=(1,0); after edge2=(0,1)",explanation:"Each register samples the pre-edge values."}], starterCode:"always_ff @(posedge clk) begin\n  q1 = d;\n  q2 = q1;\nend", referenceSolution:"always_ff @(posedge clk) begin\n  q1 <= d;\n  q2 <= q1;\nend", hints:["Both right-hand sides should read old state.","Use nonblocking assignment for edge-triggered registers."], acceptance:["The trace shows q2 lags q1 by one sampled cycle.","The fixed code uses <=.","The answer distinguishes active and NBA update regions."], approach:"Apply simultaneous register sampling semantics at each edge.", time:"O(1) per edge", space:"O(1) registers", pitfalls:["Blocking assignment can introduce process-order races.","This is a hardware model, not sequential software."]},
        {difficulty:"Hard", points:50, packId:"pack-bug-hunt", style:"bug-hunt", title:"Bug Hunt: Remove a Clocked Blocking-Assignment Race", topics:["Blocking vs Nonblocking","always_ff","Simulation Race"], statement:"Two clocked processes use blocking assignments to exchange values. Depending on process scheduling, simulation may swap or propagate values differently than parallel flip-flops. Repair with nonblocking assignments and explain the old-state trace.", inputFormat:"Two registers a and b updated on the same rising edge.", outputFormat:"Both registers sample the other register's pre-edge value.", constraints:["Use SystemVerilog always_ff.","Represent two flip-flops.","Include a cycle trace."], samples:[{input:"old a=0,b=1",output:"new a=1,b=0",explanation:"Both RHS values use old state."}], starterCode:"always_ff @(posedge clk) a = b;\nalways_ff @(posedge clk) b = a;", referenceSolution:"always_ff @(posedge clk) begin\n  a <= b;\n  b <= a;\nend", hints:["The code is modeling registers, not an ordered software swap.","Use <= so both updates are scheduled after sampling."], acceptance:["Both next values are derived from old state.","Clocked assignments use nonblocking <=.","The explanation names the race caused by blocking assignment."], approach:"Align simulation scheduling with concurrent flip-flop behavior.", time:"O(1) per clock", space:"O(1) state", pitfalls:["Two blocking clocked processes can observe each other in scheduler-dependent order; the separate-process example makes that race visible.","Testbench races still require clocking blocks or disciplined sampling."]}
      ]
    },
    {
      id:"vhdl", ext:"vhd", docs:"https://ghdl.github.io/ghdl/", lessons:["vhdl-beginner-3","vhdl-intermediate-1","vhdl-advanced-1"],
      command:"ghdl -a --std=08 Main.vhd && ghdl -e --std=08 Main",
      setup:"Use a VHDL-2008-capable analyzer/simulator and IEEE numeric_std; synthesis features vary by target tool.",
      problems:[
        {difficulty:"Easy", points:10, packId:"pack-warmup-contracts", title:"Trace Variable and Signal Updates", topics:["Signals","Variables","Delta Cycles"], statement:"Explain which assignment updates immediately in a VHDL process and when the signal takes its scheduled value.", inputFormat:"A process with one variable and one signal assignment.", outputFormat:"A short process-order trace.", constraints:["Use VHDL signal <= and variable :=.","Mention delta-cycle scheduling.","Do not describe it as a clocked process unless there is a clock."], samples:[{input:"tmp := a and b; y <= tmp",output:"tmp changes in process; y updates after process evaluation",explanation:"Variables and signals use different assignment semantics."}], starterCode:"process(a,b)\n  variable tmp : std_logic;\nbegin\n  tmp := a and b;\n  y <= tmp;\nend process;", referenceSolution:"process(a,b)\n  variable tmp : std_logic;\nbegin\n  tmp := a and b; -- immediate within this process\n  y <= tmp;        -- scheduled signal update\nend process;", hints:["Follow statements in the process for variable state.","Signal assignments are scheduled, not immediately visible to later reads."], acceptance:["The answer distinguishes := from <=.","The signal update is described as scheduled.","The process sensitivity covers both inputs."], approach:"Trace process-local updates separately from scheduled signal events.", time:"O(1) logic", space:"O(1) temporary", pitfalls:["An incomplete sensitivity list can make simulation diverge from synthesis.","Signal changes occur through simulation scheduling."]},
        {difficulty:"Medium", points:25, packId:"pack-track-idioms", title:"Extend an Unsigned Counter Safely", topics:["numeric_std","Unsigned Arithmetic","Width"], statement:"Using IEEE numeric_std, explain why an 8-bit counter needs a 9-bit destination to represent the incremented value 256.", inputFormat:"An unsigned vector at 255.", outputFormat:"A width-aware result and overflow policy.", constraints:["Use ieee.numeric_std.","State destination width explicitly.","Do not rely on std_logic_arith."], samples:[{input:"255 + 1",output:"9-bit result 256; 8-bit wrap is 0 if intentionally truncated",explanation:"Width determines representable range."}], starterCode:"signal count : unsigned(7 downto 0);\nsignal next_count : unsigned(7 downto 0);\nnext_count <= count + 1;", referenceSolution:"signal count : unsigned(7 downto 0);\nsignal next_count : unsigned(8 downto 0);\nnext_count <= resize(count, next_count'length) + 1;", hints:["Unsigned width sets the maximum representable value.","Resize before the addition so carry space exists."], acceptance:["The widened result can represent 256.","The code uses numeric_std conversions/resize.","The intended truncation or saturation policy is stated."], approach:"Choose arithmetic width from the result domain, then resize explicitly.", time:"O(width)", space:"O(width) bits", pitfalls:["An 8-bit result cannot represent 256.","Tool overload resolution may require explicit integer/vector conversions."]},
        {difficulty:"Hard", points:50, packId:"pack-bug-hunt", style:"bug-hunt", title:"Bug Hunt: Add the Missing Combinational Sensitivity", topics:["Sensitivity List","Simulation and Synthesis","Combinational Process"], statement:"This VHDL process reads a and b but wakes only when a changes. Simulation can remain stale when b changes, despite synthesis inferring a combinational gate. Fix the sensitivity behavior for VHDL-2008.", inputFormat:"Two std_logic inputs and one output.", outputFormat:"Simulation reevaluates when either input changes.", constraints:["Use VHDL-2008 process(all) or list every input.","Keep assignments complete.","Do not infer a latch."], samples:[{input:"a=1,b=0 then b=1",output:"y changes from 0 to 1",explanation:"A sensitivity trigger must include b."}], starterCode:"process(a)\nbegin\n  y <= a and b;\nend process;", referenceSolution:"process(all)\nbegin\n  y <= a and b;\nend process;", hints:["Compare every signal read with the event sensitivity.","VHDL-2008 process(all) includes referenced signals."], acceptance:["Changing either a or b reevaluates the process.","The process assigns y on every activation.","The answer states tool support for VHDL-2008."], approach:"Make the process sensitivity match its combinational dependencies.", time:"O(1) logic", space:"O(1)", pitfalls:["Some older synthesis/simulation flows do not support process(all).", "The fallback is an explicit sensitivity list containing every read signal."]}
      ]
    },
    {
      id:"ada", ext:"adb", docs:"https://www.adacore.com/documentation", lessons:["ada-beginner-1","ada-intermediate-3","ada-advanced-1"],
      command:"gprbuild -P controller.gpr && gnatprove -P controller.gpr",
      setup:"Use a GNAT release matching the project Ada edition. GNATprove handles supported SPARK units; review assumptions and unproved checks.",
      problems:[
        {difficulty:"Easy", points:10, packId:"pack-warmup-contracts", title:"Validate a Constrained Percentage", topics:["Subtypes","Range Checks","Input Validation"], statement:"Design a conversion boundary from a raw Integer to Percent range 0..100. State behavior for -1, 0, 100, and 101 without silently clamping invalid values.", inputFormat:"Raw integer sensor value.", outputFormat:"A validated Percent or explicit invalid result.", constraints:["Use Ada subtype/range conventions.","Preserve invalid input as a fault/error.","Document the configured constraint-check policy."], samples:[{input:"raw=100",output:"Percent value 100",explanation:"Upper endpoint is included."}], starterCode:"subtype Percent is Integer range 0 .. 100;\nfunction ParsePercent(Raw : Integer) return Percent;", referenceSolution:"subtype Percent is Integer range 0 .. 100;\nfunction ParsePercent(Raw : Integer) return Percent is\nbegin\n   if Raw not in Percent then\n      raise Constraint_Error;\n   end if;\n   return Percent(Raw);\nend ParsePercent;", hints:["Check the range before conversion.","Do not confuse validation with clamping."], acceptance:["0 and 100 are accepted.","-1 and 101 have an explicit failure behavior.","The answer notes assertion/constraint build policy."], approach:"Validate at the boundary and convert into the constrained domain type.", time:"O(1)", space:"O(1)", pitfalls:["Suppressing checks changes failure behavior.","A subtype does not automatically saturate values."]},
        {difficulty:"Medium", points:25, packId:"pack-track-idioms", title:"Model a Fault with an Explicit Result", topics:["Strong Types","Packages","Error Handling"], statement:"Sketch a package-level parser that distinguishes a valid reading from malformed or out-of-range input. Explain why using zero as a failure sentinel is unsafe.", inputFormat:"Raw text from a device interface.", outputFormat:"A typed success value or explicit error/fault.", constraints:["Use a package specification/body boundary.","Define range validation.","Do not conflate valid zero with parse failure."], samples:[{input:"\"not-a-number\"",output:"explicit parse failure",explanation:"Failure remains distinguishable from numeric zero."}], starterCode:"package Readings is\n   type Parse_Result is record\n      Valid : Boolean;\n      Value : Integer;\n   end record;\nend Readings;", referenceSolution:"package Readings is\n   type Status is (Ok, Invalid_Text, Out_Of_Range);\n   type Parse_Result is record\n      State : Status;\n      Value : Integer;\n   end record;\n   function Parse(Text : String) return Parse_Result;\nend Readings;", hints:["Separate public result contract from parsing implementation.","Use an enumeration for failure category."], acceptance:["Valid zero remains distinct from malformed text.","The package exposes an explicit result shape.","The body validates before constructing a successful result."], approach:"Model each parse outcome explicitly and keep conversion at the package boundary.", time:"O(n) in input length", space:"O(1)", pitfalls:["A boolean plus value can still permit inconsistent states unless constructors/invariants are controlled.","This is a specification sketch; a real body must use the project's selected conversion API."]},
        {difficulty:"Hard", points:50, packId:"pack-bug-hunt", style:"bug-hunt", title:"Bug Hunt: Assign the Out Parameter on Every Return", topics:["Parameter Modes","Control Flow","Contracts"], statement:"This procedure leaves an `out` parameter unset when Empty is True. Repair the normal return path and add a postcondition or result type that makes the contract clear.", inputFormat:"A Boolean Empty flag.", outputFormat:"A fully assigned output on every normal return.", constraints:["Respect Ada out-mode rules.","Handle the empty case explicitly.","Keep invalidity separate from a fabricated reading."], samples:[{input:"Empty=True",output:"valid=False and value initialized by contract",explanation:"The error case must be represented deliberately."}], starterCode:"procedure Read(Value : out Integer; Empty : Boolean) is\nbegin\n   if not Empty then\n      Value := 1;\n   end if;\nend Read;", referenceSolution:"type Read_Result is record\n   Valid : Boolean;\n   Value : Integer;\nend record;\n\nprocedure Read(Result : out Read_Result; Empty : Boolean) is\nbegin\n   if Empty then\n      Result := (Valid => False, Value => 0);\n   else\n      Result := (Valid => True, Value => 1);\n   end if;\nend Read;", hints:["Enumerate normal exits and assigned outputs.","Represent absence explicitly instead of returning an unexplained number."], acceptance:["Every normal branch assigns the out parameter.","The empty case is distinguishable from valid zero.","The revised contract is documented and testable."], approach:"Make the result total by returning a record that represents validity explicitly.", time:"O(1)", space:"O(1)", pitfalls:["A default value is not automatically an error policy.","The record should be initialized before every normal return."]}
      ]
    },
    {
      id:"nim", ext:"nim", docs:"https://nim-lang.org/docs/", lessons:["nim-beginner-2","nim-intermediate-3","nim-advanced-2"],
      command:"nim c -r tests/challenge.nim",
      setup:"Pin Nim 2.x and the C compiler backend, choose ARC or ORC explicitly, then use nim check and nim c -r for the project tests.",
      problems:[
        {difficulty:"Easy", points:10, packId:"pack-warmup-contracts", title:"Sum a Half-Open Sequence Range", topics:["Ranges","Sequences","Loop Invariants"], statement:"Sum every element in a Nim sequence using a zero-based half-open range. The empty sequence must return zero.", inputFormat:"seq[int] values", outputFormat:"Integer sum.", constraints:["Use `..<` for the index range.","Do not evaluate an invalid last index.","Handle empty input."], samples:[{input:"@[3,5,8]",output:"16",explanation:"Indices 0 through 2 are visited."}], starterCode:"proc sumValues(values: seq[int]): int =\n  # Sum each valid index.\n  discard", referenceSolution:"proc sumValues(values: seq[int]): int =\n  for i in 0 ..< values.len:\n    result += values[i]", hints:["`..<` excludes its upper endpoint.","For an empty seq, `0 ..< 0` has no iterations."], acceptance:["All valid indices are visited once.","Empty input returns zero.","The function does not mutate values."], approach:"Use a half-open range whose endpoint is the sequence length.", time:"O(n)", space:"O(1)", pitfalls:["An inclusive range to len indexes one past the end.","Do not compute len-1 without checking emptiness."]},
        {difficulty:"Medium", points:25, packId:"pack-track-idioms", title:"Return an Explicit Parse Result", topics:["Variant Objects","Result Pattern","Input Validation"], statement:"Design a generic tagged result for parsing a port. Callers must inspect the discriminant before reading the success value or error message.", inputFormat:"String input representing a port.", outputFormat:"A success payload 1..65535 or a specific failure.", constraints:["Use a discriminated object or equivalent result abstraction.","Distinguish malformed text from range error.","Do not use zero as a sentinel."], samples:[{input:"\"443\"",output:"success value 443",explanation:"The parsed number is valid."}], starterCode:"type Result[T,E] = object\n  # Add a discriminant and success/error fields.", referenceSolution:"type Result[T, E] = object\n  case ok: bool\n  of true:\n    value: T\n  of false:\n    error: E", hints:["Use a case object so only one payload is active.","Model parsing and range checking as distinct error values."], acceptance:["Success and failure cannot be confused with valid zero.","Payload fields are accessed only in the matching branch.","Both malformed and out-of-range inputs are handled."], approach:"Represent mutually exclusive outcomes as a tagged result and validate after parsing.", time:"O(n) text parsing", space:"O(1)", pitfalls:["Reading the inactive case field is invalid.","A discriminated result type alone does not implement parsing or range checks."]},
        {difficulty:"Hard", points:50, packId:"pack-bug-hunt", style:"bug-hunt", title:"Bug Hunt: Close the File on Every Exit", topics:["defer","Resource Lifetime","Error Paths"], statement:"The function opens a file, reads a record, and may return early on malformed input without closing the handle. Add deterministic cleanup and explain how it behaves on both normal and error exits.", inputFormat:"A path and a line parser that may return an error.", outputFormat:"Parsed result with the file closed on every exit.", constraints:["Use Nim defer or an equivalent scoped cleanup.","Do not swallow parse errors.","Keep file ownership local."], samples:[{input:"file opens but record parse fails",output:"parse error propagates and handle closes",explanation:"Cleanup runs at scope exit."}], starterCode:"type\n  Record = object\n    text: string\n  Result[T, E] = object\n    case ok: bool\n    of true:\n      value: T\n    of false:\n      error: E\n\nproc parseRecord(line: string): Result[Record, string] =\n  if line.len == 0:\n    Result[Record, string](ok: false, error: \"empty\")\n  else:\n    Result[Record, string](ok: true, value: Record(text: line))\n\nproc readRecord(path: string): Result[Record, string] =\n  let file = open(path)\n  let line = file.readLine()\n  if line.len == 0: return Result[Record, string](ok: false, error: \"empty\")\n  file.close()\n  parseRecord(line)", referenceSolution:"type\n  Record = object\n    text: string\n  Result[T, E] = object\n    case ok: bool\n    of true:\n      value: T\n    of false:\n      error: E\n\nproc parseRecord(line: string): Result[Record, string] =\n  if line.len == 0:\n    Result[Record, string](ok: false, error: \"empty\")\n  else:\n    Result[Record, string](ok: true, value: Record(text: line))\n\nproc readRecord(path: string): Result[Record, string] =\n  let file = open(path)\n  defer: file.close()\n  let line = file.readLine()\n  if line.len == 0: return Result[Record, string](ok: false, error: \"empty\")\n  parseRecord(line)", hints:["Every early return occurs before the explicit close.","Register cleanup immediately after a successful open."], acceptance:["The handle closes on success and parse failure.","The parse failure remains observable to the caller.","The cleanup is scoped to the resource lifetime."], approach:"Register deterministic cleanup immediately after acquiring the resource.", time:"O(file size read)", space:"O(line length)", pitfalls:["The sample assumes open succeeds and parseRecord returns the declared Result type.","A real CLI must also define behavior for open/read exceptions and oversized lines."]}
      ]
    }
  ];
  const systemsChallenges = [];
  for (const track of systemsPackTracks) {
    if (!CODECADEMY_COURSES?.[track.id]) continue;
    for (const problem of track.problems) {
      const lessonId = track.lessons[problem.difficulty === "Easy" ? 0 : problem.difficulty === "Medium" ? 1 : 2];
      if (!CODECADEMY_COURSES[track.id].units.some((unit) => unit.lessons.some((lesson) => lesson.id === lessonId))) {
        throw new Error("Missing systems challenge lesson link: " + lessonId);
      }
      systemsChallenges.push({
        id:"systems-" + track.id + "-" + problem.difficulty.toLowerCase() + "-01",
        courseId:track.id, title:problem.title, difficulty:problem.difficulty, points:problem.points,
        topics:problem.topics, packId:problem.packId, challengeStyle:problem.style || "walkthrough",
        executionMode:"walkthrough", walkthroughOnly:true, filename:"Main." + track.ext,
        relatedLessonIds:[lessonId], statement:problem.statement, inputFormat:problem.inputFormat,
        outputFormat:problem.outputFormat, constraints:problem.constraints, samples:problem.samples,
        starterCode:problem.starterCode, referenceSolution:problem.referenceSolution, testCases:[],
        externalAcceptance:problem.acceptance,
        officialToolGuidance:{command:track.command, documentationUrl:track.docs, instructions:track.setup},
        hints:problem.hints,
        editorial:{approach:problem.approach,timeComplexity:problem.time,spaceComplexity:problem.space,pitfalls:problem.pitfalls}
      });
    }
  }

  // New walkthrough-only language challenges; these never expose executable cases.
  const EP = (difficulty,title,topics,statement,inputFormat,outputFormat,starterCode,referenceSolution,sampleInput,sampleOutput,explanation,hints,acceptance,bugHunt = false) => ({
    difficulty, points:difficulty === "Easy" ? 10 : difficulty === "Medium" ? 25 : 50,
    packId:bugHunt ? "pack-bug-hunt" : difficulty === "Easy" ? "pack-warmup-contracts" : "pack-track-idioms",
    style:bugHunt ? "bug-hunt" : "walkthrough", title, topics, statement, inputFormat, outputFormat,
    constraints:["Use the language-specific syntax shown in the starter.","Explain the state or value trace before applying the change.","Test at least one boundary case with the documented external toolchain."],
    samples:[{input:sampleInput,output:sampleOutput,explanation}], starterCode, referenceSolution, hints, acceptance,
    approach:bugHunt ? "Reproduce the defect with a minimal counterexample, then change the smallest responsible rule and add a regression check." : "Translate the stated contract into a small language-specific implementation and trace its boundary behavior.",
    timeComplexity:"State the complexity of the proposed approach and justify it from the operations used.",
    spaceComplexity:"State the additional storage used and distinguish output storage from temporary state.",
    pitfalls:["The challenge is walkthrough-only and is not automatically compiled, run, or graded in this app.","Document tool/version assumptions and keep expected behavior independent from the implementation."]
  });
  const extendedChallengeSpecs = [
    {courseId:"julia", ext:"jl", lessons:["julia-beginner-2","julia-intermediate-1","julia-advanced-2"], command:"julia --project challenge.jl", problems:[
      EP("Easy","Find the First Matching Measurement",["Arrays","One-Based Indexing"],"Return the first index containing target, or nothing when no value matches. Preserve Julia's one-based index semantics.","A Vector{Int} and an Int target.","Union{Nothing,Int} with the first matching index.","function first_match(values, target)\n    # Return the first one-based index or nothing.\nend","function first_match(values, target)\n    findfirst(==(target), values)\nend","values=[4,7,7], target=7","2","findfirst returns the first matching Julia index or nothing.",["Use the standard search operation and check its return contract.","The first matching location is 2, not zero-based offset 1."],["An empty vector returns nothing.","Repeated values return the first index.","No match remains distinct from index 1."]),
      EP("Medium","Compute a Validated Mean",["Numerics","Boundary Validation"],"Return an explicit failure for empty input and a floating-point mean for finite values; do not silently claim a result for NaN input.","A vector of Real values.","A documented error or result plus the computed mean.","function checked_mean(values)\n    # Validate empty and non-finite values.\nend","function checked_mean(values::AbstractVector{<:Real})\n    isempty(values) && throw(ArgumentError(\"empty input\"))\n    all(isfinite, values) || throw(ArgumentError(\"non-finite input\"))\n    sum(Float64, values) / length(values)\nend","[2.0, 4.0, 6.0]","4.0","Validation precedes accumulation; the sum is divided by the nonzero length.",["Decide empty and NaN policy before the calculation.","Promote intentionally and check the denominator."],["Empty input is rejected explicitly.","NaN or Inf does not silently produce a reported valid mean.","Finite sample returns 4.0."]),
      EP("Hard","Bug Hunt: Include Endpoint Roots",["Numerical Methods","Counterexamples"],"The starter rejects a bracket when a root is exactly at either endpoint. Repair the predicate and preserve the bisection precondition for the remaining interval.","Continuous function f and interval [lo, hi].","Endpoint roots are returned; otherwise the interval must bracket a sign change.","function has_bracket(f, lo, hi)\n    signbit(f(lo)) != signbit(f(hi))\nend","function has_bracket(f, lo, hi)\n    flo, fhi = f(lo), f(hi)\n    iszero(flo) || iszero(fhi) || signbit(flo) != signbit(fhi)\nend","f(x)=x-2, interval [2,5]","true; lo is an exact root","A zero endpoint is a valid solution even though the signs are not opposite.",["Check endpoint function values before sign comparison.","Use a counterexample with f(lo)==0."],["An exact root at either endpoint is accepted.","A same-sign nonzero interval is rejected.","The implementation does not evaluate each endpoint more than needed without reason."],true)
    ]},
    {courseId:"fortran", ext:"f90", lessons:["fortran-beginner-2","fortran-intermediate-1","fortran-advanced-1"], command:"gfortran -std=f2018 -Wall -Wextra -fcheck=all challenge.f90 -o challenge", problems:[
      EP("Easy","Scale a Real64 Value",["Kinds","Numerical Types"],"Convert a real64 measurement from Celsius to Fahrenheit using explicit precision throughout.","One real64 Celsius value.","One real64 Fahrenheit result.","use iso_fortran_env, only: real64\nreal(real64) :: celsius, fahrenheit\n! compute fahrenheit","use iso_fortran_env, only: real64\nreal(real64) :: celsius, fahrenheit\nfahrenheit = celsius * 9.0_real64 / 5.0_real64 + 32.0_real64","0 C","32 F","All constants and the result use the declared real kind.",["Keep the calculation in real64.","Use 9/5 as real values rather than integer division."],["0 C maps to 32 F.","The expression avoids integer division.","A second negative-temperature sample is explained."]),
      EP("Medium","Normalize a Nonempty Vector",["Array Sections","Bounds"],"Normalize a real64 vector by its largest absolute value. Return status 1 without mutation for empty input, status 2 without mutation for all-zero input, and status 0 after successful normalization.","A real(real64) vector x(:).","The normalized vector plus status: 0 success, 1 empty, 2 zero scale.","subroutine normalize(x, status)\n  use iso_fortran_env, only: real64\n  real(real64), intent(inout) :: x(:)\n  integer, intent(out) :: status\n  ! validate before division\nend subroutine normalize","subroutine normalize(x, status)\n  use iso_fortran_env, only: real64\n  real(real64), intent(inout) :: x(:)\n  integer, intent(out) :: status\n  real(real64) :: scale\n  status = 1\n  if (size(x) == 0) return\n  scale = maxval(abs(x))\n  if (scale == 0.0_real64) then\n    status = 2\n    return\n  end if\n  x = x / scale\n  status = 0\nend subroutine normalize","x=[-2.0_real64, 1.0_real64]","x=[-1.0, 0.5], status=0","The maximum absolute value is 2; dividing both elements by that scale preserves sign and relative magnitude.",["Check size before maxval.","Handle zero scale before division."],["Empty input returns status 1 without changing data.","All-zero input returns status 2 without division.","A nonempty nonzero vector is divided by maxval(abs(x)) and returns status 0."]),
      EP("Hard","Bug Hunt: Remove a Loop-Carried Dependency",["do concurrent","Data Dependencies"],"The starter labels a recurrence as independent even though each iteration reads the previous iteration's updated value. Keep the sequential recurrence or derive a valid independent formulation.","a(1:n) with a recurrence a(i)=a(i)+a(i-1).","Correct sequential recurrence with no false independence assertion.","do concurrent (i = 2:n)\n  a(i) = a(i) + a(i-1)\nend do","do i = 2, n\n  a(i) = a(i) + a(i-1)\nend do","a=[1,1,1], n=3","[1,2,3]","Each later iteration depends on the preceding updated value, so this loop is not concurrent-independent.",["Trace reads and writes for adjacent iterations.","Do not assert independence merely because indices differ."],["The result is [1,2,3] for the sample.","The corrected code does not use do concurrent for this recurrence.","A safe parallel alternative, if proposed, proves an equivalent scan algorithm."],true)
    ]},
    {courseId:"clojure", ext:"clj", lessons:["clojure-beginner-3","clojure-intermediate-2","clojure-advanced-1"], command:"clojure -M challenge.clj", problems:[
      EP("Easy","Count Values Above a Threshold",["Persistent Collections","Predicates"],"Count values greater than threshold without changing the original collection.","A vector of numbers and threshold.","An integer count.","(defn count-above [values threshold]\n  ;; return the number of matching values\n  )","(defn count-above [values threshold]\n  (count (filter #(> % threshold) values)))","values [1 4 2 7], threshold 3","2","filter selects 4 and 7; count returns two.",["A predicate keeps matching values.","Do not mutate the source vector."],["Empty input returns 0.","The threshold itself is excluded.","Original collection remains unchanged."]),
      EP("Medium","Group Events by Type",["Maps","Threading Macros"],"Return a map from each event type to the number of events of that type, including no fabricated entry for absent types.","A sequence of event maps with :type keys.","Map of event type to count.","(defn tally [events]\n  ;; return type frequencies\n  )","(defn tally [events]\n  (frequencies (map :type events)))","[{:type :open} {:type :close} {:type :open}]","{:open 2, :close 1}","map extracts types and frequencies counts each distinct value.",["Transform to the key stream first.","Check behavior when events is empty or has missing :type."],["Repeated types are counted.","Empty input returns an empty map.","The source sequence is not mutated."]),
      EP("Hard","Bug Hunt: Keep Effects Out of swap!",["Atoms","Concurrency"],"The starter sends an external notification inside an atom update. Because swap! may retry its function, move the effect outside while retaining a correct state transition.","An atom with a count and an effectful notification.","One notification attempt follows each successful atomic update; durable exactly-once delivery requires an idempotency or outbox design.","(swap! state (fn [s] (send-notification!) (update s :count inc)))","(let [next-state (swap! state update :count inc)]\n  (send-notification! next-state))","Concurrent updates cause swap! retry","Count increments atomically; notification is outside retryable function","swap! functions should be pure because contention can cause reevaluation.",["Identify which expression may be rerun.","Compute the state transition first; perform the side effect once afterward."],["State update remains atomic.","The notification is not inside swap!'s function.","The solution explains delivery failure and idempotency policy."],true)
    ]},
    {courseId:"erlang", ext:"erl", lessons:["erlang-beginner-3","erlang-intermediate-1","erlang-advanced-1"], command:"rebar3 eunit", problems:[
      EP("Easy","Sum a List Tail-Recursively",["Lists","Tail Recursion"],"Return the sum of an integer list using an accumulator and a base case.","A proper list of integers.","One integer sum.","sum(Values) ->\n  %% add a tail-recursive helper\n  todo.","sum(Values) -> sum(Values, 0).\nsum([], Acc) -> Acc;\nsum([Head | Tail], Acc) -> sum(Tail, Head + Acc).","[2,3,4]","9","Each head is added once and the empty list returns the accumulator.",["Name a base case for [].","Put the recursive call in tail position."],["Empty list returns 0.","Each item is counted once.","The recursive call is tail-positioned."]),
      EP("Medium","Reply to a Correlated Request",["Processes","Message Protocol"],"Write a request/reply exchange using a unique reference and a timeout so unrelated mailbox messages are not mistaken for the reply.","A Pid and request value.","Reply value or timeout result.","Ref = make_ref(),\nPid ! {self(), Ref, Request},\nreceive ... end","Ref = make_ref(),\nPid ! {self(), Ref, Request},\nreceive\n  {Ref, Reply} -> {ok, Reply}\nafter 1000 -> timeout\nend","No matching reply arrives","timeout","The receive waits up to one second for a tuple with the unique reference.",["Use a fresh reference for each call.","Do not treat an unrelated message as the response."],["A matching response is correlated with Ref.","No response is bounded by a timeout.","Unmatched messages are acknowledged as remaining mailbox state."]),
      EP("Hard","Bug Hunt: Persist Deduplication Across Restart",["Idempotency","Supervision"],"The starter stores request IDs only in worker memory. After supervised restart the same operation can run twice. Propose a durable deduplication boundary and explain atomicity requirements.","Request ID plus a business operation and worker restart.","Duplicate request returns prior result without repeating the business effect.","handle_call({apply, Id, Event}, _From, State) ->\n  Result = apply_event(Event),\n  {reply, Result, maps:put(Id, Result, State)}.","handle_call({apply, Id, Event}, _From, State) ->\n  case durable_store:lookup_or_apply(Id, Event) of\n    {existing, Result} -> {reply, Result, State};\n    {applied, Result, NewState} -> {reply, Result, NewState}\n  end.","Worker restarts after effect but before reply","Second call returns prior result","Process state is volatile; durable key and effect need a shared atomic commit or idempotent downstream operation.",["Restart loses the in-memory map.","Define where durable commit and external effect meet."],["Duplicate request does not repeat the business effect.","Recovery path returns a stable previous result.","Limitations of cross-system atomicity are explicit."],true)
    ]},
    {courseId:"ocaml", ext:"ml", lessons:["ocaml-beginner-2","ocaml-intermediate-1","ocaml-advanced-2"], command:"dune runtest", problems:[
      EP("Easy","Return the First Matching Value",["Lists","Option"],"Return the first integer equal to target or None if no element matches.","An integer list and target.","int option.","let rec first_equal target values =\n  (* handle empty and nonempty lists *)","let rec first_equal target = function\n  | [] -> None\n  | head :: tail -> if head = target then Some head else first_equal target tail","[2;4;2], target=2","Some 2","The first matching head is returned without scanning the remaining tail.",["Pattern-match empty and nonempty lists.","Stop on the first equal value."],["Empty list returns None.","Repeated matches still return the first value.","No match remains distinct from a valid integer."]),
      EP("Medium","Validate a Port as a Result",["Result Types","Input Validation"],"Parse decimal text and distinguish malformed text from values outside 1..65535.","String input.","(int, string) result.","let parse_port text =\n  (* return Ok or Error *)","let parse_port text =\n  match int_of_string_opt text with\n  | None -> Error \"not an integer\"\n  | Some n when n < 1 || n > 65535 -> Error \"out of range\"\n  | Some n -> Ok n","\"443\"","Ok 443","Conversion, range validation, and success are separate match outcomes.",["Use int_of_string_opt instead of catching all failures implicitly.","Check both inclusive endpoints."],["443 returns Ok 443.","0 and 65536 return range errors.","Nonnumeric text has a distinct parse error."]),
      EP("Hard","Bug Hunt: Close a Channel on Every Exit",["Resource Lifetime","Exceptions"],"The starter reads one line but leaves the input channel open if reading raises. Guarantee cleanup without swallowing the read error.","A file path that may contain an empty file or I/O failure.","One line result and a closed channel on all exits.","let read_one path =\n  let ch = open_in path in\n  input_line ch","let read_one path =\n  let ch = open_in path in\n  Fun.protect ~finally:(fun () -> close_in_noerr ch)\n    (fun () -> input_line ch)","Empty file raises End_of_file","End_of_file propagates and channel closes","Fun.protect runs its finalizer on both normal and exceptional exits.",["Register cleanup immediately after opening.","Keep cleanup separate from exception translation."],["The channel closes after successful read.","The channel closes if input_line raises.","The original exception remains observable."],true)
    ]},
    {courseId:"groovy", ext:"groovy", lessons:["groovy-beginner-3","groovy-intermediate-3","groovy-advanced-2"], command:"./gradlew test", problems:[
      EP("Easy","Select Positive Values",["Closures","Collections"],"Return a new list containing only values greater than zero.","A list of integers.","A list preserving input order.","def positives(values) {\n  // select positive entries\n}","def positives(values) {\n  values.findAll { it > 0 }\n}","[-2,0,3,4]","[3,4]","findAll retains values for which the closure predicate is true.",["Use a predicate on each element.","Zero is not positive."],["Order is preserved.","Empty input returns an empty list.","The input list is not modified."]),
      EP("Medium","Group Rows by Category",["Maps","Collection Transforms"],"Create a map from category to the total amount for rows in that category.","A list of maps with category and amount.","Map of category to numeric sum.","def totals(rows) {\n  // aggregate by category\n}","def totals(rows) {\n  rows.groupBy { it.category }.collectEntries { key, group ->\n    [(key): group.sum { it.amount }]\n  }\n}","[{category:'a',amount:2},{category:'a',amount:3}]","[a:5]","Rows are grouped by category and each group's amount is summed.",["Group before aggregating.","Decide behavior for missing or null amount fields."],["Repeated categories are combined.","Empty rows produce an empty map.","The solution states numeric type/overflow assumptions."]),
      EP("Hard","Bug Hunt: Stop Interpolating Untrusted SQL",["SQL Safety","JDBC Parameters"],"The starter builds a SQL statement by interpolating user input. Replace it with a parameterized query and explain why escaping by hand is fragile.","An untrusted account name.","Only rows matching the literal account value are selected.","def sql = \"SELECT * FROM account WHERE name = '${name}'\"","def sql = 'SELECT * FROM account WHERE name = ?'\ndef rows = connection.rows(sql, [name])","name = \"' OR '1'='1\"","The value is treated as data, not SQL syntax","JDBC binding keeps the parameter separate from the SQL statement.",["Do not concatenate untrusted text into SQL.","Use the driver's placeholder and parameter collection."],["The statement contains a placeholder.","User input is passed as a bound parameter.","The explanation avoids claiming parameterization replaces authorization."],true)
    ]},

    {courseId:"vbnet", ext:"vb", lessons:["vbnet-beginner-2","vbnet-intermediate-3","vbnet-advanced-1"], command:"dotnet test", problems:[
      EP("Easy","Clamp a Percentage",["Functions","Boundary Values"],"Clamp an integer into the inclusive range 0..100 and return the bounded value.","One Integer.","One Integer in 0..100.","Function Clamp(value As Integer) As Integer\n    ' implement the bounds\nEnd Function","Function Clamp(value As Integer) As Integer\n    Return Math.Max(0, Math.Min(value, 100))\nEnd Function","value = 125","100","The upper bound is applied after the lower bound check.",["Use nested Min/Max or explicit guard clauses.","The endpoints are inclusive."],["Values below zero return 0.","Values above 100 return 100.","Inputs already in range are unchanged."]),
      EP("Medium","Summarize Events with LINQ",["LINQ","Aggregation"],"Return a dictionary with the count of each event kind; reject or explicitly handle missing kind values.","IEnumerable(Of Event) with Kind strings.","Dictionary(Of String, Integer).","Function CountKinds(events As IEnumerable(Of Event)) As Dictionary(Of String, Integer)\n    ' group and count\nEnd Function","Function CountKinds(events As IEnumerable(Of Event)) As Dictionary(Of String, Integer)\n    Return events.GroupBy(Function(e) e.Kind).ToDictionary(Function(g) g.Key, Function(g) g.Count())\nEnd Function","Kinds: open, close, open","open=2; close=1","GroupBy partitions equal keys and Count reports each group size.",["Choose how Nothing or blank Kind is handled.","Materialize once if the source is expensive or one-shot."],["Repeated kinds are counted.","Empty input returns an empty dictionary.","The code states behavior for null event elements and keys."]),
      EP("Hard","Bug Hunt: Preserve Cancellation",["Async Await","Cancellation"],"The starter catches every exception and returns an empty success string, swallowing cancellation and real failures. Preserve cancellation and only translate documented recoverable errors.","A CancellationToken and awaited dependency.","Cancellation stays observable; recoverable errors follow an explicit result policy.","Async Function LoadAsync(token As CancellationToken) As Task(Of String)\n    Try\n        Return Await service.LoadAsync(token)\n    Catch ex As Exception\n        Return String.Empty\n    End Try\nEnd Function","Async Function LoadAsync(token As CancellationToken) As Task(Of String)\n    token.ThrowIfCancellationRequested()\n    Return Await service.LoadAsync(token)\nEnd Function","The token is cancelled while awaiting","OperationCanceledException reaches the caller","Cancellation is control flow owned by the caller, not an empty successful value.",["Broad catches include cancellation exceptions.","Catch only recoverable failures your API can represent."],["Cancellation is not turned into success.","Recoverable failures have an explicit policy.","The operation passes the token to its dependency."],true)
    ]},
    {courseId:"cobol", ext:"cob", lessons:["cobol-beginner-2","cobol-intermediate-2","cobol-advanced-1"], command:"cobc -x -free challenge.cob -o challenge", problems:[
      EP("Easy","Count Accepted Rows",["Records","Conditions"],"Count rows whose status code equals A. Treat an empty input as a count of zero.","A sequence of one-character status codes.","One accepted-row count.","01 ACCEPTED-COUNT PIC 9(7) COMP VALUE 0.\n*> increment for accepted status","01 ACCEPTED-COUNT PIC 9(7) COMP VALUE 0.\nIF ROW-STATUS = 'A'\n   ADD 1 TO ACCEPTED-COUNT\nEND-IF","A, R, A","2","The counter increments only for matching rows and starts at zero.",["Initialize the accumulator once before processing.","Use an exact status comparison."],["Empty file returns zero.","Rejected rows do not increment.","Count capacity is sufficient for the declared maximum."]),
      EP("Medium","Compute Decimal Line Totals Safely",["COMP-3","ON SIZE ERROR"],"Multiply unit price by quantity into a decimal total, apply the documented rounding rule, and report overflow explicitly.","PIC decimal unit price and integer quantity.","Packed decimal total or size-error status.","COMPUTE LINE-TOTAL ROUNDED = UNIT-PRICE * QUANTITY\n   ON SIZE ERROR\n      MOVE 'Y' TO OVERFLOW-FLAG\nEND-COMPUTE","COMPUTE LINE-TOTAL ROUNDED = UNIT-PRICE * QUANTITY\n   ON SIZE ERROR\n      MOVE 'Y' TO OVERFLOW-FLAG\n   NOT ON SIZE ERROR\n      MOVE 'N' TO OVERFLOW-FLAG\nEND-COMPUTE","price=12.35, quantity=4","49.40, no overflow","The product fits the destination and retains two fractional digits.",["Set the flag on both success and overflow paths.","Calculate destination precision from the maximum business amount."],["Ordinary product is exact at declared scale.","Overflow is observable.","Rounding and sign policy are documented."]),
      EP("Hard","Bug Hunt: Guard a Table Subscript",["OCCURS","Bounds"],"The starter indexes a table without checking that the supplied position is within the active count and declared capacity. Add a guard before access.","Position may be 0, larger than active count, or above 100.","Valid value or explicit invalid-position status.","IF POSITION <= ITEM-COUNT\n   MOVE ITEM-VALUE(POSITION) TO RESULT\nEND-IF","IF POSITION >= 1 AND POSITION <= ITEM-COUNT AND POSITION <= 100\n   MOVE ITEM-VALUE(POSITION) TO RESULT\nELSE\n   MOVE 'Y' TO INVALID-FLAG\nEND-IF","POSITION=0, ITEM-COUNT=2","Invalid flag; no table access","COBOL table subscripts are one-based; validating count alone does not reject zero.",["Check the lower bound as well as the upper bound.","Check active count and declared capacity."],["Position 0 is rejected.","Position above count/capacity is rejected.","No invalid table reference occurs."],true)
    ]},
    {courseId:"solidity", ext:"sol", lessons:["solidity-beginner-2","solidity-intermediate-2","solidity-advanced-2"], command:"forge test", problems:[
      EP("Easy","Track a Deposit Credit",["Mappings","Events"],"Credit a caller's balance by msg.value and emit a matching event.","A payable call with value v.","Mapping credit increases by v and an event records sender/value.","mapping(address => uint256) public credit;\nevent Deposited(address indexed user, uint256 amount);\nfunction deposit() external payable {\n    // update and emit\n}","mapping(address => uint256) public credit;\nevent Deposited(address indexed user, uint256 amount);\nfunction deposit() external payable {\n    credit[msg.sender] += msg.value;\n    emit Deposited(msg.sender, msg.value);\n}","sender A sends 5 wei","credit[A] increases by 5; Deposited(A,5)","The caller mapping is updated and the event reflects the same value.",["Use msg.sender as the key.","Remember a deposit must be payable."],["Zero value follows the documented policy.","Repeated deposits accumulate.","Event account and amount match the state update."]),
      EP("Medium","Bound a Claim Batch",["Gas Bounds","Loops"],"Process a batch only when its size is within a declared maximum, and define how a caller continues with remaining entries.","An array of claim recipients.","Accepted bounded batch or explicit BatchTooLarge error.","uint256 constant MAX_BATCH = 50;\nfunction claimMany(address[] calldata users) external {\n    // validate length before loop\n}","uint256 constant MAX_BATCH = 50;\nfunction claimMany(address[] calldata users) external {\n    if (users.length > MAX_BATCH) revert BatchTooLarge();\n    for (uint256 i; i < users.length; ++i) _claim(users[i]);\n}","users.length=51","revert BatchTooLarge","The length is checked before processing the first recipient.",["Set a measured upper bound.","Consider worst-case storage and external work."],["Length above cap is rejected.","A batch at the cap follows the documented policy.","The editorial describes continuation and gas measurement."]),
      EP("Hard","Bug Hunt: Move State Update Before External Call",["Reentrancy","Checks Effects Interactions"],"The starter calls an untrusted recipient before reducing its credit. Reorder the state effect before interaction and check the call result.","A recipient can call withdraw again from its receive hook.","Credit is reduced once; failure reverts; re-entry cannot withdraw the same credit again.","function withdraw() external {\n    uint256 amount = credit[msg.sender];\n    (bool ok,) = payable(msg.sender).call{value: amount}(\"\");\n    require(ok);\n    credit[msg.sender] = 0;\n}","function withdraw() external {\n    uint256 amount = credit[msg.sender];\n    if (amount == 0) revert NothingToWithdraw();\n    credit[msg.sender] = 0;\n    (bool ok,) = payable(msg.sender).call{value: amount}(\"\");\n    if (!ok) revert TransferFailed();\n}","Malicious receiver re-enters during call","The reentrant call sees zero credit","The state update must precede external interaction; reverting on transfer failure restores state atomically.",["Draw the call order with a malicious receiver.","Apply checks-effects-interactions and check success."],["Credit is set to zero before the external call.","Failed transfer reverts.","Tests include a malicious reentrant receiver."],true)
    ]},
    {courseId:"gdscript", ext:"gd", lessons:["gdscript-beginner-2","gdscript-intermediate-3","gdscript-advanced-1"], command:"godot --headless --path . --editor --quit", problems:[
      EP("Easy","Clamp a Health Value",["Functions","Boundary Values"],"Return health clamped to 0..maximum; when maximum is negative, return 0 as the invalid-bound policy.","health and maximum integers.","An integer in 0..maximum.","func clamp_health(health: int, maximum: int) -> int:\n    # handle limits\n    return health","func clamp_health(health: int, maximum: int) -> int:\n    if maximum < 0:\n        return 0\n    return clampi(health, 0, maximum)","health=125, maximum=100","100","The built-in integer clamp applies both inclusive bounds.",["Use a built-in clamp or explicit checks.","State the policy when maximum is negative."],["Negative health returns 0.","Values above maximum return maximum.","A negative maximum returns 0; otherwise the result stays within 0..maximum."]),
      EP("Medium","Emit a Typed Quest Event",["Signals","State Transitions"],"When a valid quest ID changes state, update the dictionary and emit exactly one typed signal.","StringName quest ID and integer state.","Updated dictionary plus one quest_changed event.","signal quest_changed(quest_id: StringName, state: int)\nfunc set_state(id: StringName, state: int) -> void:\n    # validate, update, emit\n    pass","signal quest_changed(quest_id: StringName, state: int)\nvar states: Dictionary[StringName, int] = {}\nfunc set_state(id: StringName, state: int) -> void:\n    if id == StringName():\n        return\n    states[id] = state\n    quest_changed.emit(id, state)","id=quest_1, state=2","states[quest_1]=2; one signal","The empty identifier exits before mutation; a valid identifier is stored and emitted once.",["Validate before changing state.","Keep signal payload consistent with stored value."],["Empty ID causes no update or signal.","Valid transition emits once.","Duplicate event behavior is specified."]),
      EP("Hard","Bug Hunt: Move Motion to the Physics Tick",["Physics Process","Frame Timing"],"The starter changes velocity and collisions in the render callback. Move physics state updates to the fixed physics callback and keep visual-only work separate.","A CharacterBody2D movement script.","Physics motion is updated once per physics tick.","func _process(delta: float) -> void:\n    velocity.x = speed * Input.get_axis(\"left\", \"right\")\n    move_and_slide()","func _physics_process(delta: float) -> void:\n    velocity.x = speed * Input.get_axis(\"left\", \"right\")\n    move_and_slide()","Render rate changes while physics tick is fixed","Collision movement remains tied to physics tick","Physics state should not depend on variable render callback frequency.",["Separate presentation updates from collision movement.","Godot 4 CharacterBody2D move_and_slide uses its velocity property."],["Movement occurs in _physics_process.","No delta is multiplied twice into velocity.","Test pause and variable render rate."],true)
    ]},
    {courseId:"graphql", ext:"graphql", lessons:["graphql-beginner-1","graphql-intermediate-3","graphql-advanced-2"], command:"Validate SDL and sample operations with the pinned GraphQL server test runner", problems:[
      EP("Easy","Design a Bounded Product Query",["SDL","Nullability"],"Declare a query field returning one product by required ID, with a non-null ID and name and an optional description.","A GraphQL SDL schema.","A valid Product selection contract.","type Product { id: ID! name: String! }\ntype Query { product(id: ID!): Product }","type Product { id: ID! name: String! description: String }\ntype Query { product(id: ID!): Product }","Select id, name, description","Product shape with optional description","Nullability distinguishes required identity/name from an optional description.",["Use SDL object and root types.","Decide what happens when product lookup returns no record."],["The ID argument is required.","The optional field can be null.","The schema is explicitly identified as API contract, not resolver implementation."]),
      EP("Medium","Design Stable Cursor Pagination",["Cursor Pagination","Ordering"],"Specify a connection response and cursor based on a unique tie-breaker so equal timestamps do not duplicate or skip records.","Products ordered by createdAt then unique ID.","A bounded page with nodes and pageInfo.","type ProductConnection { nodes: [Product!]! pageInfo: PageInfo! }","type PageInfo { endCursor: String hasNextPage: Boolean! }\ntype ProductConnection { nodes: [Product!]! pageInfo: PageInfo! }","createdAt values tie for IDs 7 and 8","Stable order uses (createdAt, id)","A unique secondary order makes the cursor position deterministic.",["Include page size and after cursor in the operation contract.","Explain resolver-side cap and tie-breaker."],["The response includes endCursor and hasNextPage.","Ordering is stable for tied timestamps.","Maximum page size is enforced by implementation."]),
      EP("Hard","Bug Hunt: Authorize Nested Account Data",["Field Authorization","Tenant Isolation"],"A root query checks that a user is signed in but returns any account by ID; nested balance is exposed without tenant authorization. Define the missing resolver policy and tests.","Authenticated user and account ID from another tenant.","Cross-tenant account and balance access is denied.","type Query { account(id: ID!): Account }\ntype Account { id: ID! balance: String! }","Resolve account only when account.tenantId equals the authenticated principal's tenant; apply the same policy to alternate nested entry points.","user tenant A requests account tenant B","Authorization error or non-disclosing not-found response","Schema shape does not authorize a resolver; access checks use principal and resource relationship.",["Trace every root and nested path to the protected field.","Test direct IDOR and aliases/fragments."],["Cross-tenant read is rejected.","Policy is enforced server-side for every path.","Error response does not disclose protected fields."],true)
    ]},
    {courseId:"nix", ext:"nix", lessons:["nix-beginner-1","nix-intermediate-3","nix-advanced-2"], command:"nix flake check (enable flakes according to the installed Nix manual)", problems:[
      EP("Easy","Build a Pure Attribute Set",["Attribute Sets","Let Expressions"],"Return an attribute set containing a package name and a version derived from one let-bound value.","A let-bound version string.","An immutable attribute set.","let version = \"2.1\"; in { name = \"tool\"; }","let version = \"2.1\"; in { name = \"tool\"; inherit version; }","version=2.1","Attribute set with name = \"tool\" and version = \"2.1\"","inherit copies the lexical binding into the result set by name.",["Identify lexical scope and resulting keys.","No mutation occurs."],["Both attributes are present.","Version is derived from one binding.","The task distinguishes expression evaluation from a shell command."]),
      EP("Medium","Pin a Development Shell Input",["Flakes","Reproducible Builds"],"Describe a flake dev shell that declares nixpkgs and provides a tool, then explain how flake.lock affects repeatability and trust.","A project with nixpkgs input and jq tool.","A development shell plus locked input identity.","{\n  inputs.nixpkgs.url = \"github:NixOS/nixpkgs/nixos-unstable\";\n  outputs = { self, nixpkgs, ... }: {};\n}","{ inputs.nixpkgs.url = \"github:NixOS/nixpkgs/nixos-unstable\"; outputs = { nixpkgs, ... }: { devShells.x86_64-linux.default = let pkgs = import nixpkgs { system = \"x86_64-linux\"; }; in pkgs.mkShell { packages = [ pkgs.jq ]; }; }; }","flake.lock contains a resolved nixpkgs revision","The selected revision is repeatable for that locked input","The lock fixes dependency identity but does not make upstream source trustworthy.",["Name the supported platform explicitly.","Review lock updates as dependency changes."],["jq is in the shell package list.","Lock file is committed for flake use.","The solution notes platform and cache trust assumptions."]),
      EP("Hard","Bug Hunt: Remove a Secret from a Derivation",["Nix Store","Secret Management"],"The starter writes an API token into a derivation environment and generated output. Move secret delivery to runtime and explain why a private source file is insufficient.","A build expression receives a token used by a deployed service.","No secret bytes occur in derivation inputs or store outputs.","{ token = \"secret-value\"; }","{ serviceConfigFile = \"/run/secrets/api-token\"; }","Inspect derivation inputs and store output for a canary token","Canary is absent; runtime service reads controlled secret path","Nix store paths and build logs can retain derivation inputs and outputs.",["Build-time inputs may be copied into the store.","Inject the credential after deployment through a protected runtime channel."],["No token bytes are embedded in Nix expressions or outputs.","Runtime permissions are controlled.","The explanation distinguishes reproducibility from secret confidentiality."],true)
    ]},
    {courseId:"crystal", ext:"cr", lessons:["crystal-beginner-3","crystal-intermediate-1","crystal-advanced-3"], command:"crystal spec", problems:[
      EP("Easy","Parse an Optional Integer",["Nilable Types","Input Parsing"],"Return an integer when decimal text is valid and nil when it is not.","A String.","Int32 or Nil.","def parse_count(text : String) : Int32?\n  # parse without raising for invalid text\nend","def parse_count(text : String) : Int32?\n  text.to_i?\nend","text=\"42\"","42","to_i? returns a nilable integer and does not use a sentinel for parse failure.",["Choose the question-mark parsing method.","Keep nil distinct from valid zero."],["Valid text yields an integer.","Invalid text yields nil.","Zero remains a valid integer."]),
      EP("Medium","Summarize Values with an Iterator",["Blocks","Collections"],"Return the sum of only nonnegative integer entries while leaving the input unchanged.","Array(Int32).","One Int32 sum.","def sum_nonnegative(values : Array(Int32)) : Int32\n  # select and sum\nend","def sum_nonnegative(values : Array(Int32)) : Int32\n  values.sum { |value| value >= 0 ? value : 0 }\nend","[-2, 0, 4]","4","The block contributes zero for negative values and the original array remains unchanged.",["State whether negatives are skipped or rejected.","Avoid constructing an unnecessary filtered array."],["Empty input returns 0.","Zero is included without changing the sum.","Input array is not mutated."]),
      EP("Hard","Bug Hunt: Handle Every Union Member",["Union Types","Pattern Matching"],"The starter calls to_i on a union of Int32, String, and Nil. Narrow the type and define an explicit result for Nil and invalid strings.","Int32 | String | Nil input.","Int32? parsed result with invalid input preserved as nil or explicit error.","def parse_value(value : Int32 | String | Nil) : Int32?\n  value.to_i?\nend","def parse_value(value : Int32 | String | Nil) : Int32?\n  case value\n  when Int32\n    value\n  when String\n    value.to_i?\n  when Nil\n    nil\n  end\nend","value=nil","nil, without a method dispatch error","Narrow each union member before calling a type-specific method.",["List every member of the declared union.","Do not replace invalid data with zero."],["Int32 passes through unchanged.","Valid string parses.","Invalid string and Nil follow an explicit absence/error policy."],true)
    ]}
  ];
  const extendedChallenges = [];
  for (const spec of extendedChallengeSpecs) {
    const course = CODECADEMY_COURSES[spec.courseId];
    if (!course || course.catalog?.executionMode !== "walkthrough") {
      throw new Error("Extended challenge track must be registered walkthrough-only: " + spec.courseId);
    }
    const docs = course.catalog.officialDocs?.[0]?.url;
    const setup = course.catalog.setupGuide || "Use the official documentation for the installed version and run examples with that external toolchain; this track is not configured for in-app execution.";
    for (const problem of spec.problems) {
      const ordinal = problem.difficulty === "Easy" ? 0 : problem.difficulty === "Medium" ? 1 : 2;
      const lessonId = spec.lessons[ordinal];
      if (!course.units.some((unit) => unit.lessons.some((lesson) => lesson.id === lessonId))) {
        throw new Error("Missing extended challenge lesson link: " + spec.courseId + "/" + lessonId);
      }
      extendedChallenges.push({
        id:"extended-" + spec.courseId + "-" + problem.difficulty.toLowerCase() + "-01",
        courseId:spec.courseId, title:problem.title, difficulty:problem.difficulty, points:problem.points,
        topics:problem.topics, packId:problem.packId, challengeStyle:problem.style,
        executionMode:"walkthrough", walkthroughOnly:true, filename:"Challenge." + spec.ext,
        relatedLessonIds:[lessonId], statement:problem.statement, inputFormat:problem.inputFormat,
        outputFormat:problem.outputFormat, constraints:problem.constraints, samples:problem.samples,
        starterCode:problem.starterCode, referenceSolution:problem.referenceSolution, testCases:[],
        externalAcceptance:problem.acceptance,
        officialToolGuidance:{command:spec.command, documentationUrl:docs, instructions:setup},
        hints:problem.hints,
        editorial:{approach:problem.approach,timeComplexity:problem.timeComplexity,spaceComplexity:problem.spaceComplexity,pitfalls:problem.pitfalls}
      });
    }
  }
  register([...runnerChallenges, ...walkthroughChallenges, ...systemsChallenges, ...extendedChallenges]);
})();




