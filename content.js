/**
 * Codecademy Polyglot Curriculum & Complete Interactive Syllabus
 * Full Multi-Unit Professional Career Tracks for:
 * 1. TypeScript (6 Units, 15 Lessons)
 * 2. Python 3 (6 Units, 12 Lessons)
 * 3. JavaScript ES6+ (6 Units, 12 Lessons)
 * 4. SQL (6 Units, 11 Lessons)
 * 5. Rust (5 Units, 9 Lessons)
 * 6. Go (5 Units, 9 Lessons)
 */

const UNIVERSAL_GLOSSARY = [
  { term: "Abstract Syntax Tree (AST)", def: "A hierarchical tree representation of the syntactic structure of source code, created by a compiler parser to validate syntax and emit bytecode or machine code.", usedIn: "TypeScript, Python, Rust, Go, Java, C++" },
  { term: "ACID Guarantees", def: "A set of four properties (Atomicity, Consistency, Isolation, Durability) ensuring relational database transactions are processed reliably, even during server crashes or power failures.", usedIn: "SQL, Relational Databases (PostgreSQL, MySQL, SQLite)" },
  { term: "Aliasing XOR Mutability", def: "Rust's core memory safety invariant: you may have any number of immutable references (&T) OR exactly one mutable reference (&mut T), but never both simultaneously in the same scope.", usedIn: "Rust" },
  { term: "Arrow Functions", def: "Compact function syntax (() => {}) in ES6 JavaScript and TypeScript that does not bind its own 'this', 'arguments', or 'super' context.", usedIn: "TypeScript, JavaScript" },
  { term: "Borrow Checker", def: "The compile-time subsystem in the Rust compiler that verifies all borrows adhere to ownership and lifetime rules, guaranteeing complete memory safety without garbage collection.", usedIn: "Rust" },
  { term: "Branded / Nominal Typing", def: "A design pattern in TypeScript attaching unique compile-time brands (e.g. { __brand: 'UserId' }) to primitive types to prevent accidental parameter cross-assignment.", usedIn: "TypeScript" },
  { term: "Closure", def: "A function bundled with references to its surrounding lexical environment, allowing it to access variables from an outer scope even after the outer function has returned.", usedIn: "JavaScript, TypeScript, Python, Rust, Go" },
  { term: "Common Table Expression (CTE)", def: "A temporary named result set defined within the scope of a single SQL statement using the WITH keyword, enhancing query modularity and enabling recursive queries.", usedIn: "SQL" },
  { term: "Communicating Sequential Processes (CSP)", def: "A concurrency formal model where concurrent processes interact exclusively through synchronized message-passing channels rather than mutating shared memory.", usedIn: "Go (Golang)" },
  { term: "Conditional Types", def: "Type-level ternary expressions (T extends U ? X : Y) in TypeScript that resolve to different types depending on structural assignability relationships.", usedIn: "TypeScript" },
  { term: "Contravariance", def: "A subtyping relationship where the subtyping direction is inverted: if A <: B, then Func(B) <: Func(A). Governs function parameter checking under --strictFunctionTypes.", usedIn: "TypeScript, Type Theory" },
  { term: "Covariance", def: "A subtyping relationship that preserves original direction: if A <: B, then Return(A) <: Return(B) and Array<A> <: Array<B>.", usedIn: "TypeScript, Java" },
  { term: "Decorators / Annotations", def: "Syntactic annotations (@decorator) that modify, wrap, or register classes, methods, and accessors at definition time.", usedIn: "Python, TypeScript" },
  { term: "Discriminated Unions", def: "A union of object types each possessing a shared literal property (the 'discriminant' tag), allowing TypeScript to narrow types exhaustively via switch/if.", usedIn: "TypeScript" },
  { term: "Dunder (Magic) Methods", def: "Special double-underscore methods in Python (__init__, __str__, __repr__, __len__, __iter__) that hook into core language syntax and protocols.", usedIn: "Python" },
  { term: "Escape Analysis", def: "A compiler optimization phase determining if a variable allocated inside a function is referenced outside its scope. If not, it is allocated on the fast stack rather than the heap.", usedIn: "Go, Java HotSpot JVM, V8" },
  { term: "Garbage Collection (GC)", def: "Automatic runtime memory management that traces and deallocates heap memory occupied by objects that are no longer reachable by the program.", usedIn: "JavaScript, Python, Go, Java" },
  { term: "Generics / Parametric Polymorphism", def: "Language feature allowing functions, classes, and interfaces to operate across various types with full type safety via parameterized type variables (<T>).", usedIn: "TypeScript, Rust, Go, Java, C++" },
  { term: "Goroutine", def: "An ultra-lightweight thread of execution managed by the Go runtime scheduler rather than the OS, starting with just a 2 KB stack that grows dynamically.", usedIn: "Go (Golang)" },
  { term: "INNER JOIN", def: "A relational database operation that returns rows when there is at least one match in both joined tables based on a specified ON join condition.", usedIn: "SQL" },
  { term: "Interface", def: "A structural contract defining object shapes, properties, and method signatures without providing concrete implementations.", usedIn: "TypeScript, Go, Java" },
  { term: "List Comprehension", def: "A concise syntactic construct in Python for creating new lists by transforming and filtering elements from an iterable: [x * 2 for x in items if x > 0].", usedIn: "Python" },
  { term: "Move Semantics", def: "Transferring resource ownership (heap buffers, OS handles) from one variable to another without copying underlying bytes, standard in Rust and C++11.", usedIn: "Rust, C++" },
  { term: "Option / Result Monads", def: "Types encapsulating optional presence (Some(T) | None) or operation outcomes (Ok(T) | Err(E)), eliminating null pointer exceptions at compile time.", usedIn: "Rust, TypeScript" },
  { term: "Pattern Matching", def: "A language control flow feature that inspects data against structural patterns and destructures constituent components in an exhaustive manner.", usedIn: "Rust, Python 3.10+, TypeScript" },
  { term: "Promises & Async/Await", def: "Language primitives for managing non-blocking asynchronous operations with synchronous-like readability and error propagation.", usedIn: "TypeScript, JavaScript, Python, Rust" },
  { term: "RAII (Resource Acquisition Is Initialization)", def: "A systems programming idiom where resource acquisition is bound to constructor execution, and resource cleanup is guaranteed in the destructor upon exiting scope.", usedIn: "Rust, C++" },
  { term: "Structural Typing", def: "A type system where type equivalence and assignability are determined entirely by the shape and members of a type, rather than explicit nominal declarations.", usedIn: "TypeScript, Go" },
  { term: "Type Narrowing", def: "The process whereby TypeScript refines an ambiguous type (such as string | number) to a specific concrete type based on control-flow type guards (typeof, instanceof, in).", usedIn: "TypeScript" },
  { term: "Zero-Cost Abstractions", def: "The design principle stating that what you don't use, you don't pay for; and what you do use, you couldn't hand-write in machine code any more efficiently.", usedIn: "Rust, C++" }
];

