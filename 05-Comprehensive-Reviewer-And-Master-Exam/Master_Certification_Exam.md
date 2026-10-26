# TypeScript Master Certification Examination

> **Instructions**: This exam contains 50 rigorous questions across all levels of TypeScript mastery (Beginner to Expert). Read each question carefully, write down your answers, and verify them against `Exam_Answer_Key_And_Detailed_Explanations.md`.

---

## Section 1: Beginner Foundations (Q1 – Q10)

### 1. Which JavaScript primitive type was added in ECMAScript 2020 that TypeScript supports via literal suffixes?
- A) `symbol`
- B) `bigint`
- C) `decimal`
- D) `int64`

### 2. What is the inferred type of `const x = "HELLO";` versus `let y = "HELLO";`?
- A) `x` is `"HELLO"`, `y` is `string`
- B) Both are `string`
- C) Both are `"HELLO"`
- D) `x` is `string`, `y` is `"HELLO"`

### 3. Which of the following statements about `void` in TypeScript is TRUE?
- A) A function returning `void` can only return `null`.
- B) `void` indicates a function returns nothing or returns a value that should be ignored by the caller.
- C) `void` is identical to `never`.
- D) Variables of type `void` can be assigned numbers.

### 4. What will TypeScript report for the following code?
```typescript
function printLength(str?: string) {
  console.log(str.length);
}
```
- A) Compiles without error.
- B) Error: Object is possibly 'undefined'.
- C) Runtime TypeError only.
- D) Error: 'str' is implicit any.

### 5. How can you define an array that cannot be mutated (no `.push()`, `.pop()`, etc.)?
- A) `const arr: Array<number>`
- B) `const arr: readonly number[]`
- C) `const arr: immutable number[]`
- D) `const arr: static number[]`

### 6. What does declaration merging allow you to do with interfaces that you CANNOT do with type aliases?
- A) Extend classes.
- B) Re-open the same interface name in multiple places to append new fields.
- C) Create union types.
- D) Use generic parameters.

### 7. What is the value of `Direction[0]` at runtime for `enum Direction { Up, Down }`?
- A) `0`
- B) `"Up"`
- C) `undefined`
- D) Throws a ReferenceError

### 8. Which `tsconfig.json` flag stops the compiler from emitting `.js` files if any type error is present?
- A) `noEmitOnError: true`
- B) `stopOnErrors: true`
- C) `strictEmit: true`
- D) `bail: true`

### 9. What is the difference between `null` and `undefined` in strict TypeScript?
- A) They are aliases for the exact same underlying type.
- B) `null` represents the deliberate absence of an object value, while `undefined` represents an uninitialized variable; under `strictNullChecks` they are separate, distinct types.
- C) `null` can be assigned to `string`, but `undefined` cannot.
- D) `undefined` is an object, `null` is a primitive.

### 10. When does TypeScript perform Excess Property Checking on an object?
- A) On every variable assignment.
- B) Only when an object literal is directly passed into a function argument or variable with an explicit type annotation.
- C) Only during class inheritance.
- D) At runtime via proxy wrapping.

---

## Section 2: Intermediate Core (Q11 – Q25)

### 11. What is the result of the intersection type: `string & number`?
- A) `any`
- B) `unknown`
- C) `never`
- D) `string | number`

### 12. If `type Animal = { name: string }` and `type Dog = { name: string; bark(): void }`, what is `Animal | Dog` restricted to before narrowing?
- A) Only properties on `Dog`.
- B) Only properties on `Animal` (`name`).
- C) Both `name` and `bark()`.
- D) Neither; properties cannot be read on a union.

### 13. What is the return type annotation of a custom Type Guard function?
- A) `boolean`
- B) `target is SpecificType`
- C) `asserts target`
- D) `typeof target`

### 14. What does the `in` operator guard check?
- A) If a value is inside an array.
- B) If a property key exists on an object or its prototype chain.
- C) If a file is in the root directory.
- D) If a type is in a namespace.

### 15. In a discriminated union, what is the "discriminant"?
- A) A private property.
- B) A common property across all union variants with a unique literal type on each variant.
- C) An auto-incrementing integer ID.
- D) A runtime symbol created by `Symbol()`.

### 16. What is the purpose of the `asserts condition` signature?
- A) To throw an exception if the condition is false and narrow the type in the remainder of the scope.
- B) To run unit tests automatically.
- C) To mock network requests.
- D) To bypass the TypeScript compiler entirely.

### 17. How do you constrain a generic type parameter `T` to have a `.length` number property?
- A) `<T : { length: number }>`
- B) `<T extends { length: number }>`
- C) `<T implements { length: number }>`
- D) `<T in { length: number }>`

