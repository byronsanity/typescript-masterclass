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

  register([...runnerChallenges, ...walkthroughChallenges]);
})();




