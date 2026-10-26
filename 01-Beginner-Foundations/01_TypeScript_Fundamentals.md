# Module 1.1: TypeScript Fundamentals & Architecture

---

## 1. What is TypeScript?

**TypeScript (TS)** is a statically typed superset of JavaScript developed and maintained by Microsoft.
- **Superset**: Every valid JavaScript program is syntactically valid TypeScript.
- **Statically Typed**: Types are analyzed, checked, and validated at **compile time** (before execution), rather than runtime.
- **Erasable Types**: Once TypeScript compiles to JavaScript, **all types, interfaces, type aliases, and type annotations are completely stripped away**. The generated JavaScript has zero runtime type overhead.

```
       +--------------------------------------------+
       |             TypeScript (.ts)               |
       |  (Static Types, Interfaces, Generics, etc) |
       +---------------------+----------------------+
                             |
                   [ tsc / Type Checker ]
                             | (Type Checking & Downleveling)
                             v
       +--------------------------------------------+
       |             JavaScript (.js)               |
       |       (Plain JS running on Node/V8)        |
       +--------------------------------------------+
```

---

## 2. Dynamic vs. Static Typing

| Feature | JavaScript (Dynamic) | TypeScript (Static) |
| :--- | :--- | :--- |
| **Type Verification** | At runtime when code executes | At compile time before code runs |
| **Error Discovery** | User crashes in production | Red squiggly lines inside your IDE / build failure |
| **Refactoring** | Error-prone regex / manual search | 100% reliable automated IDE rename and move |
| **Documentation** | Stale JSDoc or outdated comments | The types *are* self-documenting code contracts |
| **Runtime Performance** | Standard V8/SpiderMonkey engine | Same as JS (TS emits standard JS) |

### The Classical JavaScript Bug That TypeScript Eliminates
```javascript
// Plain JavaScript: silently produces bugs
function calculateTotal(price, quantity, taxRate) {
  return (price * quantity) * (1 + taxRate);
}

// What happens if someone passes a string from an HTTP query param?
calculateTotal(100, "2", 0.05); // "200" * 1.05 = 210 (Implicit coercion)
calculateTotal(100, 2, "0.05"); // 200 * (1 + "0.05") = 200 * "10.05" = 2010! Disastrous.
```

```typescript
// TypeScript: Compile error immediately catches this!
function calculateTotal(price: number, quantity: number, taxRate: number): number {
  return (price * quantity) * (1 + taxRate);
}

calculateTotal(100, 2, "0.05");
//                  ^ Error: Argument of type 'string' is not assignable to parameter of type 'number'.
```

---

## 3. Structural Typing vs. Nominal Typing ("Duck Typing on Steroids")

Languages like Java, C++, and C# use **Nominal Typing** (types are compatible only if explicitly declared with the same name or inherited class).

TypeScript uses **Structural Typing**:
> *"If it walks like a duck and quacks like a duck, TypeScript considers it a duck."*

Two types are compatible if they have the **same structure (shape)**, regardless of their names or declarations.

```typescript
type Point2D = { x: number; y: number };
type Coordinate = { x: number; y: number };

function drawPoint(p: Point2D) {
  console.log(`Point at (${p.x}, ${p.y})`);
}

const userCoord: Coordinate = { x: 10, y: 25 };

// Completely valid in TypeScript!
drawPoint(userCoord); 

// Excess properties check (Only applies to object literals passed directly):
drawPoint({ x: 10, y: 25, z: 50 }); // Error: Object literal may only specify known properties!

// BUT if assigned to a variable first, width subtyping allows it:
const point3D = { x: 10, y: 25, z: 50 };
drawPoint(point3D); // OK! point3D has both x and y.
```

---

## 4. The TypeScript Compiler Pipeline (`tsc`)

When you run `tsc`, the compiler performs 5 distinct phases:

1. **Scanner**: Reads source code characters and produces tokens.
2. **Parser**: Reads tokens and builds the **Abstract Syntax Tree (AST)**.
3. **Binder**: Links AST symbols together (scopes, identifiers, declarations).
4. **Checker (Type Checker)**: Resolves types and performs type rules validation. If errors exist, it reports them.
5. **Emitter**: Generates output `.js`, `.d.ts` (type definitions), and `.js.map` (source maps).

> [!IMPORTANT]
> By default, `tsc` will still emit `.js` files even if there are type errors! To stop code generation when errors occur, pass the `--noEmitOnError` flag in `tsconfig.json`.

---

## 5. Type Annotation vs. Type Inference

### Type Annotation
You explicitly tell TypeScript what type a variable, parameter, or return value is:
```typescript
let username: string = "Alice";
let userCount: number = 42;
let isActive: boolean = true;
```

### Type Inference
TypeScript is intelligent. You **rarely need to annotate variables** because TypeScript automatically infers the most specific type possible:
```typescript
// TypeScript infers 'message' as 'string'
let message = "Hello World"; 
// message = 123; // Error: Type 'number' is not assignable to type 'string'.

// Best Practice:
// Annotate: Function parameters and public API return types.
// Infer: Local variables within functions.
```

---

## 6. Your First tsconfig.json

Every TypeScript project is anchored by a `tsconfig.json` at its root:

```json
{
  "compilerOptions": {
    "target": "ES2022",              /* JavaScript language version to compile down to */
    "module": "NodeNext",            /* Module system for emitting code */
    "moduleResolution": "NodeNext",  /* How imports/exports are resolved */
    "strict": true,                  /* Enables all strict type-checking flags */
    "noImplicitAny": true,           /* Error on expressions implying 'any' type */
    "strictNullChecks": true,        /* null & undefined are separate types, not assignable to everything */
    "outDir": "./dist",              /* Output directory for compiled .js files */
    "rootDir": "./src"               /* Root folder of input .ts files */
  },
  "include": ["src/**/*"]
}
```

