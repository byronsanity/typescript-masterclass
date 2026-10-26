# Module 1.5: Arrays, Tuples & Enums

---

## 1. Arrays

Arrays can be typed using either bracket notation (`T[]`) or generic notation (`Array<T>`):

```typescript
// 1. Bracket notation (idiomatic)
const scores: number[] = [85, 92, 78];

// 2. Generic notation
const names: Array<string> = ["Alice", "Bob"];

// 3. Union arrays
const mixed: (string | number)[] = [1, "two", 3];

// 4. Readonly Arrays (Immutable)
const immutableScores: readonly number[] = [100, 95];
const alsoReadonly: ReadonlyArray<number> = [100, 95];
// immutableScores.push(50); // Error: Property 'push' does not exist on type 'readonly number[]'.
```

---

## 2. Tuples

A **tuple** is an array with a fixed number of elements where each element has a specific, known type at each index.

```typescript
// Fixed length of 2: [number, string]
let httpResponse: [number, string] = [200, "OK"];

httpResponse[0]; // Type: number
httpResponse[1]; // Type: string
// httpResponse[2]; // Error: Tuple type '[number, string]' of length '2' has no element at index '2'.
```

### Labeled Tuples
Labeled tuples improve code readability in IDE tooltips:

```typescript
type GeoPoint = [latitude: number, longitude: number, elevation?: number];

const mountEverest: GeoPoint = [27.9881, 86.9250, 8848];
```

### Rest Elements in Tuples
```typescript
// First element string, followed by any number of booleans
type StringAndFlags = [string, ...boolean[]];

const flags: StringAndFlags = ["options", true, false, true];
```

---

## 3. Enums vs. Modern TypeScript Best Practices

TypeScript introduced `enum` to JavaScript before ES6 had symbol or object freezing.

### 1. Numeric Enums
```typescript
enum Direction {
  Up = 0,
  Down = 1,
  Left = 2,
  Right = 3
}

// Numeric enums support reverse mapping at runtime:
console.log(Direction.Up);       // 0
console.log(Direction[0]);        // "Up"
```

### 2. String Enums
```typescript
enum StatusCode {
  Success = "SUCCESS",
  NotFound = "NOT_FOUND",
  ServerError = "SERVER_ERROR"
}
```

### 3. `const enum` (Compile-time inlining)
```typescript
const enum LogLevel {
  Debug,
  Info,
  Warn,
  Error
}

// At compile time, LogLevel.Error is replaced directly with the literal number 3 in JS!
const level = LogLevel.Error;
```

---

## 4. Why Modern TypeScript Replaces Enums with `as const` Objects

Enums have notable drawbacks:
1. They generate runtime code (TypeScript normally only erases types).
2. Numeric enums allow arbitrary numbers without errors in older TS versions.
3. Incompatible with isolated module compilation (e.g., Babel, esbuild, SWC) if using `const enum`.

### The Modern Industry Standard: `as const` Objects + Type Unions

```typescript
// 1. Define object with 'as const' (deeply read-only and literal typed)
export const OrderStatus = {
  Pending: "PENDING",
  Shipped: "SHIPPED",
  Delivered: "DELIVERED",
  Cancelled: "CANCELLED"
} as const;

// 2. Derive the type automatically
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
// Inferred as: "PENDING" | "SHIPPED" | "DELIVERED" | "CANCELLED"

// 3. Usage
function updateOrder(id: string, status: OrderStatus) {
  console.log(`Order ${id} is now ${status}`);
}

updateOrder("order_123", OrderStatus.Shipped); // OK
updateOrder("order_123", "DELIVERED");          // OK (Values match cleanly!)
```

This pattern gives 100% type safety, zero custom compiler baggage, and natural JavaScript ergonomics.

