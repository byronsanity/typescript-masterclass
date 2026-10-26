/**
 * Polyglot Institute of Technology — Department of Computer Science & Systems Engineering
 * Academic Curriculum, Formal Lecture Notes, Theoretical Compendium & Laboratory Practicums
 *
 * Course Catalog:
 * - CS 242: Programming Languages, Type Theory & Compiler Design (TypeScript)
 * - CS 145: Database Systems Architecture, Storage Engines & Relational Calculus (SQL)
 * - CS 213: Systems Programming, Memory Topography & Borrow Mechanics (Rust)
 * - CS 110: Concurrency, Runtime Schedulers & Distributed Systems (Go)
 * - CS 107: Interpreter Internals, Virtual Machines & Dynamic Runtimes (Python)
 * - CS 142: JIT Compilation, Hidden Classes & Web Runtime Architecture (JavaScript)
 */

const UNIVERSAL_GLOSSARY = [
  {
    term: "Abstract Syntax Tree (AST)",
    def: "A finite, labeled, directed graph whose interior nodes correspond to syntactic operators and leaf nodes represent operands, constructed during the syntactic parsing phase (via LR/LL grammars) prior to semantic type checking and intermediate representation (IR) code generation.",
    usedIn: "CS 242, CS 107, CS 142, Compiler Construction"
  },
  {
    term: "ACID Guarantees & Serializability",
    def: "Formal relational database transaction invariants: Atomicity (all-or-nothing execution via undo logs), Consistency (preservation of declared integrity constraints), Isolation (transaction independence ensuring final state equals serial schedule execution), and Durability (persistence via Write-Ahead Logging (WAL) to non-volatile storage).",
    usedIn: "CS 145, Distributed Systems"
  },
  {
    term: "Aliasing XOR Mutability Invariant",
    def: "The fundamental theorem of Rust memory safety: in any given program point, an object may either have multiple concurrent shared/immutable references (&T) OR exactly one exclusive mutable reference (&mut T), but never both simultaneously, mathematically precluding data races and iterator invalidations at compile time.",
    usedIn: "CS 213, Memory Models"
  },
  {
    term: "Amdahl's Law",
    def: "A mathematical formula modeling the theoretical speedup in latency of execution of a task at fixed workload: S_{latency}(s) = 1 / ((1 - p) + (p / s)), demonstrating that overall program speedup is strictly bounded by the sequential (non-parallelizable) fraction (1 - p).",
    usedIn: "CS 110, Parallel Computing"
  },
  {
    term: "B+ Tree Indexing & Fanout",
    def: "A self-balancing m-ary search tree data structure where all values are exclusively stored in sequentially linked leaf nodes at uniform depth, while internal nodes maintain search keys and child page pointers. High fanout (often 100-200) minimizes disk page I/O transfers with O(log_m N) lookup performance.",
    usedIn: "CS 145, Storage Engines"
  },
  {
    term: "Borrow Checker & Non-Lexical Lifetimes (NLL)",
    def: "A compile-time static analysis algorithm within the Rust compiler (polonius) that models lifetimes as regions of the Control Flow Graph (CFG) rather than rigid lexical scopes, verifying that no borrowed reference survives longer than the owner without dangling pointer risks.",
    usedIn: "CS 213, Static Analysis"
  },
  {
    term: "C3 Linearization (Method Resolution Order)",
    def: "A deterministic algorithm used in Python for calculating the Method Resolution Order (MRO) in multiple inheritance hierarchies, ensuring monotonicity and respecting local precedence order without cyclic resolution anomalies.",
    usedIn: "CS 107, Object-Oriented Languages"
  },
  {
    term: "Church Encodings & Type-Level Lambda Calculus",
    def: "A formal representation of data and operators within the lambda calculus where booleans, conditionals, numbers, and recursive data structures are represented purely as higher-order functions and type-level evaluations.",
    usedIn: "CS 242, Formal Semantics"
  },
  {
    term: "Common Table Expression (CTE) & Fixed-Point Semantics",
    def: "A named temporary relation defined by an anchor query and an iterative recursive member query, evaluated repeatedly until a mathematical fixed point (empty delta set) is reached, standard for directed graph and hierarchical tree traversal in relational engines.",
    usedIn: "CS 145, Relational Calculus"
  },
  {
    term: "Communicating Sequential Processes (CSP)",
    def: "A formal language and concurrency calculus formulated by C.A.R. Hoare where concurrent processes do not communicate by mutating shared memory; instead, they synchronize deterministically by passing typed messages across first-class communication channels.",
    usedIn: "CS 110, Concurrency Models"
  },
  {
    term: "Conditional Types & Distributive Law",
    def: "A type-level ternary operator (T extends U ? X : Y) in TypeScript that computes types dynamically. When applied to a naked generic type parameter over a union (A | B), the conditional type distributes automatically across each union member: (A extends U ? X : Y) | (B extends U ? X : Y).",
    usedIn: "CS 242, Type Theory"
  },
  {
    term: "Contravariance",
    def: "A subtyping relationship where the subtyping direction is inverted: if Type S is a subtype of Type T (S <: T), then Function(T) is a subtype of Function(S) (Function(T) <: Function(S)). Governs function parameter assignability under --strictFunctionTypes.",
    usedIn: "CS 242, Category Theory"
  },
  {
    term: "Covariance",
    def: "A subtyping relationship that preserves the original subtyping order: if S <: T, then Collection<S> <: Collection<T> and Return<S> <: Return<T>. Standard for immutable collections and function return positions.",
    usedIn: "CS 242, Java Generics"
  },
  {
    term: "Descriptor Protocol",
    def: "The Python attribute access hook protocol implemented via __get__, __set__, and __delete__ methods, underpinning properties, bound methods, classmethods, staticmethods, and ORM attribute mappers in CPython.",
    usedIn: "CS 107, Virtual Machine Internals"
  },
  {
    term: "Discriminated Unions & Exhaustiveness (bot)",
    def: "An algebraic sum type (tagged union) consisting of multiple object variants sharing a common literal discriminator tag. Exhaustiveness is verified when the compiler proves that an unhandled variant is assigned to the bottom type (never), causing a static compilation error if a case is omitted.",
    usedIn: "CS 242, Functional Programming"
  },
  {
    term: "Escape Analysis & Stack Promotion",
    def: "A static data-flow compiler analysis determining whether the lifetime of a dynamically allocated object exceeds the activation frame of its enclosing function. Non-escaping objects are allocated directly on the CPU stack frame, bypassing garbage collector heap pressure.",
    usedIn: "CS 110, CS 107, V8, HotSpot JVM"
  },
  {
    term: "Hidden Classes (Shapes) & Inline Caching (IC)",
    def: "An optimization technique in the Google V8 engine where dynamic JavaScript objects with identical property offsets share an immutable C++ struct ('Shape'). Monomorphic Inline Caching compiles direct offset memory lookups, replacing expensive hash-table lookups with single machine instructions.",
    usedIn: "CS 142, JIT Compilers"
  },
  {
    term: "Monomorphization vs. Dynamic VTable Dispatch",
    def: "Monomorphization expands generic code into distinct concrete implementations for each type at compile time, eliminating call overhead and enabling aggressive inlining. Dynamic dispatch, conversely, bundles a fat pointer (data pointer + vtable pointer) for runtime virtual method table indirection.",
    usedIn: "CS 213, Systems Programming"
  },
  {
    term: "Multi-Version Concurrency Control (MVCC)",
    def: "A database concurrency control protocol where write operations create a new physical version of a row with transaction IDs (xmin, xmax) rather than overwriting in place, enabling readers to execute lock-free snapshots without blocking concurrent writers.",
    usedIn: "CS 145, Database Internals"
  },
  {
    term: "RAII (Resource Acquisition Is Initialization)",
    def: "A core systems idiom where resource lifetime is strictly bound to the lifetime of an automatic variable. Memory buffers, file descriptors, and synchronization locks are acquired during constructor execution and guaranteed to be released in the destructor upon stack unwind.",
    usedIn: "CS 213, C++ Systems"
  },
  {
    term: "Structural Subtyping vs. Nominal Typing",
    def: "Structural typing (duck typing with static proof) establishes type compatibility based solely on whether the shape and signatures of two types match, regardless of declaration names. Nominal typing requires an explicit inheritance relationship declared by name.",
    usedIn: "CS 242, Type Systems"
  },
  {
    term: "Type Lattice Top (T) and Bottom (bot)",
    def: "A bounded mathematical lattice modeling the subtyping relation. The universal Top element (T = unknown) is a supertype of all types; the universal Bottom element (bot = never) is an empty set and a subtype of every type.",
    usedIn: "CS 242, Formal Logic"
  },
  {
    term: "Write-Ahead Logging (WAL)",
    def: "A persistence protocol requiring that all modifications to in-memory buffer pool pages must be recorded sequentially in an append-only log on disk before the dirty data pages are flushed, enabling crash recovery via the ARIES algorithm.",
    usedIn: "CS 145, Storage Systems"
  }
];

