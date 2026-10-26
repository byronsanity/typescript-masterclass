# Module 4.4: tsconfig.json Architecture, Strictness & Compiler Performance

---

## 1. The Strict Family Flags

Enabling `"strict": true` turns on 8 core compiler guards simultaneously:

| Flag | What It Enforces | Example Prevented |
| :--- | :--- | :--- |
| `noImplicitAny` | Every variable/parameter without type inference must be explicitly typed | `function f(x) {}` |
| `strictNullChecks` | `null` and `undefined` are distinct types, not assignable to everything | `let s: string = null;` |
| `strictFunctionTypes` | Enforces contravariant parameter checking for function signatures | Unsafe parameter passing |
| `strictBindCallApply` | Types `.bind()`, `.call()`, and `.apply()` strictly | Passing wrong args to `.call()` |
| `strictPropertyInitialization` | Class instance properties must be initialized in the constructor | Uninitialized `class Foo { x: number; }` |
| `noImplicitThis` | Any usage of `this` with an implied `any` type triggers an error | Unbound callback accessing `this` |
| `alwaysStrict` | Emits `"use strict";` in every generated JavaScript file | Legacy sloppy mode JS |
| `useUnknownInCatchVariables` | `catch (err)` defaults to `unknown` instead of `any` | `catch (e) { e.badProp(); }` |

---

## 2. Advanced Safety Flags (Beyond `"strict": true`)

### 1. `noUncheckedIndexedAccess`
By default, indexing an array or dictionary assumes the item exists:
```typescript
const names = ["Alice", "Bob"];
const first = names[0]; // In standard TS: 'string'
```
With `"noUncheckedIndexedAccess": true`:
```typescript
const first = names[0]; // Inferred: 'string | undefined'!
// Forces you to handle bounds checks!
```

### 2. `exactOptionalPropertyTypes`
Prevents assigning `undefined` to an optional property unless `undefined` is explicitly part of the union:
```typescript
interface Options {
  timeout?: number; // With exactOptionalPropertyTypes: number (present) or omitted (absent)
}

const o: Options = { timeout: undefined }; 
// Error: Type 'undefined' is not assignable to type 'number'.
```

### 3. `isolatedModules`
Ensures every `.ts` file can be safely transpiled in isolation by single-file transpilers like Babel, Vite, esbuild, and SWC without needing whole-program type information.

---

## 3. Module Resolution: `NodeNext` vs `Bundler`

- **`NodeNext` / `Node16`**: Follows modern Node.js ECMAScript Modules (ESM) specification. You **must** include `.js` file extensions in relative imports (e.g., `import { foo } from "./foo.js";`).
- **`Bundler`**: For frontend applications managed by Webpack, Vite, or Turbopack where the bundler handles extension resolution and package exports.

---

## 4. Project References & Monorepos (`composite: true`)

In large monorepos (Turborepo, Nx, Lerna), compiling all files together causes slow build times. **Project References** partition the codebase into independent, modular compilations:

```json
// packages/core/tsconfig.json
{
  "compilerOptions": {
    "composite": true,
    "declaration": true,
    "outDir": "./dist"
  }
}

// packages/api/tsconfig.json
{
  "references": [
    { "path": "../core" }
  ]
}
```
When running `tsc --build`, TypeScript only recompiles projects whose source code or `.d.ts` outputs have actually changed!

---

## 5. Compiler Performance Profiling

When your TypeScript build feels sluggish or IDE autocompletion lags:

### 1. Diagnostic Timing
```powershell
npx tsc --noEmit --extendedDiagnostics
```
Shows:
- Total files, lines, and identifiers checked
- Time spent in parse, bind, check, and emit phases
- Memory consumed

### 2. Chrome Performance Tracing
```powershell
npx tsc --noEmit --generateTrace ./trace-output
```
Open `chrome://tracing` or [ui.perfetto.dev](https://ui.perfetto.dev), load `trace.json`, and pinpoint the exact slow generic types, complex mapped types, or deeply nested unions causing bottleneck calculations!