### 18. What does `keyof { id: number; name: string }` produce?
- A) `string`
- B) `"id" | "name"`
- C) `["id", "name"]`
- D) `number | string`

### 19. What does `Partial<T>` do to an interface?
- A) Deletes all methods.
- B) Makes all properties optional (`?`).
- C) Makes all properties `readonly`.
- D) Replaces all types with `any`.

### 20. What utility type turns `{ a?: string; b?: number }` into `{ a: string; b: number }`?
- A) `Definite<T>`
- B) `Complete<T>`
- C) `Required<T>`
- D) `NonOptional<T>`

### 21. How does `Omit<T, K>` differ from `Exclude<T, U>`?
- A) `Omit` works on objects to remove keys; `Exclude` works on unions to remove members.
- B) `Omit` works on unions; `Exclude` works on objects.
- C) They are identical.
- D) `Exclude` is deprecated.

### 22. What does `ReturnType<T>` do?
- A) Checks if a function returns `void`.
- B) Extracts the return type of a function type.
- C) Enforces that a function must return a Promise.
- D) Converts a synchronous function to an asynchronous one.

### 23. What modifier in a class constructor automatically creates and assigns a class property without manual assignment in the constructor body?
- A) `declare`
- B) Parameter properties with access modifiers (`public`, `private`, `protected`, `readonly`)
- C) `static`
- D) `export`

### 24. What is the runtime difference between TypeScript's `private x: number` and ECMAScript's `#x: number`?
- A) There is no difference.
- B) `private` is erased at compile time and accessible in vanilla JS; `#x` is enforced at runtime by the JS engine.
- C) `#x` is slower than `private`.
- D) `private` fields cannot be inherited, while `#x` fields can.

### 25. What flag enforces using the `override` keyword when subclassing?
- A) `noImplicitOverride: true`
- B) `strictOverride: true`
- C) `checkOverrides: true`
- D) `enforceSubclassing: true`

---

## Section 3: Advanced Type Systems (Q26 – Q38)

### 26. In the conditional type `T extends U ? X : Y`, when does distribution over unions occur?
- A) Always, regardless of syntax.
- B) Only when `T` is an unadorned (naked) type parameter.
- C) Only when `U` is `any`.
- D) Only when `T` is wrapped in square brackets `[T]`.

### 27. How do you prevent a conditional type from distributing over a union?
- A) Wrap both sides in brackets: `[T] extends [U] ? X : Y`
- B) Use the `noDistribute` keyword.
- C) Mark `T` as `readonly`.
- D) Use an `interface` instead of a `type`.

### 28. What does `type IsNever<T> = T extends never ? true : false; IsNever<never>` evaluate to?
- A) `true`
- B) `false`
- C) `never`
- D) `unknown`

### 29. What does the `infer` keyword do in a conditional type?
- A) Forces the compiler to guess the type at runtime.
- B) Introduces a type variable to be deduced via pattern matching within an `extends` condition.
- C) Inverts the truth value of a condition.
- D) Converts types to JSDoc comments.

### 30. How do you extract the type wrapped inside `Promise<T>` using `infer`?
- A) `type Unpack<P> = P extends Promise<infer T> ? T : P;`
- B) `type Unpack<P> = P.innerType;`
- C) `type Unpack<P> = P<infer>;`
- D) `type Unpack<P> = infer P;`

### 31. What is the purpose of the `as` clause in a Mapped Type?
- A) To cast values at runtime.
- B) To remap, filter, or rename keys during iteration.
- C) To define class inheritance.
- D) To alias imports.

### 32. In a mapped type, how can you completely exclude a property key from the output?
- A) Set its value to `undefined`.
- B) Remap the key using `as never`.
- C) Prefix the key with `-`.
- D) Use the `delete` keyword.

### 33. What intrinsic string manipulation type transforms `"hello"` to `"Hello"`?
- A) `Uppercase<T>`
- B) `Capitalize<T>`
- C) `ToTitleCase<T>`
- D) `FirstUpper<T>`

### 34. What type results from `` `${"red" | "blue"}-${"sm" | "lg"}` ``?
- A) `string`
- B) `"red-sm" | "red-lg" | "blue-sm" | "blue-lg"`
- C) `["red-sm", "blue-lg"]`
- D) `never`

### 35. How do you extract the element type of an array `T = string[]` using indexed access?
- A) `T["element"]`
- B) `T[number]`
- C) `T[0]`
- D) `T.prototype`