const CODECADEMY_COURSES = {
  /* ==========================================================================
     1. LEARN TYPESCRIPT (6 UNITS, 15 LESSONS)
     ========================================================================== */
  typescript: {
    id: "typescript",
    name: "Learn TypeScript",
    icon: "📘",
    color: "#3178c6",
    tagline: "Comprehensive career track: static typing, interfaces, generics, narrowing & structural subtyping",
    units: [
      {
        id: "ts-u1",
        title: "Unit 1: Primitive Types & Variables",
        lessons: [
          {
            id: "ts-1-1",
            title: "Variables & Type Annotations",
            badge: "Exercise 1 of 3",
            filename: "index.ts",
            command: "ts-node index.ts",
            narrative: `
              <p>Welcome to <strong>Learn TypeScript</strong>! TypeScript extends JavaScript by adding static type definitions at compile time.</p>
              <p>In standard JavaScript, variables can silently change types. TypeScript provides explicit <strong>Type Annotations</strong>:</p>
              <pre><code>let studentName: string = "Ada Lovelace";
let completedCourses: number = 4;
let isEnrolled: boolean = true;</code></pre>
              <p>If you attempt to assign an incompatible value to a typed variable, TypeScript catches it immediately before runtime.</p>
            `,
            starterCode: `// 1. Declare a variable named 'studentName' of type string assigned to "Ada"


// 2. Declare a variable named 'completedCourses' of type number assigned to 4


// 3. Print both variables to the console using console.log()
`,
            solutionCode: `let studentName: string = "Ada";
let completedCourses: number = 4;
console.log(studentName, completedCourses);`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>studentName</code> with type <code>string</code> and assign it <code>\"Ada\"</code>.",
                hint: "<code>let studentName: string = \"Ada\";</code>",
                test: (code) => /(?:let|const|var)\s+studentName\s*:\s*string\s*=\s*['"`]Ada['"`]/.test(code)
              },
              {
                id: "t2",
                text: "Declare <code>completedCourses</code> with type <code>number</code> and assign it <code>4</code>.",
                hint: "<code>let completedCourses: number = 4;</code>",
                test: (code) => /(?:let|const|var)\s+completedCourses\s*:\s*number\s*=\s*4/.test(code)
              },
              {
                id: "t3",
                text: "Print both variables using <code>console.log()</code>.",
                hint: "<code>console.log(studentName, completedCourses);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && logs.length > 0
              }
            ]
          },
          {
            id: "ts-1-2",
            title: "Top & Bottom Types (any, unknown, never, void)",
            badge: "Exercise 2 of 3",
            filename: "types.ts",
            command: "ts-node types.ts",
            narrative: `
              <p>TypeScript contains special types at the extremities of its type hierarchy:</p>
              <ul>
                <li><code>any</code>: Disables type-checking completely (avoid in production!).</li>
                <li><code>unknown</code>: Type-safe counterpart to <code>any</code>. You cannot access properties on <code>unknown</code> without first narrowing its type.</li>
                <li><code>void</code>: Represents the absence of a return value in functions.</li>
                <li><code>never</code>: Represents values that can never occur (e.g. functions that throw or infinite loops).</li>
              </ul>
              <pre><code>let userInput: unknown = "https://codecademy.com";
if (typeof userInput === "string") {
  console.log(userInput.toUpperCase()); // Safe!
}</code></pre>
            `,
            starterCode: `// 1. Declare a variable 'userInput' of type 'unknown' assigned to "codecademy"


// 2. Write a type guard: if (typeof userInput === "string") { log userInput.toUpperCase() }

`,
            solutionCode: `let userInput: unknown = "codecademy";
if (typeof userInput === "string") {
  console.log(userInput.toUpperCase());
}`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>userInput</code> with explicit type <code>unknown</code> assigned to <code>\"codecademy\"</code>.",
                hint: "<code>let userInput: unknown = \"codecademy\";</code>",
                test: (code) => /userInput\s*:\s*unknown\s*=\s*['"`]codecademy['"`]/.test(code)
              },
              {
                id: "t2",
                text: "Add a type guard check <code>typeof userInput === \"string\"</code> and log <code>userInput.toUpperCase()</code>.",
                hint: "<code>if (typeof userInput === \"string\") { console.log(userInput.toUpperCase()); }</code>",
                test: (code, stdout, logs) => /typeof\s+userInput\s*===?\s*['"]string['"]/.test(code) && (stdout.includes("CODECADEMY") || logs.some(l => String(l).includes("CODECADEMY")))
              }
            ]
          },
          {
            id: "ts-1-3",
            title: "Type Assertions & Const Assertions",
            badge: "Exercise 3 of 3",
            filename: "assertions.ts",
            command: "ts-node assertions.ts",
            narrative: `
              <p>Sometimes you know more about a value's type than TypeScript does. You can use a <strong>Type Assertion</strong> with the <code>as</code> keyword:</p>
              <pre><code>const rawData: unknown = "Welcome to Codecademy";
const messageLength = (rawData as string).length;</code></pre>
              <p>Additionally, <strong>Const Assertions</strong> (<code>as const</code>) prevent literal widening and turn object properties into <code>readonly</code> literals:</p>
              <pre><code>const config = { theme: "dark", retries: 3 } as const;</code></pre>
            `,
            starterCode: `// 1. Declare 'rawCode' of type unknown assigned to "TS-2024"


// 2. Assert 'rawCode as string' and save its length to 'codeLength'


// 3. Log codeLength
`,
            solutionCode: `const rawCode: unknown = "TS-2024";
const codeLength = (rawCode as string).length;
console.log(codeLength);`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>rawCode</code> of type <code>unknown</code> set to <code>\"TS-2024\"</code>.",
                hint: "<code>const rawCode: unknown = \"TS-2024\";</code>",
                test: (code) => /rawCode\s*:\s*unknown\s*=\s*['"]TS-2024['"]/.test(code)
              },
              {
                id: "t2",
                text: "Use <code>(rawCode as string).length</code> and assign it to <code>codeLength</code>.",
                hint: "<code>const codeLength = (rawCode as string).length;</code>",
                test: (code) => /codeLength\s*=\s*\(?\s*rawCode\s+as\s+string\s*\)?\.length/.test(code)
              },
              {
                id: "t3",
                text: "Log <code>codeLength</code> (should print 7).",
                hint: "<code>console.log(codeLength);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("7") || logs.some(l => String(l).includes("7")))
              }
            ]
          }
        ]
      },
      {
        id: "ts-u2",
        title: "Unit 2: Complex Collections & Tuples",
        lessons: [
          {
            id: "ts-2-1",
            title: "Typed Arrays & Readonly Collections",
            badge: "Exercise 1 of 2",
            filename: "arrays.ts",
            command: "ts-node arrays.ts",
            narrative: `
              <p>In TypeScript, typed arrays guarantee that every element matches a designated type:</p>
              <pre><code>const scores: number[] = [95, 88, 100];
const courses: ReadonlyArray<string> = ["TypeScript", "Python"];</code></pre>
              <p>A <code>ReadonlyArray</code> removes mutating methods like <code>.push()</code> and <code>.pop()</code> at compile time, guaranteeing immutability.</p>
            `,
            starterCode: `// 1. Declare an array 'scores' of type number[] containing [95, 88, 100]


// 2. Declare a readonly array 'languages' containing ["TypeScript", "Python", "Go"]


// 3. Log scores and languages
`,
            solutionCode: `const scores: number[] = [95, 88, 100];
const languages: readonly string[] = ["TypeScript", "Python", "Go"];
console.log(scores, languages);`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>scores</code> with type <code>number[]</code> containing at least 3 numbers.",
                hint: "<code>const scores: number[] = [95, 88, 100];</code>",
                test: (code) => /scores\s*:\s*(?:number\[\]|Array\s*<\s*number\s*>)\s*=\s*\[[\d\s,]+\]/.test(code)
              },
              {
                id: "t2",
                text: "Declare <code>languages</code> as a readonly string array.",
                hint: "<code>const languages: readonly string[] = [\"TypeScript\", \"Python\", \"Go\"];</code> or <code>ReadonlyArray<string></code>",
                test: (code) => /languages\s*:\s*(?:readonly\s+string\[\]|ReadonlyArray\s*<\s*string\s*>)/.test(code)
              },
              {
                id: "t3",
                text: "Log both arrays to the console.",
                hint: "<code>console.log(scores, languages);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && logs.length > 0
              }
            ]
          },
          {
            id: "ts-2-2",
            title: "Typed Tuples & Key-Value Pairs",
            badge: "Exercise 2 of 2",
            filename: "tuples.ts",
            command: "ts-node tuples.ts",
            narrative: `
              <p>A <strong>Tuple</strong> is a fixed-length array where each positional index has a distinct specified type:</p>
              <pre><code>let statusResponse: [number, string] = [200, "OK"];
let coordinate: [lat: number, lng: number] = [40.7128, -74.0060];</code></pre>
              <p>Tuples are heavily used in React (<code>useState</code> hook returns <code>[state, setState]</code>) and in API response pairs.</p>
            `,
            starterCode: `// 1. Declare a tuple 'statusPair' of type [number, string] assigned to [200, "OK"]


// 2. Declare a 3-element tuple 'rgb' of type [number, number, number] assigned to [34, 197, 94]


// 3. Log statusPair and rgb
`,
            solutionCode: `const statusPair: [number, string] = [200, "OK"];
const rgb: [number, number, number] = [34, 197, 94];
console.log(statusPair, rgb);`,
            tasks: [
              {
                id: "t1",
                text: "Declare tuple <code>statusPair: [number, string] = [200, \"OK\"];</code>.",
                hint: "<code>const statusPair: [number, string] = [200, \"OK\"];</code>",
                test: (code) => /statusPair\s*:\s*\[\s*number\s*,\s*string\s*\]\s*=\s*\[\s*\d+\s*,\s*['"`].+['"`]\s*\]/.test(code)
              },
              {
                id: "t2",
                text: "Declare tuple <code>rgb: [number, number, number] = [34, 197, 94];</code>.",
                hint: "<code>const rgb: [number, number, number] = [34, 197, 94];</code>",
                test: (code) => /rgb\s*:\s*\[\s*number\s*,\s*number\s*,\s*number\s*\]\s*=\s*\[\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\]/.test(code)
              },
              {
                id: "t3",
                text: "Print both tuples to the console.",
                hint: "<code>console.log(statusPair, rgb);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && logs.length > 0
              }
            ]
          }
        ]
      },
      {
        id: "ts-u3",
        title: "Unit 3: Object Modeling & Contracts",
        lessons: [
          {
            id: "ts-3-1",
            title: "Interfaces & Structural Typing",
            badge: "Exercise 1 of 2",
            filename: "interfaces.ts",
            command: "ts-node interfaces.ts",
            narrative: `
              <p>TypeScript employs <strong>structural typing</strong>: if two objects have the same shape and properties, they are compatible, regardless of nominal class hierarchies.</p>
              <p>We declare object shapes using <strong>interfaces</strong>:</p>
              <pre><code>interface UserProfile {
  readonly id: string;
  name: string;
  email: string;
  isAdmin?: boolean; // Optional property
}</code></pre>
            `,
            starterCode: `// 1. Define an interface 'UserProfile' with:
// - readonly id: string
// - name: string
// - email: string
// - isAdmin?: boolean


// 2. Create an object 'user' of type UserProfile


// 3. Log user.name and user.email
`,
            solutionCode: `interface UserProfile {
  readonly id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
}

const user: UserProfile = {
  id: "usr_101",
  name: "Grace Hopper",
  email: "grace@navy.mil",
  isAdmin: true
};

console.log(user.name, user.email);`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>interface UserProfile</code> with <code>readonly id: string</code>, <code>name: string</code>, <code>email: string</code>, and optional <code>isAdmin?: boolean</code>.",
                hint: "<code>interface UserProfile { readonly id: string; name: string; email: string; isAdmin?: boolean; }</code>",
                test: (code) => /interface\s+UserProfile\s*\{[\s\S]*readonly\s+id\s*:\s*string[\s\S]*name\s*:\s*string[\s\S]*email\s*:\s*string[\s\S]*isAdmin\?\s*:\s*boolean[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Declare <code>const user: UserProfile = { ... }</code> satisfying the interface.",
                hint: "<code>const user: UserProfile = { id: \"1\", name: \"Grace\", email: \"g@mil.com\" };</code>",
                test: (code) => /(?:let|const|var)\s+user\s*:\s*UserProfile\s*=\s*\{/.test(code)
              },
              {
                id: "t3",
                text: "Log <code>user.name</code> to the console.",
                hint: "<code>console.log(user.name, user.email);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && /user\.name/.test(code) && logs.length > 0
              }
            ]
          },
          {
            id: "ts-3-2",
            title: "Extending Interfaces & Record Types",
            badge: "Exercise 2 of 2",
            filename: "extending.ts",
            command: "ts-node extending.ts",
            narrative: `
              <p>Interfaces can be composed by <strong>extending</strong> one or more existing interfaces:</p>
              <pre><code>interface Entity { id: number; createdAt: Date; }
interface AdminUser extends Entity { role: string; }</code></pre>
              <p>To type dictionaries with dynamic keys, use the utility type <code>Record&lt;Keys, Value&gt;</code> or index signatures:</p>
              <pre><code>const userRoles: Record<string, string> = {
  alice: "admin",
  bob: "editor"
};</code></pre>
            `,
            starterCode: `// 1. Define 'interface Entity' with 'id: number'


// 2. Define 'interface Student extends Entity' with 'name: string' and 'grade: number'


// 3. Declare a dictionary 'gradeBook' of type Record<string, number> = { "Ada": 98, "Alan": 100 }


// 4. Log gradeBook["Ada"]
`,
            solutionCode: `interface Entity {
  id: number;
}

interface Student extends Entity {
  name: string;
  grade: number;
}

const gradeBook: Record<string, number> = {
  Ada: 98,
  Alan: 100
};

console.log(gradeBook["Ada"]);`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>interface Entity { id: number; }</code>.",
                hint: "<code>interface Entity { id: number; }</code>",
                test: (code) => /interface\s+Entity\s*\{[\s\S]*id\s*:\s*number[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Define <code>interface Student extends Entity</code> with <code>name: string</code> and <code>grade: number</code>.",
                hint: "<code>interface Student extends Entity { name: string; grade: number; }</code>",
                test: (code) => /interface\s+Student\s+extends\s+Entity\s*\{[\s\S]*name\s*:\s*string[\s\S]*grade\s*:\s*number[\s\S]*\}/.test(code)
              },
              {
                id: "t3",
                text: "Declare <code>gradeBook: Record<string, number></code> and log <code>gradeBook[\"Ada\"]</code>.",
                hint: "<code>const gradeBook: Record<string, number> = { Ada: 98 }; console.log(gradeBook[\"Ada\"]);</code>",
                test: (code, stdout, logs) => /Record\s*<\s*string\s*,\s*number\s*>/.test(code) && (stdout.includes("98") || logs.some(l => String(l).includes("98")))
              }
            ]
          }
        ]
      },
      {
        id: "ts-u4",
        title: "Unit 4: Functions & Advanced Signatures",
        lessons: [
          {
            id: "ts-4-1",
            title: "Function Signatures & Optional Params",
            badge: "Exercise 1 of 2",
            filename: "functions.ts",
            command: "ts-node functions.ts",
            narrative: `
              <p>In TypeScript, function parameter types and return values are explicitly declared to prevent invalid arguments:</p>
              <pre><code>function calculateTax(subtotal: number, taxRate: number = 0.08): number {
  return subtotal * (1 + taxRate);
}</code></pre>
              <p>Optional parameters are suffixed with <code>?</code> and must always appear after required parameters.</p>
            `,
            starterCode: `// 1. Create a function 'formatTitle(title: string, prefix?: string): string'
// If prefix is provided, return prefix + ": " + title, else return title


// 2. Call formatTitle("TypeScript Pro", "Course") and log the result
`,
            solutionCode: `function formatTitle(title: string, prefix?: string): string {
  return prefix ? \`\${prefix}: \${title}\` : title;
}
console.log(formatTitle("TypeScript Pro", "Course"));`,
            tasks: [
              {
                id: "t1",
                text: "Define function <code>formatTitle(title: string, prefix?: string): string</code>.",
                hint: "<code>function formatTitle(title: string, prefix?: string): string { ... }</code>",
                test: (code) => /function\s+formatTitle\s*\(\s*title\s*:\s*string\s*,\s*prefix\?\s*:\s*string\s*\)\s*:\s*string/.test(code)
              },
              {
                id: "t2",
                text: "Return the formatted title handling the optional <code>prefix</code>.",
                hint: "<code>return prefix ? `${prefix}: ${title}` : title;</code>",
                test: (code) => /return\s+prefix/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>formatTitle(\"TypeScript Pro\", \"Course\")</code> and log it to output.",
                hint: "<code>console.log(formatTitle(\"TypeScript Pro\", \"Course\"));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("Course: TypeScript Pro") || logs.some(l => String(l).includes("Course: TypeScript Pro")))
              }
            ]
          },
          {
            id: "ts-4-2",
            title: "Function Overloading",
            badge: "Exercise 2 of 2",
            filename: "overloads.ts",
            command: "ts-node overloads.ts",
            narrative: `
              <p>Function overloading in TypeScript allows you to define multiple call signatures for different combinations of parameter types, followed by a single unified implementation signature:</p>
              <pre><code>function makeDate(timestamp: number): Date;
function makeDate(year: number, month: number, day: number): Date;
function makeDate(yearOrTimestamp: number, month?: number, day?: number): Date {
  if (month !== undefined && day !== undefined) {
    return new Date(yearOrTimestamp, month, day);
  }
  return new Date(yearOrTimestamp);
}</code></pre>
            `,
            starterCode: `// 1. Declare two overload signatures for 'parseLength':
// - function parseLength(x: string): number;
// - function parseLength(x: any[]): number;


// 2. Implement parseLength(x: string | any[]): number returning x.length


// 3. Log parseLength("Codecademy") and parseLength([1, 2, 3])
`,
            solutionCode: `function parseLength(x: string): number;
function parseLength(x: any[]): number;
function parseLength(x: string | any[]): number {
  return x.length;
}

console.log(parseLength("Codecademy"));
console.log(parseLength([1, 2, 3]));`,
            tasks: [
              {
                id: "t1",
                text: "Declare the two overload signatures for <code>parseLength</code>.",
                hint: "<code>function parseLength(x: string): number; function parseLength(x: any[]): number;</code>",
                test: (code) => /function\s+parseLength\s*\(\s*x\s*:\s*string\s*\)\s*:\s*number;[\s\S]*function\s+parseLength\s*\(\s*x\s*:\s*any\[\]\s*\)\s*:\s*number;/.test(code)
              },
              {
                id: "t2",
                text: "Provide the implementation signature returning <code>x.length</code>.",
                hint: "<code>function parseLength(x: string | any[]): number { return x.length; }</code>",
                test: (code) => /function\s+parseLength\s*\(\s*x\s*:\s*(?:string\s*\|\s*any\[\]|any\[\]\s*\|\s*string)\s*\)\s*:\s*number\s*\{[\s\S]*return\s+x\.length;[\s\S]*\}/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>parseLength(\"Codecademy\")</code> and log the output (should output 10).",
                hint: "<code>console.log(parseLength(\"Codecademy\"));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("10") || logs.some(l => String(l).includes("10")))
              }
            ]
          }
        ]
      },
      {
        id: "ts-u5",
        title: "Unit 5: Unions, Intersections & Narrowing",
        lessons: [
          {
            id: "ts-5-1",
            title: "Union Types & Type Guards",
            badge: "Exercise 1 of 2",
            filename: "unions.ts",
            command: "ts-node unions.ts",
            narrative: `
              <p>A <strong>Union Type</strong> represents a value that may be any one of several types, denoted by the pipe (<code>|</code>) operator:</p>
              <pre><code>type StringOrNumber = string | number;</code></pre>
              <p>TypeScript uses <strong>Control Flow Analysis</strong> to narrow the union inside branches guarded by <code>typeof</code>, <code>instanceof</code>, or <code>in</code>:</p>
              <pre><code>function padLeft(value: string, padding: string | number) {
  if (typeof padding === "number") {
    return " ".repeat(padding) + value; // padding is number
  }
  return padding + value; // padding is string
}</code></pre>
            `,
            starterCode: `// 1. Create a function 'double(val: string | number): string | number'
// - If typeof val === "number", return val * 2
// - If typeof val === "string", return val + val


// 2. Call double(21) and double("Code") and log both
`,
            solutionCode: `function double(val: string | number): string | number {
  if (typeof val === "number") {
    return val * 2;
  }
  return val + val;
}

console.log(double(21));
console.log(double("Code"));`,
            tasks: [
              {
                id: "t1",
                text: "Define function <code>double(val: string | number): string | number</code>.",
                hint: "<code>function double(val: string | number): string | number { ... }</code>",
                test: (code) => /function\s+double\s*\(\s*val\s*:\s*(?:string\s*\|\s*number|number\s*\|\s*string)\s*\)\s*:\s*(?:string\s*\|\s*number|number\s*\|\s*string)/.test(code)
              },
              {
                id: "t2",
                text: "Use <code>if (typeof val === \"number\")</code> to narrow the branch and return <code>val * 2</code>.",
                hint: "<code>if (typeof val === \"number\") return val * 2; return val + val;</code>",
                test: (code) => /typeof\s+val\s*===?\s*['"]number['"][\s\S]*return\s+val\s*\*\s*2/.test(code)
              },
              {
                id: "t3",
                text: "Call both cases and log the results (42 and \"CodeCode\").",
                hint: "<code>console.log(double(21), double(\"Code\"));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("42") || logs.some(l => String(l).includes("42")))
              }
            ]
          },
          {
            id: "ts-5-2",
            title: "Discriminated Unions & Exhaustiveness",
            badge: "Exercise 2 of 2",
            filename: "discriminated.ts",
            command: "ts-node discriminated.ts",
            narrative: `
              <p>A <strong>Discriminated Union</strong> combines object types that share a common literal discriminator property (e.g. <code>kind</code> or <code>status</code>):</p>
              <pre><code>interface SuccessState { status: "success"; data: string[]; }
interface ErrorState { status: "error"; message: string; }
type NetworkState = SuccessState | ErrorState;</code></pre>
              <p>We use the bottom type <code>never</code> to prove to the compiler that all branches have been exhaustively handled:</p>
              <pre><code>function assertNever(x: never): never {
  throw new Error("Unexpected state: " + x);
}</code></pre>
            `,
            starterCode: `interface Circle { kind: "circle"; radius: number; }
interface Square { kind: "square"; side: number; }
type Shape = Circle | Square;

// 1. Create a function 'getArea(s: Shape): number'
// - If s.kind === "circle", return Math.PI * s.radius ** 2
// - If s.kind === "square", return s.side * s.side


// 2. Call getArea with { kind: "square", side: 5 } and log it (prints 25)
`,
            solutionCode: `interface Circle { kind: "circle"; radius: number; }
interface Square { kind: "square"; side: number; }
type Shape = Circle | Square;

function getArea(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "square":
      return s.side * s.side;
  }
}

console.log(getArea({ kind: "square", side: 5 }));`,
            tasks: [
              {
                id: "t1",
                text: "Define function <code>getArea(s: Shape): number</code>.",
                hint: "<code>function getArea(s: Shape): number { ... }</code>",
                test: (code) => /function\s+getArea\s*\(\s*s\s*:\s*Shape\s*\)\s*:\s*number/.test(code)
              },
              {
                id: "t2",
                text: "Handle both <code>\"circle\"</code> and <code>\"square\"</code> cases using switch or if/else.",
                hint: "<code>if (s.kind === \"circle\") return Math.PI * s.radius ** 2; return s.side * s.side;</code>",
                test: (code) => /s\.kind\s*===?\s*['"]circle['"]/.test(code) || /case\s*['"]circle['"]/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>getArea({ kind: \"square\", side: 5 })</code> and log the output (should print 25).",
                hint: "<code>console.log(getArea({ kind: \"square\", side: 5 }));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("25") || logs.some(l => String(l).includes("25")))
              }
            ]
          }
        ]
      },
      {
        id: "ts-u6",
        title: "Unit 6: Generics & Utility Types",
        lessons: [
          {
            id: "ts-6-1",
            title: "Generic Functions & Constraints",
            badge: "Exercise 1 of 2",
            filename: "generics.ts",
            command: "ts-node generics.ts",
            narrative: `
              <p>Generics enable writing functions that operate over arbitrary types while retaining static type contracts:</p>
              <pre><code>function identity&lt;T&gt;(arg: T): T {
  return arg;
}</code></pre>
              <p>We can constrain <code>T</code> using the <code>extends</code> keyword to ensure it provides specific properties:</p>
              <pre><code>interface HasLength { length: number; }
function logLength&lt;T extends HasLength&gt;(item: T): number {
  return item.length;
}</code></pre>
            `,
            starterCode: `// 1. Define interface 'HasId { id: number; }'


// 2. Create generic function 'findItem<T extends HasId>(items: T[], targetId: number): T | undefined'
// Return items.find(item => item.id === targetId)


// 3. Test findItem with [{ id: 1, name: "TS" }, { id: 2, name: "Py" }] and targetId 2. Log result.
`,
            solutionCode: `interface HasId {
  id: number;
}

function findItem<T extends HasId>(items: T[], targetId: number): T | undefined {
  return items.find(item => item.id === targetId);
}

const result = findItem([{ id: 1, name: "TS" }, { id: 2, name: "Py" }], 2);
console.log(result);`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>interface HasId { id: number; }</code>.",
                hint: "<code>interface HasId { id: number; }</code>",
                test: (code) => /interface\s+HasId\s*\{[\s\S]*id\s*:\s*number[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Define generic function <code>findItem&lt;T extends HasId&gt;(items: T[], targetId: number): T | undefined</code>.",
                hint: "<code>function findItem<T extends HasId>(items: T[], targetId: number): T | undefined { return items.find(i => i.id === targetId); }</code>",
                test: (code) => /function\s+findItem\s*<\s*T\s+extends\s+HasId\s*>\s*\(\s*items\s*:\s*T\[\]\s*,\s*targetId\s*:\s*number\s*\)\s*:\s*(?:T\s*\|\s*undefined|undefined\s*\|\s*T)/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>findItem</code> and print the matched object.",
                hint: "<code>console.log(findItem([{ id: 1 }, { id: 2 }], 2));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && /findItem/.test(code) && logs.length > 0
              }
            ]
          },
          {
            id: "ts-6-2",
            title: "Standard Utility Types (Partial, Pick, Omit)",
            badge: "Exercise 2 of 2",
            filename: "utilities.ts",
            command: "ts-node utilities.ts",
            narrative: `
              <p>TypeScript ships with powerful built-in utility types that transform existing types:</p>
              <ul>
                <li><code>Partial&lt;T&gt;</code>: Makes all properties in <code>T</code> optional (useful for updates/patching).</li>
                <li><code>Required&lt;T&gt;</code>: Makes all properties in <code>T</code> required.</li>
                <li><code>Pick&lt;T, K&gt;</code>: Constructs a type picking only keys <code>K</code> from <code>T</code>.</li>
                <li><code>Omit&lt;T, K&gt;</code>: Constructs a type dropping keys <code>K</code> from <code>T</code>.</li>
              </ul>
              <pre><code>interface User { id: number; name: string; passwordHash: string; }
type SafeUser = Omit<User, "passwordHash">; // { id: number; name: string }</code></pre>
            `,
            starterCode: `interface Course {
  id: string;
  title: string;
  price: number;
  isPublished: boolean;
}

// 1. Create type 'CoursePreview' using Pick<Course, "id" | "title">


// 2. Create type 'UpdateCourseInput' using Partial<Omit<Course, "id">>


// 3. Declare a valid 'preview: CoursePreview = { id: "ts-101", title: "Learn TypeScript" }' and log it
`,
            solutionCode: `interface Course {
  id: string;
  title: string;
  price: number;
  isPublished: boolean;
}

type CoursePreview = Pick<Course, "id" | "title">;
type UpdateCourseInput = Partial<Omit<Course, "id">>;

const preview: CoursePreview = {
  id: "ts-101",
  title: "Learn TypeScript"
};

console.log(preview);`,
            tasks: [
              {
                id: "t1",
                text: "Define type <code>CoursePreview = Pick&lt;Course, \"id\" | \"title\"&gt;;</code>.",
                hint: "<code>type CoursePreview = Pick<Course, \"id\" | \"title\">;</code>",
                test: (code) => /type\s+CoursePreview\s*=\s*Pick\s*<\s*Course\s*,\s*['"]id['"]\s*\|\s*['"]title['"]\s*>/.test(code) || /type\s+CoursePreview\s*=\s*Pick\s*<\s*Course\s*,\s*['"]title['"]\s*\|\s*['"]id['"]\s*>/.test(code)
              },
              {
                id: "t2",
                text: "Define type <code>UpdateCourseInput = Partial&lt;Omit&lt;Course, \"id\"&gt;&gt;;</code>.",
                hint: "<code>type UpdateCourseInput = Partial<Omit<Course, \"id\">>;</code>",
                test: (code) => /type\s+UpdateCourseInput\s*=\s*Partial\s*<\s*Omit\s*<\s*Course\s*,\s*['"]id['"]\s*>\s*>/.test(code)
              },
              {
                id: "t3",
                text: "Declare <code>preview: CoursePreview</code> and log it to output.",
                hint: "<code>const preview: CoursePreview = { id: \"ts-101\", title: \"Learn TypeScript\" }; console.log(preview);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && /preview/.test(code) && logs.length > 0
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     2. LEARN PYTHON 3 (6 UNITS, 12 LESSONS)
     ========================================================================== */
  python: {
    id: "python",
    name: "Learn Python 3",
    icon: "🐍",
    color: "#3776ab",
    tagline: "Comprehensive career track: dynamic syntax, slicing, dictionaries, comprehensions, OOP & magic methods",
    units: [
      {
        id: "py-u1",
        title: "Unit 1: Syntax & Variables",
        lessons: [
          {
            id: "py-1-1",
            title: "Dynamic Variables & Output",
            badge: "Exercise 1 of 2",
            filename: "script.py",
            command: "python3 script.py",
            narrative: `
              <p>Welcome to <strong>Learn Python 3</strong>! Python is beloved for its clean, expressive syntax that emphasizes code readability.</p>
              <p>In Python, you bind variables directly without keywords like <code>let</code> or <code>var</code>:</p>
              <pre><code>language = "Python"
version = 3.12
is_fun = True</code></pre>
              <p>To print output, use the built-in <code>print()</code> function, optionally with <strong>f-strings</strong> (formatted strings):</p>
              <pre><code>print(f"Mastering {language} v{version}!")</code></pre>
            `,
            starterCode: `# 1. Declare variable 'course_name' set to "Codecademy Python"


# 2. Declare variable 'lesson_number' set to 1


# 3. Use an f-string to print: f"Track: {course_name}, Lesson: {lesson_number}"
`,
            solutionCode: `course_name = "Codecademy Python"
lesson_number = 1
print(f"Track: {course_name}, Lesson: {lesson_number}")`,
            tasks: [
              {
                id: "t1",
                text: "Assign <code>\"Codecademy Python\"</code> to variable <code>course_name</code>.",
                hint: "<code>course_name = \"Codecademy Python\"</code>",
                test: (code) => /course_name\s*=\s*['"]Codecademy Python['"]/.test(code)
              },
              {
                id: "t2",
                text: "Assign <code>1</code> to variable <code>lesson_number</code>.",
                hint: "<code>lesson_number = 1</code>",
                test: (code) => /lesson_number\s*=\s*1/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>print()</code> with an f-string including <code>course_name</code> and <code>lesson_number</code>.",
                hint: "<code>print(f\"Track: {course_name}, Lesson: {lesson_number}\")</code>",
                test: (code, stdout, logs) => /print\s*\(\s*f?['"].*\{?course_name\}?.*['"]\s*\)/.test(code) || logs.some(l => String(l).includes("Codecademy Python"))
              }
            ]
          },
          {
            id: "py-1-2",
            title: "Numeric Types & Operators",
            badge: "Exercise 2 of 2",
            filename: "math_ops.py",
            command: "python3 math_ops.py",
            narrative: `
              <p>Python has two primary numeric types: <code>int</code> (unbounded integers) and <code>float</code> (64-bit IEEE floating-point numbers).</p>
              <p>Key mathematical operators include:</p>
              <ul>
                <li><code>//</code>: Floor division (discards fractional part)</li>
                <li><code>%</code>: Modulo (remainder)</li>
                <li><code>**</code>: Exponentiation (power)</li>
              </ul>
              <pre><code>power = 2 ** 8       # 256
floor_div = 17 // 3  # 5
remainder = 17 % 3   # 2</code></pre>
            `,
            starterCode: `# 1. Calculate 2 raised to the power of 10 using ** and save to 'kb_bytes'


# 2. Perform floor division of 100 // 8 and save to 'chunks'


# 3. Print kb_bytes and chunks (1024 and 12)
`,
            solutionCode: `kb_bytes = 2 ** 10
chunks = 100 // 8
print(kb_bytes, chunks)`,
            tasks: [
              {
                id: "t1",
                text: "Calculate <code>kb_bytes = 2 ** 10</code>.",
                hint: "<code>kb_bytes = 2 ** 10</code>",
                test: (code) => /kb_bytes\s*=\s*2\s*\*\*\s*10/.test(code)
              },
              {
                id: "t2",
                text: "Calculate <code>chunks = 100 // 8</code>.",
                hint: "<code>chunks = 100 // 8</code>",
                test: (code) => /chunks\s*=\s*100\s*\/\/\s*8/.test(code)
              },
              {
                id: "t3",
                text: "Print <code>kb_bytes</code> and <code>chunks</code>.",
                hint: "<code>print(kb_bytes, chunks)</code>",
                test: (code) => /print\s*\(\s*kb_bytes\s*,\s*chunks\s*\)/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "py-u2",
        title: "Unit 2: Lists, Dictionaries & Tuples",
        lessons: [
          {
            id: "py-2-1",
            title: "Lists, Slicing & Mutability",
            badge: "Exercise 1 of 2",
            filename: "lists.py",
            command: "python3 lists.py",
            narrative: `
              <p>Python <strong>lists</strong> are ordered, mutable collections defined with square brackets <code>[]</code>:</p>
              <pre><code>frameworks = ["FastAPI", "Django", "Flask"]
frameworks.append("Tornado")</code></pre>
              <p>Python's <strong>slice notation</strong> <code>list[start:stop:step]</code> allows efficient sub-array extraction:</p>
              <pre><code>first_two = frameworks[0:2] # ["FastAPI", "Django"]
last_item = frameworks[-1]   # "Tornado"</code></pre>
            `,
            starterCode: `# 1. Create a list 'frameworks' with ["FastAPI", "Django", "Flask"]


# 2. Append "Pyramid" to 'frameworks'


# 3. Slice the first two items: frameworks[0:2] and print the result
`,
            solutionCode: `frameworks = ["FastAPI", "Django", "Flask"]
frameworks.append("Pyramid")
print(frameworks[0:2])`,
            tasks: [
              {
                id: "t1",
                text: "Initialize <code>frameworks = [\"FastAPI\", \"Django\", \"Flask\"]</code>.",
                hint: "<code>frameworks = [\"FastAPI\", \"Django\", \"Flask\"]</code>",
                test: (code) => /frameworks\s*=\s*\[[\s\S]*FastAPI[\s\S]*Django[\s\S]*Flask[\s\S]*\]/.test(code)
              },
              {
                id: "t2",
                text: "Append <code>\"Pyramid\"</code> using <code>frameworks.append(\"Pyramid\")</code>.",
                hint: "<code>frameworks.append(\"Pyramid\")</code>",
                test: (code) => /frameworks\.append\s*\(\s*['"]Pyramid['"]\s*\)/.test(code)
              },
              {
                id: "t3",
                text: "Print slice <code>print(frameworks[0:2])</code>.",
                hint: "<code>print(frameworks[0:2])</code>",
                test: (code) => /print\s*\(\s*frameworks\s*\[\s*0?\s*:\s*2\s*\]\s*\)/.test(code)
              }
            ]
          },
          {
            id: "py-2-2",
            title: "Dictionaries & Key-Value Lookups",
            badge: "Exercise 2 of 2",
            filename: "dicts.py",
            command: "python3 dicts.py",
            narrative: `
              <p>Dictionaries store key-value mappings powered by hash tables, providing instantaneous O(1) lookup times:</p>
              <pre><code>student = {
    "name": "Alan Turing",
    "major": "Computer Science",
    "gpa": 4.0
}
student["graduated"] = True</code></pre>
              <p>Use <code>.get(key, default)</code> to access keys safely without raising a <code>KeyError</code> if missing.</p>
            `,
            starterCode: `# 1. Create a dictionary 'profile' with keys: "user", "role", and "xp"


# 2. Add a new key: profile["tier"] = "Pro"


# 3. Print profile
`,
            solutionCode: `profile = {
    "user": "coder_42",
    "role": "Engineer",
    "xp": 500
}
profile["tier"] = "Pro"
print(profile)`,
            tasks: [
              {
                id: "t1",
                text: "Create dictionary <code>profile</code> with keys <code>\"user\"</code>, <code>\"role\"</code>, and <code>\"xp\"</code>.",
                hint: "<code>profile = {\"user\": \"coder\", \"role\": \"dev\", \"xp\": 100}</code>",
                test: (code) => /profile\s*=\s*\{[\s\S]*['"]user['"][\s\S]*['"]role['"][\s\S]*['"]xp['"][\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Add <code>profile[\"tier\"] = \"Pro\"</code>.",
                hint: "<code>profile[\"tier\"] = \"Pro\"</code>",
                test: (code) => /profile\s*\[\s*['"]tier['"]\s*\]\s*=\s*['"]Pro['"]/.test(code)
              },
              {
                id: "t3",
                text: "Print <code>profile</code> using <code>print(profile)</code>.",
                hint: "<code>print(profile)</code>",
                test: (code) => /print\s*\(\s*profile\s*\)/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "py-u3",
        title: "Unit 3: Control Flow & Loops",
        lessons: [
          {
            id: "py-3-1",
            title: "If / Elif / Else Branching",
            badge: "Exercise 1 of 2",
            filename: "branching.py",
            command: "python3 branching.py",
            narrative: `
              <p>Python uses whitespace indentation instead of curly braces to delimit code blocks. Conditional logic is built using <code>if</code>, <code>elif</code>, and <code>else</code>:</p>
              <pre><code>score = 88
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"</code></pre>
            `,
            starterCode: `score = 92

# 1. Write an if/elif/else block:
# - If score >= 90: assign grade = "A"
# - Elif score >= 80: assign grade = "B"
# - Else: assign grade = "C"


# 2. Print grade
`,
            solutionCode: `score = 92
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"
print(grade)`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>if score >= 90: grade = \"A\"</code>.",
                hint: "<code>if score >= 90:\n    grade = \"A\"</code>",
                test: (code) => /if\s+score\s*>=\s*90\s*:\s*[\s\S]*grade\s*=\s*['"]A['"]/.test(code)
              },
              {
                id: "t2",
                text: "Include <code>elif score >= 80: grade = \"B\"</code> and <code>else: grade = \"C\"</code>.",
                hint: "<code>elif score >= 80:\n    grade = \"B\"\nelse:\n    grade = \"C\"</code>",
                test: (code) => /elif\s+score\s*>=\s*80\s*:\s*[\s\S]*else\s*:/.test(code)
              },
              {
                id: "t3",
                text: "Print <code>grade</code>.",
                hint: "<code>print(grade)</code>",
                test: (code) => /print\s*\(\s*grade\s*\)/.test(code)
              }
            ]
          },
          {
            id: "py-3-2",
            title: "For Loops & Enumerate",
            badge: "Exercise 2 of 2",
            filename: "loops.py",
            command: "python3 loops.py",
            narrative: `
              <p>In Python, <code>for</code> loops iterate directly over items in an iterable:</p>
              <pre><code>languages = ["Python", "Rust", "Go"]
for index, lang in enumerate(languages, start=1):
    print(f"{index}. {lang}")</code></pre>
              <p>The <code>enumerate()</code> function returns a counter tuple containing the index and item simultaneously.</p>
            `,
            starterCode: `topics = ["Variables", "Functions", "Classes"]

# 1. Use a for loop with enumerate(topics, start=1):
# Print each formatted as: f"{idx}: {topic}"

`,
            solutionCode: `topics = ["Variables", "Functions", "Classes"]
for idx, topic in enumerate(topics, start=1):
    print(f"{idx}: {topic}")`,
            tasks: [
              {
                id: "t1",
                text: "Write <code>for idx, topic in enumerate(topics, start=1):</code>.",
                hint: "<code>for idx, topic in enumerate(topics, start=1):</code>",
                test: (code) => /for\s+\w+\s*,\s*\w+\s+in\s+enumerate\s*\(\s*topics/.test(code)
              },
              {
                id: "t2",
                text: "Call <code>print()</code> inside the loop body.",
                hint: "<code>    print(f\"{idx}: {topic}\")</code>",
                test: (code) => /print\s*\(\s*f?['"].*\{?idx\}?.*['"]\s*\)/.test(code) || /print\s*\(/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "py-u4",
        title: "Unit 4: Functions & Scoping",
        lessons: [
          {
            id: "py-4-1",
            title: "Def, Return Values & Default Arguments",
            badge: "Exercise 1 of 2",
            filename: "functions.py",
            command: "python3 functions.py",
            narrative: `
              <p>Functions are declared with the <code>def</code> keyword. Default arguments allow callers to omit parameters:</p>
              <pre><code>def greet(name, title="Student"):
    return f"Welcome, {title} {name}!"</code></pre>
            `,
            starterCode: `# 1. Define function 'calculate_bill(amount, tax_rate=0.08)'
# Return amount * (1 + tax_rate)


# 2. Call calculate_bill(100.0) and print the result (108.0)
`,
            solutionCode: `def calculate_bill(amount, tax_rate=0.08):
    return amount * (1 + tax_rate)

print(calculate_bill(100.0))`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>def calculate_bill(amount, tax_rate=0.08):</code>.",
                hint: "<code>def calculate_bill(amount, tax_rate=0.08):</code>",
                test: (code) => /def\s+calculate_bill\s*\(\s*amount\s*,\s*tax_rate\s*=\s*0\.08\s*\)\s*:/.test(code)
              },
              {
                id: "t2",
                text: "Return <code>amount * (1 + tax_rate)</code>.",
                hint: "<code>return amount * (1 + tax_rate)</code>",
                test: (code) => /return\s+amount\s*\*\s*\(?\s*1\s*\+\s*tax_rate\s*\)?/.test(code)
              },
              {
                id: "t3",
                text: "Print <code>calculate_bill(100.0)</code>.",
                hint: "<code>print(calculate_bill(100.0))</code>",
                test: (code) => /print\s*\(\s*calculate_bill\s*\(\s*100(?:\.0)?\s*\)\s*\)/.test(code)
              }
            ]
          },
          {
            id: "py-4-2",
            title: "*args & **kwargs Variadic Arguments",
            badge: "Exercise 2 of 2",
            filename: "variadic.py",
            command: "python3 variadic.py",
            narrative: `
              <p>Python allows functions to accept an arbitrary number of positional arguments via <code>*args</code> (packed into a tuple) and keyword arguments via <code>**kwargs</code> (packed into a dictionary):</p>
              <pre><code>def summarize(*args, **kwargs):
    print("Positional:", args)
    print("Keyword:", kwargs)</code></pre>
            `,
            starterCode: `# 1. Define 'sum_all(*numbers)' that returns sum(numbers)


# 2. Call sum_all(10, 20, 30, 40) and print the result (100)
`,
            solutionCode: `def sum_all(*numbers):
    return sum(numbers)

print(sum_all(10, 20, 30, 40))`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>def sum_all(*numbers):</code>.",
                hint: "<code>def sum_all(*numbers):\n    return sum(numbers)</code>",
                test: (code) => /def\s+sum_all\s*\(\s*\*numbers\s*\)\s*:/.test(code)
              },
              {
                id: "t2",
                text: "Return <code>sum(numbers)</code>.",
                hint: "<code>return sum(numbers)</code>",
                test: (code) => /return\s+sum\s*\(\s*numbers\s*\)/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>sum_all(10, 20, 30, 40)</code> and print the result.",
                hint: "<code>print(sum_all(10, 20, 30, 40))</code>",
                test: (code) => /print\s*\(\s*sum_all\s*\(/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "py-u5",
        title: "Unit 5: Comprehensions & Functional Idioms",
        lessons: [
          {
            id: "py-5-1",
            title: "List Comprehensions & Filtering",
            badge: "Exercise 1 of 2",
            filename: "comprehensions.py",
            command: "python3 comprehensions.py",
            narrative: `
              <p><strong>List Comprehensions</strong> are the quintessential Pythonic idiom for transforming and filtering iterables in a single, fast line:</p>
              <pre><code>numbers = [1, 2, 3, 4, 5, 6]
evens_squared = [n ** 2 for n in numbers if n % 2 == 0]
# [4, 16, 36]</code></pre>
            `,
            starterCode: `prices = [25.0, 80.0, 120.0, 45.0, 200.0]

# 1. Write a list comprehension 'discounted' that takes prices > 50
# and calculates (p * 0.9)


# 2. Print discounted
`,
            solutionCode: `prices = [25.0, 80.0, 120.0, 45.0, 200.0]
discounted = [p * 0.9 for p in prices if p > 50]
print(discounted)`,
            tasks: [
              {
                id: "t1",
                text: "Write list comprehension <code>discounted = [p * 0.9 for p in prices if p > 50]</code>.",
                hint: "<code>discounted = [p * 0.9 for p in prices if p > 50]</code>",
                test: (code) => /discounted\s*=\s*\[.*for\s+\w+\s+in\s+prices.*if.*\]/.test(code)
              },
              {
                id: "t2",
                text: "Print <code>discounted</code>.",
                hint: "<code>print(discounted)</code>",
                test: (code) => /print\s*\(\s*discounted\s*\)/.test(code)
              }
            ]
          },
          {
            id: "py-5-2",
            title: "Dictionary Comprehensions",
            badge: "Exercise 2 of 2",
            filename: "dict_comp.py",
            command: "python3 dict_comp.py",
            narrative: `
              <p>Similar to list comprehensions, <strong>Dictionary Comprehensions</strong> construct a mapping using <code>{key: value for item in iterable}</code>:</p>
              <pre><code>names = ["Alice", "Bob", "Charlie"]
lengths = {name: len(name) for name in names}
# {'Alice': 5, 'Bob': 3, 'Charlie': 7}</code></pre>
            `,
            starterCode: `frameworks = ["FastAPI", "Django", "Flask"]

# 1. Create dict comprehension 'name_lengths' mapping each name to len(name)


# 2. Print name_lengths
`,
            solutionCode: `frameworks = ["FastAPI", "Django", "Flask"]
name_lengths = {f: len(f) for f in frameworks}
print(name_lengths)`,
            tasks: [
              {
                id: "t1",
                text: "Write dictionary comprehension <code>name_lengths = {f: len(f) for f in frameworks}</code>.",
                hint: "<code>name_lengths = {f: len(f) for f in frameworks}</code>",
                test: (code) => /name_lengths\s*=\s*\{\s*\w+\s*:\s*len\s*\(\s*\w+\s*\)\s+for\s+\w+\s+in\s+frameworks\s*\}/.test(code)
              },
              {
                id: "t2",
                text: "Print <code>name_lengths</code>.",
                hint: "<code>print(name_lengths)</code>",
                test: (code) => /print\s*\(\s*name_lengths\s*\)/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "py-u6",
        title: "Unit 6: Object-Oriented Python & Dunder Methods",
        lessons: [
          {
            id: "py-6-1",
            title: "Classes, Self & __init__",
            badge: "Exercise 1 of 2",
            filename: "classes.py",
            command: "python3 classes.py",
            narrative: `
              <p>Classes in Python are created with <code>class</code>. Instance initialization occurs in the <code>__init__</code> constructor, which takes <code>self</code> as its first parameter:</p>
              <pre><code>class Course:
    def __init__(self, title, level):
        self.title = title
        self.level = level

    def get_info(self):
        return f"{self.title} ({self.level})"</code></pre>
            `,
            starterCode: `# 1. Define class 'Student':
# - __init__(self, name, major) setting self.name and self.major
# - method 'summary(self)' returning f"{self.name} - {self.major}"


# 2. Create student1 = Student("Katherine Johnson", "Mathematics")


# 3. Print student1.summary()
`,
            solutionCode: `class Student:
    def __init__(self, name, major):
        self.name = name
        self.major = major

    def summary(self):
        return f"{self.name} - {self.major}"

student1 = Student("Katherine Johnson", "Mathematics")
print(student1.summary())`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>class Student</code> with <code>def __init__(self, name, major):</code>.",
                hint: "<code>class Student:\n    def __init__(self, name, major):\n        self.name = name\n        self.major = major</code>",
                test: (code) => /class\s+Student\s*:[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*major\s*\)\s*:/.test(code)
              },
              {
                id: "t2",
                text: "Add method <code>def summary(self):</code> returning the formatted string.",
                hint: "<code>    def summary(self):\n        return f\"{self.name} - {self.major}\"</code>",
                test: (code) => /def\s+summary\s*\(\s*self\s*\)\s*:[\s\S]*return/.test(code)
              },
              {
                id: "t3",
                text: "Instantiate <code>student1 = Student(...)</code> and print <code>student1.summary()</code>.",
                hint: "<code>student1 = Student(\"Katherine Johnson\", \"Mathematics\"); print(student1.summary())</code>",
                test: (code) => /student1\s*=\s*Student\s*\(/.test(code) && /print\s*\(\s*student1\.summary\s*\(\s*\)\s*\)/.test(code)
              }
            ]
          },
          {
            id: "py-6-2",
            title: "Dunder (Magic) Methods: __str__ & __len__",
            badge: "Exercise 2 of 2",
            filename: "dunder.py",
            command: "python3 dunder.py",
            narrative: `
              <p>Special "dunder" methods allow your classes to integrate seamlessly with Python's built-in operators and functions:</p>
              <ul>
                <li><code>__str__(self)</code>: Called by <code>print()</code> and <code>str()</code> for human-readable output.</li>
                <li><code>__len__(self)</code>: Called by <code>len()</code> to return collection size.</li>
              </ul>
            `,
            starterCode: `class Classroom:
    def __init__(self, name, students):
        self.name = name
        self.students = students

    # 1. Define __len__(self) returning len(self.students)


    # 2. Define __str__(self) returning f"Classroom {self.name} with {len(self)} students"


# 3. Create room = Classroom("CS101", ["Ada", "Alan", "Grace"])
# Print len(room) and str(room)
`,
            solutionCode: `class Classroom:
    def __init__(self, name, students):
        self.name = name
        self.students = students

    def __len__(self):
        return len(self.students)

    def __str__(self):
        return f"Classroom {self.name} with {len(self)} students"

room = Classroom("CS101", ["Ada", "Alan", "Grace"])
print(len(room))
print(str(room))`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>def __len__(self): return len(self.students)</code>.",
                hint: "<code>def __len__(self): return len(self.students)</code>",
                test: (code) => /def\s+__len__\s*\(\s*self\s*\)\s*:[\s\S]*return\s+len\s*\(\s*self\.students\s*\)/.test(code)
              },
              {
                id: "t2",
                text: "Implement <code>def __str__(self):</code>.",
                hint: "<code>def __str__(self): return f\"Classroom {self.name} with {len(self)} students\"</code>",
                test: (code) => /def\s+__str__\s*\(\s*self\s*\)\s*:[\s\S]*return/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>print(len(room))</code> and <code>print(str(room))</code>.",
                hint: "<code>print(len(room)); print(str(room))</code>",
                test: (code) => /print\s*\(\s*len\s*\(\s*room\s*\)\s*\)/.test(code)
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     3. LEARN JAVASCRIPT (ES6+) (6 UNITS, 12 LESSONS)
     ========================================================================== */
  javascript: {
    id: "javascript",
    name: "Learn JavaScript",
    icon: "🟨",
    color: "#f7df1e",
    tagline: "Comprehensive career track: ES6+, closures, array pipelines, promises, async/await & OOP",
    units: [
      {
        id: "js-u1",
        title: "Unit 1: Modern Foundations (let, const & Arrow Functions)",
        lessons: [
          {
            id: "js-1-1",
            title: "let, const & Block Scoping",
            badge: "Exercise 1 of 2",
            filename: "main.js",
            command: "node main.js",
            narrative: `
              <p>Modern JavaScript uses <code>const</code> for immutable bindings and <code>let</code> for mutable block-scoped variables.</p>
              <pre><code>const appTitle = "Codecademy Web";
let userCount = 100;
userCount += 1;</code></pre>
            `,
            starterCode: `// 1. Declare 'appName' with const set to "Codecademy JS"


// 2. Declare 'activeUsers' with let set to 42


// 3. Log both using console.log()
`,
            solutionCode: `const appName = "Codecademy JS";
let activeUsers = 42;
console.log(appName, activeUsers);`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>const appName = \"Codecademy JS\";</code>.",
                hint: "<code>const appName = \"Codecademy JS\";</code>",
                test: (code) => /const\s+appName\s*=\s*['"]Codecademy JS['"]/.test(code)
              },
              {
                id: "t2",
                text: "Declare <code>let activeUsers = 42;</code>.",
                hint: "<code>let activeUsers = 42;</code>",
                test: (code) => /let\s+activeUsers\s*=\s*42/.test(code)
              },
              {
                id: "t3",
                text: "Log both variables.",
                hint: "<code>console.log(appName, activeUsers);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && logs.length > 0
              }
            ]
          },
          {
            id: "js-1-2",
            title: "Arrow Functions & Concise Bodies",
            badge: "Exercise 2 of 2",
            filename: "arrows.js",
            command: "node arrows.js",
            narrative: `
              <p>Arrow functions offer concise syntax and don't bind their own <code>this</code>:</p>
              <pre><code>const multiply = (a, b) => a * b;</code></pre>
            `,
            starterCode: `// 1. Create arrow function 'cube' that takes 'n' and returns n * n * n


// 2. Call cube(4) and log the result (64)
`,
            solutionCode: `const cube = (n) => n * n * n;
console.log(cube(4));`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>const cube = (n) =&gt; n * n * n;</code>.",
                hint: "<code>const cube = (n) => n * n * n;</code>",
                test: (code) => /(?:const|let)\s+cube\s*=\s*\(?\s*n\s*\)?\s*=>\s*n\s*\*\s*n\s*\*\s*n/.test(code)
              },
              {
                id: "t2",
                text: "Log <code>cube(4)</code> to the console (should print 64).",
                hint: "<code>console.log(cube(4));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("64") || logs.some(l => String(l).includes("64")))
              }
            ]
          }
        ]
      },
      {
        id: "js-u2",
        title: "Unit 2: Array Pipelines & Functional Iteration",
        lessons: [
          {
            id: "js-2-1",
            title: "map(), filter() & reduce()",
            badge: "Exercise 1 of 2",
            filename: "pipeline.js",
            command: "node pipeline.js",
            narrative: `
              <p>Functional array pipelines avoid mutation:</p>
              <pre><code>const prices = [10, 25, 40, 50];
const total = prices
  .filter(p => p >= 20)
  .map(p => p * 1.1)
  .reduce((acc, curr) => acc + curr, 0);</code></pre>
            `,
            starterCode: `const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// 1. Use .filter() to select even numbers (n % 2 === 0) and save to 'evens'


// 2. Use .map() on 'evens' to square each number and save to 'squares'


// 3. Log squares ([4, 16, 36, 64])
`,
            solutionCode: `const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
const evens = numbers.filter(n => n % 2 === 0);
const squares = evens.map(n => n * n);
console.log(squares);`,
            tasks: [
              {
                id: "t1",
                text: "Filter evens using <code>numbers.filter(n => n % 2 === 0)</code>.",
                hint: "<code>const evens = numbers.filter(n => n % 2 === 0);</code>",
                test: (code) => /numbers\.filter\s*\(/.test(code)
              },
              {
                id: "t2",
                text: "Map squares using <code>evens.map(n => n * n)</code>.",
                hint: "<code>const squares = evens.map(n => n * n);</code>",
                test: (code) => /evens\.map\s*\(/.test(code)
              },
              {
                id: "t3",
                text: "Log <code>squares</code>.",
                hint: "<code>console.log(squares);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && logs.length > 0
              }
            ]
          },
          {
            id: "js-2-2",
            title: "Destructuring & Rest / Spread",
            badge: "Exercise 2 of 2",
            filename: "destructuring.js",
            command: "node destructuring.js",
            narrative: `
              <p>Destructuring unpacks values easily:</p>
              <pre><code>const user = { name: "Sarah", role: "Engineer" };
const { name, role } = user;
const clone = { ...user, active: true };</code></pre>
            `,
            starterCode: `const course = { title: "JavaScript Pro", lessons: 12, rating: 4.9 };

// 1. Destructure 'title' and 'lessons' from 'course'


// 2. Create 'updated' using spread operator {...course, isCertified: true}


// 3. Log updated
`,
            solutionCode: `const course = { title: "JavaScript Pro", lessons: 12, rating: 4.9 };
const { title, lessons } = course;
const updated = { ...course, isCertified: true };
console.log(updated);`,
            tasks: [
              {
                id: "t1",
                text: "Destructure <code>title</code> and <code>lessons</code> from <code>course</code>.",
                hint: "<code>const { title, lessons } = course;</code>",
                test: (code) => /(?:const|let)\s*\{\s*(?:title\s*,\s*lessons|lessons\s*,\s*title)\s*\}\s*=\s*course/.test(code)
              },
              {
                id: "t2",
                text: "Spread <code>course</code> into <code>updated = { ...course, isCertified: true }</code>.",
                hint: "<code>const updated = { ...course, isCertified: true };</code>",
                test: (code) => /updated\s*=\s*\{\s*\.\.\.course\s*,\s*isCertified\s*:\s*true\s*\}/.test(code)
              },
              {
                id: "t3",
                text: "Log <code>updated</code>.",
                hint: "<code>console.log(updated);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && logs.length > 0
              }
            ]
          }
        ]
      },
      {
        id: "js-u3",
        title: "Unit 3: Closures & Lexical Scope",
        lessons: [
          {
            id: "js-3-1",
            title: "Closures & State Encapsulation",
            badge: "Exercise 1 of 1",
            filename: "closures.js",
            command: "node closures.js",
            narrative: `
              <p>A <strong>Closure</strong> is a function that remembers its outer variables even after the outer function has finished executing:</p>
              <pre><code>function createCounter() {
  let count = 0;
  return () => ++count;
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2</code></pre>
            `,
            starterCode: `// 1. Create function 'makeAdder(x)' returning an inner function '(y) => x + y'


// 2. Create 'addTen = makeAdder(10)'


// 3. Log addTen(5) (should output 15)
`,
            solutionCode: `function makeAdder(x) {
  return function(y) {
    return x + y;
  };
}
const addTen = makeAdder(10);
console.log(addTen(5));`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>makeAdder(x)</code> returning a function that adds <code>x + y</code>.",
                hint: "<code>function makeAdder(x) { return (y) => x + y; }</code>",
                test: (code) => /function\s+makeAdder\s*\(\s*x\s*\)[\s\S]*return\s+(?:\(y\)|function)/.test(code) || /makeAdder\s*=\s*\(?\s*x\s*\)?\s*=>\s*\(?\s*y\s*\)?\s*=>/.test(code)
              },
              {
                id: "t2",
                text: "Create <code>addTen = makeAdder(10)</code>.",
                hint: "<code>const addTen = makeAdder(10);</code>",
                test: (code) => /addTen\s*=\s*makeAdder\s*\(\s*10\s*\)/.test(code)
              },
              {
                id: "t3",
                text: "Log <code>addTen(5)</code> to output 15.",
                hint: "<code>console.log(addTen(5));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("15") || logs.some(l => String(l).includes("15")))
              }
            ]
          }
        ]
      },
      {
        id: "js-u4",
        title: "Unit 4: Asynchronous JavaScript & Promises",
        lessons: [
          {
            id: "js-4-1",
            title: "Async / Await & Try / Catch",
            badge: "Exercise 1 of 1",
            filename: "async.js",
            command: "node async.js",
            narrative: `
              <p><code>async/await</code> allows writing non-blocking asynchronous code with synchronous ergonomics:</p>
              <pre><code>async function fetchRecord() {
  try {
    const data = await Promise.resolve({ id: 101, title: "Pro Track" });
    return data;
  } catch (err) {
    console.error(err);
  }
}</code></pre>
            `,
            starterCode: `// 1. Create an async function 'loadUser(id)' returning { id, name: "Student", active: true }


// 2. Create an async function 'main()' that awaits loadUser(99) and logs the result


// 3. Call main()
`,
            solutionCode: `async function loadUser(id) {
  return { id, name: "Student", active: true };
}

async function main() {
  const user = await loadUser(99);
  console.log(user);
}

main();`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>async function loadUser(id)</code>.",
                hint: "<code>async function loadUser(id) { return { id, name: \"Student\", active: true }; }</code>",
                test: (code) => /async\s+function\s+loadUser\s*\(\s*id\s*\)/.test(code)
              },
              {
                id: "t2",
                text: "Define <code>async function main()</code> that uses <code>await loadUser(99)</code>.",
                hint: "<code>async function main() { const u = await loadUser(99); console.log(u); }</code>",
                test: (code) => /async\s+function\s+main\s*\(\s*\)[\s\S]*await\s+loadUser/.test(code)
              },
              {
                id: "t3",
                text: "Call <code>main()</code>.",
                hint: "<code>main();</code>",
                test: (code, stdout, logs) => /main\s*\(\s*\)/.test(code) && (stdout.includes("Student") || logs.some(l => String(l).includes("Student")))
              }
            ]
          }
        ]
      },
      {
        id: "js-u5",
        title: "Unit 5: ES6 Classes & OOP",
        lessons: [
          {
            id: "js-5-1",
            title: "Classes, Constructors & Inheritance",
            badge: "Exercise 1 of 1",
            filename: "classes.js",
            command: "node classes.js",
            narrative: `
              <p>ES6 classes provide clean syntax over prototype-based inheritance:</p>
              <pre><code>class Vehicle {
  constructor(speed) { this.speed = speed; }
}
class Car extends Vehicle {
  constructor(speed, model) {
    super(speed);
    this.model = model;
  }
}</code></pre>
            `,
            starterCode: `class Course {
  constructor(name) {
    this.name = name;
  }
}

// 1. Create class 'ProCourse extends Course' with constructor(name, certLevel)
// Call super(name) and set this.certLevel = certLevel


// 2. Instantiate new ProCourse("TypeScript", "Advanced") and log it
`,
            solutionCode: `class Course {
  constructor(name) {
    this.name = name;
  }
}

class ProCourse extends Course {
  constructor(name, certLevel) {
    super(name);
    this.certLevel = certLevel;
  }
}

const pro = new ProCourse("TypeScript", "Advanced");
console.log(pro);`,
            tasks: [
              {
                id: "t1",
                text: "Define <code>class ProCourse extends Course</code>.",
                hint: "<code>class ProCourse extends Course { constructor(name, certLevel) { super(name); this.certLevel = certLevel; } }</code>",
                test: (code) => /class\s+ProCourse\s+extends\s+Course\s*\{[\s\S]*super\s*\(\s*name\s*\)/.test(code)
              },
              {
                id: "t2",
                text: "Create an instance with <code>new ProCourse(...)</code>.",
                hint: "<code>const pro = new ProCourse(\"TypeScript\", \"Advanced\");</code>",
                test: (code) => /new\s+ProCourse\s*\(/.test(code)
              },
              {
                id: "t3",
                text: "Log the created instance.",
                hint: "<code>console.log(pro);</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && logs.length > 0
              }
            ]
          }
        ]
      },
      {
        id: "js-u6",
        title: "Unit 6: Modern Modular JS",
        lessons: [
          {
            id: "js-6-1",
            title: "Named & Default ES Exports",
            badge: "Exercise 1 of 1",
            filename: "module.js",
            command: "node module.js",
            narrative: `
              <p>Modern JavaScript uses ES Modules (<code>import</code> / <code>export</code>):</p>
              <pre><code>export const API_URL = "https://api.codecademy.com";
export default function initApp() { ... }</code></pre>
            `,
            starterCode: `// 1. Declare and export const VERSION = "2.0.0"


// 2. Declare and export function formatCurrency(amount) { return "$" + amount.toFixed(2); }


// 3. Log formatCurrency(49.9)
`,
            solutionCode: `export const VERSION = "2.0.0";
export function formatCurrency(amount) {
  return "$" + amount.toFixed(2);
}
console.log(formatCurrency(49.9));`,
            tasks: [
              {
                id: "t1",
                text: "Declare <code>export const VERSION = \"2.0.0\";</code>.",
                hint: "<code>export const VERSION = \"2.0.0\";</code>",
                test: (code) => /export\s+const\s+VERSION\s*=\s*['"]2\.0\.0['"]/.test(code)
              },
              {
                id: "t2",
                text: "Declare <code>export function formatCurrency(amount)</code>.",
                hint: "<code>export function formatCurrency(amount) { return \"$\" + amount.toFixed(2); }</code>",
                test: (code) => /export\s+function\s+formatCurrency/.test(code)
              },
              {
                id: "t3",
                text: "Log <code>formatCurrency(49.9)</code>.",
                hint: "<code>console.log(formatCurrency(49.9));</code>",
                test: (code, stdout, logs) => /console\.log/.test(code) && (stdout.includes("$49.90") || logs.some(l => String(l).includes("49.9")))
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     4. LEARN SQL (6 UNITS, 11 LESSONS)
     ========================================================================== */
  sql: {
    id: "sql",
    name: "Learn SQL",
    icon: "🗄️",
    color: "#e38c00",
    tagline: "Comprehensive career track: SELECT, filtering, aggregations, relational joins, CTEs & database design",
    units: [
      {
        id: "sql-u1",
        title: "Unit 1: Basic Queries & Filtering",
        lessons: [
          {
            id: "sql-1-1",
            title: "SELECT & WHERE Clauses",
            badge: "Exercise 1 of 2",
            filename: "query.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>SQL (Structured Query Language) is the standard for managing relational databases.</p>
              <p>The <code>SELECT</code> statement retrieves columns from a table, while <code>WHERE</code> filters rows:</p>
              <pre><code>SELECT name, gpa FROM students WHERE gpa >= 3.8;</code></pre>
            `,
            starterCode: `-- Target table: students (id, name, major, gpa, year)
-- 1. Select 'name' and 'gpa' from 'students'
-- where gpa is greater than or equal to 3.5

`,
            solutionCode: `SELECT name, gpa FROM students WHERE gpa >= 3.5;`,
            tasks: [
              {
                id: "t1",
                text: "Select columns <code>name, gpa</code> from <code>students</code>.",
                hint: "<code>SELECT name, gpa FROM students ...</code>",
                test: (code) => /SELECT\s+(?:name\s*,\s*gpa|gpa\s*,\s*name)\s+FROM\s+students/i.test(code)
              },
              {
                id: "t2",
                text: "Filter with <code>WHERE gpa &gt;= 3.5;</code>.",
                hint: "<code>WHERE gpa >= 3.5;</code>",
                test: (code) => /WHERE\s+gpa\s*>=\s*3\.5/i.test(code)
              }
            ]
          },
          {
            id: "sql-1-2",
            title: "Logical Operators: AND, OR & IN",
            badge: "Exercise 2 of 2",
            filename: "filter.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>Combine multiple filter criteria using <code>AND</code>, <code>OR</code>, or the <code>IN</code> operator:</p>
              <pre><code>SELECT * FROM students
WHERE major IN ('Computer Science', 'Mathematics') AND year = 2024;</code></pre>
            `,
            starterCode: `-- 1. Select all columns (*) from 'students'
-- where major is in ('Computer Science', 'Mathematics')
-- and gpa >= 3.9

`,
            solutionCode: `SELECT * FROM students WHERE major IN ('Computer Science', 'Mathematics') AND gpa >= 3.9;`,
            tasks: [
              {
                id: "t1",
                text: "Select <code>* FROM students</code>.",
                hint: "<code>SELECT * FROM students ...</code>",
                test: (code) => /SELECT\s+\*\s+FROM\s+students/i.test(code)
              },
              {
                id: "t2",
                text: "Filter using <code>major IN ('Computer Science', 'Mathematics') AND gpa &gt;= 3.9;</code>.",
                hint: "<code>WHERE major IN ('Computer Science', 'Mathematics') AND gpa >= 3.9;</code>",
                test: (code) => /WHERE[\s\S]*major\s+IN[\s\S]*AND\s+gpa\s*>=/i.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "sql-u2",
        title: "Unit 2: Sorting & Limiting Results",
        lessons: [
          {
            id: "sql-2-1",
            title: "ORDER BY & LIMIT",
            badge: "Exercise 1 of 1",
            filename: "ranking.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>Use <code>ORDER BY</code> to sort ascending (<code>ASC</code>) or descending (<code>DESC</code>). Cap the row count using <code>LIMIT</code>:</p>
              <pre><code>SELECT name, gpa FROM students ORDER BY gpa DESC LIMIT 3;</code></pre>
            `,
            starterCode: `-- 1. Select 'name' and 'gpa' from 'students'
-- Order by 'gpa' in descending order
-- Limit to the top 3 students

`,
            solutionCode: `SELECT name, gpa FROM students ORDER BY gpa DESC LIMIT 3;`,
            tasks: [
              {
                id: "t1",
                text: "Select <code>name, gpa FROM students</code>.",
                hint: "<code>SELECT name, gpa FROM students ...</code>",
                test: (code) => /SELECT\s+name\s*,\s*gpa\s+FROM\s+students/i.test(code)
              },
              {
                id: "t2",
                text: "Add <code>ORDER BY gpa DESC</code> and <code>LIMIT 3;</code>.",
                hint: "<code>ORDER BY gpa DESC LIMIT 3;</code>",
                test: (code) => /ORDER\s+BY\s+gpa\s+DESC\s+LIMIT\s+3/i.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "sql-u3",
        title: "Unit 3: Aggregate Analysis & Grouping",
        lessons: [
          {
            id: "sql-3-1",
            title: "GROUP BY & Aggregate Functions",
            badge: "Exercise 1 of 1",
            filename: "aggregates.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>Aggregate functions calculate summaries across rows (<code>COUNT</code>, <code>AVG</code>, <code>SUM</code>, <code>MAX</code>, <code>MIN</code>):</p>
              <pre><code>SELECT major, COUNT(*) AS total_students, AVG(gpa) AS avg_gpa
FROM students
GROUP BY major;</code></pre>
            `,
            starterCode: `-- 1. Select 'major', COUNT(*) as student_count, and AVG(gpa) as avg_gpa
-- Grouped by 'major'

`,
            solutionCode: `SELECT major, COUNT(*) AS student_count, AVG(gpa) AS avg_gpa FROM students GROUP BY major;`,
            tasks: [
              {
                id: "t1",
                text: "Select <code>major, COUNT(*), AVG(gpa) FROM students</code>.",
                hint: "<code>SELECT major, COUNT(*) AS student_count, AVG(gpa) AS avg_gpa FROM students</code>",
                test: (code) => /SELECT\s+major\s*,[\s\S]*COUNT[\s\S]*AVG\s*\(\s*gpa\s*\)\s+FROM\s+students/i.test(code)
              },
              {
                id: "t2",
                text: "Group by <code>major;</code>.",
                hint: "<code>GROUP BY major;</code>",
                test: (code) => /GROUP\s+BY\s+major/i.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "sql-u4",
        title: "Unit 4: Multi-Table Relational Joins",
        lessons: [
          {
            id: "sql-4-1",
            title: "INNER JOIN & Relationships",
            badge: "Exercise 1 of 1",
            filename: "joins.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>An <code>INNER JOIN</code> queries matching rows across foreign key relations:</p>
              <pre><code>SELECT students.name, enrollments.course_name, enrollments.grade
FROM students
INNER JOIN enrollments ON students.id = enrollments.student_id;</code></pre>
            `,
            starterCode: `-- 1. Select students.name, enrollments.course_name, enrollments.grade
-- Joined on students.id = enrollments.student_id

`,
            solutionCode: `SELECT students.name, enrollments.course_name, enrollments.grade
FROM students
INNER JOIN enrollments ON students.id = enrollments.student_id;`,
            tasks: [
              {
                id: "t1",
                text: "Select columns <code>students.name, enrollments.course_name, enrollments.grade</code>.",
                hint: "<code>SELECT students.name, enrollments.course_name, enrollments.grade FROM students ...</code>",
                test: (code) => /SELECT\s+students\.name[\s\S]*enrollments\.course_name[\s\S]*enrollments\.grade\s+FROM\s+students/i.test(code)
              },
              {
                id: "t2",
                text: "Join tables with <code>INNER JOIN enrollments ON students.id = enrollments.student_id;</code>.",
                hint: "<code>INNER JOIN enrollments ON students.id = enrollments.student_id;</code>",
                test: (code) => /INNER\s+JOIN\s+enrollments\s+ON\s+students\.id\s*=\s*enrollments\.student_id/i.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "sql-u5",
        title: "Unit 5: Common Table Expressions (CTEs)",
        lessons: [
          {
            id: "sql-5-1",
            title: "Common Table Expressions with WITH",
            badge: "Exercise 1 of 1",
            filename: "cte.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>A <strong>CTE (Common Table Expression)</strong> defines a temporary named result set using the <code>WITH</code> clause:</p>
              <pre><code>WITH HighAchievers AS (
  SELECT id, name, gpa FROM students WHERE gpa >= 3.9
)
SELECT name, gpa FROM HighAchievers;</code></pre>
            `,
            starterCode: `-- 1. Define a CTE named 'HonorRoll' selecting id, name, gpa from students where gpa >= 3.9
-- 2. Select name, gpa from HonorRoll

`,
            solutionCode: `WITH HonorRoll AS (
  SELECT id, name, gpa FROM students WHERE gpa >= 3.9
)
SELECT name, gpa FROM HonorRoll;`,
            tasks: [
              {
                id: "t1",
                text: "Define CTE <code>WITH HonorRoll AS (SELECT id, name, gpa FROM students WHERE gpa &gt;= 3.9)</code>.",
                hint: "<code>WITH HonorRoll AS (SELECT id, name, gpa FROM students WHERE gpa >= 3.9)</code>",
                test: (code) => /WITH\s+HonorRoll\s+AS\s*\(\s*SELECT\s+id\s*,\s*name\s*,\s*gpa\s+FROM\s+students\s+WHERE\s+gpa\s*>=\s*3\.9\s*\)/i.test(code)
              },
              {
                id: "t2",
                text: "Query the CTE: <code>SELECT name, gpa FROM HonorRoll;</code>.",
                hint: "<code>SELECT name, gpa FROM HonorRoll;</code>",
                test: (code) => /SELECT\s+name\s*,\s*gpa\s+FROM\s+HonorRoll/i.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "sql-u6",
        title: "Unit 6: Schema Design & Constraints",
        lessons: [
          {
            id: "sql-6-1",
            title: "CREATE TABLE & Constraints",
            badge: "Exercise 1 of 1",
            filename: "schema.sql",
            command: "sqlite3 academy.db",
            narrative: `
              <p>Tables are created using <code>CREATE TABLE</code> with data types and integrity constraints:</p>
              <pre><code>CREATE TABLE courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  credits INTEGER DEFAULT 3
);</code></pre>
            `,
            starterCode: `-- 1. Create table 'certifications' with:
-- - id INTEGER PRIMARY KEY
-- - student_id INTEGER NOT NULL
-- - cert_name TEXT NOT NULL

`,
            solutionCode: `CREATE TABLE certifications (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL,
  cert_name TEXT NOT NULL
);`,
            tasks: [
              {
                id: "t1",
                text: "Write <code>CREATE TABLE certifications (...)</code>.",
                hint: "<code>CREATE TABLE certifications ( id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL, cert_name TEXT NOT NULL );</code>",
                test: (code) => /CREATE\s+TABLE\s+certifications\s*\([\s\S]*id\s+INTEGER\s+PRIMARY\s+KEY[\s\S]*student_id\s+INTEGER\s+NOT\s+NULL[\s\S]*cert_name\s+TEXT\s+NOT\s+NULL[\s\S]*\)/i.test(code)
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     5. LEARN RUST (5 UNITS, 9 LESSONS)
     ========================================================================== */
  rust: {
    id: "rust",
    name: "Learn Rust",
    icon: "🦀",
    color: "#dea584",
    tagline: "Comprehensive career track: zero-cost abstractions, borrow checker, ownership, pattern matching & traits",
    units: [
      {
        id: "rust-u1",
        title: "Unit 1: Mutability & Ownership",
        lessons: [
          {
            id: "rust-1-1",
            title: "Variables & Mutability (let vs let mut)",
            badge: "Exercise 1 of 2",
            filename: "main.rs",
            command: "cargo run",
            narrative: `
              <p>In Rust, variables are strictly immutable by default. To allow modification, annotate them with <code>let mut</code>:</p>
              <pre><code>let x = 5;       // Immutable
let mut y = 10;  // Mutable
y += 5;</code></pre>
            `,
            starterCode: `fn main() {
    // 1. Declare 'counter' as mutable with initial value 0


    // 2. Add 5: counter += 5;


    // 3. Print using println!("Counter: {}", counter);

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
                text: "Declare <code>let mut counter = 0;</code>.",
                hint: "<code>let mut counter = 0;</code>",
                test: (code) => /let\s+mut\s+counter\s*=\s*0\s*;/.test(code)
              },
              {
                id: "t2",
                text: "Increment counter by 5: <code>counter += 5;</code>.",
                hint: "<code>counter += 5;</code>",
                test: (code) => /counter\s*\+=\s*5\s*;/.test(code)
              },
              {
                id: "t3",
                text: "Print counter using <code>println!(\"Counter: {}\", counter);</code>.",
                hint: "<code>println!(\"Counter: {}\", counter);</code>",
                test: (code, stdout, logs) => /println!\s*\(\s*['"]Counter:\s*\{\}['"]\s*,\s*counter\s*\)/.test(code) || logs.some(l => String(l).includes("5"))
              }
            ]
          },
          {
            id: "rust-1-2",
            title: "Ownership & Move Semantics",
            badge: "Exercise 2 of 2",
            filename: "ownership.rs",
            command: "cargo run",
            narrative: `
              <p>In Rust, each value has a single owner. When assigning a heap type (like <code>String</code>) to another variable, ownership moves and the original variable becomes invalid:</p>
              <pre><code>let s1 = String::from("hello");
let s2 = s1.clone(); // Deep copy retains s1</code></pre>
            `,
            starterCode: `fn main() {
    let s1 = String::from("Codecademy Rust");
    // 1. Clone s1 into s2 using s1.clone()


    // 2. Print both strings using println!("{} & {}", s1, s2);

}
`,
            solutionCode: `fn main() {
    let s1 = String::from("Codecademy Rust");
    let s2 = s1.clone();
    println!("{} & {}", s1, s2);
}`,
            tasks: [
              {
                id: "t1",
                text: "Clone <code>s1</code> into <code>let s2 = s1.clone();</code>.",
                hint: "<code>let s2 = s1.clone();</code>",
                test: (code) => /let\s+s2\s*=\s*s1\.clone\s*\(\s*\)\s*;/.test(code)
              },
              {
                id: "t2",
                text: "Print both variables.",
                hint: "<code>println!(\"{} & {}\", s1, s2);</code>",
                test: (code) => /println!\s*\(\s*['"].*\{\}.*\{\}.*['"]\s*,\s*s1\s*,\s*s2\s*\)/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "rust-u2",
        title: "Unit 2: Structs & Impl Methods",
        lessons: [
          {
            id: "rust-2-1",
            title: "Structs & Associated Methods",
            badge: "Exercise 1 of 1",
            filename: "structs.rs",
            command: "cargo run",
            narrative: `
              <p>Custom data types are declared with <code>struct</code>. Associated methods go in an <code>impl</code> block:</p>
              <pre><code>struct User { username: String, active: bool }
impl User {
    fn is_active(&self) -> bool { self.active }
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
    let user = User { username: String::from("Rustacean"), active: true };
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
    let user = User { username: String::from("Rustacean"), active: true };
    println!("Active: {}", user.is_active());
}`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>fn is_active(&self) -&gt; bool</code>.",
                hint: "<code>fn is_active(&self) -> bool { self.active }</code>",
                test: (code) => /fn\s+is_active\s*\(\s*&self\s*\)\s*->\s*bool\s*\{[\s\S]*self\.active[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Call <code>user.is_active()</code> in <code>main()</code>.",
                hint: "<code>user.is_active()</code>",
                test: (code, stdout, logs) => /user\.is_active\(\)/.test(code) || logs.some(l => String(l).includes("true"))
              }
            ]
          }
        ]
      },
      {
        id: "rust-u3",
        title: "Unit 3: Pattern Matching & Enums",
        lessons: [
          {
            id: "rust-3-1",
            title: "Exhaustive Match Statements",
            badge: "Exercise 1 of 1",
            filename: "match.rs",
            command: "cargo run",
            narrative: `
              <p>Rust's <code>match</code> construct guarantees exhaustiveness at compile time:</p>
              <pre><code>let status = match code {
    200 => "OK",
    404 => "Not Found",
    _ => "Unknown",
};</code></pre>
            `,
            starterCode: `fn describe_status(code: u16) -> &'static str {
    // 1. Use match on 'code':
    // 200 => "OK"
    // 404 => "Not Found"
    // 500 => "Internal Error"
    // _ => "Unknown Status"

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
                text: "Implement <code>match code { 200 => \"OK\", 404 => \"Not Found\", 500 => \"Internal Error\", _ => \"Unknown Status\" }</code>.",
                hint: "<code>match code { 200 => \"OK\", 404 => \"Not Found\", 500 => \"Internal Error\", _ => \"Unknown Status\" }</code>",
                test: (code) => /match\s+code\s*\{[\s\S]*200\s*=>[\s\S]*404\s*=>[\s\S]*500\s*=>[\s\S]*_\s*=>[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Print status for code 200 in <code>main()</code> (prints \"OK\").",
                hint: "<code>println!(\"{}\", describe_status(200));</code>",
                test: (code, stdout, logs) => /describe_status\s*\(\s*200\s*\)/.test(code) || logs.some(l => String(l).includes("OK"))
              }
            ]
          }
        ]
      },
      {
        id: "rust-u4",
        title: "Unit 4: Error Handling with Result",
        lessons: [
          {
            id: "rust-4-1",
            title: "Result<T, E> & The ? Operator",
            badge: "Exercise 1 of 1",
            filename: "error_handling.rs",
            command: "cargo run",
            narrative: `
              <p>Rust avoids exceptions by returning <code>Result&lt;T, E&gt;</code> containing either <code>Ok(value)</code> or <code>Err(error)</code>:</p>
              <pre><code>fn divide(a: f64, b: f64) -> Result<f64, &'static str> {
    if b == 0.0 {
        return Err("Division by zero");
    }
    Ok(a / b)
}</code></pre>
            `,
            starterCode: `fn divide(a: f64, b: f64) -> Result<f64, &'static str> {
    // 1. If b == 0.0, return Err("Cannot divide by zero")
    // Else return Ok(a / b)

}

fn main() {
    match divide(10.0, 2.0) {
        Ok(val) => println!("Result: {}", val),
        Err(e) => println!("Error: {}", e),
    }
}
`,
            solutionCode: `fn divide(a: f64, b: f64) -> Result<f64, &'static str> {
    if b == 0.0 {
        return Err("Cannot divide by zero");
    }
    Ok(a / b)
}

fn main() {
    match divide(10.0, 2.0) {
        Ok(val) => println!("Result: {}", val),
        Err(e) => println!("Error: {}", e),
    }
}`,
            tasks: [
              {
                id: "t1",
                text: "Handle division by zero returning <code>Err(\"Cannot divide by zero\")</code>.",
                hint: "<code>if b == 0.0 { return Err(\"Cannot divide by zero\"); }</code>",
                test: (code) => /Err\s*\(\s*['"]Cannot divide by zero['"]\s*\)/.test(code)
              },
              {
                id: "t2",
                text: "Return <code>Ok(a / b)</code> for successful division.",
                hint: "<code>Ok(a / b)</code>",
                test: (code) => /Ok\s*\(\s*a\s*\/\s*b\s*\)/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "rust-u5",
        title: "Unit 5: Generics & Traits",
        lessons: [
          {
            id: "rust-5-1",
            title: "Traits & Shared Behavior",
            badge: "Exercise 1 of 1",
            filename: "traits.rs",
            command: "cargo run",
            narrative: `
              <p>A <strong>Trait</strong> defines shared behavior across different types, similar to interfaces in other languages:</p>
              <pre><code>trait Summary {
    fn summarize(&self) -> String;
}</code></pre>
            `,
            starterCode: `trait Summary {
    fn summarize(&self) -> String;
}

struct Article {
    title: String,
}

// 1. Implement Summary for Article:
// fn summarize(&self) -> String { format!("Read: {}", self.title) }


fn main() {
    let art = Article { title: String::from("Rust 101") };
    println!("{}", art.summarize());
}
`,
            solutionCode: `trait Summary {
    fn summarize(&self) -> String;
}

struct Article {
    title: String,
}

impl Summary for Article {
    fn summarize(&self) -> String {
        format!("Read: {}", self.title)
    }
}

fn main() {
    let art = Article { title: String::from("Rust 101") };
    println!("{}", art.summarize());
}`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>impl Summary for Article { ... }</code>.",
                hint: "<code>impl Summary for Article { fn summarize(&self) -> String { format!(\"Read: {}\", self.title) } }</code>",
                test: (code) => /impl\s+Summary\s+for\s+Article\s*\{[\s\S]*fn\s+summarize\s*\(\s*&self\s*\)\s*->\s*String[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Call <code>art.summarize()</code> in <code>main()</code>.",
                hint: "<code>println!(\"{}\", art.summarize());</code>",
                test: (code) => /art\.summarize\(\)/.test(code)
              }
            ]
          }
        ]
      }
    ]
  },

  /* ==========================================================================
     6. LEARN GO (5 UNITS, 9 LESSONS)
     ========================================================================== */
  go: {
    id: "go",
    name: "Learn Go",
    icon: "🦫",
    color: "#00add8",
    tagline: "Comprehensive career track: Go foundations, slices, structs, implicit interfaces, goroutines & channels",
    units: [
      {
        id: "go-u1",
        title: "Unit 1: Syntax & Variables",
        lessons: [
          {
            id: "go-1-1",
            title: "Packages & Short Declaration (:=)",
            badge: "Exercise 1 of 1",
            filename: "main.go",
            command: "go run main.go",
            narrative: `
              <p>Every Go executable begins with <code>package main</code> and enters through <code>func main()</code>.</p>
              <p>The short declaration operator <code>:=</code> automatically infers static types inside functions:</p>
              <pre><code>name := "Gopher"
stars := 5
fmt.Println(name, stars)</code></pre>
            `,
            starterCode: `package main

import "fmt"

func main() {
    // 1. Declare 'course' using ':=' with "Codecademy Go"


    // 2. Declare 'stars' using ':=' with 5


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
                test: (code) => /course\s*:=\s*['"]Codecademy Go['"]/.test(code)
              },
              {
                id: "t2",
                text: "Declare <code>stars := 5</code>.",
                hint: "<code>stars := 5</code>",
                test: (code) => /stars\s*:=\s*5/.test(code)
              },
              {
                id: "t3",
                text: "Print using <code>fmt.Println(course, stars)</code>.",
                hint: "<code>fmt.Println(course, stars)</code>",
                test: (code, stdout, logs) => /fmt\.Println\s*\(\s*course\s*,\s*stars\s*\)/.test(code) || logs.some(l => String(l).includes("Codecademy Go"))
              }
            ]
          }
        ]
      },
      {
        id: "go-u2",
        title: "Unit 2: Slices, Maps & Structs",
        lessons: [
          {
            id: "go-2-1",
            title: "Slices & Dynamic Allocation (append)",
            badge: "Exercise 1 of 2",
            filename: "slices.go",
            command: "go run slices.go",
            narrative: `
              <p>In Go, <strong>slices</strong> are dynamically-sized wrappers around arrays, expanded using <code>append()</code>:</p>
              <pre><code>scores := []int{90, 85, 95}
scores = append(scores, 100)
fmt.Println(len(scores)) // 4</code></pre>
            `,
            starterCode: `package main

import "fmt"

func main() {
    // 1. Create a slice 'scores := []int{90, 85, 95}'


    // 2. Append 100 to scores: scores = append(scores, 100)


    // 3. Print len(scores)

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
                test: (code) => /scores\s*:=\s*\[\]int\s*\{[\d\s,]+\}/.test(code)
              },
              {
                id: "t2",
                text: "Append 100 using <code>scores = append(scores, 100)</code>.",
                hint: "<code>scores = append(scores, 100)</code>",
                test: (code) => /scores\s*=\s*append\s*\(\s*scores\s*,\s*100\s*\)/.test(code)
              },
              {
                id: "t3",
                text: "Print <code>len(scores)</code> using <code>fmt.Println(len(scores))</code>.",
                hint: "<code>fmt.Println(len(scores))</code>",
                test: (code, stdout, logs) => /fmt\.Println\s*\(\s*len\s*\(\s*scores\s*\)\s*\)/.test(code) || logs.some(l => String(l).includes("4"))
              }
            ]
          },
          {
            id: "go-2-2",
            title: "Hash Maps & Key Checks",
            badge: "Exercise 2 of 2",
            filename: "maps.go",
            command: "go run maps.go",
            narrative: `
              <p>Maps store key-value pairs created with <code>make(map[KeyType]ValueType)</code> or literal syntax:</p>
              <pre><code>rates := map[string]float64{ "USD": 1.0, "EUR": 0.92 }
val, exists := rates["USD"]</code></pre>
            `,
            starterCode: `package main

import "fmt"

func main() {
    // 1. Create map 'rates := map[string]float64{"USD": 1.0, "EUR": 0.92}'


    // 2. Add 'rates["GBP"] = 0.78'


    // 3. Print rates["GBP"]

}
`,
            solutionCode: `package main

import "fmt"

func main() {
    rates := map[string]float64{"USD": 1.0, "EUR": 0.92}
    rates["GBP"] = 0.78
    fmt.Println(rates["GBP"])
}`,
            tasks: [
              {
                id: "t1",
                text: "Declare map <code>rates := map[string]float64{\"USD\": 1.0, \"EUR\": 0.92}</code>.",
                hint: "<code>rates := map[string]float64{\"USD\": 1.0, \"EUR\": 0.92}</code>",
                test: (code) => /rates\s*:=\s*map\[string\]float64\s*\{[\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Assign <code>rates[\"GBP\"] = 0.78</code>.",
                hint: "<code>rates[\"GBP\"] = 0.78</code>",
                test: (code) => /rates\s*\[\s*['"]GBP['"]\s*\]\s*=\s*0\.78/.test(code)
              },
              {
                id: "t3",
                text: "Print <code>rates[\"GBP\"]</code>.",
                hint: "<code>fmt.Println(rates[\"GBP\"])</code>",
                test: (code) => /fmt\.Println\s*\(\s*rates\s*\[\s*['"]GBP['"]\s*\]\s*\)/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "go-u3",
        title: "Unit 3: Implicit Interfaces",
        lessons: [
          {
            id: "go-3-1",
            title: "Structural Interface Implementation",
            badge: "Exercise 1 of 1",
            filename: "interfaces.go",
            command: "go run interfaces.go",
            narrative: `
              <p>In Go, interfaces are satisfied <strong>implicitly</strong>. A type implements an interface simply by implementing its methods without any <code>implements</code> keyword:</p>
              <pre><code>type Greeter interface {
    Greet() string
}</code></pre>
            `,
            starterCode: `package main

import "fmt"

type Speaker interface {
    Speak() string
}

type Dog struct{}

// 1. Implement Speak() string for Dog returning "Woof!"


func main() {
    var s Speaker = Dog{}
    fmt.Println(s.Speak())
}
`,
            solutionCode: `package main

import "fmt"

type Speaker interface {
    Speak() string
}

type Dog struct{}

func (d Dog) Speak() string {
    return "Woof!"
}

func main() {
    var s Speaker = Dog{}
    fmt.Println(s.Speak())
}`,
            tasks: [
              {
                id: "t1",
                text: "Implement <code>func (d Dog) Speak() string { return \"Woof!\" }</code>.",
                hint: "<code>func (d Dog) Speak() string { return \"Woof!\" }</code>",
                test: (code) => /func\s*\(\s*\w+\s+Dog\s*\)\s*Speak\s*\(\s*\)\s*string\s*\{[\s\S]*return\s+['"]Woof!['"][\s\S]*\}/.test(code)
              },
              {
                id: "t2",
                text: "Call <code>s.Speak()</code> in <code>main()</code>.",
                hint: "<code>fmt.Println(s.Speak())</code>",
                test: (code) => /s\.Speak\(\)/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "go-u4",
        title: "Unit 4: Error Handling & Defer",
        lessons: [
          {
            id: "go-4-1",
            title: "Explicit Error Returns & Defer",
            badge: "Exercise 1 of 1",
            filename: "errors.go",
            command: "go run errors.go",
            narrative: `
              <p>Go treats errors as regular values returned as the last parameter. The <code>defer</code> keyword schedules cleanup when a function exits:</p>
              <pre><code>defer file.Close()</code></pre>
            `,
            starterCode: `package main

import (
    "errors"
    "fmt"
)

func divide(a, b float64) (float64, error) {
    // 1. If b == 0, return 0, errors.New("cannot divide by zero")
    // Else return a / b, nil

}

func main() {
    res, err := divide(10, 2)
    if err == nil {
        fmt.Println("Result:", res)
    }
}
`,
            solutionCode: `package main

import (
    "errors"
    "fmt"
)

func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

func main() {
    res, err := divide(10, 2)
    if err == nil {
        fmt.Println("Result:", res)
    }
}`,
            tasks: [
              {
                id: "t1",
                text: "Check <code>if b == 0</code> and return error.",
                hint: "<code>if b == 0 { return 0, errors.New(\"cannot divide by zero\") }</code>",
                test: (code) => /if\s+b\s*==\s*0\s*\{[\s\S]*errors\.New/.test(code)
              },
              {
                id: "t2",
                text: "Return <code>a / b, nil</code> for valid division.",
                hint: "<code>return a / b, nil</code>",
                test: (code) => /return\s+a\s*\/\s*b\s*,\s*nil/.test(code)
              }
            ]
          }
        ]
      },
      {
        id: "go-u5",
        title: "Unit 5: Concurrency Engine (Goroutines & Channels)",
        lessons: [
          {
            id: "go-5-1",
            title: "Goroutines & Typed Channels",
            badge: "Exercise 1 of 1",
            filename: "concurrency.go",
            command: "go run concurrency.go",
            narrative: `
              <p>Launch concurrent lightweight threads with <code>go</code> and communicate safely over channels:</p>
              <pre><code>ch := make(chan string)
go func() { ch <- "Done!" }()
msg := <-ch</code></pre>
            `,
            starterCode: `package main

import "fmt"

func main() {
    // 1. Create string channel: messages := make(chan string)


    // 2. Launch goroutine sending "Ping!" into channel
    go func() {
        
    }()

    // 3. Receive message into 'msg' and print it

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
                test: (code) => /messages\s*:=\s*make\s*\(\s*chan\s+string\s*\)/.test(code)
              },
              {
                id: "t2",
                text: "Send <code>messages &lt;- \"Ping!\"</code> inside goroutine.",
                hint: "<code>messages <- \"Ping!\"</code>",
                test: (code) => /messages\s*<-\s*['"]Ping!['"]/.test(code)
              },
              {
                id: "t3",
                text: "Receive <code>msg := &lt;-messages</code> and print it.",
                hint: "<code>msg := <-messages; fmt.Println(msg)</code>",
                test: (code, stdout, logs) => /<-\s*messages/.test(code) || logs.some(l => String(l).includes("Ping!"))
              }
            ]
          }
        ]
      }
    ]
  }
};
