/**
 * Codecademy Polyglot Curriculum & Interactive Lesson Database
 * Covers terms, syntax patterns, and real-world applications with step-by-step task validation.
 */

const UNIVERSAL_GLOSSARY = [
  { term: "Abstract Syntax Tree (AST)", def: "A tree representation of the abstract syntactic structure of source code, produced by a compiler parser to analyze syntax and generate machine code or bytecode.", usedIn: "TypeScript, Python, Rust, Go, Java, C++" },
  { term: "ACID Guarantees", def: "A set of four properties (Atomicity, Consistency, Isolation, Durability) ensuring database transactions are processed reliably, even during crashes or power losses.", usedIn: "SQL, Relational Databases (PostgreSQL, MySQL, SQLite)" },
  { term: "Aliasing XOR Mutability", def: "Rust's fundamental memory safety invariant: you may have any number of immutable references (&T) OR exactly one mutable reference (&mut T), but never both concurrently.", usedIn: "Rust" },
  { term: "Arrow Functions", def: "Compact function syntax (() => {}) in ES6 JavaScript/TypeScript that does not bind its own 'this', 'arguments', 'super', or 'new.target'.", usedIn: "TypeScript, JavaScript" },
  { term: "Borrow Checker", def: "The compile-time subsystem in Rust that enforces ownership, borrowing, and lifetime rules, guaranteeing memory safety without a garbage collector.", usedIn: "Rust" },
  { term: "Branded / Nominal Typing", def: "A technique in structurally typed languages like TypeScript where unique tags (e.g. { __brand: 'UserId' }) are attached to primitive types to prevent accidental cross-assignment.", usedIn: "TypeScript" },
  { term: "Closure", def: "A function that retains access to its lexical scope (surrounding variables) even when invoked outside that scope.", usedIn: "JavaScript, TypeScript, Python, Rust, Go" },
  { term: "Common Table Expression (CTE)", def: "A temporary, named result set defined within a single SQL statement using the WITH clause to improve readability and support recursive queries.", usedIn: "SQL" },
  { term: "Communicating Sequential Processes (CSP)", def: "A concurrency model where independent processes interact exclusively by passing messages through channels rather than sharing mutable state.", usedIn: "Go (Golang)" },
  { term: "Contravariance", def: "A subtyping relationship where subtyping order is reversed: if Type A is a subtype of Type B, then Func(B) is a subtype of Func(A). Applies to function parameters.", usedIn: "TypeScript, Type Theory" },
  { term: "Covariance", def: "A subtyping relationship that preserves the ordering: if Type A is a subtype of Type B, then Array<A> or Return<A> is compatible with Array<B> or Return<B>.", usedIn: "TypeScript, Java" },
  { term: "Decorators / Annotations", def: "A language syntax (@decorator) allowing meta-programming: wrapping, mutating, or registering classes, methods, or parameters at compile or definition time.", usedIn: "Python, TypeScript, Java" },
  { term: "Dunder (Magic) Methods", def: "Special methods in Python with leading and trailing double underscores (__init__, __str__, __len__, __iter__) that implement built-in language protocols.", usedIn: "Python" },
  { term: "Escape Analysis", def: "A compiler analysis determining whether an object outlives the function stack frame. If not, it can be allocated on the fast stack instead of the heap.", usedIn: "Go, Java JVM, V8" },
  { term: "Garbage Collection (GC)", def: "Automatic runtime memory management that detects and reclaims heap memory occupied by unreachable objects.", usedIn: "JavaScript, Python, Go, Java" },
  { term: "Generics / Templates", def: "Language feature allowing functions, classes, and data structures to operate on types parameterized at call or instantiation time without losing type safety.", usedIn: "TypeScript, Rust, Go, Java, C++" },
  { term: "Goroutine", def: "An ultra-lightweight thread of execution managed by the Go runtime scheduler with dynamic stack starting at just 2 KB.", usedIn: "Go (Golang)" },
  { term: "INNER JOIN", def: "A relational database operation that selects records that have matching values in both tables being joined.", usedIn: "SQL" },
  { term: "Interface", def: "A contract defining the shape of an object (properties and method signatures) without providing implementation details.", usedIn: "TypeScript, Go, Java" },
  { term: "List Comprehension", def: "A concise syntactic construct in Python for creating new lists by transforming or filtering elements from an iterable: [x * 2 for x in items if x > 0].", usedIn: "Python" },
  { term: "Move Semantics", def: "Transferring resource ownership (heap buffers, handles) from one variable to another without deep-copying memory bytes.", usedIn: "Rust, C++" },
  { term: "Option / Maybe Monad", def: "A type representing an optional value: either Some(T) or None. Eliminates null pointer exceptions at compile time.", usedIn: "Rust, TypeScript (fp-ts), Scala" },
  { term: "Pattern Matching", def: "A language mechanism that inspects a value against structural patterns and binds constituent parts (e.g. match in Rust/Python, switch with narrowing in TS).", usedIn: "Rust, Python 3.10+, TypeScript" },
  { term: "Promises & Async/Await", def: "Syntax for non-blocking asynchronous operations, allowing asynchronous code to be authored with synchronous readability.", usedIn: "TypeScript, JavaScript, Python, Rust" },
  { term: "RAII (Resource Acquisition Is Initialization)", def: "A programming idiom where resource allocation is tied to object lifetime: resource acquired in constructor and automatically released in destructor.", usedIn: "Rust, C++" },
  { term: "Structural Typing", def: "Type compatibility determined by the actual properties and methods of an object (duck typing with static proof), not its explicit declaration name.", usedIn: "TypeScript, Go" },
  { term: "Type Narrowing", def: "The process by which the compiler refines an unspecific type (like string | number) to a more specific type using control flow guards (typeof, instanceof, in).", usedIn: "TypeScript" },
  { term: "Zero-Cost Abstractions", def: "High-level abstractions (iterators, closures, generics) that compile down to assembly instructions that are as fast as hand-written low-level code.", usedIn: "Rust, C++" }
];