### 36. What is the type of `T[keyof T]` for an object `T`?
- A) A union of all key names in `T`.
- B) A union of all property value types in `T`.
- C) An array of values in `T`.
- D) `never`

### 37. What is a variadic tuple type?
- A) A tuple that can only store numbers.
- B) A tuple that supports spreading another tuple or array type at any position (e.g. `[string, ...T, number]`).
- C) A tuple that changes type at runtime.
- D) An infinite generator tuple.

### 38. What does `Awaited<T>` do when passed `Promise<Promise<string>>`?
- A) `Promise<string>`
- B) `string`
- C) `Promise<Promise<string>>`
- D) `unknown`

---

## Section 4: Expert Internals, Variance & Architecture (Q39 – Q48)

### 39. What is Subtyping Covariance?
- A) If $A <: B$, then $F(A) <: F(B)$ (the subtyping direction is preserved).
- B) If $A <: B$, then $F(B) <: F(A)$ (the subtyping direction is reversed).
- C) $F(A)$ and $F(B)$ have no relation.
- D) Types are only compatible if their names match.

### 40. Under `--strictFunctionTypes`, why are function parameters **contravariant**?
- A) Because return types are contravariant.
- B) Because a function expecting a broader type (`Animal`) can safely handle any narrower input (`Dog`) passed by a caller, but not vice-versa.
- C) It is a legacy compromise for speed.
- D) Because parameters are always read-only.

### 41. Why does TypeScript treat object methods declared with shorthand syntax `foo(x: Animal): void` as bivariant?
- A) Because shorthand syntax is deprecated.
- B) To allow array operations like `Array<Dog>` to be assigned to `Array<Animal>` despite `.push(animal)` existing.
- C) Because methods cannot have type arguments.
- D) To allow multiple returns.

### 42. In TypeScript 4.7+, what does the `in` modifier on `<in T>` explicitly declare?
- A) That `T` is an input / contravariant type parameter.
- B) That `T` must exist in an object.
- C) That `T` is checked using the `in` operator.
- D) That `T` is imported.

### 43. What is the difference between a Branded Type and a Flavored Type?
- A) Branded types are for numbers; Flavored types are for strings.
- B) Branded types require a mandatory brand tag (incompatible with raw primitives), whereas Flavored types make the brand tag optional (allowing primitive assignment, but forbidding mixing different flavors).
- C) Flavored types run at runtime.
- D) Branded types are built into JavaScript.

### 44. What does the `satisfies` operator do that a normal type annotation (`: Type`) does NOT do?
- A) It guarantees runtime type validation.
- B) It validates that the value satisfies the contract while retaining the narrowest inferred literal type instead of widening it.
- C) It freezes the object using `Object.freeze`.
- D) It compiles to WebAssembly.

### 45. What does `declare global { ... }` do inside a TypeScript module?
- A) Exports all types to npm.
- B) Injects type declarations into the ambient global scope from within an ES module file.
- C) Defines Node.js global variables only.
- D) Disables module isolation.

### 46. What compiler option adds `undefined` to the return type of `array[index]` lookups?
- A) `strictNullChecks`
- B) `noUncheckedIndexedAccess`
- C) `exactOptionalPropertyTypes`
- D) `noImplicitAny`

### 47. What does the `exactOptionalPropertyTypes` compiler flag enforce?
- A) Optional properties can never be undefined.
- B) Prevents assigning `{ prop: undefined }` to an optional property `prop?: string` unless `undefined` is explicitly in the union (`prop?: string | undefined`).
- C) Forces all optional properties to have default values.
- D) Disables optional chaining (`?.`).

### 48. What command generates Chrome performance tracing files to diagnose slow compilation times in large TypeScript projects?
- A) `tsc --profile`
- B) `tsc --noEmit --generateTrace <folder>`
- C) `tsc --benchmark`
- D) `tsc --debug-ast`

---

## Section 5: Architectural Case Studies (Q49 – Q50)

### 49. The Resilient Event Bus
Design a strongly-typed event emitter where events and their payload types are specified as an interface:
```typescript
interface AppEvents {
  "user:login": { userId: string; timestamp: number };
  "order:created": { orderId: string; total: number };
  "app:error": { code: number; message: string };
}
```
Write the interface `TypedEventEmitter<TEvents>` with `on` and `emit` methods such that calling `emit("user:login", { ... })` strictly checks the payload.

### 50. Deep Immutable Data Store
Implement a generic type `DeepImmutable<T>` that makes an entire data hierarchy deeply `readonly`, unwrapping primitives, tuples, arrays, Maps, and nested objects.

