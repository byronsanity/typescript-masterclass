# Module 1.3: Functions & Signatures

---

## 1. Function Annotations

In TypeScript, you annotate parameters and the return type:

```typescript
function multiply(x: number, y: number): number {
  return x * y;
}

// Arrow function syntax:
const divide = (dividend: number, divisor: number): number => {
  if (divisor === 0) throw new Error("Division by zero");
  return dividend / divisor;
};
```

---

## 2. Optional and Default Parameters

### Optional Parameters (`?`)
Optional parameters must always come **after** required parameters:

```typescript
function greet(name: string, title?: string): string {
  if (title) {
    return `Hello, ${title} ${name}`;
  }
  return `Hello, ${name}`;
}

greet("Byron");          // OK
greet("Byron", "Dr.");   // OK
```

### Default Parameters
When you provide a default value, TypeScript infers the type automatically:

```typescript
function paginate(page: number = 1, pageSize: number = 20): { offset: number; limit: number } {
  return {
    offset: (page - 1) * pageSize,
    limit: pageSize,
  };
}
```

---

## 3. Rest Parameters

Rest parameters allow arbitrary arguments and must be typed as an array or tuple:

```typescript
function sumAll(...numbers: number[]): number {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

sumAll(1, 2, 3, 4, 5); // 15
```

---

## 4. Function Type Signatures

You can define a type alias for a function signature:

```typescript
// Type expression
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (x, y) => x + y;
const subtract: MathOperation = (x, y) => x - y;

// Object-style call signature (useful when functions have properties attached)
type Formatter = {
  (input: string): string;
  defaultLocale: string; // Property on the function
};

const myFormatter: Formatter = Object.assign(
  (text: string) => text.trim().toLowerCase(),
  { defaultLocale: "en-US" }
);
```

---

## 5. Function Overloads

Sometimes a function can accept different combinations of arguments and return different types accordingly.
In TypeScript, you write **overload signatures** followed by a single **implementation signature**:

```typescript
// 1. Overload signature (string input -> string output)
function parseData(input: string): string;

// 2. Overload signature (number input -> number output)
function parseData(input: number): number;

// 3. Overload signature (boolean input -> string[] output)
function parseData(input: boolean): string[];

// 4. Implementation signature (Must encompass all overload signatures)
function parseData(input: string | number | boolean): string | number | string[] {
  if (typeof input === "string") {
    return input.trim();
  } else if (typeof input === "number") {
    return input * 100;
  } else {
    return input ? ["TRUE"] : ["FALSE"];
  }
}

// Caller experiences perfect types based on input!
const r1 = parseData("hello"); // Type: string
const r2 = parseData(42);      // Type: number
const r3 = parseData(true);    // Type: string[]
```

> [!IMPORTANT]
> The implementation signature is **invisible** from the outside. Only the overload signatures can be called!

---

## 6. Typing `this` in Functions

TypeScript allows you to declare what `this` represents by putting a fake first parameter named `this`:

```typescript
interface DatabaseConnection {
  connectionString: string;
  connect(this: DatabaseConnection, timeout: number): void;
}

const db: DatabaseConnection = {
  connectionString: "postgresql://localhost:5432/mydb",
  connect(timeout: number) {
    // TypeScript knows `this` is DatabaseConnection!
    console.log(`Connecting to ${this.connectionString} with timeout ${timeout}`);
  }
};

const standaloneConnect = db.connect;
// standaloneConnect(5000); 
// Error: The 'this' context of type 'void' is not assignable to method's 'this' of type 'DatabaseConnection'.
```

