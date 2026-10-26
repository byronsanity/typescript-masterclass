# Module 2.6: Intermediate Reviewer, Quiz & Coding Challenges

---

## Part 1: Diagnostic Quiz

### Question 1
Given the following function, why does TypeScript throw a compilation error?
```typescript
function printId(id: string | number) {
  console.log(id.toUpperCase());
}
```
- A) You cannot pass numbers into `console.log`.
- B) Property `toUpperCase` does not exist on type `number`; you cannot access members that are not common to all union types without narrowing.
- C) `printId` does not return a value.
- D) `id` needs an explicit generic type parameter.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
With union types (`A | B`), TypeScript only permits operations that are valid on **both** `A` and `B`. Because `number` lacks `toUpperCase`, you must first narrow `id` using `if (typeof id === "string")`.
</details>

---

### Question 2
What is the return type of `isFish` in a user-defined type guard?
- A) `boolean`
- B) `pet is Fish`
- C) `Fish | undefined`
- D) `asserts pet`

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
A user-defined type guard requires a type predicate of the form `parameterName is Type` as its return type. While it returns a boolean at runtime, the type predicate instructs TypeScript's compiler to narrow that variable within conditional branches.
</details>

---

### Question 3
How do you constrain a generic type parameter `T` to ensure it has an `id` property of type `string`?
- A) `<T: { id: string }>`
- B) `<T extends { id: string }>`
- C) `<T implements { id: string }>`
- D) `<T in { id: string }>`

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
Generic constraints in TypeScript are declared using the `extends` keyword (`<T extends Constraint>`).
</details>

---

### Question 4
What is the difference between `Exclude<"a" | "b" | "c", "a">` and `Omit<{ a: 1; b: 2; c: 3 }, "a">`?
- A) They are identical aliases for the same utility.
- B) `Exclude` operates on **Unions**, whereas `Omit` operates on **Object types**.
- C) `Exclude` deletes runtime keys, while `Omit` only hides them.
- D) `Omit` operates on arrays, whereas `Exclude` operates on objects.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
`Exclude<T, U>` filters values out of a union type (`"b" | "c"`). `Omit<T, K>` strips keys from an object type (`{ b: 2; c: 3 }`). In fact, `Omit` uses `Exclude` under the hood: `Pick<T, Exclude<keyof T, K>>`.
</details>

---

### Question 5
What does the TypeScript `abstract` keyword do on a class?
- A) Prevents the class from being imported into other files.
- B) Marks the class as private to the current module.
- C) Prevents direct instantiation with `new` and allows declaring abstract methods that child classes must implement.
- D) Forces all methods to be asynchronous.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: C**  
Abstract classes serve as base classes. Calling `new AbstractClass()` is a compile-time error. Subclasses must implement all abstract methods.
</details>

---

## Part 2: Hands-On Coding Challenges

### Challenge 1: The Generic Type-Safe Repository
**Task**: Create an interface `Entity { id: string }` and a generic class `InMemoryRepository<T extends Entity>` with methods:
- `add(item: T): void`
- `findById(id: string): T | undefined`
- `getAll(): T[]`
- `update(id: string, patch: Partial<Omit<T, "id">>): T | undefined`

#### Solution:
```typescript
interface Entity {
  id: string;
}

class InMemoryRepository<T extends Entity> {
  private items = new Map<string, T>();

  public add(item: T): void {
    this.items.set(item.id, item);
  }

  public findById(id: string): T | undefined {
    return this.items.get(id);
  }

  public getAll(): T[] {
    return Array.from(this.items.values());
  }

  public update(id: string, patch: Partial<Omit<T, "id">>): T | undefined {
    const existing = this.items.get(id);
    if (!existing) return undefined;
    
    // Merge existing item with patch (preserving id)
    const updated = { ...existing, ...patch, id };
    this.items.set(id, updated);
    return updated;
  }
}
```

---

### Challenge 2: Implement `MyPick` and `MyOmit` From Scratch
**Task**: Without using TypeScript's built-in `Pick` and `Omit`, implement `MyPick<T, K>` and `MyOmit<T, K>`.

#### Solution:
```typescript
// 1. MyPick
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

// 2. Custom Exclude helper for unions
type MyExclude<T, U> = T extends U ? never : T;

// 3. MyOmit
type MyOmit<T, K extends keyof any> = MyPick<T, MyExclude<keyof T, K>>;

// Verification:
type TestObj = { name: string; age: number; isSubscribed: boolean };
type Picked = MyPick<TestObj, "name" | "age">; // { name: string; age: number }
type Omitted = MyOmit<TestObj, "age">;          // { name: string; isSubscribed: boolean }
```

---

### Challenge 3: Type Predicate for Deep API Validation
**Task**: Write a user-defined type guard `isApiResponse<T>(val: unknown): val is { status: number; data: T }` that validates the object has a numeric `status` and property `data`.

#### Solution:
```typescript
function isApiResponse<T>(val: unknown): val is { status: number; data: T } {
  if (typeof val !== "object" || val === null) {
    return false;
  }
  
  const record = val as Record<string, unknown>;
  return typeof record["status"] === "number" && "data" in record;
}
```