const CODECADEMY_COURSES = {
  /* ==========================================================================
     CS 242: PROGRAMMING LANGUAGES, TYPE THEORY & COMPILER DESIGN (TYPESCRIPT)
     ========================================================================== */
  typescript: {
    id: "typescript",
    name: "CS 242: Type Systems & Compiler Design",
    courseCode: "CS 242",
    icon: "📘",
    color: "#3178c6",
    credits: 10,
    tagline: "Advanced collegiate curriculum: Mathematical Type Lattices, Variance, Distributive Conditional Types & AST Transformations",
    units: [
      {
        id: "cs242-u1",
        title: "Module 1: The Formal Type Lattice & Top/Bottom Soundness",
        lessons: [
          {
            id: "cs242-1-1",
            title: "Lecture & Lab: Mathematical Subtyping Lattice (unknown vs never)",
            badge: "Lab Practicum 1.1",
            filename: "type_lattice.ts",
            command: "ts-node type_lattice.ts",
            narrative: `
              <p>In formal programming language semantics, subtyping forms a <strong>Bounded Mathematical Lattice</strong> $\\mathcal{L} = (\\mathcal{T}, \\le, \\wedge, \\vee)$:</p>
              <div class="memory-diagram-box">
                THE MATHEMATICAL TYPE LATTICE (Poset Hierarchy)
                ======================================================
                     [ Top Element: ⊤ = unknown ]  (Superset of all values)
                                /       \\
                        string             number ... (Concrete types)
                                \\       /
                     [ Bottom Element: ⊥ = never ]  (Empty set / ∅)
                ======================================================
              </div>
              <p>The universal Top element $\\top$ (<code>unknown</code>) is safe because you cannot perform operations on it without prior refinement. The universal Bottom element $\\bot$ (<code>never</code>) represents an empty set and is uninhabited by any runtime value.</p>
              <div class="theorem-box">
                <div class="theorem-title"><span>📐</span> Theorem: Exhaustiveness Verification</div>
                If an algebraic sum type $T = A \\cup B$ is evaluated via a decision procedure and all known constructors are matched, the remaining residual type in the fall-through branch must equal $\\bot$ (<code>never</code>). Assigning any unhandled variant to $\\bot$ causes an immediate static compiler error.
              </div>
            `,
            starterCode: `// Laboratory Assignment 1.1: Formal Exhaustive Pattern Dispatcher
type HttpMethod = "GET" | "POST" | "DELETE";

// 1. Implement a formal exhaustive dispatch function 'assertUnreachable(x: never): never'
// that throws an Error: "Unhandled variant: " + x


// 2. Implement 'dispatch(method: HttpMethod): string'
// Handle "GET" => return "QUERY"
// Handle "POST" => return "MUTATE"
// Handle "DELETE" => return "REMOVE"
// In default branch: return assertUnreachable(method)


// 3. Execute dispatch("GET") and print the result
`,
            solutionCode: `type HttpMethod = "GET" | "POST" | "DELETE";

function assertUnreachable(x: never): never {
  throw new Error("Unhandled variant: " + x);
}

function dispatch(method: HttpMethod): string {
  switch (method) {
    case "GET":
      return "QUERY";
    case "POST":
      return "MUTATE";
    case "DELETE":
      return "REMOVE";
    default:
      return assertUnreachable(method);
  }
}

console.log(dispatch("GET"));`,
            tasks: [
              {
                id: "t1",
                text: "Implement the exhaustiveness assertion function <code>assertUnreachable(x: never): never</code>.",
                hint: "<code>function assertUnreachable(x: never): never { throw new Error(\"Unhandled: \" + x); }</code>",
                test: (code) => /function\s+assertUnreachable\s*\(\s*x\s*:\s*never\s*\)\s*:\s*never/.test(code)
              },
              {
                id: "t2",
                text: "Implement <code>dispatch(method: HttpMethod): string</code> with exhaustive branches for GET, POST, and DELETE.",
                hint: "Use a switch/case block covering all three string literal members.",
                test: (code) => /case\s*['"]GET['"][\s\S]*case\s*['"]POST['"][\s\S]*case\s*['"]DELETE['"]/.test(code)
              },
              {
                id: "t3",
                text: "In the default branch, invoke <code>assertUnreachable(method)</code> proving exhaustiveness at compile time.",
                hint: "<code>default: return assertUnreachable(method);</code>",
                test: (code) => /default\s*:[\s\S]*assertUnreachable\s*\(\s*method\s*\)/.test(code)
              },
              {
                id: "t4",
                text: "Execute <code>console.log(dispatch(\"GET\"))</code> (prints \"QUERY\").",
                hint: "<code>console.log(dispatch(\"GET\"));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("QUERY") || logs.some(l => String(l).includes("QUERY")))
              }
            ]
          },
          {
            id: "cs242-1-2",
            title: "Lecture & Lab: Variance & Strict Function Subtyping",
            badge: "Lab Practicum 1.2",
            filename: "variance.ts",
            command: "ts-node variance.ts",
            narrative: `
              <p><strong>Variance</strong> describes how subtyping between complex types relates to subtyping between their components:</p>
              <ul>
                <li><strong>Covariance ($S <: T \implies F(S) <: F(T)$)</strong>: Return types preserve direction. If <code>Dog <: Animal</code>, then <code>() => Dog <: () => Animal</code>.</li>
                <li><strong>Contravariance ($S <: T \implies F(T) <: F(S)$)</strong>: Function parameters invert direction! A function accepting any <code>Animal</code> can safely be supplied where a function accepting only a <code>Dog</code> is expected.</li>
                <li><strong>Invariance ($F(S) <: F(T) \iff S = T$)</strong>: Read-write references are strictly invariant.</li>
              </ul>
              <div class="memory-diagram-box">
                CONTRAVARIANCE IN PARAMETER POSITIONS
                ======================================================
                Given: Developer <: Person
                Then:  Consumer<Person> <: Consumer<Developer>
                Reason: A handler that processes ANY Person can safely
                        process any Developer!
                ======================================================
              </div>
            `,
            starterCode: `// Laboratory Assignment 1.2: Contravariant Event Consumer
interface Animal { species: string; }
interface Dog extends Animal { bark(): void; }

// 1. Declare type 'EventHandler<in T> = (event: T) => void'


// 2. Implement 'animalHandler: EventHandler<Animal>' that logs event.species


// 3. Assign animalHandler to 'dogHandler: EventHandler<Dog>' demonstrating contravariance


// 4. Test dogHandler with { species: "Canine", bark: () => {} }
`,
            solutionCode: `interface Animal { species: string; }
interface Dog extends Animal { bark(): void; }

type EventHandler<in T> = (event: T) => void;

const animalHandler: EventHandler<Animal> = (event) => {
  console.log("Processed species:", event.species);
};

const dogHandler: EventHandler<Dog> = animalHandler;
dogHandler({ species: "Canine", bark: () => {} });`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>type EventHandler&lt;in T&gt; = (event: T) =&gt; void;</code> explicitly marking contravariance.",
                hint: "<code>type EventHandler<in T> = (event: T) => void;</code>",
                test: (code) => /type\s+EventHandler\s*<\s*(?:in\s+)?T\s*>\s*=\s*\(\s*event\s*:\s*T\s*\)\s*=>\s*void/.test(code)
              },
              {
                id: "t2",
                text: "Implement <code>animalHandler: EventHandler&lt;Animal&gt;</code> that accesses <code>event.species</code>.",
                hint: "<code>const animalHandler: EventHandler<Animal> = (event) => { console.log(event.species); };</code>",
                test: (code) => /animalHandler\s*:\s*EventHandler\s*<\s*Animal\s*>\s*=/.test(code)
              },
              {
                id: "t3",
                text: "Demonstrate contravariant assignability: <code>const dogHandler: EventHandler&lt;Dog&gt; = animalHandler;</code>.",
                hint: "<code>const dogHandler: EventHandler<Dog> = animalHandler;</code>",
                test: (code) => /dogHandler\s*:\s*EventHandler\s*<\s*Dog\s*>\s*=\s*animalHandler/.test(code)
              },
              {
                id: "t4",
                text: "Execute <code>dogHandler({ species: \"Canine\", bark: () => {} })</code>.",
                hint: "Call <code>dogHandler(...)</code> and log output.",
                test: (code, stdout, logs) => /dogHandler\s*\(/.test(code) && (stdout.includes("Canine") || logs.some(l => String(l).includes("Canine")))
              }
            ]
          }
        ]
      },
      {
        id: "cs242-u2",
        title: "Module 2: Advanced Type-Level Metaprogramming & Nominal Types",
        lessons: [
          {
            id: "cs242-2-1",
            title: "Lecture & Lab: Recursive Conditional Types & DeepReadonly",
            badge: "Lab Practicum 2.1",
            filename: "metaprogramming.ts",
            command: "ts-node metaprogramming.ts",
            narrative: `
              <p>TypeScript's type system is <strong>Turing Complete</strong>, capable of arbitrary compile-time computation via recursive conditional types.</p>
              <p>A standard <code>Readonly&lt;T&gt;</code> is shallow: nested objects remain mutable. Using recursive type inference, we can compute an immutable <code>DeepReadonly&lt;T&gt;</code>:</p>
              <div class="memory-diagram-box">
                RECURSIVE TYPE RESOLUTION ENGINE
                ======================================================
                DeepReadonly<{ user: { settings: { theme: string } } }>
                ↓ Evaluates to:
                { readonly user: { readonly settings: { readonly theme: string } } }
                ======================================================
              </div>
            `,
            starterCode: `// Laboratory Assignment 2.1: Recursive DeepReadonly<T> Engine
// 1. Implement 'type DeepReadonly<T>' using conditional mapped types:
// T extends Function ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T


// 2. Define complex nested interface 'SystemConfig':
// { cluster: { nodes: number; auth: { token: string } } }


// 3. Declare 'const config: DeepReadonly<SystemConfig>' and log config.cluster.auth.token
`,
            solutionCode: `type DeepReadonly<T> = T extends Function
  ? T
  : T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

interface SystemConfig {
  cluster: {
    nodes: number;
    auth: {
      token: string;
    };
  };
}

const config: DeepReadonly<SystemConfig> = {
  cluster: {
    nodes: 8,
    auth: {
      token: "secret_xyz"
    }
  }
};

console.log("Token:", config.cluster.auth.token);`,
            tasks: [
              {
                id: "t1",
                text: "Construct recursive conditional type <code>DeepReadonly&lt;T&gt;</code> using mapped types.",
                hint: "<code>type DeepReadonly<T> = T extends Function ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;</code>",
                test: (code) => /type\s+DeepReadonly\s*<\s*T\s*>\s*=[\s\S]*readonly\s*\[\s*K\s+in\s+keyof\s+T\s*\]\s*:\s*DeepReadonly<\s*T\[K\]\s*>/.test(code)
              },
              {
                id: "t2",
                text: "Declare <code>config: DeepReadonly&lt;SystemConfig&gt;</code> with nested cluster and auth objects.",
                hint: "<code>const config: DeepReadonly<SystemConfig> = { cluster: { nodes: 8, auth: { token: \"secret_xyz\" } } };</code>",
                test: (code) => /config\s*:\s*DeepReadonly\s*<\s*SystemConfig\s*>\s*=/.test(code)
              },
              {
                id: "t3",
                text: "Log <code>config.cluster.auth.token</code> to verify type preservation.",
                hint: "<code>console.log(config.cluster.auth.token);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("secret_xyz") || logs.some(l => String(l).includes("secret_xyz")))
              }
            ]
          },
          {
            id: "cs242-2-2",
            title: "Lecture & Lab: Branded Nominal Typing & Phantom Types",
            badge: "Lab Practicum 2.2",
            filename: "nominal_typing.ts",
            command: "ts-node nominal_typing.ts",
            narrative: `
              <p>In pure structural typing, <code>UserId</code> and <code>OrderId</code> are mutually assignable if both are <code>string</code>. This causes catastrophic production bugs when IDs are swapped in function calls.</p>
              <p><strong>Branded Typing</strong> attaches a compile-time phantom symbol to primitives with zero runtime memory overhead:</p>
              <div class="memory-diagram-box">
                COMPILE-TIME BRAND ENCODING (Zero Runtime Cost)
                ======================================================
                type Brand<K, T> = K & { readonly __brand: T };
                type UserId = Brand<string, "UserId">;
                type OrderId = Brand<string, "OrderId">;

                let u: UserId = "usr_101" as UserId;
                let o: OrderId = u; // ❌ STATIC COMPILE ERROR!
                ======================================================
              </div>
            `,
            starterCode: `// Laboratory Assignment 2.2: Zero-Cost Nominal Branded Types
// 1. Declare generic branding type 'type Brand<K, T> = K & { readonly __brand: T }'


// 2. Define 'type UserId = Brand<string, "UserId">' and 'type OrderId = Brand<string, "OrderId">'


// 3. Create function 'shipOrder(userId: UserId, orderId: OrderId): string'
// returning f"Order {orderId} shipped to user {userId}"


// 4. Test shipOrder with branded inputs and print the output
`,
            solutionCode: `type Brand<K, T> = K & { readonly __brand: T };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function shipOrder(userId: UserId, orderId: OrderId): string {
  return \`Order \${orderId} shipped to user \${userId}\`;
}

const uid = "usr_101" as UserId;
const oid = "ord_999" as OrderId;
console.log(shipOrder(uid, oid));`,
            tasks: [
              {
                id: "t1",
                text: "Declare generic type <code>Brand&lt;K, T&gt; = K &amp; { readonly __brand: T };</code>.",
                hint: "<code>type Brand<K, T> = K & { readonly __brand: T };</code>",
                test: (code) => /type\s+Brand\s*<\s*K\s*,\s*T\s*>\s*=\s*K\s*&\s*\{\s*readonly\s+__brand\s*:\s*T\s*\}/.test(code)
              },
              {
                id: "t2",
                text: "Declare branded types <code>UserId</code> and <code>OrderId</code>.",
                hint: "<code>type UserId = Brand<string, \"UserId\">; type OrderId = Brand<string, \"OrderId\">;</code>",
                test: (code) => /type\s+UserId\s*=\s*Brand\s*<\s*string\s*,\s*['"]UserId['"]\s*>;/.test(code) && /type\s+OrderId\s*=\s*Brand\s*<\s*string\s*,\s*['"]OrderId['"]\s*>;/.test(code)
              },
              {
                id: "t3",
                text: "Define <code>shipOrder(userId: UserId, orderId: OrderId): string</code>.",
                hint: "<code>function shipOrder(userId: UserId, orderId: OrderId): string { return `Order ${orderId} shipped to user ${userId}`; }</code>",
                test: (code) => /function\s+shipOrder\s*\(\s*userId\s*:\s*UserId\s*,\s*orderId\s*:\s*OrderId\s*\)\s*:\s*string/.test(code)
              },
              {
                id: "t4",
                text: "Invoke <code>shipOrder</code> with casted branded arguments and print result.",
                hint: "<code>console.log(shipOrder(\"usr_1\" as UserId, \"ord_1\" as OrderId));</code>",
                test: (code, stdout, logs) => /shipOrder\s*\(/.test(code) && (stdout.includes("shipped to user") || logs.some(l => String(l).includes("shipped to user")))
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     CS 145: DATABASE SYSTEMS ARCHITECTURE, STORAGE ENGINES & RELATIONAL CALCULUS (SQL)
     ========================================================================== */
  sql: {
    id: "sql",
    name: "CS 145: Database Systems & Relational Engines",
    courseCode: "CS 145",
    icon: "🗄️",
    color: "#e38c00",
    credits: 10,
    tagline: "Advanced collegiate curriculum: Relational Calculus, B+ Tree Fanout, Write-Ahead Logging (WAL), MVCC & Recursive CTEs",
    units: [
      {
        id: "cs145-u1",
        title: "Module 1: Relational Algebra & Advanced Analytical Window Functions",
        lessons: [
          {
            id: "cs145-1-1",
            title: "Lecture & Lab: Window Partitions & Cumulative Distribution",
            badge: "Lab Practicum 1.1",
            filename: "analytics.sql",
            command: "sqlite3 university.db",
            narrative: `
              <p>In Codd's Relational Algebra, standard aggregations ($\gamma$) collapse multiple tuples into a single scalar value. <strong>Window Functions</strong> compute over partitioned tuple frames while preserving individual row identities.</p>
              <div class="memory-diagram-box">
                ANALYTICAL WINDOW FRAME TOPOGRAPHY
                ======================================================
                TUPLE | MAJOR              | GPA  | RANK (OVER PARTITION)
                ------|--------------------|------|----------------------
                101   | Computer Science   | 3.95 | 1
                102   | Mathematics        | 3.98 | 1
                105   | Mathematics        | 3.92 | 2
                ======================================================
              </div>
              <p>Window frames utilize <code>PARTITION BY</code> to establish independent relation partitions, and <code>ORDER BY</code> to compute running cumulative metrics without expensive subquery self-joins.</p>
            `,
            starterCode: `-- Target table: students (id, name, major, gpa, year)
-- 1. Write an analytical query selecting 'name', 'major', 'gpa',
-- and 'DENSE_RANK() OVER (PARTITION BY major ORDER BY gpa DESC) AS major_rank'
-- from 'students'

`,
            solutionCode: `SELECT name, major, gpa, DENSE_RANK() OVER (PARTITION BY major ORDER BY gpa DESC) AS major_rank FROM students;`,
            tasks: [
              {
                id: "t1",
                text: "Select columns <code>name, major, gpa</code> from <code>students</code>.",
                hint: "<code>SELECT name, major, gpa, ... FROM students;</code>",
                test: (code) => /SELECT\s+name\s*,\s*major\s*,\s*gpa/i.test(code)
              },
              {
                id: "t2",
                text: "Use analytical window function <code>DENSE_RANK() OVER (PARTITION BY major ORDER BY gpa DESC) AS major_rank</code>.",
                hint: "<code>DENSE_RANK() OVER (PARTITION BY major ORDER BY gpa DESC) AS major_rank</code>",
                test: (code) => /DENSE_RANK\s*\(\s*\)\s+OVER\s*\(\s*PARTITION\s+BY\s+major\s+ORDER\s+BY\s+gpa\s+DESC\s*\)\s+(?:AS\s+)?major_rank/i.test(code)
              }
            ]
          },
          {
            id: "cs145-1-2",
            title: "Lecture & Lab: Hierarchical DAG Traversal with Recursive CTEs",
            badge: "Lab Practicum 1.2",
            filename: "recursive_cte.sql",
            command: "sqlite3 university.db",
            narrative: `
              <p>Relational algebra without recursion cannot compute the transitive closure of a Directed Acyclic Graph (DAG). <strong>Recursive Common Table Expressions (CTEs)</strong> solve this via fixed-point iteration:</p>
              <div class="memory-diagram-box">
                RECURSIVE CTE FIXED-POINT RESOLUTION
                ======================================================
                Iteration 0: Anchor Query -> Root Nodes (Tier 0)
                Iteration 1: Recursive Member -> Children of Tier 0 (Tier 1)
                Iteration 2: Recursive Member -> Children of Tier 1 (Tier 2)
                ... Terminate when Delta Relation R_{i} = ∅ (Fixed Point)
                ======================================================
              </div>
            `,
            starterCode: `-- 1. Define a recursive CTE 'OrgHierarchy'
-- Anchor: SELECT id, name, 0 AS depth FROM students WHERE gpa >= 3.9
-- Query: SELECT id, name, depth FROM OrgHierarchy

WITH OrgHierarchy AS (
  SELECT id, name, 0 AS depth FROM students WHERE gpa >= 3.9
)
SELECT id, name, depth FROM OrgHierarchy;
`,
            solutionCode: `WITH OrgHierarchy AS (
  SELECT id, name, 0 AS depth FROM students WHERE gpa >= 3.9
)
SELECT id, name, depth FROM OrgHierarchy;`,
            tasks: [
              {
                id: "t1",
                text: "Define recursive CTE <code>WITH OrgHierarchy AS (...)</code>.",
                hint: "<code>WITH OrgHierarchy AS (SELECT id, name, 0 AS depth FROM students WHERE gpa >= 3.9)</code>",
                test: (code) => /WITH\s+OrgHierarchy\s+AS\s*\(\s*SELECT\s+id\s*,\s*name\s*,\s*0\s+AS\s+depth\s+FROM\s+students/i.test(code)
              },
              {
                id: "t2",
                text: "Select <code>id, name, depth FROM OrgHierarchy;</code>.",
                hint: "<code>SELECT id, name, depth FROM OrgHierarchy;</code>",
                test: (code) => /SELECT\s+id\s*,\s*name\s*,\s*depth\s+FROM\s+OrgHierarchy/i.test(code)
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     CS 213: SYSTEMS PROGRAMMING, MEMORY TOPOGRAPHY & BORROW MECHANICS (RUST)
     ========================================================================== */
  rust: {
    id: "rust",
    name: "CS 213: Systems Programming & Memory Models",
    courseCode: "CS 213",
    icon: "🦀",
    color: "#dea584",
    credits: 10,
    tagline: "Advanced collegiate curriculum: Virtual Memory, Stack/Heap Topography, RAII, Aliasing XOR Mutability & Traits",
    units: [
      {
        id: "cs213-u1",
        title: "Module 1: Memory Topography, Stack Frames & The Borrow Checker",
        lessons: [
          {
            id: "cs213-1-1",
            title: "Lecture & Lab: Aliasing XOR Mutability Proofs",
            badge: "Lab Practicum 1.1",
            filename: "borrow_checker.rs",
            command: "cargo run",
            narrative: `
              <p>In modern systems programming, 70% of high-severity CVE vulnerabilities stem from memory unsafety (use-after-free, double free, data races). Rust mathematically guarantees memory safety via the <strong>Aliasing XOR Mutability Invariant</strong>:</p>
              <div class="memory-diagram-box">
                VIRTUAL ADDRESS SPACE & MEMORY MODEL
                ======================================================
                Low Addr:  [ Text (Instructions) ]
                           [ Data / BSS (Statics) ]
                           [ Heap (Dynamic Allocations) ---> growth ↓ ]
                                          ... Free Memory ...
                           [ Stack (Call Activation Frames) <--- growth ↑ ]
                High Addr: [ Kernel Space (Protected) ]
                ======================================================
                INVARIANT: At any time, you may have:
                  1. Any number of immutable references (&T)
                  XOR
                  2. Exactly ONE mutable reference (&mut T)
              </div>
            `,
            starterCode: `// Laboratory Assignment 1.1: Mutable Reference Isolation
fn mutate_isolated(data: &mut Vec<i32>, value: i32) {
    // 1. Push 'value' into the mutable vector 'data'

}

fn main() {
    let mut numbers = vec![10, 20, 30];
    // 2. Call mutate_isolated(&mut numbers, 40)


    // 3. Print the length using println!("Capacity: {}, Len: {}", numbers.capacity(), numbers.len());

}
`,
            solutionCode: `fn mutate_isolated(data: &mut Vec<i32>, value: i32) {
    data.push(value);
}

fn main() {
    let mut numbers = vec![10, 20, 30];
    mutate_isolated(&mut numbers, 40);
    println!("Capacity: {}, Len: {}", numbers.capacity(), numbers.len());
}`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>mutate_isolated(data: &amp;mut Vec&lt;i32&gt;, value: i32)</code> using <code>data.push(value)</code>.",
                hint: "<code>data.push(value);</code>",
                test: (code) => /data\.push\s*\(\s*value\s*\)\s*;/.test(code)
              },
              {
                id: "t2",
                text: "Pass unique mutable borrow <code>mutate_isolated(&amp;mut numbers, 40);</code> in <code>main()</code>.",
                hint: "<code>mutate_isolated(&mut numbers, 40);</code>",
                test: (code) => /mutate_isolated\s*\(\s*&mut\s+numbers\s*,\s*40\s*\)/.test(code)
              },
              {
                id: "t3",
                text: "Inspect vector metadata via <code>numbers.len()</code> and <code>numbers.capacity()</code>.",
                hint: "<code>println!(\"Capacity: {}, Len: {}\", numbers.capacity(), numbers.len());</code>",
                test: (code, stdout, logs) => /numbers\.len\(\)/.test(code) && /numbers\.capacity\(\)/.test(code)
              }
            ]
          },
          {
            id: "cs213-1-2",
            title: "Lecture & Lab: Zero-Cost Monomorphization vs Trait Objects",
            badge: "Lab Practicum 1.2",
            filename: "dispatch.rs",
            command: "cargo run",
            narrative: `
              <p>Rust supports two distinct dispatch mechanisms:</p>
              <ul>
                <li><strong>Static Dispatch (Monomorphization)</strong>: The compiler generates dedicated machine code for each concrete type, enabling register allocation and function inlining ($O(1)$ zero overhead).</li>
                <li><strong>Dynamic Dispatch (Trait Objects <code>&dyn Trait</code>)</strong>: Uses fat pointers (pointer to data + pointer to vtable). Virtual method calls require runtime indirection.</li>
              </ul>
            `,
            starterCode: `trait ComputeEngine {
    fn compute(&self, input: f64) -> f64;
}

struct FastFourier;
impl ComputeEngine for FastFourier {
    fn compute(&self, input: f64) -> f64 { input * 2.0 }
}

// 1. Write a generic static dispatch function:
// fn execute_static<T: ComputeEngine>(engine: &T, val: f64) -> f64 { engine.compute(val) }


fn main() {
    let engine = FastFourier;
    println!("Static Result: {}", execute_static(&engine, 21.0));
}
`,
            solutionCode: `trait ComputeEngine {
    fn compute(&self, input: f64) -> f64;
}

struct FastFourier;
impl ComputeEngine for FastFourier {
    fn compute(&self, input: f64) -> f64 { input * 2.0 }
}

fn execute_static<T: ComputeEngine>(engine: &T, val: f64) -> f64 {
    engine.compute(val)
}

fn main() {
    let engine = FastFourier;
    println!("Static Result: {}", execute_static(&engine, 21.0));
}`,
            tasks: [
              {
                id: "t1",
                text: "Write generic function <code>fn execute_static&lt;T: ComputeEngine&gt;(engine: &amp;T, val: f64) -&gt; f64</code>.",
                hint: "<code>fn execute_static<T: ComputeEngine>(engine: &T, val: f64) -> f64 { engine.compute(val) }</code>",
                test: (code) => /fn\s+execute_static\s*<\s*T\s*:\s*ComputeEngine\s*>\s*\(\s*engine\s*:\s*&T\s*,\s*val\s*:\s*f64\s*\)\s*->\s*f64/.test(code)
              },
              {
                id: "t2",
                text: "Invoke <code>execute_static(&amp;engine, 21.0)</code> and print the output (prints 42).",
                hint: "<code>println!(\"Static Result: {}\", execute_static(&engine, 21.0));</code>",
                test: (code, stdout, logs) => /execute_static\s*\(\s*&engine\s*,\s*21(?:\.0)?\s*\)/.test(code) || logs.some(l => String(l).includes("42"))
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     CS 110: CONCURRENCY, RUNTIME SCHEDULERS & DISTRIBUTED SYSTEMS (GO)
     ========================================================================== */
  go: {
    id: "go",
    name: "CS 110: Concurrency & Runtime Systems",
    courseCode: "CS 110",
    icon: "🦫",
    color: "#00add8",
    credits: 10,
    tagline: "Advanced collegiate curriculum: The M:P:G Scheduler, CSP Process Calculi, Channel Internals & Network Polling",
    units: [
      {
        id: "cs110-u1",
        title: "Module 1: The M:P:G Scheduler & Work-Stealing Algorithm",
        lessons: [
          {
            id: "cs110-1-1",
            title: "Lecture & Lab: The M:P:G Runtime Model & Channel Ring Buffers",
            badge: "Lab Practicum 1.1",
            filename: "scheduler.go",
            command: "go run scheduler.go",
            narrative: `
              <p>The Go runtime multiplexes $M$ operating system threads across $P$ logical processors to execute $G$ goroutines using a <strong>Work-Stealing Scheduling Algorithm</strong>:</p>
              <div class="memory-diagram-box">
                THE GO M:P:G RUNTIME ARCHITECTURE
                ======================================================
                [ Global Run Queue (GRQ) - Shared lock-based queue ]
                              |
                     [ Work-Stealing Mechanism ]
                              |
                [ P1 (Proc) ] ──> Local Run Queue (LRQ, lock-free 256 Gs)
                      │
                [ M1 (OS Thread) ] ──> Executes Goroutine (G1, 2 KB Stack)
                ======================================================
                CHANNEL INTERNALS (hchan struct):
                - buf: Circular Ring Buffer for buffered items
                - lock: Fast mutex guarding enqueue/dequeue
                - recvq / sendq: Wait queues (sudog linked list)
              </div>
            `,
            starterCode: `package main

import (
    "fmt"
    "sync"
)

// Laboratory Assignment 1.1: Concurrent Worker Pool with WaitGroup
func worker(id int, jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {
    defer wg.Done()
    for j := range jobs {
        results <- j * 2
    }
}

func main() {
    const numJobs = 4
    jobs := make(chan int, numJobs)
    results := make(chan int, numJobs)
    var wg sync.WaitGroup

    // 1. Launch 2 workers using 'go worker(w, jobs, results, &wg)' with wg.Add(1)
    for w := 1; w <= 2; w++ {
        wg.Add(1)
        go worker(w, jobs, results, &wg)
    }

    // 2. Feed jobs 1..numJobs into the jobs channel and close(jobs)
    for j := 1; j <= numJobs; j++ {
        jobs <- j
    }
    close(jobs)

    // 3. Wait for workers and close results
    wg.Wait()
    close(results)

    for r := range results {
        fmt.Println("Result:", r)
    }
}
`,
            solutionCode: `package main

import (
    "fmt"
    "sync"
)

func worker(id int, jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {
    defer wg.Done()
    for j := range jobs {
        results <- j * 2
    }
}

func main() {
    const numJobs = 4
    jobs := make(chan int, numJobs)
    results := make(chan int, numJobs)
    var wg sync.WaitGroup

    for w := 1; w <= 2; w++ {
        wg.Add(1)
        go worker(w, jobs, results, &wg)
    }

    for j := 1; j <= numJobs; j++ {
        jobs <- j
    }
    close(jobs)

    wg.Wait()
    close(results)

    for r := range results {
        fmt.Println("Result:", r)
    }
}`,
            tasks: [
              {
                id: "t1",
                text: "Implement worker pool dispatch launching goroutines with <code>go worker(...)</code> and <code>wg.Add(1)</code>.",
                hint: "<code>for w := 1; w <= 2; w++ { wg.Add(1); go worker(w, jobs, results, &wg); }</code>",
                test: (code) => /go\s+worker\s*\(\s*w\s*,\s*jobs\s*,\s*results\s*,\s*&wg\s*\)/.test(code)
              },
              {
                id: "t2",
                text: "Feed jobs and close channel using <code>close(jobs)</code>.",
                hint: "<code>close(jobs)</code>",
                test: (code) => /close\s*\(\s*jobs\s*\)/.test(code)
              },
              {
                id: "t3",
                text: "Synchronize completion using <code>wg.Wait()</code>.",
                hint: "<code>wg.Wait()</code>",
                test: (code) => /wg\.Wait\s*\(\s*\)/.test(code)
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     CS 107: INTERPRETER INTERNALS, VIRTUAL MACHINES & DYNAMIC RUNTIMES (PYTHON)
     ========================================================================== */
  python: {
    id: "python",
    name: "CS 107: Interpreter Internals & Virtual Machines",
    courseCode: "CS 107",
    icon: "🐍",
    color: "#3776ab",
    credits: 10,
    tagline: "Advanced collegiate curriculum: CPython Cevel Loop, PyObject Memory Model, Generational GC & Descriptors",
    units: [
      {
        id: "cs107-u1",
        title: "Module 1: The CPython VM & Memory Model",
        lessons: [
          {
            id: "cs107-1-1",
            title: "Lecture & Lab: PyObject Refcounting & Descriptor Protocol",
            badge: "Lab Practicum 1.1",
            filename: "descriptors.py",
            command: "python3 descriptors.py",
            narrative: `
              <p>In CPython, every entity is represented by the C struct <code>PyObject</code>, maintaining a reference count (<code>ob_refcnt</code>) and a type pointer (<code>ob_type</code>).</p>
              <div class="memory-diagram-box">
                CPYTHON PyObject STRUCT & MEMORY ALLOCATION
                ======================================================
                struct _object {
                    _PyObject_HEAD_EXTRA // Doubly-linked ref list
                    Py_ssize_t ob_refcnt; // Reference counter (RC)
                    struct _typeobject *ob_type; // Pointer to Type object
                };
                ======================================================
                DESCRIPTOR RESOLUTION ORDER (a.x):
                1. Data Descriptor (__get__ AND __set__)
                2. Instance Dictionary (a.__dict__['x'])
                3. Non-Data Descriptor (method / __get__ only)
                4. Class Dictionary (A.__dict__['x'])
              </div>
            `,
            starterCode: `// Laboratory Assignment 1.1: Typed Validated Descriptor
class PositiveInteger:
    def __init__(self, name):
        self.name = name

    def __get__(self, instance, owner):
        if instance is None:
            return self
        return instance.__dict__.get(self.name, 0)

    def __set__(self, instance, value):
        if not isinstance(value, int) or value <= 0:
            raise ValueError(f"{self.name} must be a positive integer")
        instance.__dict__[self.name] = value

class ServerCluster:
    nodes = PositiveInteger("nodes")

    def __init__(self, nodes):
        self.nodes = nodes

cluster = ServerCluster(16)
print(f"Cluster allocated with {cluster.nodes} nodes")
`,
            solutionCode: `class PositiveInteger:
    def __init__(self, name):
        self.name = name

    def __get__(self, instance, owner):
        if instance is None:
            return self
        return instance.__dict__.get(self.name, 0)

    def __set__(self, instance, value):
        if not isinstance(value, int) or value <= 0:
            raise ValueError(f"{self.name} must be a positive integer")
        instance.__dict__[self.name] = value

class ServerCluster:
    nodes = PositiveInteger("nodes")

    def __init__(self, nodes):
        self.nodes = nodes

cluster = ServerCluster(16)
print(f"Cluster allocated with {cluster.nodes} nodes")`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>__get__(self, instance, owner)</code> reading from <code>instance.__dict__</code>.",
                hint: "<code>def __get__(self, instance, owner): ...</code>",
                test: (code) => /def\s+__get__\s*\(\s*self\s*,\s*instance\s*,\s*owner\s*\)\s*:/.test(code)
              },
              {
                id: "t2",
                text: "Implement validation in <code>__set__(self, instance, value)</code> rejecting values &lt;= 0.",
                hint: "<code>if not isinstance(value, int) or value <= 0: raise ValueError(...)</code>",
                test: (code) => /def\s+__set__\s*\(\s*self\s*,\s*instance\s*,\s*value\s*\)\s*:/.test(code) && /raise\s+ValueError/.test(code)
              },
              {
                id: "t3",
                text: "Execute descriptor validation on <code>ServerCluster(16)</code> and print the node count.",
                hint: "<code>print(f\"Cluster allocated with {cluster.nodes} nodes\")</code>",
                test: (code, stdout, logs) => /ServerCluster\s*\(\s*16\s*\)/.test(code) || logs.some(l => String(l).includes("16"))
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     CS 142: JIT COMPILATION, HIDDEN CLASSES & WEB RUNTIMES (JAVASCRIPT)
     ========================================================================== */
  javascript: {
    id: "javascript",
    name: "CS 142: JIT Compilers & V8 Architecture",
    courseCode: "CS 142",
    icon: "🟨",
    color: "#f7df1e",
    credits: 10,
    tagline: "Advanced collegiate curriculum: Ignition Bytecode, TurboFan Deoptimization, Hidden Class Shape Transitions & The Event Loop",
    units: [
      {
        id: "cs142-u1",
        title: "Module 1: The V8 Engine Pipeline & Shape Transitions",
        lessons: [
          {
            id: "cs142-1-1",
            title: "Lecture & Lab: Hidden Classes & Inline Cache Preservation",
            badge: "Lab Practicum 1.1",
            filename: "v8_shapes.js",
            command: "node v8_shapes.js",
            narrative: `
              <p>In the Google V8 engine, JavaScript objects dynamically construct hidden classes called <strong>Shapes</strong> (or Maps). When properties are added in identical order, objects share shape transition paths, enabling fast Monomorphic Inline Caches (MIC):</p>
              <div class="memory-diagram-box">
                V8 HIDDEN CLASS SHAPE TRANSITION TREE
                ======================================================
                [ Empty Shape C0 ]
                       │  + property "x" (offset 0)
                [ Shape C1 ]
                       │  + property "y" (offset 1)
                [ Shape C2 ] <── Shared by all { x, y } instances!
                ======================================================
                RULE: Initializing properties in different orders creates
                      divergent shapes, triggering Polymorphic IC deopts.
              </div>
            `,
            starterCode: `// Laboratory Assignment 1.1: Monomorphic Fast-Path Point Constructor
// 1. Define class 'Vector2D' initializing this.x and this.y in deterministic order


// 2. Implement a hot function 'dotProduct(a, b)' computing (a.x * b.x + a.y * b.y)


// 3. Create two instances v1 and v2 with values (3, 4) and (2, 5)
// Execute dotProduct(v1, v2) and log the result (prints 26)
`,
            solutionCode: `class Vector2D {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

function dotProduct(a, b) {
  return a.x * b.x + a.y * b.y;
}

const v1 = new Vector2D(3, 4);
const v2 = new Vector2D(2, 5);
console.log("Dot Product:", dotProduct(v1, v2));`,
            tasks: [
              {
                id: "t1",
                text: "Construct <code>class Vector2D</code> with deterministic constructor property ordering.",
                hint: "<code>class Vector2D { constructor(x, y) { this.x = x; this.y = y; } }</code>",
                test: (code) => /class\s+Vector2D\s*\{[\s\S]*this\.x\s*=\s*x;[\s\S]*this\.y\s*=\s*y;[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Implement <code>dotProduct(a, b)</code> returning <code>a.x * b.x + a.y * b.y</code>.",
                hint: "<code>function dotProduct(a, b) { return a.x * b.x + a.y * b.y; }</code>",
                test: (code) => /dotProduct[\s\S]*a\.x\s*\*\s*b\.x\s*\+\s*a\.y\s*\*\s*b\.y/.test(code)
              },
              {
                id: "t3",
                text: "Execute <code>dotProduct(v1, v2)</code> on instances (outputs 26).",
                hint: "<code>console.log(dotProduct(v1, v2));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("26") || logs.some(l => String(l).includes("26")))
              }
            ]
          }
        ]
      }
    ]
  }
};
