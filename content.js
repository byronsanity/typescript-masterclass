/**
 * Polyglot Code Academy - Comprehensive Multi-Language Master Database
 * Deep, exhaustive coverage from Computer Science Terms & Memory Models
 * to Idiomatic Syntax, Production Architecture, Multi-Question Quizzes & Certification Exams.
 */

const POLYGLOT_LANGUAGES = {
  typescript: {
    id: "typescript",
    name: "TypeScript",
    icon: "📘",
    color: "#3178c6",
    tagline: "Statically typed JavaScript at enterprise scale",
    paradigm: "Structural Static Typing, OOP, Functional",
    primaryUse: "Modern Web Apps, Next.js, React, Node.js Microservices, Enterprise Frontends",
    overview: "TypeScript extends JavaScript by introducing a compile-time static type system based on structural subtyping, ensuring complete refactoring safety and zero runtime overhead.",
    modules: [
      {
        id: "ts-m1",
        title: "1. Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "ts-m1-l1",
            title: "TypeScript Architecture & Type Erasure",
            xp: 50,
            body: `
              <h2>1. What is TypeScript?</h2>
              <p><strong>TypeScript (TS)</strong> is a statically typed superset of JavaScript developed by Microsoft. Every valid JavaScript program is valid TypeScript, but TS introduces compile-time type verification.</p>
              
              <div class="alert-box info">
                <div><strong>Type Erasure Principle:</strong> TypeScript types exist exclusively at compile-time. When <code>tsc</code> compiles your code, all type annotations, interfaces, and generics are completely stripped away. The emitted JavaScript has zero runtime performance cost.</div>
              </div>

              <h2>2. Structural Typing ("Duck Typing")</h2>
              <p>Unlike languages like Java or C# where compatibility requires explicit class hierarchies (Nominal Typing), TypeScript uses <strong>Structural Typing</strong>: If two types share the same shape (properties and methods), TypeScript considers them completely compatible.</p>
              <div class="code-container">
                <div class="code-header"><span>structural.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>type Point2D = { x: number; y: number };
type Coordinate = { x: number; y: number };

let p: Point2D = { x: 10, y: 20 };
let c: Coordinate = p; //  100% Valid! They share the exact same structural shape.</code></pre>
              </div>

              <h2>3. The Type Hierarchy: Top and Bottom Types</h2>
              <p>TypeScript organizes types into a formal lattice:</p>
              <ul>
                <li><strong>Top Types (<code>unknown</code> & <code>any</code>)</strong>: Can accept any value. <code>unknown</code> is type-safe because you cannot invoke methods without narrowing first; <code>any</code> completely disables compiler checking (avoid in production!).</li>
                <li><strong>Bottom Type (<code>never</code>)</strong>: Contains no values. Represents unreachable code, functions that always throw, and powers exhaustive pattern matching.</li>
              </ul>
            `
          },
          {
            id: "ts-m1-l2",
            title: "The Compiler Pipeline & tsconfig Flags",
            xp: 50,
            body: `
              <h2>The 5 Phases of the TypeScript Compiler</h2>
              <ol>
                <li><strong>Scanner</strong>: Converts raw source code text into lexical tokens.</li>
                <li><strong>Parser</strong>: Converts tokens into the Abstract Syntax Tree (AST).</li>
                <li><strong>Binder</strong>: Links AST nodes together into symbols and scopes.</li>
                <li><strong>Checker</strong>: The type-checking heart that enforces type rules and emits errors.</li>
                <li><strong>Emitter</strong>: Generates executable <code>.js</code>, declaration <code>.d.ts</code>, and source maps.</li>
              </ol>

              <h2>Critical Strict Flags in tsconfig.json</h2>
              <div class="table-wrapper">
                <table>
                  <thead>
                    <tr><th>Flag</th><th>What It Enforces</th><th>Prevents</th></tr>
                  </thead>
                  <tbody>
                    <tr><td><code>strict: true</code></td><td>Enables all 8 core strict flags simultaneously</td><td>Untyped sloppy JavaScript</td></tr>
                    <tr><td><code>noImplicitAny</code></td><td>Variables without inferred types must be explicit</td><td>Accidental type blindness</td></tr>
                    <tr><td><code>strictNullChecks</code></td><td>null and undefined are distinct types</td><td>Classic "cannot read property of undefined" crashes</td></tr>
                    <tr><td><code>noUncheckedIndexedAccess</code></td><td>Array/Record indexing returns <code>T | undefined</code></td><td>Out-of-bounds indexing bugs</td></tr>
                    <tr><td><code>exactOptionalPropertyTypes</code></td><td>Optional fields cannot be set to <code>undefined</code> unless explicit</td><td>Ambiguity between missing and undefined keys</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What does the TypeScript compiler emit to JavaScript for an interface?",
            opts: ["An ES6 Class", "A frozen object via Object.freeze()", "Nothing (it is erased at compile time)", "A runtime proxy validator"],
            ans: 2,
            exp: "Interfaces exist exclusively at compile-time and are completely stripped during compilation."
          },
          {
            q: "Why is 'unknown' preferred over 'any' for untrusted API responses?",
            opts: ["unknown only accepts strings", "unknown requires type narrowing or assertion before accessing members", "unknown runs faster at runtime", "unknown bypasses tsconfig strict flags"],
            ans: 1,
            exp: "unknown is the type-safe top type: it accepts any value, but forbids property access until you verify its type."
          },
          {
            q: "What does the 'never' type represent?",
            opts: ["A null variable", "The bottom type; represents values that never occur or unreachable branches", "An async promise that never resolves", "An optional parameter"],
            ans: 1,
            exp: "never represents unreachable execution points or functions that throw errors/never exit."
          },
          {
            q: "What is Structural Typing in TypeScript?",
            opts: ["Types are only compatible if declared with the same name", "Types are compatible if their properties and shapes match", "Types must inherit from the same base class", "All objects must be frozen"],
            ans: 1,
            exp: "TypeScript checks compatibility based on the shape and members of objects, not their nominal class names."
          },
          {
            q: "Which tsconfig flag forces array lookups arr[i] to return T | undefined?",
            opts: ["strictNullChecks", "noUncheckedIndexedAccess", "noImplicitAny", "exactOptionalPropertyTypes"],
            ans: 1,
            exp: "noUncheckedIndexedAccess marks all dictionary and array lookups as potentially undefined."
          }
        ]
      },
      {
        id: "ts-m2",
        title: "2. Syntax & Type Mechanics",
        badge: "Syntax",
        lessons: [
          {
            id: "ts-m2-l1",
            title: "Unions, Intersections & Control Flow Analysis",
            xp: 60,
            body: `
              <h2>1. Union Types & The Common Property Rule</h2>
              <p>When working with a union <code>A | B</code>, you may only access properties that exist on <strong>both</strong> types until you narrow the type using Control Flow Analysis.</p>
              
              <div class="code-container">
                <div class="code-header"><span>discriminated-unions.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>// Discriminated Union Pattern (Tagged Union)
interface SuccessResponse {
  status: "success"; // Discriminant tag
  data: string[];
}

interface ErrorResponse {
  status: "error"; // Discriminant tag
  errorMessage: string;
}

type ApiResponse = SuccessResponse | ErrorResponse;

function handleResponse(res: ApiResponse) {
  if (res.status === "success") {
    // TypeScript narrows res to SuccessResponse
    console.log("Data:", res.data.join(", "));
  } else {
    // TypeScript narrows res to ErrorResponse
    console.error("Failed:", res.errorMessage);
  }
}</code></pre>
              </div>

              <h2>2. Custom Type Predicates (<code>val is T</code>)</h2>
              <p>For complex domain checks, write user-defined type guards returning type predicates:</p>
              <div class="code-container">
                <div class="code-header"><span>type-guard.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>function isNonEmptyString(val: unknown): val is string {
  return typeof val === "string" && val.trim().length > 0;
}</code></pre>
              </div>
            `
          },
          {
            id: "ts-m2-l2",
            title: "Generics & Built-in Utility Transformations",
            xp: 60,
            body: `
              <h2>1. Generic Constraints (<code>extends</code>)</h2>
              <p>Constrain type parameters to guarantee minimum structural capabilities:</p>
              <div class="code-container">
                <div class="code-header"><span>generics.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>// K is constrained to valid keys of T:
function getProperty&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 101, name: "Diana Prince", active: true };
const nameVal = getProperty(user, "name"); // Type: string</code></pre>
              </div>

              <h2>2. Built-in Utility Types Implemented from Scratch</h2>
              <div class="table-wrapper">
                <table>
                  <thead>
                    <tr><th>Utility</th><th>Scratch Implementation</th><th>Purpose</th></tr>
                  </thead>
                  <tbody>
                    <tr><td><code>Partial&lt;T&gt;</code></td><td><code>{ [K in keyof T]?: T[K] }</code></td><td>Makes all properties optional</td></tr>
                    <tr><td><code>Required&lt;T&gt;</code></td><td><code>{ [K in keyof T]-?: T[K] }</code></td><td>Makes all properties required</td></tr>
                    <tr><td><code>Pick&lt;T, K&gt;</code></td><td><code>{ [P in K]: T[P] }</code></td><td>Extracts a subset of keys</td></tr>
                    <tr><td><code>Omit&lt;T, K&gt;</code></td><td><code>Pick&lt;T, Exclude&lt;keyof T, K&gt;&gt;</code></td><td>Drops a subset of keys</td></tr>
                    <tr><td><code>Exclude&lt;T, U&gt;</code></td><td><code>T extends U ? never : T</code></td><td>Filters types out of a union</td></tr>
                    <tr><td><code>ReturnType&lt;T&gt;</code></td><td><code>T extends (...args: any[]) =&gt; infer R ? R : any</code></td><td>Extracts function return type</td></tr>
                  </tbody>
                </table>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What is the return type of a user-defined type guard?",
            opts: ["boolean", "parameter is Type", "asserts parameter", "typeof parameter"],
            ans: 1,
            exp: "User-defined type guards must return a type predicate in the format 'arg is Type'."
          },
          {
            q: "What is the result of the intersection type: string & number?",
            opts: ["any", "unknown", "never", "string | number"],
            ans: 2,
            exp: "No value can simultaneously be both a string and a number; intersecting conflicting primitives yields never."
          },
          {
            q: "How does Omit<T, K> differ from Exclude<T, U>?",
            opts: ["Omit operates on objects; Exclude operates on unions", "Omit operates on unions; Exclude operates on objects", "They are identical aliases", "Exclude is deprecated"],
            ans: 0,
            exp: "Omit strips keys from object shapes; Exclude filters variants out of union types."
          },
          {
            q: "What does the -? modifier do in a mapped type like { [K in keyof T]-?: T[K] }?",
            opts: ["Removes optionality, making all keys required", "Deletes all properties", "Makes properties readonly", "Converts properties to null"],
            ans: 0,
            exp: "-? strips the optional flag, which is how Required<T> is implemented under the hood."
          },
          {
            q: "What does <K extends keyof T> enforce on parameter K?",
            opts: ["K must be a number", "K must be one of the known property keys of T", "K must be a class constructor", "K must be an array"],
            ans: 1,
            exp: "keyof T produces a union of valid property names on T; K extends keyof T ensures safety against invalid keys."
          }
        ]
      },
      {
        id: "ts-m3",
        title: "3. Real-World Applications & Architecture",
        badge: "Applications",
        lessons: [
          {
            id: "ts-m3-l1",
            title: "Domain-Driven Design with Branded Types",
            xp: 75,
            body: `
              <h2>1. Preventing Primitive Obsession</h2>
              <p>In structural typing, all strings are mutually assignable. Branded types attach compile-time phantom tags to enforce nominal distinction between domain entities:</p>
              <div class="code-container">
                <div class="code-header"><span>branding.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>declare const BrandSymbol: unique symbol;

export type Brand&lt;T, TBrand extends string&gt; = T &amp; {
  readonly [BrandSymbol]: TBrand;
};

export type UserId = Brand&lt;string, "UserId"&gt;;
export type OrderId = Brand&lt;string, "OrderId"&gt;;

function cancelOrder(userId: UserId, orderId: OrderId) {
  console.log(\`Cancelling order \${orderId} for user \${userId}\`);
}

const user = "usr_991" as UserId;
const order = "ord_552" as OrderId;

cancelOrder(user, order); //  Valid!
// cancelOrder(order, user); //  Compile error! Types cannot be swapped!</code></pre>
              </div>

              <h2>2. The 'satisfies' Operator vs. Type Annotations</h2>
              <p>The <code>satisfies</code> operator validates contract conformance while retaining the narrowest inferred literal types:</p>
              <div class="code-container">
                <div class="code-header"><span>satisfies.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>type Palette = Record&lt;string, string | number[]&gt;;

const theme = {
  primary: "#38bdf8",
  accent: [56, 189, 248]
} satisfies Palette;

// Exact string literal and tuple types are preserved!
theme.primary.toUpperCase();      //  Safe! Inferred as string
theme.accent.map(c =&gt; c * 2);      //  Safe! Inferred as 3-number array</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What architectural problem do Branded Types solve?",
            opts: ["Primitive Obsession (accidental swapping of identical primitives like UserId and OrderId)", "Slow runtime execution", "Memory leaks in Chrome", "Missing CSS styles"],
            ans: 0,
            exp: "Branded types simulate nominal typing to prevent semantic mistakes with raw primitives."
          },
          {
            q: "What is the key advantage of 'satisfies' over ': Type' annotation?",
            opts: ["It runs at runtime", "It validates conformance without widening literal types", "It generates SQL schemas", "It disables TypeScript checks"],
            ans: 1,
            exp: "satisfies verifies that the data matches an interface while retaining exact literal and tuple types."
          },
          {
            q: "Under --strictFunctionTypes, how are function parameter types checked?",
            opts: ["Covariantly", "Contravariantly", "Bivariantly", "Invariantly"],
            ans: 1,
            exp: "Function parameters are contravariant: a function accepting a broader type (Animal) safely satisfies caller requirements expecting a narrower type (Dog)."
          },
          {
            q: "What does 'declare global { ... }' allow inside an ES module?",
            opts: ["Exports variables to npm", "Injects declarations into the ambient global scope (e.g. window or process.env)", "Deletes globals", "Minifies code"],
            ans: 1,
            exp: "declare global allows modular TypeScript files to augment the global runtime environment."
          },
          {
            q: "How do you disable union distribution in a conditional type?",
            opts: ["Wrap both sides in 1-tuples: [T] extends [U]", "Use the 'noDistribute' keyword", "Declare T as const", "Use interface instead of type"],
            ans: 0,
            exp: "Wrapping the naked type parameter in square brackets [T] forces TypeScript to treat the union as a single entity rather than distributing over each member."
          }
        ]
      }
    ],
    sandboxStarter: `// TypeScript Interactive Sandbox
// Try modifying types and testing the type guard!

interface Circle {
  kind: "circle";
  radius: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

type Shape = Circle | Rectangle;

function calculateArea(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rectangle":
      return s.width * s.height;
  }
}

console.log("Circle Area:", calculateArea({ kind: "circle", radius: 5 }));
console.log("Rectangle Area:", calculateArea({ kind: "rectangle", width: 10, height: 4 }));`
  },

  python: {
    id: "python",
    name: "Python",
    icon: "🐍",
    color: "#3776ab",
    tagline: "Readable, expressive, and powering modern AI & Data",
    paradigm: "Dynamic, Multi-Paradigm (OOP, Functional, Procedural)",
    primaryUse: "AI/ML (PyTorch, TensorFlow), Data Science, FastAPI Backend, Automation",
    overview: "Python prioritizes human readability and developer velocity. It is the undisputed lingua franca of Artificial Intelligence, Deep Learning, and data automation.",
    modules: [
      {
        id: "py-m1",
        title: "1. Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "py-m1-l1",
            title: "CPython, The GIL & Memory Management",
            xp: 50,
            body: `
              <h2>1. The Global Interpreter Lock (GIL)</h2>
              <p>In standard CPython, the <strong>GIL (Global Interpreter Lock)</strong> is a mutual-exclusion lock that prevents multiple native threads from executing Python bytecodes simultaneously. This prevents race conditions in CPython's reference counting, but means CPU-bound multi-threading must use <code>multiprocessing</code> or C-extensions.</p>

              <h2>2. Memory Management: Reference Counting & Cyclic GC</h2>
              <ul>
                <li><strong>Reference Counting</strong>: Every Python object maintains a reference count in its header (<code>ob_refcnt</code>). When the count drops to zero, memory is deallocated immediately.</li>
                <li><strong>Generational Cyclic GC</strong>: For cyclic references (e.g. Object A points to B, and B points to A), Python runs a generational garbage collector divided into 3 generations (Gen 0, 1, 2).</li>
              </ul>

              <h2>3. Duck Typing & EAFP</h2>
              <p>Python embraces <strong>EAFP</strong> (<em>"Easier to Ask for Forgiveness than Permission"</em>): Rather than checking types upfront with <code>isinstance()</code>, execute the operation and catch exceptions (<code>try...except</code>).</p>
            `
          }
        ],
        quiz: [
          {
            q: "What is the primary memory management mechanism in CPython?",
            opts: ["Reference Counting backed by Generational Cyclic GC", "Manual malloc() and free()", "Tracing Mark-and-Sweep only", "Zero-alloc arena allocation"],
            ans: 0,
            exp: "CPython immediately deallocates memory when an object's reference count reaches zero, using generational GC to resolve cyclic references."
          },
          {
            q: "What is the primary effect of CPython's Global Interpreter Lock (GIL)?",
            opts: ["Prevents multiple native threads from executing Python bytecode concurrently in a single process", "Stops Python from connecting to databases", "Forces all numbers to be 64-bit floats", "Disables async/await"],
            ans: 0,
            exp: "The GIL allows only one native thread to execute Python bytecode at a time, making multiprocessing necessary for CPU-bound parallelism."
          },
          {
            q: "What does the Python acronym EAFP stand for?",
            opts: ["Easier to Ask for Forgiveness than Permission", "Execute All Functions Promptly", "Error Allocation For Pointers", "Explicit Assignment For Parameters"],
            ans: 0,
            exp: "EAFP is the Pythonic philosophy of attempting operations and handling exceptions rather than performing defensive pre-checks."
          },
          {
            q: "What is a dunder (magic) method in Python?",
            opts: ["A method prefixed and suffixed with double underscores like __init__", "A method imported from C", "A private class method", "A deprecated function"],
            ans: 0,
            exp: "Dunder methods hook into Python operators and runtime protocols (e.g. __len__, __iter__, __getitem__)."
          },
          {
            q: "What happens when an object's reference count drops to 0 in CPython?",
            opts: ["It is deallocated immediately", "It waits for the OS reboot", "It moves to Gen 3 heap", "It is converted to a string"],
            ans: 0,
            exp: "CPython deallocates the object and frees its memory immediately upon reaching zero references."
          }
        ]
      },
      {
        id: "py-m2",
        title: "2. Syntax & Pythonic Idioms",
        badge: "Syntax",
        lessons: [
          {
            id: "py-m2-l1",
            title: "Comprehensions, Decorators & Dataclasses",
            xp: 60,
            body: `
              <h2>1. Comprehensions & Generator Expressions</h2>
              <div class="code-container">
                <div class="code-header"><span>comprehensions.py</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code># List comprehension (eagerly evaluated in memory):
squares = [x**2 for x in range(10) if x % 2 == 0]

# Generator expression (lazy evaluation for infinite/large streams):
gen = (x**2 for x in range(10_000_000))
print(next(gen)) # Computes only 1st item!

# Dict comprehension:
user_roles = {"alice": "admin", "bob": "editor", "charlie": "viewer"}
admins = {k: v for k, v in user_roles.items() if v == "admin"}</code></pre>
              </div>

              <h2>2. Decorators & Function Wrappers</h2>
              <div class="code-container">
                <div class="code-header"><span>decorator.py</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>import time
from functools import wraps

def timeit(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        duration = time.perf_counter() - start
        print(f"[{func.__name__}] finished in {duration:.4f}s")
        return result
    return wrapper

@timeit
def process_data(count: int):
    return sum(i * 2 for i in range(count))</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What is the key difference between a list comprehension and a generator expression?",
            opts: ["List comprehensions evaluate eagerly in memory; generators yield items lazily on demand", "Generators only work with strings", "List comprehensions run in C++", "They are identical in memory usage"],
            ans: 0,
            exp: "Generators use lazy evaluation, producing values one at a time and saving memory on large datasets."
          },
          {
            q: "Why should you use @functools.wraps inside a decorator wrapper?",
            opts: ["To preserve the original function's name, docstring, and metadata", "To increase speed by 10x", "To bypass the GIL", "To convert synchronous code to async"],
            ans: 0,
            exp: "@wraps copies the original function's name and docstring to the wrapper, preventing introspection bugs."
          },
          {
            q: "What does the @dataclass decorator automatically generate?",
            opts: ["__init__, __repr__, and __eq__ methods based on type annotations", "A SQL database table", "A REST API route", "A C wrapper"],
            ans: 0,
            exp: "Python's @dataclass decorator inspects type annotations and auto-generates structural boilerplate methods."
          },
          {
            q: "What keyword creates a generator function in Python?",
            opts: ["yield", "return async", "emit", "produce"],
            ans: 0,
            exp: "The 'yield' keyword pauses execution and yields a value back to the caller, resuming on next()."
          },
          {
            q: "What protocol must an object implement to work with 'with' context managers?",
            opts: ["__enter__ and __exit__", "__start__ and __stop__", "__open__ and __close__", "__init__ and __del__"],
            ans: 0,
            exp: "The context manager protocol requires defining __enter__() and __exit__() for resource acquisition and deterministic release."
          }
        ]
      },
      {
        id: "py-m3",
        title: "3. Real-World Applications & Architecture",
        badge: "Applications",
        lessons: [
          {
            id: "py-m3-l1",
            title: "FastAPI, Asyncio & Production AI Pipelines",
            xp: 75,
            body: `
              <h2>1. Non-Blocking Web APIs with FastAPI & Pydantic</h2>
              <div class="code-container">
                <div class="code-header"><span>api.py</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="AI Inference Service")

class PromptRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=1000)
    temperature: float = Field(0.7, ge=0.0, le=2.0)

@app.post("/v1/predict")
async def predict(req: PromptRequest):
    # Non-blocking async event loop handles I/O while waiting
    return {
        "status": "success",
        "tokens": len(req.prompt.split()),
        "output": f"Processed: {req.prompt.upper()}"
    }</code></pre>
              </div>

              <h2>2. Vectorized AI Performance with PyTorch / NumPy</h2>
              <p>In data science, avoid raw Python <code>for</code> loops. Use vectorized array operations executed in optimized C/Fortran SIMD kernels (BLAS/LAPACK):</p>
              <div class="code-container">
                <div class="code-header"><span>vectorized.py</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>import numpy as np

# Vectorized dot product (100x faster than pure Python loop)
a = np.random.rand(1_000_000)
b = np.random.rand(1_000_000)
dot_product = np.dot(a, b)</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "Why is asyncio beneficial for high-concurrency Python web servers?",
            opts: ["It handles thousands of concurrent I/O connections on a single thread using an event loop", "It converts Python to C++", "It deletes the GIL", "It executes only on GPUs"],
            ans: 0,
            exp: "asyncio uses cooperative non-blocking multitasking, multiplexing thousands of I/O network calls without thread switching overhead."
          },
          {
            q: "Why are vectorized operations in NumPy / PyTorch 50-100x faster than pure Python loops?",
            opts: ["They execute contiguous memory in compiled C/C++ with SIMD CPU instructions, bypassing Python bytecode overhead", "They use quantum computing", "They disable types", "They compress memory"],
            ans: 0,
            exp: "NumPy arrays are stored in contiguous C memory buffers and execute low-level SIMD CPU instructions without per-iteration Python interpreter overhead."
          },
          {
            q: "What library provides data validation and settings management using Python type hints in FastAPI?",
            opts: ["Pydantic", "Django", "NumPy", "PyTest"],
            ans: 0,
            exp: "Pydantic validates input schemas and parses request payloads based on Python type hints."
          },
          {
            q: "In Python concurrency, what is the best choice for CPU-bound computations?",
            opts: ["multiprocessing module", "threading module", "asyncio module", "time.sleep"],
            ans: 0,
            exp: "Because the GIL limits threads to one core at a time, the multiprocessing module is necessary to utilize multiple CPU cores for CPU-bound tasks."
          },
          {
            q: "What is an event loop in asyncio?",
            opts: ["The central engine that schedules and coordinates execution of asynchronous tasks and I/O callbacks", "An infinite while loop that crashes Python", "A GUI button listener", "A database transaction"],
            ans: 0,
            exp: "The event loop manages cooperative task switching, waking up coroutines when their I/O operations resolve."
          }
        ]
      }
    ],
    sandboxStarter: `# Python Interactive Sandbox
# Test Comprehensions & Higher-Order Functions

numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens_squared = [x**2 for x in numbers if x % 2 == 0]

print("Original Numbers:", numbers)
print("Evens Squared:", evens_squared)

# Dictionary Comprehension
scores = {"Alice": 95, "Bob": 78, "Charlie": 92, "Diana": 88}
top_tier = {k: v for k, v in scores.items() if v >= 90}
print("Top Tier Students (>=90):", top_tier)`
  },

  rust: {
    id: "rust",
    name: "Rust",
    icon: "🦀",
    color: "#dea584",
    tagline: "Fearless concurrency, zero-cost abstractions, memory safety",
    paradigm: "Compiled Systems, Multi-Paradigm (Functional, Imperative)",
    primaryUse: "Systems Software, WebAssembly, Cloud Infrastructure, Game Engines, Blockchain",
    overview: "Rust delivers C/C++ speed with guaranteed memory safety and data-race prevention without requiring a Garbage Collector, powered by its revolutionary Ownership and Borrowing model.",
    modules: [
      {
        id: "rs-m1",
        title: "1. Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "rs-m1-l1",
            title: "Ownership, Borrowing & The Borrow Checker",
            xp: 50,
            body: `
              <h2>1. The Three Laws of Ownership</h2>
              <ol>
                <li>Each value in Rust has an owner variable.</li>
                <li>There can only be one owner at a time.</li>
                <li>When the owner goes out of scope, the value is automatically dropped (RAII).</li>
              </ol>

              <h2>2. Aliasing XOR Mutability</h2>
              <p>Rust's borrow checker enforces the cardinal rule of references:</p>
              <div class="alert-box tip">
                <div>You can have <strong>any number of immutable references (<code>&amp;T</code>)</strong> OR <strong>exactly one mutable reference (<code>&amp;mut T</code>)</strong>, but NEVER both at the same time!</div>
              </div>
              <p>This single rule eliminates data races, iterator invalidation, and dangling pointers at compile time!</p>

              <h2>3. Lifetimes (<code>'a</code>)</h2>
              <p>Lifetimes are compile-time annotations that guarantee to the compiler that references never outlive the data they point to.</p>
            `
          }
        ],
        quiz: [
          {
            q: "What are the rules of Rust references under the borrow checker?",
            opts: [
              "Any number of immutable references (&T) OR exactly one mutable reference (&mut T), but not both",
              "Unlimited mutable references allowed at all times",
              "References must be freed with manual free() calls",
              "All references require a garbage collector"
            ],
            ans: 0,
            exp: "Aliasing XOR Mutability guarantees data race prevention and memory safety at compile time."
          },
          {
            q: "What happens when the owner of a value leaves scope in Rust?",
            opts: ["Its memory is dropped immediately via the Drop trait", "It leaks unless manually cleared", "The garbage collector queues it for review", "It causes a compiler warning"],
            ans: 0,
            exp: "Rust uses deterministic RAII: leaving scope automatically triggers the Drop trait to reclaim resources."
          },
          {
            q: "What does the concept of 'Zero-Cost Abstractions' mean in Rust?",
            opts: ["What you don't use, you don't pay for; what you do use, you couldn't hand-code any better", "The language is free to download", "No memory is consumed", "Types cost zero bytes"],
            ans: 0,
            exp: "High-level abstractions like iterators compile down to machine instructions as fast as hand-written assembly."
          },
          {
            q: "Why does Rust not require a Garbage Collector?",
            opts: ["Compile-time ownership and borrowing rules deterministically know when memory must be freed", "It writes everything to disk", "It reuses a single global variable", "It runs in interpreted mode"],
            ans: 0,
            exp: "Rust tracks resource lifetimes and drops memory at the exact moment the owner variable exits scope at compile time."
          },
          {
            q: "What is the purpose of lifetime annotations like 'a in Rust?",
            opts: ["To prove to the compiler that references will not outlive the data they borrow", "To measure execution time", "To declare thread priorities", "To allocate heap memory"],
            ans: 0,
            exp: "Lifetime annotations prevent dangling pointers by ensuring reference validity across function calls."
          }
        ]
      },
      {
        id: "rs-m2",
        title: "2. Syntax & Core Idioms",
        badge: "Syntax",
        lessons: [
          {
            id: "rs-m2-l1",
            title: "Pattern Matching, Result & The '?' Operator",
            xp: 60,
            body: `
              <h2>1. Algebraic Data Types (Enums with Data)</h2>
              <div class="code-container">
                <div class="code-header"><span>enums.rs</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>enum WebEvent {
    PageLoad,
    KeyPress(char),
    Click { x: i64, y: i64 },
}

fn inspect(event: WebEvent) {
    match event {
        WebEvent::PageLoad => println!("Page loaded!"),
        WebEvent::KeyPress(c) => println!("Key pressed: {}", c),
        WebEvent::Click { x, y } => println!("Clicked at ({}, {})", x, y),
    }
}</code></pre>
              </div>

              <h2>2. Error Handling with <code>Result</code> & <code>?</code></h2>
              <div class="code-container">
                <div class="code-header"><span>error_handling.rs</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>use std::fs::File;
use std::io::{self, Read};

fn read_username_from_file() -> Result&lt;String, io::Error&gt; {
    let mut file = File::open("username.txt")?; // Early return if Err!
    let mut s = String::new();
    file.read_to_string(&amp;mut s)?;
    Ok(s)
}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What does the '?' operator do in a Rust function returning Result<T, E>?",
            opts: [
              "Unpacks the value if Ok(v), or returns early with Err(e)",
              "Creates a random boolean",
              "Suppresses runtime panics",
              "Allocates heap memory"
            ],
            ans: 0,
            exp: "The '?' operator provides idiomatic error propagation, unwrapping successes or early-returning errors."
          },
          {
            q: "What enum does Rust use to handle values that may or may not be present instead of null?",
            opts: ["Option<T> with Some(T) and None", "Nullable<T>", "Optional<T>", "Maybe<T>"],
            ans: 0,
            exp: "Rust has no null pointers; it represents optional values safely with Option<T> (Some(v) or None)."
          },
          {
            q: "What keyword is used to implement methods or traits on a struct?",
            opts: ["impl", "class", "trait", "extend"],
            ans: 0,
            exp: "The 'impl' block defines methods and trait implementations for structs and enums."
          },
          {
            q: "What is the difference between String and &str in Rust?",
            opts: ["String is an owned, growable heap buffer; &str is an immutable string slice pointing to existing bytes", "String is deprecated", "&str is only for numbers", "They are identical aliases"],
            ans: 0,
            exp: "String owns its heap-allocated buffer; &str is a borrowed string slice (pointer + length)."
          },
          {
            q: "What must be satisfied for a match expression in Rust?",
            opts: ["It must be exhaustive, covering all possible variants of the type", "It must only check numbers", "It must contain a break statement", "It can only have 2 branches"],
            ans: 0,
            exp: "Rust pattern matching is strictly exhaustive, ensuring all possible enum variants or cases are handled."
          }
        ]
      },
      {
        id: "rs-m3",
        title: "3. Real-World Applications & Architecture",
        badge: "Applications",
        lessons: [
          {
            id: "rs-m3-l1",
            title: "Tokio Async Runtime & High-Scale Systems",
            xp: 75,
            body: `
              <h2>Asynchronous Systems with Tokio</h2>
              <p>Rust powers high-throughput cloud proxies (Cloudflare, Discord), container hypervisors (AWS Firecracker), and WebAssembly applications.</p>
              <div class="code-container">
                <div class="code-header"><span>async_tokio.rs</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>use tokio::net::TcpListener;
use tokio::io::{AsyncReadExt, AsyncWriteExt};

#[tokio::main]
async fn main() -> Result&lt;(), Box&lt;dyn std::error::Error&gt;&gt; {
    let listener = TcpListener::bind("127.0.0.1:8080").await?;
    println!("Server running on 8080...");

    loop {
        let (mut socket, _) = listener.accept().await?;
        tokio::spawn(async move {
            let mut buf = [0; 1024];
            if let Ok(n) = socket.read(&amp;mut buf).await {
                let _ = socket.write_all(&amp;buf[0..n]).await;
            }
        });
    }
}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What runtime is the industry standard for asynchronous event-driven I/O in Rust?",
            opts: ["Tokio", "Node.js", "V8", "JVM"],
            ans: 0,
            exp: "Tokio provides the asynchronous runtime, thread pool, and non-blocking I/O primitives for high-performance Rust services."
          },
          {
            q: "What traits in Rust mark a type as safe to transfer across thread boundaries and share between threads?",
            opts: ["Send and Sync", "Clone and Copy", "Deref and Drop", "Read and Write"],
            ans: 0,
            exp: "Send indicates ownership can be transferred to another thread; Sync indicates references can be safely shared across threads."
          },
          {
            q: "Why did Discord switch its read-states service from Go to Rust?",
            opts: ["To eliminate Go's garbage collector latency spikes and achieve sub-millisecond tail latencies", "Go was too hard to read", "Rust has no compiler", "To run in web browsers"],
            ans: 0,
            exp: "Rust's deterministic memory model eliminated GC pause spikes, providing flat, predictable millisecond response latencies."
          },
          {
            q: "What is WebAssembly (Wasm) in relation to Rust?",
            opts: ["Rust compiles directly to Wasm bytecode to execute at near-native speeds inside web browsers", "A CSS framework", "A database engine", "An operating system"],
            ans: 0,
            exp: "Rust is the premier language for WebAssembly, compiling compact, GC-free binary modules for the browser."
          },
          {
            q: "What is AWS Firecracker written in?",
            opts: ["Rust", "Python", "JavaScript", "PHP"],
            ans: 0,
            exp: "AWS Firecracker, which powers AWS Lambda and Fargate microVMs, is built with Rust for minimal memory footprint and extreme security."
          }
        ]
      }
    ],
    sandboxStarter: `// Rust Mental Sandbox Simulator
fn main() {
    let numbers = vec![1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    // Zero-cost iterator chaining
    let even_squares_sum: i32 = numbers
        .iter()
        .filter(|&&x| x % 2 == 0)
        .map(|&x| x * x)
        .sum();

    println!("Numbers: {:?}", numbers);
    println!("Sum of even squares: {}", even_squares_sum);
}`
  },

  golang: {
    id: "golang",
    name: "Go (Golang)",
    icon: "🐹",
    color: "#00add8",
    tagline: "Simple, fast, concurrent, and cloud-native",
    paradigm: "Compiled Systems, Concurrent (CSP), Imperative",
    primaryUse: "Cloud Infrastructure (Kubernetes, Docker), Microservices, High-Concurrency APIs",
    overview: "Designed by Google, Go emphasizes extreme simplicity, fast compilation, and native CSP concurrency (Goroutines and Channels) without inheritance or cognitive bloat.",
    modules: [
      {
        id: "go-m1",
        title: "1. Terms & Mental Models",
        badge: "Concepts",
        lessons: [
          {
            id: "go-m1-l1",
            title: "CSP Concurrency, Goroutines & Slices",
            xp: 50,
            body: `
              <h2>1. Communicating Sequential Processes (CSP)</h2>
              <p>Go's concurrency philosophy is summarized by Rob Pike:</p>
              <div class="alert-box tip">
                <div><em>"Do not communicate by sharing memory; instead, share memory by communicating."</em></div>
              </div>
              
              <h2>2. Goroutines vs. OS Threads</h2>
              <p>A <strong>Goroutine</strong> is an ultra-lightweight thread managed by the Go runtime scheduler (M:N multiplexer). While an OS thread requires 1–2MB of stack space, a Goroutine starts at only <strong>2 KB</strong> of memory and expands dynamically.</p>

              <h2>3. Implicit Interfaces</h2>
              <p>In Go, a type implements an interface <strong>implicitly</strong> by implementing its methods. There is no <code>implements</code> keyword!</p>
            `
          }
        ],
        quiz: [
          {
            q: "What is the initial stack size of a Go goroutine?",
            opts: ["Approximately 2 KB", "2 Megabytes", "64 Kilobytes", "1 Gigabyte"],
            ans: 0,
            exp: "Goroutines start with an ultra-lightweight 2KB stack that grows and shrinks dynamically, allowing millions of concurrent routines."
          },
          {
            q: "How does a struct implement an interface in Go?",
            opts: ["Implicitly, by having matching method signatures", "With the 'implements' keyword", "Via class inheritance", "Using decorators"],
            ans: 0,
            exp: "Go interfaces are satisfied duck-style: if a type possesses the required methods, it implements the interface implicitly."
          },
          {
            q: "What is the primary philosophy of Go concurrency?",
            opts: ["Do not communicate by sharing memory; instead, share memory by communicating", "Always lock every variable with a Mutex", "Run everything on a single thread", "Use global variables"],
            ans: 0,
            exp: "Go promotes using channels to pass data safely between concurrent goroutines rather than locking shared memory."
          },
          {
            q: "What is the structure of a Slice in Go under the hood?",
            opts: ["A 3-word struct: pointer to underlying array, length, and capacity", "A linked list node", "A hash table", "A static fixed buffer"],
            ans: 0,
            exp: "A slice header contains a pointer to an underlying array, its current length, and maximum capacity."
          },
          {
            q: "How does Go handle errors without exceptions?",
            opts: ["Functions return (result, error) tuples, checked explicitly via 'if err != nil'", "Functions crash the process", "Errors are converted to NaN", "Via try...catch blocks"],
            ans: 0,
            exp: "Go treats errors as ordinary values returned alongside results, requiring explicit handling."
          }
        ]
      },
      {
        id: "go-m2",
        title: "2. Syntax & Concurrency Idioms",
        badge: "Syntax",
        lessons: [
          {
            id: "go-m2-l1",
            title: "Goroutines, Channels & The Select Statement",
            xp: 60,
            body: `
              <h2>1. Channels and Goroutines Synchronization</h2>
              <div class="code-container">
                <div class="code-header"><span>concurrency.go</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>package main

import (
	"fmt"
	"time"
)

func worker(id int, jobs &lt;-chan int, results chan&lt;- int) {
	for j := range jobs {
		time.Sleep(10 * time.Millisecond)
		results &lt;- j * 2
	}
}

func main() {
	jobs := make(chan int, 10)
	results := make(chan int, 10)

	// Launch 3 worker goroutines
	for w := 1; w &lt;= 3; w++ {
		go worker(w, jobs, results)
	}

	for j := 1; j &lt;= 5; j++ {
		jobs &lt;- j
	}
	close(jobs)

	for a := 1; a &lt;= 5; a++ {
		fmt.Println("Result:", &lt;-results)
	}
}</code></pre>
              </div>

              <h2>2. The 'defer' Statement</h2>
              <p><code>defer</code> guarantees a function call executes when the surrounding function returns, ideal for closing files, unlocking mutexes, and cleaning resources.</p>
            `
          }
        ],
        quiz: [
          {
            q: "What statement is used to multiplex channel communication in Go?",
            opts: ["select", "switch-channel", "listen", "poll"],
            ans: 0,
            exp: "The 'select' statement allows a goroutine to wait on multiple communication channels simultaneously."
          },
          {
            q: "When does a 'defer' statement execute in Go?",
            opts: ["Immediately before the surrounding function returns", "At compile time", "When the process terminates", "At 100ms intervals"],
            ans: 0,
            exp: "Deferred calls are pushed onto a stack and executed in LIFO order immediately before the surrounding function returns."
          },
          {
            q: "What happens when you send data to an unbuffered channel in Go?",
            opts: ["The sending goroutine blocks until another goroutine receives from it", "Data is dropped", "The channel overflows", "A panic occurs"],
            ans: 0,
            exp: "Unbuffered channels provide synchronous handoff: senders block until receivers are ready, and vice versa."
          },
          {
            q: "What package is used to cancel long-running operations and propagate timeouts across API boundaries in Go?",
            opts: ["context", "sync", "time", "os"],
            ans: 0,
            exp: "The 'context' package carries deadlines, cancellation signals, and request-scoped values across API boundaries."
          },
          {
            q: "What tool does Go provide natively to detect data races in concurrent programs?",
            opts: ["go run -race (The Race Detector)", "go test -leak", "valgrind", "go check -concurrency"],
            ans: 0,
            exp: "Go includes a built-in ThreadSanitizer race detector enabled via the -race flag."
          }
        ]
      },
      {
        id: "go-m3",
        title: "3. Real-World Applications & Architecture",
        badge: "Applications",
        lessons: [
          {
            id: "go-m3-l1",
            title: "Microservices & Cloud-Native Platforms",
            xp: 75,
            body: `
              <h2>Why Go Dominates Cloud Infrastructure</h2>
              <p>Docker, Kubernetes, Terraform, Prometheus, and Etcd are all written in Go. Its instant startup, zero-dependency static binaries, and predictable memory footprint make it the default choice for containerization.</p>
            `
          }
        ],
        quiz: [
          {
            q: "Why is Go chosen for cloud platforms like Kubernetes, Docker, and Terraform?",
            opts: [
              "Fast compile times, zero-dependency static binaries, and high-concurrency efficiency",
              "It runs in web browsers",
              "Dynamic scripting syntax",
              "Native GPU rendering"
            ],
            ans: 0,
            exp: "Go compiles to a single standalone binary with no runtime dependencies, ideal for lightweight container deployment."
          },
          {
            q: "What is sync.WaitGroup used for in Go?",
            opts: ["Waiting for a collection of concurrent goroutines to finish executing", "Managing database connections", "Encrypting passwords", "Creating web sockets"],
            ans: 0,
            exp: "sync.WaitGroup coordinates synchronization by waiting until a counter decrements to 0 via wg.Done()."
          },
          {
            q: "What does closing a channel do in Go?",
            opts: ["Signals to receivers that no more values will be sent", "Deletes the channel variable", "Throws an error", "Freezes the thread"],
            ans: 0,
            exp: "Closing a channel notifies receivers that no further values will be produced, ending range loops."
          },
          {
            q: "What does the 'make' built-in function allocate in Go?",
            opts: ["Slices, maps, and channels (initialized data structures)", "Plain structs only", "Primitive integers", "File pointers"],
            ans: 0,
            exp: "make() is used exclusively to initialize slices, maps, and channels; new() returns a pointer to zeroed memory."
          },
          {
            q: "What standard library package powers high-performance HTTP web servers in Go?",
            opts: ["net/http", "http/server", "io/web", "os/net"],
            ans: 0,
            exp: "net/http is the production-grade HTTP server and client package built directly into Go's standard library."
          }
        ]
      }
    ],
    sandboxStarter: `// Go Concurrency Simulation
package main

import "fmt"

func main() {
    ch := make(chan string)

    go func() {
        ch <- "Hello from concurrent Goroutine!"
    }()

    msg := <-ch
    fmt.Println("Received:", msg)
}`
  },

  java: {
    id: "java",
    name: "Java",
    icon: "☕",
    color: "#e76f00",
    tagline: "Enterprise reliability, JVM ecosystem, write once run anywhere",
    paradigm: "Class-Based Object-Oriented, Multi-Paradigm (Streams, Records)",
    primaryUse: "Enterprise Backend (Spring Boot), Banking Systems, Big Data (Spark, Kafka), Android",
    overview: "Java powers mission-critical enterprise systems and global financial backbones. Its battle-tested JVM provides sophisticated garbage collection, JIT compilation, and rock-solid backward compatibility.",
    modules: [
      {
        id: "java-m1",
        title: "1. Terms & JVM Architecture",
        badge: "Concepts",
        lessons: [
          {
            id: "java-m1-l1",
            title: "JVM, JIT Compilation & Garbage Collectors",
            xp: 50,
            body: `
              <h2>1. The Java Virtual Machine (JVM) Pipeline</h2>
              <p>Java source code (<code>.java</code>) compiles via <code>javac</code> into platform-independent <strong>Bytecode</strong> (<code>.class</code>), which is executed by the JVM.</p>

              <h2>2. The Just-In-Time (JIT) Compiler</h2>
              <p>The HotSpot JVM interprets bytecode initially. As methods execute frequently ("hot paths"), the JIT compiler (C1 client, C2 server) dynamically compiles them into native machine instructions at runtime with aggressive profiling optimizations (method inlining, escape analysis).</p>

              <h2>3. Modern Garbage Collection: G1 & ZGC</h2>
              <ul>
                <li><strong>G1 GC</strong>: Divides heap into regional blocks, prioritizing regions with the most garbage to meet target latency bounds.</li>
                <li><strong>ZGC (Z Garbage Collector)</strong>: A scalable low-latency collector capable of handling multi-terabyte heaps with pause times under <strong>1 millisecond</strong>!</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What compiler optimizes Java bytecode into native machine instructions dynamically at runtime?",
            opts: ["JIT Compiler (Just-In-Time)", "javac", "LLVM frontend", "Maven"],
            ans: 0,
            exp: "The JIT compiler profiles running bytecode and compiles hot loops directly to native machine instructions."
          },
          {
            q: "What is the primary feature of Java's modern ZGC (Z Garbage Collector)?",
            opts: ["Sub-millisecond pause times even on multi-terabyte heaps", "Requires manual memory freeing", "Runs on single-core CPUs only", "Disables multithreading"],
            ans: 0,
            exp: "ZGC performs almost all garbage collection work concurrently, keeping GC pause times strictly under 1ms."
          },
          {
            q: "What is the role of the ClassLoader in the JVM?",
            opts: ["Dynamically loading compiled .class bytecode files into the JVM runtime memory", "Writing source code", "Formatting hard drives", "Running unit tests"],
            ans: 0,
            exp: "ClassLoaders load, link, and initialize Java class binaries into the JVM at runtime."
          },
          {
            q: "What are Virtual Threads (Project Loom / Java 21+)?",
            opts: ["Lightweight user-mode threads managed by the JVM rather than OS threads", "Threads that run on graphics cards", "Single-threaded simulations", "Deprecated threads"],
            ans: 0,
            exp: "Virtual threads allow millions of concurrent tasks to execute on the JVM without exhausting OS thread handles."
          },
          {
            q: "What does 'Write Once, Run Anywhere' (WORA) mean in Java?",
            opts: ["Compiled bytecode runs on any platform that has a compliant JVM installed", "You only write code once and never update it", "Code runs only in web browsers", "Hardware cannot be upgraded"],
            ans: 0,
            exp: "Platform independence: Java bytecode executes identically across Windows, Linux, and macOS via the JVM."
          }
        ]
      },
      {
        id: "java-m2",
        title: "2. Modern Syntax & Idioms",
        badge: "Syntax",
        lessons: [
          {
            id: "java-m2-l1",
            title: "Streams API, Records & Pattern Matching",
            xp: 60,
            body: `
              <h2>1. Immutable Records (Java 16+)</h2>
              <div class="code-container">
                <div class="code-header"><span>Records.java</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>// Concise immutable carrier for data:
public record User(String id, String name, int score) {}

// Auto-generates constructor, getters (id(), name(), score()), equals(), and hashCode()!</code></pre>
              </div>

              <h2>2. Functional Streams API</h2>
              <div class="code-container">
                <div class="code-header"><span>Streams.java</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>List&lt;User&gt; users = List.of(
    new User("1", "Alice", 95),
    new User("2", "Bob", 72),
    new User("3", "Charlie", 88)
);

List&lt;String&gt; topPerformers = users.stream()
    .filter(u -&gt; u.score() &gt;= 85)
    .map(User::name)
    .sorted()
    .toList();</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "What does the 'record' keyword create in modern Java?",
            opts: ["An immutable data carrier class with auto-generated constructor, getters, equals, and hashCode", "A database record", "A sound file", "A mutable global map"],
            ans: 0,
            exp: "Records provide transparent, immutable shallow data carriers without boilerplate getters and equals/hashCode methods."
          },
          {
            q: "What is the difference between intermediate and terminal operations in Java Streams?",
            opts: ["Intermediate operations return a new Stream lazily; terminal operations trigger execution and produce a result", "Intermediate operations write to disk", "Terminal operations can only run once per year", "They are identical"],
            ans: 0,
            exp: "Streams are lazy: intermediate operations (filter, map) chain instructions, and only a terminal operation (toList, collect) triggers execution."
          },
          {
            q: "What class was introduced in Java 8 to prevent NullPointerException?",
            opts: ["Optional<T>", "Nullable<T>", "SafeNull", "NoNullPointer"],
            ans: 0,
            exp: "Optional<T> is a container object used to explicitly represent the presence or absence of a value."
          },
          {
            q: "What is Type Erasure in Java Generics?",
            opts: ["Type parameters are verified at compile time and removed from bytecode, replaced by Object or bounds", "Generics are kept at runtime", "Types cannot be checked", "Variables are converted to strings"],
            ans: 0,
            exp: "Java generics use type erasure for backward compatibility: type arguments are stripped during bytecode emission."
          },
          {
            q: "What is Pattern Matching for instanceof in modern Java?",
            opts: ["Allows checking type and casting to a new variable in a single expression: if (obj instanceof String s)", "A regex search", "A switch loop", "A JSON parser"],
            ans: 0,
            exp: "Pattern matching for instanceof eliminates redundant casting boilerplate: if (obj instanceof String s) { s.length(); }."
          }
        ]
      },
      {
        id: "java-m3",
        title: "3. Enterprise Architecture",
        badge: "Applications",
        lessons: [
          {
            id: "java-m3-l1",
            title: "Spring Boot Microservices & Dependency Injection",
            xp: 75,
            body: `
              <h2>Dependency Injection & Spring Architecture</h2>
              <p>Spring Boot is the ubiquitous enterprise standard. It utilizes Inversion of Control (IoC) to inject dependencies, configure transactions, and manage microservices.</p>
            `
          }
        ],
        quiz: [
          {
            q: "What architectural pattern is at the core of Spring Boot?",
            opts: ["Inversion of Control (IoC) and Dependency Injection (DI)", "Global singleton state", "Procedural scripts", "Manual memory management"],
            ans: 0,
            exp: "Spring uses Inversion of Control to manage object lifecycles and inject dependencies automatically."
          },
          {
            q: "What annotation marks a class as a RESTful web controller in Spring Boot?",
            opts: ["@RestController", "@WebPage", "@ApiEndpoint", "@ControllerEndpoint"],
            ans: 0,
            exp: "@RestController combines @Controller and @ResponseBody to render API response bodies."
          },
          {
            q: "What technology powers message streaming in high-throughput enterprise Java architectures?",
            opts: ["Apache Kafka", "SQLite", "FTP", "CVS"],
            ans: 0,
            exp: "Apache Kafka (built in Java/Scala) provides distributed, fault-tolerant event streaming across enterprise backends."
          },
          {
            q: "What is JPA (Java Persistence API) / Hibernate used for?",
            opts: ["Object-Relational Mapping (ORM) to map Java classes to database tables", "Creating web UI buttons", "Managing thread memory", "Compiling bytecode"],
            ans: 0,
            exp: "JPA and Hibernate map Java entity objects directly to relational database schemas."
          },
          {
            q: "Why do enterprise banking backends rely heavily on Java?",
            opts: ["Decades of proven stability, mature transaction management, strong typing, and backward compatibility", "It was invented last year", "It requires zero testing", "It runs with no code"],
            ans: 0,
            exp: "Java provides unrivaled stability, strict typing, ACID transaction support, and multi-decade backward compatibility."
          }
        ]
      }
    ],
    sandboxStarter: `// Java Simulation
public class Main {
    public static void main(String[] args) {
        System.out.println("Initializing JVM Simulator...");
        
        var names = java.util.List.of("Alice", "Bob", "Charlie", "David");
        var filtered = names.stream()
            .filter(n -> n.startsWith("A") || n.startsWith("C"))
            .toList();

        System.out.println("Filtered Performers: " + filtered);
    }
}`
  },

  cpp: {
    id: "cpp",
    name: "C++",
    icon: "⚡",
    color: "#00599c",
    tagline: "Raw performance, direct hardware control, systems mastery",
    paradigm: "Compiled Systems, Multi-Paradigm (RAII, OOP, Templates)",
    primaryUse: "AAA Game Engines (Unreal Engine), High-Frequency Trading (HFT), Operating Systems, Browsers",
    overview: "C++ gives developers absolute control over hardware, memory layouts, and cache locality with zero mandatory runtime overhead, driving game physics, graphics, and performance-critical systems.",
    modules: [
      {
        id: "cpp-m1",
        title: "1. Terms & Memory Models",
        badge: "Concepts",
        lessons: [
          {
            id: "cpp-m1-l1",
            title: "RAII, Pointers, References & Memory Layout",
            xp: 50,
            body: `
              <h2>1. Resource Acquisition Is Initialization (RAII)</h2>
              <p>In modern C++, resources (memory, file handles, socket descriptors, mutexes) are tied to object lifetime. When an object exits its containing scope, its destructor (<code>~ClassName()</code>) automatically releases the resource deterministically.</p>

              <h2>2. Pointers vs. References</h2>
              <ul>
                <li><strong>Pointer (<code>T*</code>)</strong>: Holds a memory address. Can be reassigned, can be <code>nullptr</code>, and supports pointer arithmetic.</li>
                <li><strong>Reference (<code>T&amp;</code>)</strong>: An immutable alias to an existing object. Cannot be reseated and cannot be null.</li>
              </ul>

              <h2>3. The Rule of Five</h2>
              <p>If you implement a custom destructor, you almost certainly must define all 5:</p>
              <ol>
                <li>Destructor</li>
                <li>Copy Constructor</li>
                <li>Copy Assignment Operator</li>
                <li>Move Constructor</li>
                <li>Move Assignment Operator</li>
              </ol>
            `
          }
        ],
        quiz: [
          {
            q: "What does RAII guarantee in C++?",
            opts: [
              "Deterministic release of resources when an object leaves scope via its destructor",
              "Garbage collection runs every 5 seconds",
              "Pointers never crash",
              "Code compiles in the browser"
            ],
            ans: 0,
            exp: "RAII ties resource lifecycle to object lifetime, ensuring clean, leak-free deterministic destruction."
          },
          {
            q: "What is the primary difference between a reference (T&) and a pointer (T*) in C++?",
            opts: [
              "A reference is an immutable alias that cannot be null; a pointer holds a memory address and can be null/reassigned",
              "References are slower",
              "Pointers cannot be used with classes",
              "References require free()"
            ],
            ans: 0,
            exp: "References must bind to an existing object upon initialization and cannot be reseated or null."
          },
          {
            q: "What are the components of the 'Rule of 5' in modern C++?",
            opts: [
              "Destructor, Copy Constructor, Copy Assignment, Move Constructor, Move Assignment",
              "Five global variables",
              "Five inheritance levels",
              "Five standard templates"
            ],
            ans: 0,
            exp: "The Rule of 5 dictates defining copy and move operations when custom resource management is present."
          },
          {
            q: "What does std::move() do in C++?",
            opts: [
              "Casts an lvalue to an rvalue reference, enabling resource transfer instead of expensive copying",
              "Moves the file on the hard drive",
              "Deletes the variable",
              "Allocates heap memory"
            ],
            ans: 0,
            exp: "std::move performs an unconditional cast to an rvalue reference, invoking move constructors."
          },
          {
            q: "Where are local function variables allocated by default in C++?",
            opts: ["On the Stack", "On the Heap", "In global registry", "In CPU cache only"],
            ans: 0,
            exp: "Local variables are allocated on the stack and automatically destroyed when returning from the function."
          }
        ]
      },
      {
        id: "cpp-m2",
        title: "2. Modern C++ & Smart Pointers",
        badge: "Syntax",
        lessons: [
          {
            id: "cpp-m2-l1",
            title: "Smart Pointers & STL Containers",
            xp: 60,
            body: `
              <h2>1. Smart Pointers (Never Use Raw 'new' in Modern C++)</h2>
              <ul>
                <li><code>std::unique_ptr&lt;T&gt;</code>: Exclusive, single ownership. Zero overhead. Cannot be copied, only moved.</li>
                <li><code>std::shared_ptr&lt;T&gt;</code>: Shared ownership via reference counting.</li>
                <li><code>std::weak_ptr&lt;T&gt;</code>: Non-owning observer that breaks circular references between shared pointers.</li>
              </ul>

              <div class="code-container">
                <div class="code-header"><span>smart_ptr.cpp</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>#include &lt;iostream&gt;
#include &lt;memory&gt;

struct Entity {
    int id;
    Entity(int id) : id(id) { std::cout &lt;&lt; "Entity " &lt;&lt; id &lt;&lt; " created\\n"; }
    ~Entity() { std::cout &lt;&lt; "Entity " &lt;&lt; id &lt;&lt; " destroyed\\n"; }
};

int main() {
    // std::make_unique guarantees exception safety and zero memory leaks:
    auto entity = std::make_unique&lt;Entity&gt;(42);
    // Automatically destroyed when exiting main!
    return 0;
}</code></pre>
              </div>
            `
          }
        ],
        quiz: [
          {
            q: "Which smart pointer represents exclusive, single-owner ownership with zero runtime overhead?",
            opts: ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "raw void*"],
            ans: 0,
            exp: "std::unique_ptr cannot be copied, guaranteeing unique ownership and zero overhead compared to raw pointers."
          },
          {
            q: "How do you resolve cyclic reference memory leaks between std::shared_ptr instances?",
            opts: ["Use std::weak_ptr for non-owning references", "Call delete explicitly", "Use raw pointers", "Restart the computer"],
            ans: 0,
            exp: "std::weak_ptr references an object managed by shared_ptr without incrementing its reference count, breaking cycles."
          },
          {
            q: "What is the standard dynamic contiguous array container in C++?",
            opts: ["std::vector", "std::list", "std::map", "std::deque"],
            ans: 0,
            exp: "std::vector stores elements in contiguous memory buffers, maximizing CPU L1/L2 cache locality."
          },
          {
            q: "What does the 'const' keyword after a member function declaration mean: void print() const?",
            opts: ["The method promises not to modify any member variables of the calling object", "The method returns a constant", "The method runs at compile time", "The method is private"],
            ans: 0,
            exp: "Const member functions guarantee that calling them will not mutate the instance state."
          },
          {
            q: "What are C++ Templates?",
            opts: ["Compile-time metaprogramming constructs that generate code for arbitrary types with zero runtime overhead", "HTML templates", "GUI widgets", "Dynamic runtime reflection"],
            ans: 0,
            exp: "Templates are Turing-complete compile-time blueprints instantiated by the compiler for specific types."
          }
        ]
      },
      {
        id: "cpp-m3",
        title: "3. Systems Architecture & Game Engines",
        badge: "Applications",
        lessons: [
          {
            id: "cpp-m3-l1",
            title: "Unreal Engine, Cache Locality & HFT Systems",
            xp: 75,
            body: `
              <h2>High-Performance Data-Oriented Design</h2>
              <p>C++ powers AAA game engines (Unreal Engine 5) and sub-microsecond algorithmic trading systems because it allows programmers to structure data to match CPU cache lines (64 bytes), avoiding costly main memory bus waits.</p>
            `
          }
        ],
        quiz: [
          {
            q: "Why do game engines and financial exchange systems choose C++?",
            opts: [
              "Deterministic memory management without garbage collection pauses and direct CPU cache control",
              "It is easier to learn than Python",
              "It runs directly in browsers without compilation",
              "Dynamic typing"
            ],
            ans: 0,
            exp: "Eliminating garbage collection pauses guarantees deterministic real-time frame rates and sub-microsecond latency."
          },
          {
            q: "What is CPU Cache Locality in C++ optimization?",
            opts: [
              "Arranging data contiguously in memory so subsequent elements are fetched together into L1/L2 CPU caches",
              "Caching web pages in Google Chrome",
              "Storing files on SSDs",
              "Using Redis"
            ],
            ans: 0,
            exp: "CPUs load 64-byte cache lines; contiguous data layout (like std::vector) avoids costly RAM fetch stalls."
          },
          {
            q: "What AAA game engine is built on C++?",
            opts: ["Unreal Engine", "Django", "Flask", "React Native"],
            ans: 0,
            exp: "Epic Games' Unreal Engine is architected in modern C++ for maximum graphics and physics performance."
          },
          {
            q: "What is SIMD (Single Instruction, Multiple Data)?",
            opts: ["CPU hardware instructions that execute the same mathematical operation across multiple data points simultaneously in vector registers", "A network protocol", "A database index", "A memory leak"],
            ans: 0,
            exp: "SIMD vector instructions (AVX, SSE) process 4, 8, or 16 numbers in parallel in a single CPU cycle."
          },
          {
            q: "What does 'constexpr' declare in modern C++?",
            opts: ["That the function or variable can be evaluated completely at compile time", "That the variable is constant at runtime only", "That the code is unsafe", "That the variable is global"],
            ans: 0,
            exp: "constexpr enables pure compile-time computation, producing constants embedded directly into the binary."
          }
        ]
      }
    ],
    sandboxStarter: `// C++ Hardware Simulator
#include <iostream>
#include <vector>

int main() {
    std::vector<int> data = {10, 20, 30, 40, 50};
    int sum = 0;

    for (const auto& val : data) {
        sum += val;
    }

    std::cout << "Computed Sum: " << sum << std::endl;
    return 0;
}`
  },

  sql: {
    id: "sql",
    name: "SQL",
    icon: "🗄️",
    color: "#e38c00",
    tagline: "The universal declarative language of structured relational data",
    paradigm: "Declarative, Set-Based Querying, Relational Algebra",
    primaryUse: "Databases (PostgreSQL, MySQL, SQLite), Data Warehouses (Snowflake, BigQuery), Analytics",
    overview: "SQL is the declarative standard for modeling, querying, and analyzing relational data. Rather than telling the computer HOW to loop, you declare WHAT data you need, and the query optimizer handles the rest.",
    modules: [
      {
        id: "sql-m1",
        title: "1. Terms & Relational Models",
        badge: "Concepts",
        lessons: [
          {
            id: "sql-m1-l1",
            title: "ACID Guarantees, B-Trees & Relational Algebra",
            xp: 50,
            body: `
              <h2>1. ACID Transaction Guarantees</h2>
              <ul>
                <li><strong>Atomicity</strong>: All operations succeed or none do (Rollback on failure).</li>
                <li><strong>Consistency</strong>: Database transitions from one valid state to another, enforcing constraints.</li>
                <li><strong>Isolation</strong>: Concurrent transactions cannot observe each other's uncommitted intermediate dirty data.</li>
                <li><strong>Durability</strong>: Once committed, data persists on non-volatile storage even across power outages.</li>
              </ul>

              <h2>2. B-Tree Indexes</h2>
              <p>Relational databases use <strong>B-Tree (Balanced Tree)</strong> structures on indexed columns. This transforms an <code>O(N)</code> sequential table scan into an <code>O(log N)</code> binary traversal, allowing lookups across millions of rows in milliseconds.</p>

              <h2>3. Database Normalization (1NF &rarr; 3NF)</h2>
              <p>Designing tables to eliminate data redundancy and prevent insert/update/delete anomalies.</p>
            `
          }
        ],
        quiz: [
          {
            q: "What does the 'A' in ACID stand for?",
            opts: ["Atomicity (all operations succeed or all roll back)", "Availability", "Authentication", "Array"],
            ans: 0,
            exp: "Atomicity guarantees all-or-nothing execution for database transactions."
          },
          {
            q: "What data structure is standard for primary and secondary database indexes?",
            opts: ["B-Tree (Balanced Tree)", "Linked List", "Stack", "Queue"],
            ans: 0,
            exp: "B-Trees keep data sorted and allow logarithmic O(log N) searches, insertions, and range queries."
          },
          {
            q: "What is an Isolation Level in SQL transactions?",
            opts: ["Controls the degree to which a transaction is protected from dirty reads, non-repeatable reads, and phantom reads", "Disconnects the database from the internet", "Locks all users out", "Encrypts column names"],
            ans: 0,
            exp: "Isolation levels (Read Committed, Repeatable Read, Serializable) balance concurrency vs consistency."
          },
          {
            q: "What is a Foreign Key constraint?",
            opts: ["Enforces referential integrity by linking a column to a primary key in another table", "Encrypts foreign currency data", "Translates SQL queries", "Speeds up backups"],
            ans: 0,
            exp: "Foreign keys prevent orphaned records and enforce relational integrity between parent and child tables."
          },
          {
            q: "What does 3rd Normal Form (3NF) eliminate in database schema design?",
            opts: ["Transitive functional dependencies on non-key attributes", "All duplicate letters", "Foreign keys", "Table indexes"],
            ans: 0,
            exp: "3NF requires that every non-key column depends strictly on the primary key, and nothing but the primary key."
          }
        ]
      },
      {
        id: "sql-m2",
        title: "2. Syntax & Analytical Querying",
        badge: "Syntax",
        lessons: [
          {
            id: "sql-m2-l1",
            title: "JOINs, Window Functions & CTEs",
            xp: 60,
            body: `
              <h2>1. Common Table Expressions (CTEs) & Window Functions</h2>
              <div class="code-container">
                <div class="code-header"><span>analytics.sql</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
                <pre><code>-- CTE paired with Window Function for Top-N per group:
WITH RankedOrders AS (
  SELECT 
    order_id,
    customer_id,
    order_amount,
    ROW_NUMBER() OVER(
      PARTITION BY customer_id 
      ORDER BY order_amount DESC
    ) as rank_by_customer
  FROM orders
)
SELECT * FROM RankedOrders 
WHERE rank_by_customer = 1;</code></pre>
              </div>

              <h2>2. WHERE vs. HAVING</h2>
              <p><code>WHERE</code> filters individual records <em>before</em> aggregation. <code>HAVING</code> filters grouped rows <em>after</em> the <code>GROUP BY</code> clause executes.</p>
            `
          }
        ],
        quiz: [
          {
            q: "What is the key difference between WHERE and HAVING in SQL?",
            opts: [
              "WHERE filters rows before aggregation; HAVING filters aggregated groups after GROUP BY",
              "WHERE is only for numeric columns",
              "HAVING is faster than WHERE",
              "They are completely interchangeable"
            ],
            ans: 0,
            exp: "WHERE filters raw individual records; HAVING evaluates grouped aggregate expressions (e.g. HAVING COUNT(*) > 5)."
          },
          {
            q: "What does an INNER JOIN return?",
            opts: ["Only rows that have matching values in both tables", "All rows from the left table regardless of matches", "All rows from both tables combined with duplicates", "Empty tables"],
            ans: 0,
            exp: "INNER JOIN produces records only where the join predicate finds a match in both joined tables."
          },
          {
            q: "What is a Window Function in SQL (e.g. ROW_NUMBER() OVER(PARTITION BY ...))?",
            opts: ["Performs a calculation across a set of table rows related to the current row without collapsing rows into a single group", "Opens a graphical window in Windows OS", "Deletes old records", "Resets server clocks"],
            ans: 0,
            exp: "Window functions calculate running totals, ranks, and moving averages without collapsing individual rows."
          },
          {
            q: "What does the WITH keyword create in SQL?",
            opts: ["A Common Table Expression (CTE) which acts as a temporary named result set", "A new permanent database", "A user account", "A backup snapshot"],
            ans: 0,
            exp: "CTEs (WITH clause) improve query modularity and readability by defining temporary named subqueries."
          },
          {
            q: "What join returns all rows from the left table and matched rows from the right table?",
            opts: ["LEFT OUTER JOIN", "INNER JOIN", "CROSS JOIN", "NATURAL JOIN"],
            ans: 0,
            exp: "LEFT JOIN retains every record from the left table, filling missing right-table columns with NULL."
          }
        ]
      },
      {
        id: "sql-m3",
        title: "3. Real-World Applications & Performance",
        badge: "Applications",
        lessons: [
          {
            id: "sql-m3-l1",
            title: "Query Optimization & EXPLAIN ANALYZE",
            xp: 75,
            body: `
              <h2>Reading Query Execution Plans</h2>
              <p>Run <code>EXPLAIN ANALYZE</code> in PostgreSQL to uncover why queries are slow:</p>
              <ul>
                <li><strong>Seq Scan (Sequential Scan)</strong>: The database had to scan every single row on disk because of missing indexes.</li>
                <li><strong>Index Scan / Index Only Scan</strong>: The query traversed B-Tree indexes, reading only the necessary blocks.</li>
                <li><strong>Join Types</strong>: Hash Join (large tables), Nested Loop (small indexed tables), Merge Join (sorted inputs).</li>
              </ul>
            `
          }
        ],
        quiz: [
          {
            q: "What command executes a query and returns its real execution plan and timings in PostgreSQL?",
            opts: ["EXPLAIN ANALYZE", "SHOW RUNTIME", "DEBUG QUERY", "INSPECT INDEX"],
            ans: 0,
            exp: "EXPLAIN ANALYZE executes the query and reports actual row counts, disk buffer reads, and phase execution times."
          },
          {
            q: "What does a 'Sequential Scan' in an EXPLAIN plan typically indicate?",
            opts: ["The database examined every row in the table, often signaling a missing index on the filtered column", "The fastest possible query", "The database is broken", "The query was cached in memory"],
            ans: 0,
            exp: "Sequential scans indicate that no usable index was found, requiring a full disk scan of every row in the table."
          },
          {
            q: "What is a Composite Index in SQL?",
            opts: ["An index built on multiple columns together (e.g. INDEX(user_id, created_at))", "An index for images", "An index that compresses data", "A temporary index"],
            ans: 0,
            exp: "Composite indexes index multiple columns in order, accelerating multi-column queries following the leftmost prefix rule."
          },
          {
            q: "What does database connection pooling accomplish in high-scale web APIs?",
            opts: ["Reuses active database connections to avoid the heavy latency of establishing new TCP/TLS connections per request", "Deletes inactive users", "Backs up the database", "Compresses JSON"],
            ans: 0,
            exp: "Connection pools (e.g. HikariCP, PgBouncer) maintain pre-authenticated connections, eliminating handshake latency."
          },
          {
            q: "What is Sharding in database scaling?",
            opts: ["Horizontally partitioning data across multiple independent database servers by a shard key", "Deleting old rows", "Converting tables to CSV", "Running tests"],
            ans: 0,
            exp: "Sharding distributes massive datasets horizontally across multiple database nodes to scale writes and storage."
          }
        ]
      }
    ],
    sandboxStarter: `-- SQL Query Sandbox Simulator
SELECT 
  dept.department_name,
  COUNT(emp.id) as total_employees,
  AVG(emp.salary) as average_salary
FROM departments dept
LEFT JOIN employees emp ON dept.id = emp.department_id
GROUP BY dept.department_name
HAVING COUNT(emp.id) >= 2
ORDER BY average_salary DESC;`
  }
};
