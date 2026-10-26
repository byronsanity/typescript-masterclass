# Module 3.1: Conditional Types & The `infer` Keyword

---

## 1. Conditional Types Syntax

A **Conditional Type** selects one of two possible types based on a relationship test expressed as an `extends` clause:

```typescript
// Syntax:
// SomeType extends OtherType ? TrueType : FalseType;

type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">; // true
type B = IsString<42>;      // false
```

---

## 2. Distributive Conditional Types

When conditional types act on a **naked type parameter** (an unadorned type variable `T`), they automatically **distribute over union types**:

```typescript
type ToArray<T> = T extends any ? T[] : never;

// If we pass a union:
type StrOrNumArray = ToArray<string | number>;
// TypeScript expands this to:
// (string extends any ? string[] : never) | (number extends any ? number[] : never)
// Result: string[] | number[] (NOT (string | number)[]!)
```

### Disabling Distribution (Tupling the Type Parameter)
If you do not want union distribution, wrap both sides of the `extends` keyword in square brackets `[T]`:

```typescript
type ToArrayNonDistributive<T> = [T] extends [any] ? T[] : never;

type UnionArr = ToArrayNonDistributive<string | number>;
// Result: (string | number)[]
```

### The `IsNever<T>` Classic Trap!
Why does this naive implementation fail?
```typescript
//  Broken:
type BadIsNever<T> = T extends never ? true : false;
type Test = BadIsNever<never>; // Inferred as 'never'!! Not true!
```
**Why?** `never` is an empty union. Distributing over an empty union yields an empty union (`never`).

**The Correct Solution:** Prevent distribution with tuple wrapping:
```typescript
//  Correct:
type IsNever<T> = [T] extends [never] ? true : false;
type TestOK = IsNever<never>;  // true
type TestOK2 = IsNever<string>; // false
```

---

## 3. The `infer` Keyword

The `infer` keyword allows you to **extract and declare a new type variable** within the conditional check. It is pattern matching for types.

### 1. Unwrapping Function Return Type
```typescript
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function compute() {
  return { status: 200, payload: "Success" };
}

type Result = MyReturnType<typeof compute>; // { status: number; payload: string }
```

### 2. Unwrapping Promises (Deep Awaited)
```typescript
type DeepAwaited<T> = T extends Promise<infer Inner>
  ? DeepAwaited<Inner>
  : T;

type AsyncData = DeepAwaited<Promise<Promise<number>>>; // number
```

### 3. Extracting Array Element Types
```typescript
type Flatten<T> = T extends (infer E)[] ? E : T;

type Nums = Flatten<number[]>;       // number
type Single = Flatten<string>;       // string
```

### 4. Extracting Tuple Elements: First & Last
```typescript
// Extract head of tuple:
type Head<T extends any[]> = T extends [infer First, ...any[]] ? First : never;

// Extract tail (rest) of tuple:
type Tail<T extends any[]> = T extends [any, ...infer Rest] ? Rest : never;

// Extract last element of tuple:
type Last<T extends any[]> = T extends [...any[], infer LastItem] ? LastItem : never;

type T1 = Head<[string, number, boolean]>; // string
type T2 = Tail<[string, number, boolean]>; // [number, boolean]
type T3 = Last<[string, number, boolean]>; // boolean
```

