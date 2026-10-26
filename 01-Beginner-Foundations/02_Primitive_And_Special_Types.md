# Module 1.2: Primitive & Special Types

---

## 1. The TypeScript Type Hierarchy

TypeScript's type system is a lattice with a **Top Type** (which can contain all values) and a **Bottom Type** (which contains no values):

```
                       [ unknown ]   [ any ]
                             |          |
            +----------------+----------+----------------+
            |                |          |                |
        [ object ]       [ string ]  [ number ]     [ boolean ] ...
            |                |          |                |
        [ Object ]      [ "hello" ]    [ 42 ]         [ true ]
            \                /          /                /
             +--------------+----------+----------------+
                                    |
                                 [ never ]
```

---

## 2. Primitive Types

TypeScript has 7 core primitive types that correspond to JavaScript primitives:

```typescript
// 1. string (textual data)
let name: string = "TypeScript Master";
let template: string = `Hello, ${name}`;

// 2. number (double precision 64-bit IEEE 754 floats)
let integer: number = 42;
let float: number = 3.14159;
let binary: number = 0b1010;
let hex: number = 0x2a;
let bigDecimalNotation: number = 1_000_000; // Numeric separators supported

// 3. boolean (true or false)
let isCompleted: boolean = false;

// 4. bigint (arbitrary precision integers, target ES2020+)
let hugeValue: bigint = 9007199254740991n;

// 5. symbol (unique immutable identifier)
let idSymbol: symbol = Symbol("id");
const uniqueKey: unique symbol = Symbol("key"); // Only allowed on const declarations

// 6. null (intentional absence of any object value)
let emptyValue: null = null;

// 7. undefined (variable has not been initialized)
let notAssigned: undefined = undefined;
```

---

## 3. Special Types: The Quad Core

### 1. `any` — The Escape Hatch (Type-Safety Destroyer)
`any` turns off TypeScript's type checker for that variable. It is both a top type and a bottom type in practice.

```typescript
let mystery: any = "hello";
mystery = 123;
mystery = () => {};
mystery.nonExistentMethod(); // Compiles with NO errors, but CRASHES at runtime!
```
> [!WARNING]
> Avoid `any` in production code. Using `any` spreads viral unsafety across your codebase. Enable `"noImplicitAny": true` in `tsconfig.json`.

---

### 2. `unknown` — The Type-Safe Top Type
Like `any`, any value can be assigned to `unknown`. But **nothing can be done with `unknown`** until you verify its type using type narrowing or type assertions!

```typescript
let safeInput: unknown = "Hello world";

// Compiler protects you:
// safeInput.toUpperCase(); // Error: 'safeInput' is of type 'unknown'.

// Must narrow first:
if (typeof safeInput === "string") {
  console.log(safeInput.toUpperCase()); // Perfectly safe! TS knows it's a string here.
}
```

#### Comparison: `any` vs `unknown`

| Operation | `any` | `unknown` |
| :--- | :--- | :--- |
| Can assign anything to it? |  Yes |  Yes |
| Can assign it to `string`? |  Yes (Unsafe!) |  No (Type error) |
| Can call methods directly? |  Yes (Can crash at runtime) |  No (Must narrow first) |
| Production recommended? |  Strictly avoid |  Recommended for external/API data |

---

### 3. `void` — Absence of Return Value
Used primarily as the return type of functions that do not return a value.

```typescript
function logMessage(msg: string): void {
  console.log(msg);
  // return undefined; is allowed implicitly or explicitly
}
```

> [!NOTE]
> In JavaScript, a function without a `return` statement returns `undefined`. In TypeScript, `void` is used to indicate the caller should ignore any returned value.

---

### 4. `never` — The Bottom Type (The Impossible Type)
`never` represents values that **never occur**. A function has a return type of `never` if:
1. It always throws an exception.
2. It enters an infinite loop.

```typescript
// 1. Always throws
function throwFatalError(message: string): never {
  throw new Error(`Fatal: ${message}`);
}

// 2. Infinite loop
function runDaemon(): never {
  while (true) {
    // polling
  }
}
```

#### Exhaustive Type Checking with `never`
The most powerful architectural use of `never` is ensuring exhaustive switch-cases:

```typescript
type Shape = "circle" | "square" | "triangle";

function getPerimeterFormula(shape: Shape): string {
  switch (shape) {
    case "circle":
      return "2 * PI * r";
    case "square":
      return "4 * side";
    case "triangle":
      return "a + b + c";
    default:
      // If a new shape is added to 'Shape' union and not handled here,
      // the compiler produces a build error here!
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}
```

---

## 4. Literal Types

TypeScript allows exact literal values to be used as types:

```typescript
// String literals
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

// Number literals
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

// Boolean literals
type YesOnly = true;

function sendRequest(url: string, method: HttpMethod) {
  // ...
}

sendRequest("/api/users", "GET");  // OK
// sendRequest("/api/users", "PATCH"); // Error: Argument of type '"PATCH"' is not assignable to parameter of type 'HttpMethod'.
```

### `const` vs `let` Type Inference
```typescript
let mutableString = "hello"; // Inferred type: string
const literalString = "hello"; // Inferred type: "hello" (Literal type!)
```

