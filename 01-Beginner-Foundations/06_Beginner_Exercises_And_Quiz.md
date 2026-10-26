# Module 1.6: Beginner Reviewer, Quiz & Coding Challenges

---

## Part 1: Diagnostic Quiz

### Question 1
What does the TypeScript compiler emit to JavaScript for an `interface` declaration?
- A) A JavaScript ES6 class
- B) A frozen JavaScript object (`Object.freeze`)
- C) Absolutely nothing (it is erased at compile time)
- D) A runtime validation schema

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: C**  
TypeScript types, interfaces, and type aliases exist exclusively at compile time. During the compilation process, the type checker verifies types, and the emitter strips all type-only constructs. No code is generated for an interface.
</details>

---

### Question 2
What is the difference between `any` and `unknown`?
- A) `any` is only for objects; `unknown` is for primitives.
- B) `unknown` allows calling methods directly without checking, while `any` requires a type guard.
- C) `unknown` requires type checking (narrowing) or an assertion before performing operations, whereas `any` disables all type safety checks.
- D) `unknown` can only hold `null` or `undefined`.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: C**  
Both `any` and `unknown` accept any value. However, `unknown` is the type-safe top type: you cannot read properties, call methods, or assign `unknown` to another typed variable without first narrowing its type (e.g., with `typeof`).
</details>

---

### Question 3
What does the `never` type represent?
- A) A variable that can be assigned `null` or `undefined`.
- B) A value that will never occur or a function that never returns normally.
- C) An asynchronous operation that never resolves.
- D) An empty string or 0.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
`never` is the bottom type in TypeScript's lattice. It is the type of a function that throws an error or loops indefinitely, or a branch in a switch statement that can never be reached.
</details>

---

### Question 4
Given the following code, what will happen?
```typescript
interface Point {
  x: number;
  y: number;
}
const p: Point = { x: 10, y: 20, z: 30 };
```
- A) Compiles without error; `z` is ignored.
- B) Compiler Error: Object literal may only specify known properties, and `z` does not exist in type `Point`.
- C) Runtime Error: TypeError on assignment.
- D) TypeScript creates an interface with `z: any`.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
TypeScript performs **Excess Property Checks** on fresh object literals passed directly to variables with type annotations or function arguments.
</details>

---

### Question 5
What is "Declaration Merging" in TypeScript?
- A) Merging two different `.ts` files into one `.js` bundle.
- B) The compiler combining two or more separate interface declarations with the same name into a single interface definition.
- C) Combining two classes with multiple inheritance.
- D) Auto-importing module declarations.

<details>
<summary><strong>View Answer & Explanation</strong></summary>

**Correct Answer: B**  
Interfaces with identical names in the same scope merge their members. Type aliases cannot do this and will trigger a "Duplicate identifier" error.
</details>

---

## Part 2: Hands-On Coding Challenges

### Challenge 1: The Secure Configuration Builder
**Task**: Create an interface `DatabaseConfig` with:
- `host`: string
- `port`: number
- `database`: string
- `ssl`: optional boolean
- `credentials`: an object containing `username` (string) and `password` (string, readonly)
- A function signature `connect(timeout: number): Promise<boolean>`

#### Solution:
```typescript
interface DatabaseCredentials {
  username: string;
  readonly password: string;
}

interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  ssl?: boolean;
  credentials: DatabaseCredentials;
  connect(timeout: number): Promise<boolean>;
}
```

---

### Challenge 2: Exhaustive Status Messenger
**Task**: Define a literal union type `TaskStatus = "idle" | "running" | "completed" | "failed"`. Write a function `getStatusMessage(status: TaskStatus): string` that returns a friendly status string and uses `never` to ensure 100% compile-time exhaustiveness.

#### Solution:
```typescript
type TaskStatus = "idle" | "running" | "completed" | "failed";

function getStatusMessage(status: TaskStatus): string {
  switch (status) {
    case "idle":
      return "Task is waiting to start.";
    case "running":
      return "Task is actively executing.";
    case "completed":
      return "Task finished successfully!";
    case "failed":
      return "Task encountered an error.";
    default: {
      const _exhaustiveCheck: never = status;
      throw new Error(`Unhandled status: ${_exhaustiveCheck}`);
    }
  }
}
```

---

### Challenge 3: Modern Enum Alternative
**Task**: Implement a modern type-safe HTTP Status object using `as const` and extract its union type.

#### Solution:
```typescript
export const HttpStatus = {
  OK: 200,
  Created: 201,
  BadRequest: 400,
  Unauthorized: 401,
  NotFound: 404,
  InternalServerError: 500
} as const;

export type HttpStatusCode = (typeof HttpStatus)[keyof typeof HttpStatus];

function handleResponse(code: HttpStatusCode) {
  if (code === HttpStatus.NotFound) {
    console.error("Resource missing");
  }
}
```