const CODECADEMY_COURSES = {
  typescript: {
    id: "typescript",
    name: "Learn TypeScript",
    icon: "📘",
    color: "#3178c6",
    tagline: "Master static types, interfaces, generics & structural subtyping",
    units: [
      {
        id: "ts-unit-1",
        title: "Unit 1: Types & Variables",
        lessons: [
          {
            id: "ts-1-1",
            title: "Variables & Primitive Types",
            badge: "Exercise 1 of 5",
            filename: "index.ts",
            command: "ts-node index.ts",
            narrative: `
              <p>Welcome to <strong>Learn TypeScript</strong>! TypeScript is a statically typed superset of JavaScript that compiles directly to clean JavaScript.</p>
              <p>In standard JavaScript, variables can hold any type and can change types at runtime, causing silent bugs. TypeScript fixes this by allowing you to specify explicit <strong>Type Annotations</strong>:</p>
              <pre><code>let studentName: string = "Ada Lovelace";
let studentAge: number = 28;
let isEnrolled: boolean = true;</code></pre>
              <p>When you provide a type annotation like <code>: string</code>, TypeScript will immediately warn you at compile-time if you attempt to assign an incompatible value (like a number or boolean).</p>
            `,
            starterCode: `// 1. Declare a variable named 'studentName' of type string
// and assign it your favorite name.


// 2. Declare a variable named 'completedCourses' of type number
// and assign it the number 4.


// 3. Print both variables to the console using console.log()
`,
            solutionCode: `let studentName: string = "Ada Lovelace";
let completedCourses: number = 4;
console.log(studentName, completedCourses);`,
            tasks: [
              {
                id: "t1",
                text: "Declare a variable named <code>studentName</code> with explicit type <code>string</code> and assign it any string value.",
                hint: "Use the syntax: <code>let studentName: string = \"Ada\";</code> (or const).",
                test: (code) => {
                  return /(?:let|const|var)\s+studentName\s*:\s*string\s*=\s*['"`].+['"`]/.test(code);
                }
              },
              {
                id: "t2",
                text: "Declare a variable named <code>completedCourses</code> with explicit type <code>number</code> and assign it <code>4</code>.",
                hint: "Use: <code>let completedCourses: number = 4;</code>",
                test: (code) => {
                  return /(?:let|const|var)\s+completedCourses\s*:\s*number\s*=\s*\d+/.test(code);
                }
              },
              {
                id: "t3",
                text: "Call <code>console.log()</code> to print <code>studentName</code> and <code>completedCourses</code>.",
                hint: "Add <code>console.log(studentName, completedCourses);</code> at the bottom.",
                test: (code, stdout, logs) => {
                  return /console\.log\s*\(/.test(code) && logs.length > 0;
                }
              }
            ]
          },
          {
            id: "ts-1-2",
            title: "Arrays & Typed Tuples",
            badge: "Exercise 2 of 5",
            filename: "arrays.ts",
            command: "ts-node arrays.ts",
            narrative: `
              <p>In TypeScript, you can declare arrays where every element conforms to a specific type using either <code>type[]</code> or <code>Array&lt;type&gt;</code>:</p>
              <pre><code>const testScores: number[] = [95, 88, 100];
const tags: string[] = ["typescript", "codecademy"];</code></pre>
              <p>TypeScript also introduces <strong>Tuples</strong>: fixed-length arrays where each position has a strictly specified type. Tuples are ideal for pairs, coordinates, and key-value entries:</p>
              <pre><code>let coordinate: [number, number] = [40.7128, -74.0060];
let userRecord: [number, string] = [101, "Alice"];</code></pre>
            `,
            starterCode: `// 1. Declare a typed array 'grades' holding numbers: [92, 85, 98]


// 2. Declare a tuple 'statusPair' holding a number and a string: [200, "OK"]


// 3. Log both to the console
`,
            solutionCode: `const grades: number[] = [92, 85, 98];
const statusPair: [number, string] = [200, "OK"];
console.log(grades, statusPair);`,
            tasks: [
              {
                id: "t1",
                text: "Declare an array <code>grades</code> with type <code>number[]</code> containing at least 3 numbers.",
                hint: "<code>const grades: number[] = [92, 85, 98];</code>",
                test: (code) => {
                  return /(?:let|const|var)\s+grades\s*:\s*(?:number\[\]|Array\s*<\s*number\s*>)\s*=\s*\[[\d\s,]+\]/.test(code);
                }
              },
              {
                id: "t2",
                text: "Declare a tuple <code>statusPair</code> with type <code>[number, string]</code> assigned to <code>[200, \"OK\"]</code>.",
                hint: "<code>const statusPair: [number, string] = [200, \"OK\"];</code>",
                test: (code) => {
                  return /statusPair\s*:\s*\[\s*number\s*,\s*string\s*\]\s*=\s*\[\s*\d+\s*,\s*['"`].+['"`]\s*\]/.test(code);
                }
              },
              {
                id: "t3",
                text: "Log <code>grades</code> and <code>statusPair</code> using <code>console.log()</code>.",
                hint: "<code>console.log(grades, statusPair);</code>",
                test: (code, stdout, logs) => {
                  return /console\.log/.test(code) && logs.length > 0;
                }
              }
            ]
          },
          {
            id: "ts-1-3",
            title: "Functions & Return Annotations",
            badge: "Exercise 3 of 5",
            filename: "functions.ts",
            command: "ts-node functions.ts",
            narrative: `
              <p>In TypeScript, function parameters and return values can be strongly typed. This prevents missing arguments and guarantees callers receive the expected return shape:</p>
              <pre><code>function calculateTotal(price: number, taxRate: number = 0.08): number {
  return price + (price * taxRate);
}</code></pre>
              <p>Optional parameters are denoted with a question mark (<code>?</code>) before the colon, and must appear after required parameters:</p>
              <pre><code>function greet(name: string, title?: string): string {
  return title ? \`Hello, \${title} \${name}\` : \`Hello, \${name}\`;
}</code></pre>
            `,
            starterCode: `// 1. Create a function 'formatUser' that takes:
// - username: string
// - isAdmin: boolean
// and returns a string in format: "[ADMIN] username" or "username"


// 2. Call formatUser("CodecademyStudent", true) and print the result.
`,
            solutionCode: `function formatUser(username: string, isAdmin: boolean): string {
  return isAdmin ? \`[ADMIN] \${username}\` : username;
}
console.log(formatUser("CodecademyStudent", true));`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>formatUser</code> with parameter types <code>username: string</code> and <code>isAdmin: boolean</code>, returning <code>string</code>.",
                hint: "<code>function formatUser(username: string, isAdmin: boolean): string { ... }</code>",
                test: (code) => {
                  return /function\s+formatUser\s*\(\s*username\s*:\s*string\s*,\s*isAdmin\s*:\s*boolean\s*\)\s*:\s*string/.test(code) ||
                         /(?:const|let)\s+formatUser\s*=\s*\(\s*username\s*:\s*string\s*,\s*isAdmin\s*:\s*boolean\s*\)\s*:\s*string/.test(code);
                }
              },
              {
                id: "t2",
                text: "Implement the logic so that if <code>isAdmin</code> is true it prefixes with <code>\"[ADMIN] \"</code>, otherwise returns <code>username</code>.",
                hint: "Use ternary: <code>return isAdmin ? `[ADMIN] ${username}` : username;</code>",
                test: (code) => {
                  return /\[ADMIN\]/.test(code) && /return/.test(code);
                }
              },
              {
                id: "t3",
                text: "Call <code>formatUser(\"CodecademyStudent\", true)</code> and log it to the console.",
                hint: "<code>console.log(formatUser(\"CodecademyStudent\", true));</code>",
                test: (code, stdout, logs) => {
                  return /console\.log/.test(code) && (stdout.includes("[ADMIN] CodecademyStudent") || logs.some(l => String(l).includes("[ADMIN]")));
                }
              }
            ]
          },
          {
            id: "ts-1-4",
            title: "Interfaces & Structural Typing",
            badge: "Exercise 4 of 5",
            filename: "interfaces.ts",
            command: "ts-node interfaces.ts",
            narrative: `
              <p>TypeScript uses <strong>structural typing</strong> (often called "duck typing"). If two objects have the same property names and types, they are mutually compatible, regardless of whether they implement an explicit class.</p>
              <p>We use <strong>interfaces</strong> to define contracts for object shapes:</p>
              <pre><code>interface Course {
  readonly id: string;
  title: string;
  lessonsCount: number;
  isPro?: boolean; // optional property
}</code></pre>
              <p>The <code>readonly</code> modifier prevents reassignment after initialization.</p>
            `,
            starterCode: `// 1. Define an interface named 'Developer' with:
// - name: string
// - role: string
// - yearsExperience: number


// 2. Create an object 'dev' of type Developer


// 3. Log dev.name and dev.role
`,
            solutionCode: `interface Developer {
  name: string;
  role: string;
  yearsExperience: number;
}

const dev: Developer = {
  name: "Grace Hopper",
  role: "Lead Systems Architect",
  yearsExperience: 15
};

console.log(dev.name, "-", dev.role);`,
            tasks: [
              {
                id: "t1",
                text: "Define an <code>interface Developer</code> containing <code>name: string</code>, <code>role: string</code>, and <code>yearsExperience: number</code>.",
                hint: "<code>interface Developer { name: string; role: string; yearsExperience: number; }</code>",
                test: (code) => {
                  return /interface\s+Developer\s*\{[\s\S]*name\s*:\s*string[\s\S]*role\s*:\s*string[\s\S]*yearsExperience\s*:\s*number[\s\S]*\}/.test(code);
                }
              },
              {
                id: "t2",
                text: "Create an object <code>dev</code> explicitly typed as <code>Developer</code> with sample values.",
                hint: "<code>const dev: Developer = { name: \"Grace\", role: \"Architect\", yearsExperience: 10 };</code>",
                test: (code) => {
                  return /(?:let|const|var)\s+dev\s*:\s*Developer\s*=\s*\{/.test(code);
                }
              },
              {
                id: "t3",
                text: "Log <code>dev.name</code> to the console.",
                hint: "<code>console.log(dev.name);</code>",
                test: (code, stdout, logs) => {
                  return /console\.log/.test(code) && /dev\.name/.test(code) && logs.length > 0;
                }
              }
            ]
          },
          {
            id: "ts-1-5",
            title: "Generics & Reusable Components",
            badge: "Exercise 5 of 5",
            filename: "generics.ts",
            command: "ts-node generics.ts",
            narrative: `
              <p>Generics allow you to write reusable functions and data structures that work across multiple types while preserving complete compile-time type safety.</p>
              <p>Instead of using <code>any</code> (which disables all type checks), use a type parameter like <code>&lt;T&gt;</code>:</p>
              <pre><code>function wrapInArray&lt;T&gt;(item: T): T[] {
  return [item];
}

const numArray = wrapInArray(42);       // number[]
const strArray = wrapInArray("hello"); // string[]</code></pre>
            `,
            starterCode: `// 1. Create a generic function 'getFirstElement<T>' that:
// accepts an array 'items: T[]' and returns the first element 'T'


// 2. Call getFirstElement with a numbers array [10, 20, 30]


// 3. Log the result to the console
`,
            solutionCode: `function getFirstElement<T>(items: T[]): T {
  return items[0];
}

const first = getFirstElement([10, 20, 30]);
console.log("First element:", first);`,
            tasks: [
              {
                id: "t1",
                text: "Write a generic function <code>getFirstElement&lt;T&gt;(items: T[]): T</code>.",
                hint: "<code>function getFirstElement&lt;T&gt;(items: T[]): T { return items[0]; }</code>",
                test: (code) => {
                  return /function\s+getFirstElement\s*<\s*T\s*>\s*\(\s*items\s*:\s*T\[\]\s*\)\s*:\s*T/.test(code) ||
                         /(?:const|let)\s+getFirstElement\s*=\s*<\s*T\s*>\s*\(\s*items\s*:\s*T\[\]\s*\)\s*:\s*T/.test(code);
                }
              },
              {
                id: "t2",
                text: "Inside the function, return <code>items[0]</code>.",
                hint: "<code>return items[0];</code>",
                test: (code) => {
                  return /return\s+items\s*\[\s*0\s*\]/.test(code);
                }
              },
              {
                id: "t3",
                text: "Call <code>getFirstElement</code> with an array and log the returned element to the console.",
                hint: "<code>console.log(getFirstElement([10, 20, 30]));</code>",
                test: (code, stdout, logs) => {
                  return /console\.log/.test(code) && /getFirstElement/.test(code) && (stdout.includes("10") || logs.some(l => String(l).includes("10")));
                }
              }
            ]
          }
        ]
      }
    ]
  },

  python: {
    id: "python",
    name: "Learn Python 3",
    icon: "🐍",
    color: "#3776ab",
    tagline: "Readable, dynamic, and powerful language for scripting, AI & web apps",
    units: [
      {
        id: "py-unit-1",
        title: "Unit 1: Python Fundamentals",
        lessons: [
          {
            id: "py-1-1",
            title: "Variables & Output",
            badge: "Exercise 1 of 4",
            filename: "script.py",
            command: "python3 script.py",
            narrative: `
              <p>Welcome to <strong>Learn Python 3</strong>! Python is renowned for its clean, readable syntax and versatile ecosystem.</p>
              <p>In Python, you do not need <code>var</code> or <code>let</code> to create variables. Simply assign a value to a name:</p>
              <pre><code>language = "Python"
version = 3.12
is_fun = True</code></pre>
              <p>Output is written using the built-in <code>print()</code> function:</p>
              <pre><code>print("Learning", language)</code></pre>
            `,
            starterCode: `# 1. Create a variable 'track_name' and set it to "Codecademy Python"


# 2. Create a variable 'lessons_completed' and set it to 1


# 3. Use print() to display both variables
`,
            solutionCode: `track_name = "Codecademy Python"
lessons_completed = 1
print(f"Track: {track_name}, Completed: {lessons_completed}")`,
            tasks: [
              {
                id: "t1",
                text: "Define variable <code>track_name</code> set to <code>\"Codecademy Python\"</code>.",
                hint: "<code>track_name = \"Codecademy Python\"</code>",
                test: (code) => {
                  return /track_name\s*=\s*['"]Codecademy Python['"]/.test(code);
                }
              },
              {
                id: "t2",
                text: "Define variable <code>lessons_completed</code> set to <code>1</code>.",
                hint: "<code>lessons_completed = 1</code>",
                test: (code) => {
                  return /lessons_completed\s*=\s*\d+/.test(code);
                }
              },
              {
                id: "t3",
                text: "Use <code>print()</code> to output <code>track_name</code>.",
                hint: "<code>print(track_name, lessons_completed)</code>",
                test: (code, stdout, logs) => {
                  return /print\s*\(/.test(code) && (stdout.includes("Codecademy Python") || logs.some(l => String(l).includes("Codecademy Python")));
                }
              }
            ]
          },
          {
            id: "py-1-2",
            title: "Lists & Slicing",
            badge: "Exercise 2 of 4",
            filename: "lists.py",
            command: "python3 lists.py",
            narrative: `
              <p>Python lists are ordered, mutable sequences defined with square brackets <code>[]</code>:</p>
              <pre><code>technologies = ["FastAPI", "Pandas", "PyTorch", "Django"]</code></pre>
              <p>Python supports powerful <strong>slicing</strong> syntax <code>list[start:stop:step]</code>:</p>
              <pre><code>top_two = technologies[0:2] # ['FastAPI', 'Pandas']
last_item = technologies[-1] # 'Django'</code></pre>
            `,
            starterCode: `# 1. Create a list 'frameworks' containing "Django", "Flask", "FastAPI"


# 2. Append "Pyramid" to the frameworks list using .append()


# 3. Print the first two frameworks using slicing: frameworks[0:2]
`,
            solutionCode: `frameworks = ["Django", "Flask", "FastAPI"]
frameworks.append("Pyramid")
print(frameworks[0:2])`,
            tasks: [
              {
                id: "t1",
                text: "Create a list <code>frameworks</code> with <code>[\"Django\", \"Flask\", \"FastAPI\"]</code>.",
                hint: "<code>frameworks = [\"Django\", \"Flask\", \"FastAPI\"]</code>",
                test: (code) => {
                  return /frameworks\s*=\s*\[[\s\S]*Django[\s\S]*Flask[\s\S]*FastAPI[\s\S]*\]/.test(code);
                }
              },
              {
                id: "t2",
                text: "Append <code>\"Pyramid\"</code> using <code>frameworks.append(\"Pyramid\")</code>.",
                hint: "<code>frameworks.append(\"Pyramid\")</code>",
                test: (code) => {
                  return /frameworks\.append\s*\(\s*['"]Pyramid['"]\s*\)/.test(code);
                }
              },
              {
                id: "t3",
                text: "Print the first 2 frameworks using a slice <code>print(frameworks[0:2])</code>.",
                hint: "<code>print(frameworks[0:2])</code>",
                test: (code, stdout, logs) => {
                  return /print\s*\(\s*frameworks\s*\[\s*0?\s*:\s*2\s*\]\s*\)/.test(code) && (stdout.includes("Django") || logs.some(l => String(l).includes("Django")));
                }
              }
            ]
          },
          {
            id: "py-1-3",
            title: "Dictionaries & Key-Value Lookups",
            badge: "Exercise 3 of 4",
            filename: "dicts.py",
            command: "python3 dicts.py",
            narrative: `
              <p>Dictionaries store associations between unique keys and values using hash tables for instantaneous O(1) lookups:</p>
              <pre><code>profile = {
    "name": "Guido van Rossum",
    "role": "BDFL",
    "year": 1991
}</code></pre>
              <p>You can read values using bracket notation <code>profile["name"]</code> or the safer <code>profile.get("key", default)</code> method.</p>
            `,
            starterCode: `# 1. Create a dictionary 'user' with keys "username", "role", and "is_active"


# 2. Add a new key "badge" with value "Codecademy Pro"


# 3. Print the user dictionary
`,
            solutionCode: `user = {
    "username": "coder_99",
    "role": "engineer",
    "is_active": True
}
user["badge"] = "Codecademy Pro"
print(user)`,
            tasks: [
              {
                id: "t1",
                text: "Create dictionary <code>user</code> with keys <code>\"username\"</code>, <code>\"role\"</code>, and <code>\"is_active\"</code>.",
                hint: "<code>user = {\"username\": \"alice\", \"role\": \"dev\", \"is_active\": True}</code>",
                test: (code) => {
                  return /user\s*=\s*\{[\s\S]*['"]username['"][\s\S]*['"]role['"][\s\S]*['"]is_active['"][\s\S]*\}/.test(code);
                }
              },
              {
                id: "t2",
                text: "Add key <code>user[\"badge\"] = \"Codecademy Pro\"</code>.",
                hint: "<code>user[\"badge\"] = \"Codecademy Pro\"</code>",
                test: (code) => {
                  return /user\s*\[\s*['"]badge['"]\s*\]\s*=\s*['"]Codecademy Pro['"]/.test(code);
                }
              },
              {
                id: "t3",
                text: "Print the <code>user</code> dictionary.",
                hint: "<code>print(user)</code>",
                test: (code, stdout, logs) => {
                  return /print\s*\(\s*user\s*\)/.test(code) && (stdout.includes("Codecademy Pro") || logs.some(l => String(l).includes("Codecademy Pro")));
                }
              }
            ]
          },
          {
            id: "py-1-4",
            title: "List Comprehensions & Functions",
            badge: "Exercise 4 of 4",
            filename: "comprehensions.py",
            command: "python3 comprehensions.py",
            narrative: `
              <p>Python's <strong>List Comprehensions</strong> are the idiomatic way to transform and filter lists in a single readable line:</p>
              <pre><code>numbers = [1, 2, 3, 4, 5, 6]
evens_squared = [n ** 2 for n in numbers if n % 2 == 0]
# Result: [4, 16, 36]</code></pre>
            `,
            starterCode: `# 1. Given the list 'prices', write a list comprehension 'discounted'
# that applies a 10% discount (p * 0.9) to every price greater than 50.
prices = [25.0, 80.0, 120.0, 45.0, 200.0]


# 2. Print the discounted list
`,
            solutionCode: `prices = [25.0, 80.0, 120.0, 45.0, 200.0]
discounted = [p * 0.9 for p in prices if p > 50]
print(discounted)`,
            tasks: [
              {
                id: "t1",
                text: "Write list comprehension <code>discounted = [p * 0.9 for p in prices if p > 50]</code>.",
                hint: "<code>discounted = [p * 0.9 for p in prices if p > 50]</code>",
                test: (code) => {
                  return /discounted\s*=\s*\[.*for\s+\w+\s+in\s+prices.*if.*\]/.test(code);
                }
              },
              {
                id: "t2",
                text: "Print <code>discounted</code> using <code>print(discounted)</code>.",
                hint: "<code>print(discounted)</code>",
                test: (code, stdout, logs) => {
                  return /print\s*\(\s*discounted\s*\)/.test(code) && (stdout.includes("72") || logs.some(l => String(l).includes("72")));
                }
              }
            ]
          }
        ]
      }
    ]
  },

  javascript: {
    id: "javascript",
    name: "Learn JavaScript",
    icon: "🟨",
    color: "#f7df1e",
    tagline: "The language of the modern web, from front-end to Node.js servers",
    units: [
      {
        id: "js-unit-1",
        title: "Unit 1: Modern JavaScript (ES6+)",
        lessons: [
          {
            id: "js-1-1",
            title: "let, const & Arrow Functions",
            badge: "Exercise 1 of 4",
            filename: "main.js",
            command: "node main.js",
            narrative: `
              <p>Modern JavaScript uses <code>const</code> for values that shouldn't be reassigned, and <code>let</code> for mutable block-scoped variables.</p>
              <p>Arrow functions offer a concise syntax:</p>
              <pre><code>const multiply = (a, b) => a * b;</code></pre>
            `,
            starterCode: `// 1. Declare a const 'appName' set to "Codecademy Web"


// 2. Create an arrow function 'square' that takes 'n' and returns n * n


// 3. Call square(8) and log the result
`,
            solutionCode: `const appName = "Codecademy Web";
const square = (n) => n * n;
console.log(square(8));`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>const appName = \"Codecademy Web\";</code>",
                hint: "<code>const appName = \"Codecademy Web\";</code>",
                test: (code) => {
                  return /const\s+appName\s*=\s*['"]Codecademy Web['"]/.test(code);
                }
              },
              {
                id: "t2",
                text: "Create arrow function <code>square = (n) => n * n</code>.",
                hint: "<code>const square = (n) => n * n;</code>",
                test: (code) => {
                  return /(?:const|let)\s+square\s*=\s*\(?\s*n\s*\)?\s*=>\s*n\s*\*\s*n/.test(code);
                }
              },
              {
                id: "t3",
                text: "Print <code>square(8)</code> to the console (should output 64).",
                hint: "<code>console.log(square(8));</code>",
                test: (code, stdout, logs) => {
                  return /console\.log/.test(code) && (stdout.includes("64") || logs.some(l => String(l).includes("64")));
                }
              }
            ]
          },
          {
            id: "js-1-2",
            title: "Array Methods: map, filter & reduce",
            badge: "Exercise 2 of 4",
            filename: "arrays.js",
            command: "node arrays.js",
            narrative: `
              <p>Functional array methods avoid imperative <code>for</code> loops and make transformations predictable:</p>
              <pre><code>const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(n => n % 2 === 0);
const doubled = numbers.map(n => n * 2);</code></pre>
            `,
            starterCode: `const scores = [65, 88, 92, 45, 78, 99];

// 1. Use .filter() to find all passing scores (>= 70) and save to 'passing'


// 2. Use .map() to format each passing score into a string: "Grade: X" and save to 'formatted'


// 3. Log 'formatted'
`,
            solutionCode: `const scores = [65, 88, 92, 45, 78, 99];
const passing = scores.filter(s => s >= 70);
const formatted = passing.map(s => \`Grade: \${s}\`);
console.log(formatted);`,
            tasks: [
              {
                id: "t1",
                text: "Use <code>scores.filter(s => s >= 70)</code> and assign to <code>passing</code>.",
                hint: "<code>const passing = scores.filter(s => s >= 70);</code>",
                test: (code) => {
                  return /(?:let|const)\s+passing\s*=\s*scores\.filter\s*\(/.test(code);
                }
              },
              {
                id: "t2",
                text: "Use <code>passing.map(...)</code> to produce strings and assign to <code>formatted</code>.",
                hint: "<code>const formatted = passing.map(s => `Grade: ${s}`);</code>",
                test: (code) => {
                  return /(?:let|const)\s+formatted\s*=\s*passing\.map\s*\(/.test(code);
                }
              },
              {
                id: "t3",
                text: "Log <code>formatted</code> to the console.",
                hint: "<code>console.log(formatted);</code>",
                test: (code, stdout, logs) => {
                  return /console\.log\s*\(\s*formatted\s*\)/.test(code) && logs.length > 0;
                }
              }
            ]
          },
          {
            id: "js-1-3",
            title: "Destructuring & Spread Operator",
            badge: "Exercise 3 of 4",
            filename: "objects.js",
            command: "node objects.js",
            narrative: `
              <p>Destructuring allows you to unpack values from arrays or properties from objects into distinct variables in one step:</p>
              <pre><code>const user = { name: "Sarah", role: "Dev", city: "London" };
const { name, role } = user;
const fullUser = { ...user, active: true };</code></pre>
            `,
            starterCode: `const course = {
  title: "Learn JavaScript",
  lessons: 24,
  difficulty: "Beginner"
};

// 1. Destructure 'title' and 'lessons' from 'course'


// 2. Create 'updatedCourse' using spread operator (...) to add 'isCertified: true'


// 3. Log updatedCourse
`,
            solutionCode: `const course = {
  title: "Learn JavaScript",
  lessons: 24,
  difficulty: "Beginner"
};

const { title, lessons } = course;
const updatedCourse = { ...course, isCertified: true };
console.log(updatedCourse);`,
            tasks: [
              {
                id: "t1",
                text: "Destructure <code>title</code> and <code>lessons</code> from <code>course</code>.",
                hint: "<code>const { title, lessons } = course;</code>",
                test: (code) => {
                  return /(?:const|let)\s*\{\s*(?:title\s*,\s*lessons|lessons\s*,\s*title)\s*\}\s*=\s*course/.test(code);
                }
              },
              {
                id: "t2",
                text: "Create <code>updatedCourse</code> using object spread <code>{ ...course, isCertified: true }</code>.",
                hint: "<code>const updatedCourse = { ...course, isCertified: true };</code>",
                test: (code) => {
                  return /updatedCourse\s*=\s*\{\s*\.\.\.course\s*,\s*isCertified\s*:\s*true\s*\}/.test(code);
                }
              },
              {
                id: "t3",
                text: "Log <code>updatedCourse</code> to the console.",
                hint: "<code>console.log(updatedCourse);</code>",
                test: (code, stdout, logs) => {
                  return /console\.log\s*\(\s*updatedCourse\s*\)/.test(code) && logs.length > 0;
                }
              }
            ]
          },
          {
            id: "js-1-4",
            title: "Promises & Async / Await",
            badge: "Exercise 4 of 4",
            filename: "async.js",
            command: "node async.js",
            narrative: `
              <p><code>async/await</code> makes asynchronous code appear and behave like synchronous code without blocking execution:</p>
              <pre><code>async function fetchUserData() {
  const response = await fetch("/api/user");
  const data = await response.json();
  return data;
}</code></pre>
            `,
            starterCode: `// 1. Create an async function 'fetchLesson(id)' that:
// returns an object: { id: id, title: "Interactive Coding", loaded: true }


// 2. Create an async function 'main()' that awaits fetchLesson(42) and logs the result


// 3. Call main()
`,
            solutionCode: `async function fetchLesson(id) {
  return { id, title: "Interactive Coding", loaded: true };
}

async function main() {
  const result = await fetchLesson(42);
  console.log(result);
}

main();`,
            tasks: [
              {
                id: "t1",
                text: "Define an <code>async function fetchLesson(id)</code>.",
                hint: "<code>async function fetchLesson(id) { return { id, title: \"Interactive Coding\", loaded: true }; }</code>",
                test: (code) => {
                  return /async\s+function\s+fetchLesson\s*\(\s*id\s*\)/.test(code);
                }
              },
              {
                id: "t2",
                text: "Define <code>async function main()</code> that uses <code>await fetchLesson(...)</code>.",
                hint: "<code>async function main() { const data = await fetchLesson(42); console.log(data); }</code>",
                test: (code) => {
                  return /async\s+function\s+main\s*\(\s*\)[\s\S]*await\s+fetchLesson/.test(code);
                }
              },
              {
                id: "t3",
                text: "Call <code>main()</code> and print the fetched lesson.",
                hint: "<code>main();</code>",
                test: (code, stdout, logs) => {
                  return /main\s*\(\s*\)/.test(code) && (stdout.includes("Interactive Coding") || logs.some(l => String(l).includes("Interactive Coding")));
                }
              }
            ]
          }
        ]
      }
    ]
  },

  sql: {
    id: "sql",
    name: "Learn SQL",
    icon: "🗄️",
    color: "#e38c00",
    tagline: "Relational database querying, filtering, aggregation and table joins",
    units: [
      {
        id: "sql-unit-1",
        title: "Unit 1: SQL Queries & Aggregations",
        lessons: [
          {
            id: "sql-1-1",
            title: "SELECT & WHERE Clauses",
            badge: "Exercise 1 of 4",
            filename: "query.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>SQL (Structured Query Language) is the universal standard for managing and querying relational databases.</p>
              <p>The fundamental statement is <code>SELECT</code>, which extracts columns from a table:</p>
              <pre><code>SELECT name, email FROM students WHERE active = 1;</code></pre>
            `,
            starterCode: `-- Target table: students (id, name, major, gpa, year)
-- 1. Select the 'name' and 'gpa' columns from the 'students' table
-- where gpa is greater than or equal to 3.5.

`,
            solutionCode: `SELECT name, gpa FROM students WHERE gpa >= 3.5;`,
            tasks: [
              {
                id: "t1",
                text: "Select columns <code>name, gpa</code> from the <code>students</code> table.",
                hint: "<code>SELECT name, gpa FROM students ...</code>",
                test: (code) => {
                  return /SELECT\s+(?:name\s*,\s*gpa|gpa\s*,\s*name)\s+FROM\s+students/i.test(code);
                }
              },
              {
                id: "t2",
                text: "Filter rows using <code>WHERE gpa &gt;= 3.5;</code>.",
                hint: "Add <code>WHERE gpa >= 3.5;</code>",
                test: (code) => {
                  return /WHERE\s+gpa\s*>=\s*3\.5/i.test(code);
                }
              }
            ]
          },
          {
            id: "sql-1-2",
            title: "ORDER BY & LIMIT",
            badge: "Exercise 2 of 4",
            filename: "ranking.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>Use <code>ORDER BY</code> to sort result rows in ascending (<code>ASC</code>) or descending (<code>DESC</code>) order.</p>
              <p>Use <code>LIMIT</code> to cap the maximum number of rows returned, such as fetching the Top 3 entries:</p>
              <pre><code>SELECT * FROM leaderboard ORDER BY score DESC LIMIT 5;</code></pre>
            `,
            starterCode: `-- 1. Query the 'students' table
-- Select 'name' and 'gpa'
-- Order by 'gpa' in descending order (highest first)
-- Limit the result to the top 3 students

`,
            solutionCode: `SELECT name, gpa FROM students ORDER BY gpa DESC LIMIT 3;`,
            tasks: [
              {
                id: "t1",
                text: "Select <code>name, gpa FROM students</code>.",
                hint: "<code>SELECT name, gpa FROM students</code>",
                test: (code) => {
                  return /SELECT\s+name\s*,\s*gpa\s+FROM\s+students/i.test(code);
                }
              },
              {
                id: "t2",
                text: "Add <code>ORDER BY gpa DESC</code> to sort descending.",
                hint: "<code>ORDER BY gpa DESC</code>",
                test: (code) => {
                  return /ORDER\s+BY\s+gpa\s+DESC/i.test(code);
                }
              },
              {
                id: "t3",
                text: "Add <code>LIMIT 3;</code>.",
                hint: "<code>LIMIT 3;</code>",
                test: (code) => {
                  return /LIMIT\s+3/i.test(code);
                }
              }
            ]
          },
          {
            id: "sql-1-3",
            title: "GROUP BY & Aggregate Functions",
            badge: "Exercise 3 of 4",
            filename: "aggregates.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>SQL aggregate functions perform a calculation across multiple rows and return a single value:</p>
              <ul>
                <li><code>COUNT()</code>: Number of rows</li>
                <li><code>AVG()</code>: Average value</li>
                <li><code>SUM()</code>: Total sum</li>
              </ul>
              <p>Use <code>GROUP BY</code> to group rows by a shared column:</p>
              <pre><code>SELECT department, COUNT(*), AVG(salary) FROM employees GROUP BY department;</code></pre>
            `,
            starterCode: `-- 1. Select 'major', the count of students as 'student_count',
-- and the average GPA as 'avg_gpa'
-- grouped by 'major'

`,
            solutionCode: `SELECT major, COUNT(*) AS student_count, AVG(gpa) AS avg_gpa FROM students GROUP BY major;`,
            tasks: [
              {
                id: "t1",
                text: "Select <code>major</code>, <code>COUNT(*)</code>, and <code>AVG(gpa)</code> from <code>students</code>.",
                hint: "<code>SELECT major, COUNT(*), AVG(gpa) FROM students ...</code>",
                test: (code) => {
                  return /SELECT\s+major\s*,[\s\S]*COUNT\s*\([\s\S]*\)[\s\S]*AVG\s*\(\s*gpa\s*\)\s+FROM\s+students/i.test(code);
                }
              },
              {
                id: "t2",
                text: "Group the results with <code>GROUP BY major;</code>.",
                hint: "<code>GROUP BY major;</code>",
                test: (code) => {
                  return /GROUP\s+BY\s+major/i.test(code);
                }
              }
            ]
          },
          {
            id: "sql-1-4",
            title: "INNER JOIN & Relationships",
            badge: "Exercise 4 of 4",
            filename: "joins.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>An <code>INNER JOIN</code> combines records from two tables whenever there is matching data across a foreign key:</p>
              <pre><code>SELECT orders.id, customers.name
FROM orders
INNER JOIN customers ON orders.customer_id = customers.id;</code></pre>
            `,
            starterCode: `-- Tables:
-- students (id, name, major)
-- enrollments (student_id, course_name, grade)
-- 1. Select students.name, enrollments.course_name, enrollments.grade
-- Joined on students.id = enrollments.student_id

`,
            solutionCode: `SELECT students.name, enrollments.course_name, enrollments.grade
FROM students
INNER JOIN enrollments ON students.id = enrollments.student_id;`,
            tasks: [
              {
                id: "t1",
                text: "Select <code>students.name, enrollments.course_name, enrollments.grade</code>.",
                hint: "<code>SELECT students.name, enrollments.course_name, enrollments.grade FROM students ...</code>",
                test: (code) => {
                  return /SELECT\s+students\.name[\s\S]*enrollments\.course_name[\s\S]*enrollments\.grade\s+FROM\s+students/i.test(code);
                }
              },
              {
                id: "t2",
                text: "Perform an <code>INNER JOIN enrollments ON students.id = enrollments.student_id;</code>.",
                hint: "<code>INNER JOIN enrollments ON students.id = enrollments.student_id;</code>",
                test: (code) => {
                  return /INNER\s+JOIN\s+enrollments\s+ON\s+students\.id\s*=\s*enrollments\.student_id/i.test(code);
                }
              }
            ]
          }
        ]
      }
    ]
  },

  rust: {
    id: "rust",
    name: "Learn Rust",
    icon: "🦀",
    color: "#dea584",
    tagline: "Blazing fast systems language with zero-cost memory safety",
    units: [
      {
        id: "rust-unit-1",
        title: "Unit 1: Rust Ownership & Syntax",
        lessons: [
          {
            id: "rust-1-1",
            title: "Variables & Mutability",
            badge: "Exercise 1 of 3",
            filename: "main.rs",
            command: "cargo run",
            narrative: `
              <p>Welcome to <strong>Learn Rust</strong>! By default in Rust, variables are strictly <strong>immutable</strong>. Once bound, you cannot change their value unless you declare them with <code>let mut</code>:</p>
              <pre><code>let x = 5;       // Immutable
let mut y = 10;  // Mutable
y = 15;          // OK</code></pre>
              <p>Printing is performed using the <code>println!()</code> macro:</p>
              <pre><code>println!("Value is: {}", y);</code></pre>
            `,
            starterCode: `fn main() {
    // 1. Declare a mutable variable 'counter' initialized to 0


    // 2. Add 5 to counter: counter += 5;


    // 3. Print the counter using println!("Counter: {}", counter);

}
`,
            solutionCode: `fn main() {
    let mut counter = 0;
    counter += 5;
    println!("Counter: {}", counter);
}`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>let mut counter = 0;</code> inside <code>main()</code>.",
                hint: "<code>let mut counter = 0;</code>",
                test: (code) => {
                  return /let\s+mut\s+counter\s*=\s*0\s*;/.test(code);
                }
              },
              {
                id: "t2",
                text: "Increment counter by 5: <code>counter += 5;</code>.",
                hint: "<code>counter += 5;</code>",
                test: (code) => {
                  return /counter\s*\+=\s*5\s*;/.test(code);
                }
              },
              {
                id: "t3",
                text: "Use <code>println!(\"Counter: {}\", counter);</code> to output the value.",
                hint: "<code>println!(\"Counter: {}\", counter);</code>",
                test: (code, stdout, logs) => {
                  return /println!\s*\(\s*['"]Counter:\s*\{\}['"]\s*,\s*counter\s*\)/.test(code) || (stdout.includes("Counter: 5") || logs.some(l => String(l).includes("5")));
                }
              }
            ]
          },
          {
            id: "rust-1-2",
            title: "Structs & Impl Methods",
            badge: "Exercise 2 of 3",
            filename: "structs.rs",
            command: "cargo run",
            narrative: `
              <p>In Rust, custom data structures are declared with <code>struct</code>. Methods associated with a struct are placed inside an <code>impl</code> block:</p>
              <pre><code>struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}</code></pre>
            `,
            starterCode: `struct User {
    username: String,
    active: bool,
}

impl User {
    // 1. Write method 'is_active(&self) -> bool' returning self.active

}

fn main() {
    let user = User {
        username: String::from("Rustacean"),
        active: true,
    };
    println!("Active: {}", user.is_active());
}
`,
            solutionCode: `struct User {
    username: String,
    active: bool,
}

impl User {
    fn is_active(&self) -> bool {
        self.active
    }
}

fn main() {
    let user = User {
        username: String::from("Rustacean"),
        active: true,
    };
    println!("Active: {}", user.is_active());
}`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>fn is_active(&self) -&gt; bool</code> inside <code>impl User</code>.",
                hint: "<code>fn is_active(&self) -> bool { self.active }</code>",
                test: (code) => {
                  return /fn\s+is_active\s*\(\s*&self\s*\)\s*->\s*bool\s*\{[\s\S]*self\.active[\s\S]*\}/.test(code);
                }
              },
              {
                id: "t2",
                text: "Run the program so that <code>Active: true</code> is printed.",
                hint: "Call <code>user.is_active()</code> in <code>main()</code>.",
                test: (code, stdout, logs) => {
                  return /user\.is_active\(\)/.test(code) && (stdout.includes("true") || logs.some(l => String(l).includes("true")));
                }
              }
            ]
          },
          {
            id: "rust-1-3",
            title: "Pattern Matching with Match",
            badge: "Exercise 3 of 3",
            filename: "match.rs",
            command: "cargo run",
            narrative: `
              <p>Rust's <code>match</code> control flow construct is exhaustive: the compiler guarantees you handle every possible branch.</p>
              <pre><code>let score = 90;
let feedback = match score {
    100 => "Perfect",
    90..=99 => "Outstanding",
    _ => "Keep practicing",
};</code></pre>
            `,
            starterCode: `fn describe_status(code: u16) -> &'static str {
    // 1. Use match on 'code':
    // 200 => "OK"
    // 404 => "Not Found"
    // 500 => "Internal Error"
    // _   => "Unknown Status"

}

fn main() {
    println!("{}", describe_status(200));
}
`,
            solutionCode: `fn describe_status(code: u16) -> &'static str {
    match code {
        200 => "OK",
        404 => "Not Found",
        500 => "Internal Error",
        _ => "Unknown Status",
    }
}

fn main() {
    println!("{}", describe_status(200));
}`,
            tasks: [
              {
                id: "t1",
                text: "Implement the <code>match code { ... }</code> with branches for 200, 404, 500, and <code>_</code>.",
                hint: "<code>match code { 200 => \"OK\", 404 => \"Not Found\", 500 => \"Internal Error\", _ => \"Unknown Status\" }</code>",
                test: (code) => {
                  return /match\s+code\s*\{[\s\S]*200\s*=>[\s\S]*404\s*=>[\s\S]*500\s*=>[\s\S]*_\s*=>[\s\S]*\}/.test(code);
                }
              },
              {
                id: "t2",
                text: "Print the status for code 200 in <code>main()</code> (prints \"OK\").",
                hint: "<code>println!(\"{}\", describe_status(200));</code>",
                test: (code, stdout, logs) => {
                  return /describe_status\s*\(\s*200\s*\)/.test(code) && (stdout.includes("OK") || logs.some(l => String(l).includes("OK")));
                }
              }
            ]
          }
        ]
      }
    ]
  },

  go: {
    id: "go",
    name: "Learn Go",
    icon: "🦫",
    color: "#00add8",
    tagline: "Simple, efficient, concurrent language developed by Google engineers",
    units: [
      {
        id: "go-unit-1",
        title: "Unit 1: Go Foundations",
        lessons: [
          {
            id: "go-1-1",
            title: "Packages, Variables & Short Declaration",
            badge: "Exercise 1 of 3",
            filename: "main.go",
            command: "go run main.go",
            narrative: `
              <p>Welcome to <strong>Learn Go</strong>! Every Go program starts in <code>package main</code> with a <code>func main()</code> entry point.</p>
              <p>Inside functions, Go provides the short variable declaration operator <code>:=</code>, which automatically infers the variable's static type:</p>
              <pre><code>name := "Gopher"       // string
version := 1.22        // float64
isServer := true       // bool</code></pre>
              <p>Printing formatted text is handled by the standard library <code>fmt</code> package:</p>
              <pre><code>fmt.Println("Hello,", name)</code></pre>
            `,
            starterCode: `package main

import "fmt"

func main() {
    // 1. Declare 'course' using ':=' with value "Codecademy Go"


    // 2. Declare 'stars' using ':=' with value 5


    // 3. Print both using fmt.Println(course, stars)

}
`,
            solutionCode: `package main

import "fmt"

func main() {
    course := "Codecademy Go"
    stars := 5
    fmt.Println(course, stars)
}`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>course := \"Codecademy Go\"</code>.",
                hint: "<code>course := \"Codecademy Go\"</code>",
                test: (code) => {
                  return /course\s*:=\s*['"]Codecademy Go['"]/.test(code);
                }
              },
              {
                id: "t2",
                text: "Declare <code>stars := 5</code>.",
                hint: "<code>stars := 5</code>",
                test: (code) => {
                  return /stars\s*:=\s*\d+/.test(code);
                }
              },
              {
                id: "t3",
                text: "Use <code>fmt.Println(course, stars)</code> to print both.",
                hint: "<code>fmt.Println(course, stars)</code>",
                test: (code, stdout, logs) => {
                  return /fmt\.Println\s*\(\s*course\s*,\s*stars\s*\)/.test(code) || (stdout.includes("Codecademy Go") || logs.some(l => String(l).includes("Codecademy Go")));
                }
              }
            ]
          },
          {
            id: "go-1-2",
            title: "Slices & Range Iteration",
            badge: "Exercise 2 of 3",
            filename: "slices.go",
            command: "go run slices.go",
            narrative: `
              <p>In Go, <strong>slices</strong> are dynamically-sized, flexible views into underlying arrays. You declare a slice with <code>[]Type</code>:</p>
              <pre><code>ports := []int{80, 443, 8080}
ports = append(ports, 9000)</code></pre>
              <p>Iterate over slices using the <code>for ... range</code> loop:</p>
              <pre><code>for index, value := range ports {
    fmt.Printf("Index %d: %d\\n", index, value)
}</code></pre>
            `,
            starterCode: `package main

import "fmt"

func main() {
    // 1. Create a slice 'scores' with values: []int{90, 85, 95}


    // 2. Append 100 to 'scores' using append()


    // 3. Print the length using fmt.Println(len(scores))

}
`,
            solutionCode: `package main

import "fmt"

func main() {
    scores := []int{90, 85, 95}
    scores = append(scores, 100)
    fmt.Println(len(scores))
}`,
            tasks: [
              {
                id: "t1",
                text: "Create slice <code>scores := []int{90, 85, 95}</code>.",
                hint: "<code>scores := []int{90, 85, 95}</code>",
                test: (code) => {
                  return /scores\s*:=\s*\[\]int\s*\{[\d\s,]+\}/.test(code);
                }
              },
              {
                id: "t2",
                text: "Append 100: <code>scores = append(scores, 100)</code>.",
                hint: "<code>scores = append(scores, 100)</code>",
                test: (code) => {
                  return /scores\s*=\s*append\s*\(\s*scores\s*,\s*100\s*\)/.test(code);
                }
              },
              {
                id: "t3",
                text: "Print <code>len(scores)</code> using <code>fmt.Println(len(scores))</code>.",
                hint: "<code>fmt.Println(len(scores))</code>",
                test: (code, stdout, logs) => {
                  return /fmt\.Println\s*\(\s*len\s*\(\s*scores\s*\)\s*\)/.test(code) || (stdout.includes("4") || logs.some(l => String(l).includes("4")));
                }
              }
            ]
          },
          {
            id: "go-1-3",
            title: "Goroutines & Channels",
            badge: "Exercise 3 of 3",
            filename: "concurrency.go",
            command: "go run concurrency.go",
            narrative: `
              <p>Go features built-in lightweight concurrency. A <strong>goroutine</strong> is started with the keyword <code>go</code>:</p>
              <pre><code>go doWork()</code></pre>
              <p>Goroutines synchronize and share data safely using typed <strong>channels</strong>:</p>
              <pre><code>ch := make(chan string)
go func() { ch <- "Done!" }()
msg := <-ch // blocks until received</code></pre>
            `,
            starterCode: `package main

import "fmt"

func main() {
    // 1. Create a string channel 'messages := make(chan string)'


    // 2. Launch a goroutine that sends "Ping!" into the channel: messages <- "Ping!"
    go func() {
        
    }()

    // 3. Receive the message into 'msg' and print it

}
`,
            solutionCode: `package main

import "fmt"

func main() {
    messages := make(chan string)
    go func() {
        messages <- "Ping!"
    }()
    msg := <-messages
    fmt.Println(msg)
}`,
            tasks: [
              {
                id: "t1",
                text: "Create channel <code>messages := make(chan string)</code>.",
                hint: "<code>messages := make(chan string)</code>",
                test: (code) => {
                  return /messages\s*:=\s*make\s*\(\s*chan\s+string\s*\)/.test(code);
                }
              },
              {
                id: "t2",
                text: "Inside the goroutine, send <code>messages &lt;- \"Ping!\"</code>.",
                hint: "<code>messages <- \"Ping!\"</code>",
                test: (code) => {
                  return /messages\s*<-\s*['"]Ping!['"]/.test(code);
                }
              },
              {
                id: "t3",
                text: "Receive and print the message: <code>msg := &lt;-messages</code> and <code>fmt.Println(msg)</code>.",
                hint: "<code>msg := <-messages; fmt.Println(msg)</code>",
                test: (code, stdout, logs) => {
                  return /<-\s*messages/.test(code) && (stdout.includes("Ping!") || logs.some(l => String(l).includes("Ping!")));
                }
              }
            ]
          }
        ]
      }
    ]
  }
};
