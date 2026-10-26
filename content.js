/**
 * TypeScript Masterclass - Complete Interactive Educational Content Database
 */

const COURSE_DATA = {
  modules: [
    {
      id: "mod-1",
      title: "Module 1: Beginner Foundations",
      badge: "Beginner",
      lessons: [
        {
          id: "m1-l1",
          title: "1.1 TypeScript Architecture & Setup",
          xp: 50,
          body: `
            <h2>What is TypeScript?</h2>
            <p><strong>TypeScript (TS)</strong> is a statically typed superset of JavaScript developed by Microsoft. Every valid JavaScript file is valid TypeScript, but TS introduces a rich compile-time type system that catches errors before your code ever runs.</p>
            
            <div class="alert-box info">
              <div><strong>Core Mental Model:</strong> TypeScript types exist exclusively at compile-time. Once the <code>tsc</code> compiler runs, all interfaces, type annotations, and generic parameters are completely erased! The emitted JavaScript has zero runtime overhead.</div>
            </div>

            <h2>Structural Typing ("Duck Typing")</h2>
            <p>Unlike languages like Java or C# which use <em>nominal typing</em> (where types match only if they share an explicit class hierarchy or name), TypeScript uses <strong>structural typing</strong>. If two types have the same shape, TypeScript treats them as compatible.</p>
            
            <div class="code-container">
              <div class="code-header"><span>example.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type Point2D = { x: number; y: number };
type Vector2D = { x: number; y: number };

let p: Point2D = { x: 10, y: 20 };
let v: Vector2D = p; //  Valid! They share the exact same structural shape.</code></pre>
            </div>

            <h2>The Compiler Pipeline</h2>
            <p>When you execute <code>tsc</code>, TypeScript runs through 5 distinct phases:</p>
            <ul>
              <li><strong>Scanner</strong>: Converts raw text into tokens.</li>
              <li><strong>Parser</strong>: Constructs the Abstract Syntax Tree (AST).</li>
              <li><strong>Binder</strong>: Connects AST symbols across scopes and modules.</li>
              <li><strong>Checker</strong>: Enforces type contracts and flags errors.</li>
              <li><strong>Emitter</strong>: Emits clean JavaScript (.js), declaration files (.d.ts), and source maps.</li>
            </ul>
          `
        },
        {
          id: "m1-l2",
          title: "1.2 Primitive & Special Types",
          xp: 50,
          body: `
            <h2>The Type Lattice: Top and Bottom Types</h2>
            <p>TypeScript organizes types into a hierarchy. At the apex sits the <strong>Top Type</strong> (accepts any value), and at the very base sits the <strong>Bottom Type</strong> (contains no values).</p>
            
            <div class="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Safety</th>
                    <th>When to Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>unknown</code></td>
                    <td>Top Type</td>
                    <td> Safe</td>
                    <td>API responses, untrusted user inputs, external data</td>
                  </tr>
                  <tr>
                    <td><code>any</code></td>
                    <td>Top & Bottom (Wildcard)</td>
                    <td> Unsafe</td>
                    <td>Emergency migrations only. Avoid in modern code!</td>
                  </tr>
                  <tr>
                    <td><code>void</code></td>
                    <td>Return Type</td>
                    <td> Safe</td>
                    <td>Functions that perform side-effects and return no value</td>
                  </tr>
                  <tr>
                    <td><code>never</code></td>
                    <td>Bottom Type</td>
                    <td> Safe</td>
                    <td>Exhaustive checks, functions that throw or never exit</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Why <code>unknown</code> is Superior to <code>any</code></h2>
            <p>With <code>any</code>, the type checker is silenced, opening your app to runtime crashes. With <code>unknown</code>, TypeScript requires you to verify the type before performing operations:</p>
            
            <div class="code-container">
              <div class="code-header"><span>unknown-demo.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>let data: unknown = "Hello TypeScript";

// data.toUpperCase(); //  Error: Object is of type 'unknown'.

if (typeof data === "string") {
  console.log(data.toUpperCase()); //  Safe! Narrowed to string.
}</code></pre>
            </div>
          `
        },
        {
          id: "m1-l3",
          title: "1.3 Functions & Signatures",
          xp: 50,
          body: `
            <h2>Function Parameter & Return Annotations</h2>
            <p>Parameters in TypeScript must be annotated when <code>noImplicitAny</code> is enabled. Return types can be inferred, but explicitly annotating them is best practice for public APIs.</p>

            <div class="code-container">
              <div class="code-header"><span>functions.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>function calculateTotal(price: number, taxRate: number = 0.05, discount?: number): number {
  const base = price * (1 + taxRate);
  return discount ? base - discount : base;
}</code></pre>
            </div>

            <h2>Function Overloads</h2>
            <p>Overloads let you provide multiple function call signatures for different input argument patterns:</p>
            <div class="code-container">
              <div class="code-header"><span>overloads.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>// 1. Overload signatures (callable by users):
function format(input: string): string;
function format(input: number): string;

// 2. Implementation signature (hidden from caller):
function format(input: string | number): string {
  return typeof input === "string" ? input.trim() : input.toFixed(2);
}

const s = format("   hello   "); // Type: string
const n = format(42.1234);       // Type: string</code></pre>
            </div>
          `
        },
        {
          id: "m1-l4",
          title: "1.4 Objects & Interfaces",
          xp: 50,
          body: `
            <h2><code>interface</code> vs. <code>type</code> Alias</h2>
            <p>Both describe the shape of an object, but they have key differences:</p>
            <ul>
              <li><strong>Declaration Merging</strong>: Multiple interfaces with the same name automatically combine into one. Type aliases throw duplicate identifier errors.</li>
              <li><strong>Unions and Primitives</strong>: Type aliases can represent primitives, unions, and tuples (<code>type ID = string | number</code>). Interfaces cannot.</li>
            </ul>

            <div class="code-container">
              <div class="code-header"><span>merging.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>interface User {
  id: string;
}

// Re-opened interface merges fields:
interface User {
  name: string;
}

const me: User = { id: "u1", name: "Byron" }; // Has both properties!</code></pre>
            </div>
          `
        },
        {
          id: "m1-l5",
          title: "1.5 Arrays, Tuples & Modern Enums",
          xp: 50,
          body: `
            <h2>Tuples: Fixed-Length Typed Arrays</h2>
            <p>A tuple specifies the exact type of each index in an array:</p>
            <div class="code-container">
              <div class="code-header"><span>tuples.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>// Labeled tuple for clear IDE tooltips:
type GeoCoordinate = [lat: number, lng: number, label?: string];

const tokyo: GeoCoordinate = [35.6762, 139.6503, "Tokyo"];</code></pre>
            </div>

            <h2>Why Modern TypeScript Replaces <code>enum</code> with <code>as const</code></h2>
            <p>Traditional TypeScript enums generate runtime boilerplate code and have quirks with numeric reverse mappings. The modern industry standard is <code>as const</code> objects:</p>
            <div class="code-container">
              <div class="code-header"><span>as-const-enum.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>export const Role = {
  Admin: "ADMIN",
  Editor: "EDITOR",
  Viewer: "VIEWER"
} as const;

export type Role = (typeof Role)[keyof typeof Role];
// Inferred: "ADMIN" | "EDITOR" | "VIEWER"</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          q: "What does the TypeScript compiler emit for an interface?",
          opts: ["A JavaScript ES6 Class", "A frozen JS object", "Nothing (it is erased)", "A JSON schema"],
          ans: 2,
          exp: "TypeScript interfaces exist solely at compile-time and are completely stripped during compilation."
        },
        {
          q: "Which type allows any value to be assigned, but requires narrowing before accessing properties?",
          opts: ["any", "unknown", "never", "void"],
          ans: 1,
          exp: "unknown is the type-safe top type. It accepts anything, but blocks member access until narrowed."
        },
        {
          q: "What is the return type of a function that always throws an error?",
          opts: ["void", "null", "never", "undefined"],
          ans: 2,
          exp: "never represents unreachable execution points or functions that never return normally."
        }
      ]
    },
    {
      id: "mod-2",
      title: "Module 2: Intermediate Core",
      badge: "Intermediate",
      lessons: [
        {
          id: "m2-l1",
          title: "2.1 Union & Intersection Types",
          xp: 60,
          body: `
            <h2>The Union Member Property Rule</h2>
            <p>When given a union <code>A | B</code>, TypeScript only permits accessing properties that exist on <strong>both</strong> <code>A</code> and <code>B</code> unless you narrow the type first!</p>
            <div class="code-container">
              <div class="code-header"><span>unions.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type Cat = { name: string; meow(): void };
type Dog = { name: string; bark(): void };

function speak(pet: Cat | Dog) {
  console.log(pet.name); //  Valid: common to both
  // pet.bark();         //  Error: Property 'bark' does not exist on type 'Cat'.
}</code></pre>
            </div>

            <h2>Intersections: Combining Types (<code>&</code>)</h2>
            <p>An intersection combines all properties of all constituent types into a single unified contract.</p>
          `
        },
        {
          id: "m2-l2",
          title: "2.2 Control Flow Analysis & Type Guards",
          xp: 60,
          body: `
            <h2>Discriminated (Tagged) Unions</h2>
            <p>Discriminated unions use a common literal property to distinguish variants. It is the most robust pattern for domain modeling and state machines in TypeScript:</p>
            <div class="code-container">
              <div class="code-header"><span>discriminated-unions.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>interface SuccessState {
  status: "success";
  data: string[];
}

interface ErrorState {
  status: "error";
  errorMessage: string;
}

type State = SuccessState | ErrorState;

function handle(state: State) {
  if (state.status === "success") {
    console.log(state.data.join(", ")); // TS knows it has 'data'
  } else {
    console.error(state.errorMessage);   // TS knows it has 'errorMessage'
  }
}</code></pre>
            </div>

            <h2>Custom Type Predicates (<code>val is T</code>)</h2>
            <p>When your narrowing logic is complex, encapsulate it inside a user-defined type guard:</p>
            <div class="code-container">
              <div class="code-header"><span>type-guard.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>function isString(val: unknown): val is string {
  return typeof val === "string";
}</code></pre>
            </div>
          `
        },
        {
          id: "m2-l3",
          title: "2.3 Generics Fundamentals",
          xp: 60,
          body: `
            <h2>Generic Functions & Constraints</h2>
            <p>Generics let you create flexible, reusable components while preserving strict type safety:</p>
            <div class="code-container">
              <div class="code-header"><span>generics.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>// Generic constraint using extends:
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 101, username: "byron" };
const uname = getProperty(user, "username"); // Inferred type: string</code></pre>
            </div>
          `
        },
        {
          id: "m2-l4",
          title: "2.4 Classes & OOP in TypeScript",
          xp: 60,
          body: `
            <h2>Parameter Properties</h2>
            <p>Declare and initialize constructor fields in a single line using access modifiers:</p>
            <div class="code-container">
              <div class="code-header"><span>classes.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>class BankAccount {
  constructor(
    public readonly accountNumber: string,
    private balance: number,
    protected ownerId: string
  ) {}

  public getBalance(): number {
    return this.balance;
  }
}</code></pre>
            </div>
          `
        },
        {
          id: "m2-l5",
          title: "2.5 Built-in Utility Types",
          xp: 60,
          body: `
            <h2>Standard Transformations</h2>
            <ul>
              <li><code>Partial&lt;T&gt;</code>: Makes all properties optional.</li>
              <li><code>Required&lt;T&gt;</code>: Makes all properties required.</li>
              <li><code>Pick&lt;T, K&gt;</code>: Selects specific properties.</li>
              <li><code>Omit&lt;T, K&gt;</code>: Drops specific properties.</li>
              <li><code>Exclude&lt;T, U&gt;</code>: Removes types from a union.</li>
              <li><code>ReturnType&lt;T&gt;</code>: Extracts function return type.</li>
              <li><code>Awaited&lt;T&gt;</code>: Recursively unwraps Promises.</li>
            </ul>
          `
        }
      ],
      quiz: [
        {
          q: "What is the result of the intersection type: string & number?",
          opts: ["any", "unknown", "never", "string | number"],
          ans: 2,
          exp: "No value can be both a string and a number simultaneously, so the intersection resolves to never."
        },
        {
          q: "What is the return type annotation of a user-defined type guard?",
          opts: ["boolean", "value is Type", "asserts value", "Type"],
          ans: 1,
          exp: "Type guards must return a type predicate in the format 'parameter is Type'."
        }
      ]
    },
    {
      id: "mod-3",
      title: "Module 3: Advanced Type Manipulation",
      badge: "Advanced",
      lessons: [
        {
          id: "m3-l1",
          title: "3.1 Conditional Types & The infer Keyword",
          xp: 75,
          body: `
            <h2>Distributive Conditional Types</h2>
            <p>When acting on a naked type parameter, conditional types automatically distribute over union types:</p>
            <div class="code-container">
              <div class="code-header"><span>conditional.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type ToArray<T> = T extends any ? T[] : never;
type Result = ToArray<string | number>;
// Inferred: string[] | number[] (NOT (string | number)[])</code></pre>
            </div>

            <div class="alert-box warning">
              <div><strong>The <code>never</code> Distribution Trap:</strong> Passing <code>never</code> to a naked conditional type yields <code>never</code>! To check for <code>never</code> safely, disable distribution using brackets: <code>[T] extends [never] ? true : false</code>.</div>
            </div>

            <h2>Pattern Matching with <code>infer</code></h2>
            <div class="code-container">
              <div class="code-header"><span>infer.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type UnpackPromise<T> = T extends Promise<infer U> ? U : T;
type Str = UnpackPromise<Promise<string>>; // string</code></pre>
            </div>
          `
        },
        {
          id: "m3-l2",
          title: "3.2 Mapped Types & Key Remapping",
          xp: 75,
          body: `
            <h2>Key Remapping via <code>as</code></h2>
            <p>Transform, filter, or rename keys dynamically:</p>
            <div class="code-container">
              <div class="code-header"><span>remapping.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

interface User {
  name: string;
  age: number;
}

type UserGetters = Getters<User>;
// { getName: () => string; getAge: () => number }</code></pre>
            </div>
          `
        },
        {
          id: "m3-l3",
          title: "3.3 Template Literal Types",
          xp: 75,
          body: `
            <h2>Cartesian Product of Unions</h2>
            <div class="code-container">
              <div class="code-header"><span>template.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type Size = "sm" | "md" | "lg";
type Color = "red" | "blue";

type Variant = \`\${Color}-\${Size}\`;
// "red-sm" | "red-md" | "red-lg" | "blue-sm" | "blue-md" | "blue-lg"</code></pre>
            </div>
          `
        },
        {
          id: "m3-l4",
          title: "3.4 Indexed Access & keyof any",
          xp: 75,
          body: `
            <h2>Array Element Extraction</h2>
            <p>Extract the element type of an array with <code>T[number]</code>:</p>
            <div class="code-container">
              <div class="code-header"><span>indexed.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>const fruits = ["apple", "banana", "orange"] as const;
type Fruit = (typeof fruits)[number]; // "apple" | "banana" | "orange"</code></pre>
            </div>
          `
        },
        {
          id: "m3-l5",
          title: "3.5 Recursive Types & Tuples",
          xp: 75,
          body: `
            <h2>Deep JSON Structure</h2>
            <div class="code-container">
              <div class="code-header"><span>json.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type JsonPrimitive = string | number | boolean | null;
type JsonArray = JsonValue[];
type JsonObject = { [key: string]: JsonValue };

type JsonValue = JsonPrimitive | JsonArray | JsonObject;</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          q: "How do you disable union distribution in a conditional type?",
          opts: ["Wrap both sides in 1-tuples: [T] extends [U]", "Use the 'noDistribute' keyword", "Use interface syntax", "Add readonly modifier"],
          ans: 0,
          exp: "Wrapping the type parameter in square brackets prevents TypeScript from splitting the union into individual branches."
        }
      ]
    },
    {
      id: "mod-4",
      title: "Module 4: Expert Architecture & Internals",
      badge: "Expert",
      lessons: [
        {
          id: "m4-l1",
          title: "4.1 Branded & Nominal Types",
          xp: 100,
          body: `
            <h2>Preventing Primitive Obsession</h2>
            <p>Structural typing treats all strings as identical. Branded types attach a unique compile-time tag to prevent accidentally swapping domain primitives:</p>
            <div class="code-container">
              <div class="code-header"><span>brand.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>declare const BrandSymbol: unique symbol;
type Brand<T, B extends string> = T & { readonly [BrandSymbol]: B };

type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function shipOrder(userId: UserId, orderId: OrderId) {}

const u = "usr_1" as UserId;
const o = "ord_9" as OrderId;

shipOrder(u, o); //  OK
// shipOrder(o, u); //  Error! Incompatible brands caught!</code></pre>
            </div>
          `
        },
        {
          id: "m4-l2",
          title: "4.2 Subtyping Variance (Covariance & Contravariance)",
          xp: 100,
          body: `
            <h2>Variance Rules</h2>
            <ul>
              <li><strong>Covariant</strong>: Function return types preserve subtyping order (A &lt;: B &rArr; F(A) &lt;: F(B)).</li>
              <li><strong>Contravariant</strong>: Function parameters invert subtyping order (A &lt;: B &rArr; F(B) &lt;: F(A)) under <code>--strictFunctionTypes</code>.</li>
              <li><strong>Bivariant</strong>: Object method shorthand syntax (<code>foo(x: T): void</code>) is checked in both directions to accommodate legacy JS patterns like <code>Array.push</code>.</li>
            </ul>
          `
        },
        {
          id: "m4-l3",
          title: "4.3 Declaration Files & Module Augmentation",
          xp: 100,
          body: `
            <h2>Augmenting Third-Party Packages</h2>
            <div class="code-container">
              <div class="code-header"><span>express.d.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>import "express";

declare module "express" {
  export interface Request {
    userId: string;
    sessionId: string;
  }
}</code></pre>
            </div>
          `
        },
        {
          id: "m4-l4",
          title: "4.4 tsconfig Architecture & Strict Flags",
          xp: 100,
          body: `
            <h2>Critical Strict Flags</h2>
            <ul>
              <li><code>noUncheckedIndexedAccess</code>: Forces <code>arr[i]</code> to return <code>T | undefined</code>.</li>
              <li><code>exactOptionalPropertyTypes</code>: Disallows assigning <code>undefined</code> to optional properties unless explicit.</li>
            </ul>
          `
        },
        {
          id: "m4-l5",
          title: "4.5 The satisfies Operator & Metaprogramming",
          xp: 100,
          body: `
            <h2><code>satisfies</code> vs. Type Annotations</h2>
            <p><code>satisfies</code> verifies that a value matches an interface without widening its literal types!</p>
            <div class="code-container">
              <div class="code-header"><span>satisfies.ts</span><button class="btn-copy" onclick="copyCode(this)">Copy</button></div>
              <pre><code>type Theme = Record<string, string | number[]>;

const config = {
  primary: "#38bdf8",
  rgb: [56, 189, 248]
} satisfies Theme;

// Retains exact string type!
config.primary.toUpperCase(); //  Safe and valid!</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          q: "What does the satisfies operator do that a standard type annotation doesn't?",
          opts: [
            "Validates conformance while preserving the narrowest inferred literal type",
            "Forces runtime schema validation",
            "Converts the object to JSON",
            "Disables all strict checks"
          ],
          ans: 0,
          exp: "satisfies enforces type conformance without widening literal types, preserving specific string and tuple properties."
        }
      ]
    }
  ],

  cheatsheet: [
    {
      category: "Special Types Matrix",
      items: [
        { name: "unknown", desc: "Type-safe top type. Must be narrowed before use." },
        { name: "any", desc: "Top & bottom type. Disables compiler safety completely." },
        { name: "never", desc: "Bottom type. Value can never occur; used in exhaustive checks." },
        { name: "void", desc: "Function return type signifying no return value." }
      ]
    },
    {
      category: "Built-in Utility Transformations",
      items: [
        { name: "Partial<T>", desc: "Makes all properties in T optional." },
        { name: "Required<T>", desc: "Makes all properties in T mandatory (-?)." },
        { name: "Readonly<T>", desc: "Makes all properties in T readonly." },
        { name: "Record<K, T>", desc: "Constructs an object with keys K and value type T." },
        { name: "Pick<T, K>", desc: "Picks a subset of keys from T." },
        { name: "Omit<T, K>", desc: "Constructs a type with all keys except K." },
        { name: "Exclude<T, U>", desc: "Excludes from union T those types assignable to U." },
        { name: "Extract<T, U>", desc: "Extracts from union T those types assignable to U." },
        { name: "ReturnType<T>", desc: "Extracts the return type of a function type." },
        { name: "Awaited<T>", desc: "Recursively unwraps Promise return values." }
      ]
    },
    {
      category: "Compiler Strict Flags",
      items: [
        { name: "strict: true", desc: "Enables all 8 core strict type-checking flags." },
        { name: "noImplicitAny", desc: "Errors on expressions implying an untyped any." },
        { name: "strictNullChecks", desc: "null and undefined are distinct and cannot be assigned arbitrarily." },
        { name: "noUncheckedIndexedAccess", desc: "Array & Record indexing returns T | undefined." },
        { name: "exactOptionalPropertyTypes", desc: "Optional properties cannot be explicitly assigned undefined." }
      ]
    }
  ],

  bossBattles: [
    {
      id: "boss-1",
      name: "The Any Blob",
      title: "Lord of Sloppy Typing",
      emoji: "🦠",
      maxHp: 100,
      dialogue: "Mwahaha! Why specify types when you can just slap 'any' on everything and pray at runtime?",
      questions: [
        {
          q: "What is the type-safe alternative to 'any' for untrusted API responses?",
          opts: ["object", "unknown", "never", "void"],
          ans: 1,
          damage: 50,
          hint: "Think of the top type that requires narrowing."
        },
        {
          q: "How do you enforce exhaustive checking on a switch-case statement?",
          opts: ["Assign unhandled cases to 'never'", "Use default: return null", "Throw an AnyException", "Use console.log"],
          ans: 0,
          damage: 50,
          hint: "The bottom type triggers a compile error if any union member remains."
        }
      ]
    },
    {
      id: "boss-2",
      name: "The Union Hydra",
      title: "Guardian of Shared Properties",
      emoji: "🐉",
      maxHp: 100,
      dialogue: "You have combined Cat and Dog into a single union! Now try calling .bark() without proving who I am!",
      questions: [
        {
          q: "Which property can you access on 'Cat | Dog' before narrowing?",
          opts: ["meow()", "bark()", "Only properties common to both Cat and Dog", "All properties of both"],
          ans: 2,
          damage: 50,
          hint: "Remember the union accessibility rule."
        },
        {
          q: "What signature must a custom type guard return?",
          opts: ["boolean", "val is SpecificType", "asserts val", "typeof val"],
          ans: 1,
          damage: 50,
          hint: "Look for the type predicate syntax."
        }
      ]
    },
    {
      id: "boss-3",
      name: "The Distributive Chimera",
      title: "Master of Metaprogramming",
      emoji: "🦁",
      maxHp: 100,
      dialogue: "Your conditional type distributes over my unions! Can you stop me from splitting?",
      questions: [
        {
          q: "How do you prevent 'T extends U ? X : Y' from distributing over a union?",
          opts: ["Wrap both in 1-tuples: [T] extends [U]", "Declare T as const", "Use a mapped type", "Wrap T in Array<T>"],
          ans: 0,
          damage: 50,
          hint: "Tupling the naked type parameter turns off distribution."
        },
        {
          q: "What keyword allows pattern matching and variable extraction inside a conditional type?",
          opts: ["extract", "infer", "match", "lookup"],
          ans: 1,
          damage: 50,
          hint: "Think of type inference."
        }
      ]
    },
    {
      id: "boss-4",
      name: "The Invariant Dragon",
      title: "Emperor of Subtyping Variance",
      emoji: "🐲",
      maxHp: 100,
      dialogue: "Under strictFunctionTypes, my parameters invert the subtyping order! Yield to Contravariance!",
      questions: [
        {
          q: "Why are function parameters contravariant?",
          opts: [
            "A consumer expecting an Animal can safely accept a function that handles any Dog",
            "A consumer expecting a Dog can safely accept a function that handles any Animal",
            "Parameters are always read-only",
            "It is an accidental JS compiler bug"
          ],
          ans: 1,
          damage: 50,
          hint: "Broader input capability satisfies narrower caller expectations."
        },
        {
          q: "How does the 'satisfies' operator improve on standard type annotations?",
          opts: [
            "Retains specific literal types while enforcing interface conformance",
            "Converts the object to JSON",
            "Runs validation at runtime",
            "Disables excess property checks"
          ],
          ans: 0,
          damage: 50,
          hint: "Validates without widening."
        }
      ]
    }
  ],

  bugChallenges: [
    {
      id: "bug-1",
      title: "The Accidental Implicit Any",
      code: `function multiply(a, b) {\n  return a * b;\n}`,
      errorMsg: "Parameter 'a' implicitly has an 'any' type.",
      opts: [
        "function multiply(a: number, b: number): number { return a * b; }",
        "function multiply(a: any, b: any) { return a * b; }",
        "let multiply = (a, b) => a * b;"
      ],
      ans: 0,
      fixExplanation: "Explicitly annotating parameters with 'number' satisfies 'noImplicitAny: true'."
    },
    {
      id: "bug-2",
      title: "Union Member Property Access",
      code: `type Bird = { fly: () => void; name: string };\ntype Fish = { swim: () => void; name: string };\n\nfunction move(pet: Bird | Fish) {\n  pet.fly();\n}`,
      errorMsg: "Property 'fly' does not exist on type 'Fish'.",
      opts: [
        "if ('fly' in pet) { pet.fly(); }",
        "(pet as any).fly();",
        "pet.swim();"
      ],
      ans: 0,
      fixExplanation: "Use the 'in' operator guard to narrow the union before calling variant-specific methods."
    },
    {
      id: "bug-3",
      title: "Strict Null Checking Violation",
      code: `function greet(name?: string) {\n  console.log(name.toUpperCase());\n}`,
      errorMsg: "'name' is possibly 'undefined'.",
      opts: [
        "if (name) { console.log(name.toUpperCase()); }",
        "console.log((name as string).toUpperCase());",
        "let n = name; console.log(n.toUpperCase());"
      ],
      ans: 0,
      fixExplanation: "Guard against undefined using a truthiness check or optional chaining (name?.toUpperCase())."
    }
  ],

  flashcards: [
    {
      category: "Fundamentals",
      front: "What is Structural Typing?",
      back: "TypeScript checks compatibility based on shape/members rather than explicit nominal declarations or class names.",
      tip: "'If it walks and quacks like a duck, it is a duck.'"
    },
    {
      category: "Special Types",
      front: "Why use 'unknown' instead of 'any'?",
      back: "'unknown' is the type-safe top type. You cannot access properties or call methods on it without first narrowing its type.",
      tip: "Always type external API payloads as unknown first."
    },
    {
      category: "Special Types",
      front: "When does a function have return type 'never'?",
      back: "When it never completes execution normally: either it throws an exception or enters an infinite loop.",
      tip: "Also used to enforce compile-time exhaustiveness in switches."
    },
    {
      category: "Generics",
      front: "What does <K extends keyof T> mean?",
      back: "It constrains K to only be valid property names belonging to object type T.",
      tip: "Standard pattern for type-safe property accessors (getProperty)."
    },
    {
      category: "Advanced",
      front: "What is a Distributive Conditional Type?",
      back: "When a conditional type checks an unadorned type parameter, it splits and evaluates over each union member individually.",
      tip: "Wrap in [T] extends [U] to disable distribution."
    },
    {
      category: "Architecture",
      front: "What is a Branded Type?",
      back: "A primitive intersected with a unique phantom symbol tag to prevent accidental swapping of structurally identical values.",
      tip: "Used to distinguish UserId from OrderId."
    }
  ],

  // Full 50-Question Master Certification Exam
  examQuestions: [
    // Beginner 1-10
    { id: 1, cat: "Beginner", q: "Which JavaScript primitive added in ES2020 is supported via the 'n' suffix in TypeScript?", opts: ["symbol", "bigint", "decimal", "int64"], ans: 1, exp: "bigint supports arbitrary precision integers and is written with an 'n' suffix (e.g. 100n)." },
    { id: 2, cat: "Beginner", q: "What is the inferred type of const x = 'HELLO' versus let y = 'HELLO'?", opts: ["x is 'HELLO', y is string", "Both are string", "Both are 'HELLO'", "x is string, y is 'HELLO'"], ans: 0, exp: "const declarations cannot change, so TS infers literal types. let is widened to string." },
    { id: 3, cat: "Beginner", q: "Which statement about 'void' in TypeScript is true?", opts: ["Functions returning void must return null", "void signals the return value should be ignored", "void is identical to never", "Variables of type void can hold numbers"], ans: 1, exp: "void indicates the caller should ignore any returned value (which is undefined in JS)." },
    { id: 4, cat: "Beginner", q: "What will TypeScript report for: function f(s?: string) { console.log(s.length); }?", opts: ["No error", "Object is possibly 'undefined'", "Runtime TypeError only", "Implicit any"], ans: 1, exp: "Optional parameter s has type string | undefined, triggering strictNullChecks." },
    { id: 5, cat: "Beginner", q: "How do you declare an immutable array with no push or pop methods?", opts: ["Array<number>", "readonly number[]", "immutable number[]", "static number[]"], ans: 1, exp: "readonly number[] strips mutating methods." },
    { id: 6, cat: "Beginner", q: "What does Declaration Merging permit for interfaces that cannot be done with type aliases?", opts: ["Extend classes", "Re-open the interface across files to append fields", "Union types", "Generic parameters"], ans: 1, exp: "Interfaces with identical names merge automatically; type aliases throw duplicate identifier errors." },
    { id: 7, cat: "Beginner", q: "What is Direction[0] for 'enum Direction { Up, Down }' at runtime?", opts: ["0", "'Up'", "undefined", "ReferenceError"], ans: 1, exp: "Numeric enums generate bi-directional reverse mappings in JavaScript." },
    { id: 8, cat: "Beginner", q: "Which tsconfig flag prevents emitting .js files if type errors occur?", opts: ["noEmitOnError: true", "stopOnErrors: true", "strictEmit: true", "bail: true"], ans: 0, exp: "noEmitOnError stops generation if any typecheck diagnostic fails." },
    { id: 9, cat: "Beginner", q: "What is the difference between null and undefined in strict TypeScript?", opts: ["They are identical", "null represents deliberate absence of object value; undefined represents uninitialized variable", "null is a string", "undefined is an object"], ans: 1, exp: "Under strictNullChecks they are distinct primitive types with different semantic meanings." },
    { id: 10, cat: "Beginner", q: "When does TypeScript perform Excess Property Checking?", opts: ["On all variable assignments", "Only when fresh object literals are passed directly to typed targets", "During class inheritance", "At runtime"], ans: 1, exp: "Excess property checks catch typos in fresh object literals passed directly." },

    // Intermediate 11-25
    { id: 11, cat: "Intermediate", q: "What is the result of the intersection type: string & number?", opts: ["any", "unknown", "never", "string | number"], ans: 2, exp: "A value cannot be both a string and a number simultaneously." },
    { id: 12, cat: "Intermediate", q: "If A = { name: string } and B = { name: string; age: number }, what is A | B restricted to before narrowing?", opts: ["Only age", "Only name", "Both name and age", "Neither"], ans: 1, exp: "On un-narrowed unions, only properties present across all variants are accessible." },
    { id: 13, cat: "Intermediate", q: "What is the return type of a custom type guard?", opts: ["boolean", "target is SpecificType", "asserts target", "typeof target"], ans: 1, exp: "Custom type guards return a type predicate (x is T)." },
    { id: 14, cat: "Intermediate", q: "What does the 'in' operator guard check?", opts: ["If value is in an array", "If a property key exists on an object or prototype", "If a file exists", "If a type is in a namespace"], ans: 1, exp: "'prop' in obj tests property existence and narrows union variants." },
    { id: 15, cat: "Intermediate", q: "In a discriminated union, what is the discriminant?", opts: ["A private field", "A common property with a unique literal type on each variant", "An auto-increment ID", "A symbol"], ans: 1, exp: "The tag property (like status or kind) identifies the active variant." },
    { id: 16, cat: "Intermediate", q: "What is the purpose of 'asserts condition'?", opts: ["Throws if condition is false and narrows the type in the remainder of the scope", "Runs unit tests", "Mocks APIs", "Bypasses compiler"], ans: 0, exp: "Assertion functions narrow types for all subsequent lines in that scope." },
    { id: 17, cat: "Intermediate", q: "How do you constrain a generic type parameter T to have a .length number property?", opts: ["<T : { length: number }>", "<T extends { length: number }>", "<T implements { length: number }>", "<T in { length: number }>"], ans: 1, exp: "Generic constraints use the extends keyword." },
    { id: 18, cat: "Intermediate", q: "What does keyof { id: number; name: string } produce?", opts: ["string", "'id' | 'name'", "['id', 'name']", "number | string"], ans: 1, exp: "keyof produces a union of string literal property names." },
    { id: 19, cat: "Intermediate", q: "What does Partial<T> do?", opts: ["Deletes methods", "Makes all properties optional (?)", "Makes all properties readonly", "Sets types to any"], ans: 1, exp: "Partial appends ? to all properties." },
    { id: 20, cat: "Intermediate", q: "What utility turns { a?: string } into { a: string }?", opts: ["Definite<T>", "Complete<T>", "Required<T>", "NonOptional<T>"], ans: 2, exp: "Required strips ? with -?." },
    { id: 21, cat: "Intermediate", q: "How does Omit<T, K> differ from Exclude<T, U>?", opts: ["Omit operates on objects; Exclude operates on unions", "Omit operates on unions; Exclude on objects", "They are identical", "Exclude is deprecated"], ans: 0, exp: "Omit strips object keys; Exclude removes union members." },
    { id: 22, cat: "Intermediate", q: "What does ReturnType<T> do?", opts: ["Checks for void", "Extracts function return type", "Forces Promise return", "Compiles to JS"], ans: 1, exp: "ReturnType extracts R from (...args: any[]) => infer R." },
    { id: 23, cat: "Intermediate", q: "What feature automatically creates and assigns class fields from constructor params?", opts: ["declare fields", "Parameter properties (public/private in constructor)", "static fields", "export fields"], ans: 1, exp: "Parameter properties automatically assign to this." },
    { id: 24, cat: "Intermediate", q: "What is the runtime difference between TS 'private x' and ES '#x'?", opts: ["No difference", "private is compile-time only; #x is enforced by the JS engine runtime", "#x is slower", "private cannot be inherited"], ans: 1, exp: "TS private is erased at compile time; #x provides hard runtime privacy." },
    { id: 25, cat: "Intermediate", q: "Which flag requires using the 'override' keyword on subclass methods?", opts: ["noImplicitOverride: true", "strictOverride: true", "checkOverrides: true", "enforceSubclassing: true"], ans: 0, exp: "noImplicitOverride catches broken overrides if parent methods change." },

    // Advanced 26-38
    { id: 26, cat: "Advanced", q: "In 'T extends U ? X : Y', when does distribution over unions occur?", opts: ["Always", "Only when T is an unadorned (naked) type parameter", "Only when U is any", "Only when T is [T]"], ans: 1, exp: "Naked type parameters distribute over union members automatically." },
    { id: 27, cat: "Advanced", q: "How do you prevent a conditional type from distributing over a union?", opts: ["Wrap both sides in brackets: [T] extends [U]", "Use noDistribute keyword", "Mark T as readonly", "Use interface"], ans: 0, exp: "Tupling prevents the compiler from unpacking the union." },
    { id: 28, cat: "Advanced", q: "What does 'type IsNever<T> = T extends never ? true : false; IsNever<never>' evaluate to?", opts: ["true", "false", "never", "unknown"], ans: 2, exp: "never is an empty union. Distributing over 0 members yields 0 members (never)." },
    { id: 29, cat: "Advanced", q: "What does the 'infer' keyword do?", opts: ["Guesses types at runtime", "Introduces a type variable for pattern matching in extends", "Inverts conditions", "Creates JSDoc"], ans: 1, exp: "infer extracts types dynamically within conditional types." },
    { id: 30, cat: "Advanced", q: "How do you extract the unwrapped type from Promise<T> using infer?", opts: ["type Unpack<P> = P extends Promise<infer T> ? T : P;", "type Unpack<P> = P.inner;", "type Unpack<P> = P<infer>;", "type Unpack<P> = infer P;"], ans: 0, exp: "Matches against Promise<infer T> and returns T." },
    { id: 31, cat: "Advanced", q: "What does the 'as' clause in a mapped type do?", opts: ["Casts values", "Remaps, filters, or renames keys during iteration", "Defines inheritance", "Aliases imports"], ans: 1, exp: "Key remapping with as allows dynamic renaming and filtering." },
    { id: 32, cat: "Advanced", q: "How can you completely omit a key in a mapped type using 'as'?", opts: ["Set value to undefined", "Remap the key using 'as never'", "Prefix key with -", "Use delete keyword"], ans: 1, exp: "Keys remapped to never are stripped from the resulting type." },
    { id: 33, cat: "Advanced", q: "Which intrinsic string type turns 'hello' into 'Hello'?", opts: ["Uppercase", "Capitalize", "ToTitleCase", "FirstUpper"], ans: 1, exp: "Capitalize uppercase-converts only the first character." },
    { id: 34, cat: "Advanced", q: "What type results from `${'a' | 'b'}-${'1' | '2'}`?", opts: ["string", "'a-1' | 'a-2' | 'b-1' | 'b-2'", "['a-1', 'b-2']", "never"], ans: 1, exp: "Template literal types distribute to produce the Cartesian product of unions." },
    { id: 35, cat: "Advanced", q: "How do you extract the element type of array T without infer?", opts: ["T['element']", "T[number]", "T[0]", "T.prototype"], ans: 1, exp: "Indexing an array with 'number' returns a union of its elements." },
    { id: 36, cat: "Advanced", q: "What does T[keyof T] produce for an object type T?", opts: ["Union of all key names", "Union of all property value types", "Array of values", "never"], ans: 1, exp: "Indexing an object with all its keys yields a union of all its property values." },
    { id: 37, cat: "Advanced", q: "What is a variadic tuple type?", opts: ["Tuple of numbers only", "Tuple that supports spreading another tuple/array at any position", "Tuple changing at runtime", "Infinite tuple"], ans: 1, exp: "Allows ...T anywhere inside a tuple declaration." },
    { id: 38, cat: "Advanced", q: "What does Awaited<Promise<Promise<string>>> evaluate to?", opts: ["Promise<string>", "string", "Promise<Promise<string>>", "unknown"], ans: 1, exp: "Awaited unwraps promises recursively to the ultimate resolved value." },

    // Expert 39-50
    { id: 39, cat: "Expert", q: "What is Subtyping Covariance?", opts: ["A <: B implies F(A) <: F(B) (direction preserved)", "A <: B implies F(B) <: F(A) (direction inverted)", "No relation", "Exact match only"], ans: 0, exp: "Covariance preserves subtyping direction (e.g. return types)." },
    { id: 40, cat: "Expert", q: "Why are function parameters contravariant under --strictFunctionTypes?", opts: ["Because returns are contravariant", "A consumer expecting Animal can safely receive a function handling any Dog", "Parameters are read-only", "Accidental compiler quirk"], ans: 1, exp: "Accepting broader inputs safely satisfies narrower caller expectations." },
    { id: 41, cat: "Expert", q: "Why did TypeScript keep method shorthand syntax bivariant?", opts: ["It is deprecated", "To allow Dog[] to be assigned to Animal[] despite .push()", "Methods cannot have generics", "Performance optimization"], ans: 1, exp: "Preserves ergonomic compatibility with mutable arrays in JavaScript." },
    { id: 42, cat: "Expert", q: "In TS 4.7+, what does '<in T>' explicitly declare?", opts: ["T is contravariant (consumed as input)", "T is in an object", "T is checked with in", "T is imported"], ans: 0, exp: "in T designates an input/contravariant type parameter." },
    { id: 43, cat: "Expert", q: "What is the difference between Branded and Flavored types?", opts: ["Branded is numbers; Flavored is strings", "Branded uses mandatory brand tag; Flavored uses optional brand tag", "Flavored runs at runtime", "Branded is built-in"], ans: 1, exp: "Flavored types allow raw primitive assignment while preventing flavor mixing." },
    { id: 44, cat: "Expert", q: "What does the 'satisfies' operator do that type annotations do not?", opts: ["Runtime type checking", "Validates conformance without widening literal types", "Freezes the object", "Compiles to WebAssembly"], ans: 1, exp: "Preserves exact inferred literal values and tuple shapes." },
    { id: 45, cat: "Expert", q: "What does 'declare global { ... }' do inside an ES module file?", opts: ["Exports types to npm", "Injects declarations into ambient global scope", "Configures Node.js", "Disables isolated modules"], ans: 1, exp: "Allows module files to augment global objects like window or process.env." },
    { id: 46, cat: "Expert", q: "Which compiler flag adds 'undefined' to array index lookups (arr[i])?", opts: ["strictNullChecks", "noUncheckedIndexedAccess", "exactOptionalPropertyTypes", "noImplicitAny"], ans: 1, exp: "Forces code to handle potentially missing array elements or out-of-bounds indices." },
    { id: 47, cat: "Expert", q: "What does exactOptionalPropertyTypes enforce?", opts: ["Optional properties can never be undefined", "Prevents assigning { prop: undefined } unless undefined is explicit in union", "Default values required", "Disables ?."], ans: 1, exp: "Distinguishes between a omitted property and a present property with undefined value." },
    { id: 48, cat: "Expert", q: "Which command generates performance trace files for Chrome/Perfetto?", opts: ["tsc --profile", "tsc --noEmit --generateTrace <folder>", "tsc --benchmark", "tsc --debug-ast"], ans: 1, exp: "--generateTrace writes JSON performance traces detailing type-checking bottlenecks." },
    { id: 49, cat: "Case Study", q: "In a TypedEventEmitter<Events>, how is the event name parameter K constrained?", opts: ["K extends string", "K extends keyof Events & string", "K in Events", "K: string"], ans: 1, exp: "K extends keyof Events & string restricts K to known event names and ensures string type." },
    { id: 50, cat: "Case Study", q: "How can DeepImmutable<T> protect nested arrays from mutation?", opts: ["Wrap in Readonly<T>", "Recursively map to readonly DeepImmutable<E>[]", "Use Object.freeze", "Cast to any"], ans: 1, exp: "Recursively unwraps array elements and reapplies readonly modifier to each depth." }
  ]
};

