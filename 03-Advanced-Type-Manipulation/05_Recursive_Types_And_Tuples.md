# Module 3.5: Recursive Types & Tuple Manipulation

---

## 1. Recursive Data Structures

TypeScript allows type aliases to reference themselves recursively:

### The Definitive JSON Value Type
```typescript
type JsonPrimitive = string | number | boolean | null;
type JsonArray = JsonValue[];
type JsonObject = { [key: string]: JsonValue };

type JsonValue = JsonPrimitive | JsonArray | JsonObject;

// Fully verified JSON:
const config: JsonValue = {
  name: "ServerConfig",
  version: 2,
  enabled: true,
  tags: ["cloud", "node"],
  subConfig: {
    timeout: 3000,
    endpoints: [{ path: "/api", secure: true }]
  }
};
```

### Generic Tree Node Structure
```typescript
interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}

const orgChart: TreeNode<string> = {
  value: "CEO",
  children: [
    {
      value: "CTO",
      children: [{ value: "Lead Architect", children: [] }]
    },
    {
      value: "CFO",
      children: []
    }
  ]
};
```

---

## 2. Tuple Manipulation Utilities at the Type Level

Tuples in TypeScript are arrays of known fixed length. Using variadic tuples (`...T`) and conditional types, we can manipulate tuples like functional lists:

```typescript
// 1. Length of a tuple:
type Length<T extends any[]> = T["length"];
type L = Length<["a", "b", "c"]>; // 3

// 2. Push element to end of tuple:
type Push<T extends any[], V> = [...T, V];
type Pushed = Push<[1, 2], 3>; // [1, 2, 3]

// 3. Unshift element to front of tuple:
type Unshift<T extends any[], V> = [V, ...T];
type Unshifted = Unshift<[2, 3], 1>; // [1, 2, 3]

// 4. Shift (remove first element):
type Shift<T extends any[]> = T extends [any, ...infer Rest] ? Rest : [];
type Shifted = Shift<[1, 2, 3]>; // [2, 3]

// 5. Pop (remove last element):
type Pop<T extends any[]> = T extends [...infer Init, any] ? Init : [];
type Popped = Pop<[1, 2, 3]>; // [1, 2]

// 6. Reverse tuple elements:
type Reverse<T extends any[]> = T extends [infer First, ...infer Rest]
  ? [...Reverse<Rest>, First]
  : [];
type Reversed = Reverse<[1, 2, 3]>; // [3, 2, 1]
```

---

## 3. Variadic Tuple Types

TypeScript supports spreading tuples in arbitrary positions:

```typescript
type Prefix = [string, number];
type Suffix = [boolean, symbol];

// Middle variadic insertion:
type Combined = [...Prefix, "MIDDLE", ...Suffix];
// [string, number, "MIDDLE", boolean, symbol]

// Strongly typing function curry or partial application:
function partialCall<T extends any[], U extends any[], R>(
  fn: (...args: [...T, ...U]) => R,
  ...headArgs: T
): (...tailArgs: U) => R {
  return (...tailArgs: U) => fn(...headArgs, ...tailArgs);
}

const multiplyAndFormat = (a: number, b: number, prefix: string): string =>
  `${prefix}: ${a * b}`;

const timesFive = partialCall(multiplyAndFormat, 5);
// timesFive has inferred signature: (b: number, prefix: string) => string
console.log(timesFive(10, "Result")); // "Result: 50"
```

