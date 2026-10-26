# Module 3.6: Advanced Reviewer, Quiz & Coding Challenges

---

## Part 1: Diagnostic Quiz

### Question 1
Why does `type Test<T> = T extends never ? true : false; type Result = Test<never>;` resolve to `never` instead of `true`?
- A) `never` cannot be passed as a generic type argument.
- B) `never` is an empty union; conditional types distribute over empty unions to produce an empty union (`never`).
- C) TypeScript has a bug with `never`.
- D) `extends never` is illegal syntax.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
Distributive conditional types distribute over naked type parameters. Since `never` represents the empty union (0 members), the distribution evaluates 0 times, producing `never`. To fix this, wrap the parameter in a 1-tuple: `[T] extends [never] ? true : false`.
</details>

---

### Question 2
What does the `infer` keyword do in a conditional type?
- A) Automatically generates runtime type metadata.
- B) Declares a type variable to be deduced from the shape within a conditional type match.
- C) Forces the compiler to infer an implicit `any`.
- D) Inverts a boolean condition.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
The `infer` keyword introduces a temporary type variable within the `extends` clause of a conditional type, allowing pattern matching on inner components of functions, promises, arrays, or tuples.
</details>

---

### Question 3
How do you filter out keys in a mapped type using the `as` clause?
- A) `[K in keyof T as delete K]: T[K]`
- B) `[K in keyof T as K extends Filter ? never : K]: T[K]`
- C) `[K in keyof T as void]: T[K]`
- D) `[K in keyof T as null]: T[K]`

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
In mapped types, when key remapping evaluates to `never`, TypeScript completely omits that key from the resulting object type.
</details>

---

### Question 4
Given `type Direction = "north" | "south" | "east" | "west"`, what is the type of `` `${Direction}-bound` ``?
- A) `string`
- B) `"north-bound" | "south-bound" | "east-bound" | "west-bound"`
- C) `["north-bound", "south-bound", "east-bound", "west-bound"]`
- D) Syntax Error

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
Template literal types automatically distribute over unions, producing a union of all possible string permutations.
</details>

---

### Question 5
How do you extract the element type of an array `T` without using `infer`?
- A) `T["element"]`
- B) `T[number]`
- C) `keyof T`
- D) `T[0]`

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
Using the indexed access type `T[number]` extracts the union of all element types stored in the array `T`.
</details>

---

## Part 2: Hands-On Coding Challenges

### Challenge 1: The Deep Flatten Array Utility
**Task**: Write a recursive conditional type `DeepFlatten<T>` that unwraps arbitrarily nested arrays into a single flat union of element types.

#### Solution:
```typescript
type DeepFlatten<T> = T extends (infer Element)[]
  ? DeepFlatten<Element>
  : T;

type NestedNumbers = number[][][][];
type Flat = DeepFlatten<NestedNumbers>; // number

type MixedNested = (string | (number | boolean[])[])[];
type FlatMixed = DeepFlatten<MixedNested>; // string | number | boolean
```

---

### Challenge 2: Type-Level Deep CamelCase Converter
**Task**: Create a type `CamelCase<S extends string>` that converts snake_case strings to camelCase (e.g., `"user_account_id"` -> `"userAccountId"`).

#### Solution:
```typescript
type SnakeToCamelCase<S extends string> =
  S extends `${infer Head}_${infer Tail}`
    ? `${Head}${Capitalize<SnakeToCamelCase<Tail>>}`
    : S;

type Test1 = SnakeToCamelCase<"user_account_id">; // "userAccountId"
type Test2 = SnakeToCamelCase<"created_at">;      // "createdAt"
```

---

### Challenge 3: Deep Object Property Accessor by String Path
**Task**: Build a type-safe `Get<T, Path>` that accesses a nested property using dot-separated notation.

#### Solution:
```typescript
type Get<T, Path extends string> =
  Path extends `${infer Key}.${infer Rest}`
    ? Key extends keyof T
      ? Get<T[Key], Rest>
      : never
    : Path extends keyof T
    ? T[Path]
    : never;

interface AppConfig {
  database: {
    connection: {
      host: string;
      port: number;
    };
  };
}

type DBHost = Get<AppConfig, "database.connection.host">; // string
type DBPort = Get<AppConfig, "database.connection.port">; // number
type Invalid = Get<AppConfig, "database.unknown">;         // never
```

