# Complete TypeScript Reviewer & Cheatsheet

---

## 1. Quick Syntax & Types Cheatsheet

### Core Types
```typescript
let s: string = "text";
let n: number = 42;
let b: boolean = true;
let sym: symbol = Symbol();
let big: bigint = 100n;
let u: undefined = undefined;
let nil: null = null;
let unk: unknown = "safe any";  // Must narrow before using
let bad: any = "unsafe";        // Avoid! Disables type checking
let nev: never = (() => { throw new Error(); })(); // Impossible type
```

### Complex & Compound Types
```typescript
let arr: number[] = [1, 2, 3];
let tuple: [string, number] = ["status", 200];
let union: string | number = "hello";
let intersection: { a: number } & { b: string } = { a: 1, b: "ok" };
type Literal = "GET" | "POST";
```

### Objects & Interfaces
```typescript
interface User {
  readonly id: string;      // Immutable property
  name: string;
  avatarUrl?: string;       // Optional property
  [key: string]: unknown;   // Index signature
}

// Interface inheritance
interface Admin extends User {
  permissions: string[];
}
```

### Functions
```typescript
// Named function with typed parameters and return
function add(x: number, y: number): number {
  return x + y;
}

// Function signature alias
type Callback = (err: Error | null, result?: string) => void;

// Function Overloads
function get(id: number): string;
function get(id: string): number;
function get(id: number | string): string | number {
  return typeof id === "number" ? id.toString() : Number(id);
}
```

---

## 2. Type Narrowing Playbook

| Scenario | Technique | Example |
| :--- | :--- | :--- |
| **Primitives** | `typeof val === "string"` | `if (typeof x === "number") x.toFixed(2)` |
| **Classes** | `val instanceof Date` | `if (err instanceof CustomError) err.log()` |
| **Object Properties**| `"key" in val` | `if ("swim" in pet) pet.swim()` |
| **Discriminated Union**| `switch (val.kind)` | `case "circle": return Math.PI * r ** 2` |
| **Custom Logic** | Type Predicate `val is T` | `function isFish(p: Pet): p is Fish` |
| **Defensive Invariant** | `asserts condition` | `function assert(c: boolean): asserts c` |
| **Exhaustiveness** | `const _: never = val` | Catches missing switch cases at build time |

---

## 3. Built-in Utility Types Quick Matrix

```typescript
type A = Partial<T>;              // All properties become optional
type B = Required<T>;             // All properties become required
type C = Readonly<T>;             // All properties become readonly
type D = Record<K, V>;            // Object with keys K and values V
type E = Pick<T, "a" | "b">;      // Keep only specified keys
type F = Omit<T, "c">;            // Remove specified keys
type G = Exclude<T, U>;           // Filter out U from union T
type H = Extract<T, U>;           // Keep only U from union T
type I = NonNullable<T>;          // Strip null and undefined
type J = ReturnType<typeof fn>;   // Function's return type
type K = Parameters<typeof fn>;   // Function's arguments tuple
type L = Awaited<Promise<T>>;     // Unwraps Promise value recursively
```

---

## 4. Advanced Type Manipulation Formulas

### Distributive Conditional Types
```typescript
// Distributes over union A | B:
type Distribute<T> = T extends any ? T[] : never;

// Prevents distribution using 1-tuple:
type NonDistribute<T> = [T] extends [any] ? T[] : never;
```

### The `infer` Keyword
```typescript
type UnpackPromise<T> = T extends Promise<infer R> ? R : T;
type UnpackArray<T> = T extends (infer E)[] ? E : T;
type UnpackArgs<T> = T extends (...args: infer P) => any ? P : never;
```

### Key Remapping in Mapped Types
```typescript
type PrefixKeys<T> = {
  [K in keyof T as `user_${string & K}`]: T[K];
};

type OmitByType<T, ValueType> = {
  [K in keyof T as T[K] extends ValueType ? never : K]: T[K];
};
```

---

## 5. Architectural Golden Rules

1. **Prefer `unknown` over `any` for untrusted inputs** (APIs, JSON parsing, dynamic inputs).
2. **Use Discriminated Unions** instead of optional property flags (`{ status: "loading" } | { status: "success", data }`).
3. **Use `satisfies`** when you want to enforce contract conformance without losing exact literal types.
4. **Use Branded Types** (`type UserId = string & { readonly __brand: unique symbol }`) to avoid primitive obsession bugs.
5. **Declare callback parameters as properties** (`cb: (x: T) => void`) rather than methods (`cb(x: T): void`) to benefit from contravariant type checking under `--strictFunctionTypes`.
6. **Prefer `as const` objects over `enum`** for zero-runtime baggage and standard JS compatibility.
7. **Never abuse type assertions (`as Type`)**; treat every `as` as a code smell requiring justification or a narrowing guard.

