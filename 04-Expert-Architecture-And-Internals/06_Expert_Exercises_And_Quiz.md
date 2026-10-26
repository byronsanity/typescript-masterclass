# Module 4.6: Expert Reviewer, Quiz & Coding Challenges

---

## Part 1: Diagnostic Quiz

### Question 1
Why does TypeScript default to checking object methods bivariantly instead of contravariantly?
- A) It was a compiler oversight that cannot be fixed.
- B) To preserve compatibility with common JavaScript patterns like `Array.prototype.push`.
- C) Because methods are faster to type-check than function properties.
- D) To allow multiple inheritance in classes.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
Under structural subtyping, an array of dogs `Dog[]` is a subtype of `Animal[]`. If `push(x: T)` were strictly contravariant, `Dog[]` could not be assignable to `Animal[]`. To keep arrays usable in everyday JS, method shorthand syntax remained bivariant, while function properties are contravariant under `strictFunctionTypes`.
</details>

---

### Question 2
What is the primary architectural purpose of a Branded (Nominal) Type in TypeScript?
- A) To encrypt values at runtime.
- B) To differentiate between structurally identical primitives (e.g., `UserId` vs `OrderId`) at compile-time to prevent logic bugs.
- C) To make variables private inside closures.
- D) To export types into WebAssembly.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
Because TypeScript is structurally typed, strings and numbers with different semantic meanings can be accidentally swapped. Branded types attach a phantom type tag to enforce nominal type checking.
</details>

---

### Question 3
What is the fundamental difference between `const x = obj as SomeType;` and `const x = obj satisfies SomeType;`?
- A) `satisfies` converts the object to a string.
- B) `as` is a type assertion that overrides compiler checking and forces the type; `satisfies` validates that `obj` conforms to `SomeType` while retaining the most specific, narrow inferred literal type.
- C) `satisfies` only works on numbers.
- D) `satisfies` runs at runtime, while `as` runs at compile-time.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
`satisfies` provides safety validation without type widening, ensuring property access on specific literal types remains exact and strictly typed.
</details>

---

### Question 4
In TypeScript 4.7+, what does the `out` variance annotation signify on a generic type parameter `<out T>`?
- A) The parameter is used only for logging output.
- B) The type parameter is strictly Covariant (it only appears in output/return positions).
- C) The type parameter is removed during compilation.
- D) The type parameter is contravariant.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
`out T` indicates that `T` is covariant (produced as an output). Conversely, `in T` denotes contravariance (consumed as an input).
</details>

---

### Question 5
What does the compiler flag `noUncheckedIndexedAccess` do?
- A) Disallows accessing object properties using string bracket syntax.
- B) Automatically adds `undefined` to the return type of any indexed lookup on arrays or records.
- C) Prevents array indexing with negative numbers.
- D) Disables all runtime bounds checks.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
With this flag enabled, `arr[i]` returns `T | undefined` rather than `T`, forcing developers to handle the possibility of missing indices or out-of-bounds access.
</details>

---

## Part 2: Hands-On Coding Challenges

### Challenge 1: The Zero-Overhead Branded Currency System
**Task**: Build a complete, type-safe multi-currency ledger that prevents accidental arithmetic between USD and EUR.

#### Solution:
```typescript
declare const BrandTag: unique symbol;

export type Currency<TCode extends string> = number & {
  readonly [BrandTag]: TCode;
};

export type USD = Currency<"USD">;
export type EUR = Currency<"EUR">;

export const CurrencyOps = {
  usd: (amount: number): USD => {
    if (amount < 0) throw new Error("Negative currency prohibited");
    return amount as USD;
  },
  eur: (amount: number): EUR => {
    if (amount < 0) throw new Error("Negative currency prohibited");
    return amount as EUR;
  },
  addUSD: (a: USD, b: USD): USD => (a + b) as USD,
  addEUR: (a: EUR, b: EUR): EUR => (a + b) as EUR,
};

const salary = CurrencyOps.usd(5000);
const bonus = CurrencyOps.usd(1200);
const euroExpense = CurrencyOps.eur(300);

const totalUSD = CurrencyOps.addUSD(salary, bonus); //  Valid

// CurrencyOps.addUSD(salary, euroExpense);
//  Compile Error! Type '"EUR"' is not assignable to type '"USD"'.
```

---

### Challenge 2: An Invariant Type Container
**Task**: TypeScript generics on objects are covariant by default. Create an `Invariant<T>` wrapper type such that `Invariant<Sub>` is NOT assignable to `Invariant<Super>`, and `Invariant<Super>` is NOT assignable to `Invariant<Sub>`.

#### Solution:
```typescript
// By placing T in both covariant (return) and contravariant (argument) positions,
// the type parameter becomes strictly Invariant!
type Invariant<T> = {
  get: () => T;
  set: (value: T) => void;
};

class Animal { name!: string }
class Cat extends Animal { meow() {} }

let animalBox!: Invariant<Animal>;
let catBox!: Invariant<Cat>;

// animalBox = catBox; 
//  Error: Property 'meow' is missing in type 'Animal'.

// catBox = animalBox;
//  Error: Type 'Cat' is not assignable to type 'Animal'.
```

