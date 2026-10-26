# Module 2.3: Generics Fundamentals

---

## 1. Why Generics?

Without generics, you would either have to duplicate functions for each type:
```typescript
function getFirstNumber(arr: number[]): number { return arr[0]!; }
function getFirstString(arr: string[]): string { return arr[0]!; }
```
Or use `any`, which destroys type safety:
```typescript
function getFirstAny(arr: any[]): any { return arr[0]; } // Returns any!
```

**Generics** allow you to write reusable code components that work over a variety of types while preserving complete type safety.

```typescript
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

const n = getFirst([10, 20, 30]);      // Inferred as number | undefined
const s = getFirst(["a", "b", "c"]);   // Inferred as string | undefined
```

---

## 2. Generic Interfaces & Types

```typescript
// Generic interface for paginated backend responses:
interface PaginatedResponse<TData> {
  data: TData[];
  page: number;
  totalPages: number;
  totalCount: number;
}

interface User {
  id: string;
  name: string;
}

const response: PaginatedResponse<User> = {
  data: [{ id: "u1", name: "Alice" }],
  page: 1,
  totalPages: 10,
  totalCount: 100
};
```

---

## 3. Generic Constraints (`extends`)

Sometimes you want a generic function to accept *any* type, but only if it satisfies certain minimum requirements. We enforce this with the `extends` keyword.

```typescript
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(item: T): T {
  console.log(`Length is: ${item.length}`);
  return item;
}

logLength("Hello World");       // OK: string has .length
logLength([1, 2, 3, 4]);         // OK: Array has .length
logLength({ length: 10, id: 1 }); // OK: Object has .length
// logLength(12345);            // Error: number does not have .length property!
```

---

## 4. Keyof Constraints (`K extends keyof T`)

A fundamental pattern in TypeScript is writing property getters and setters that are strictly typed against an object's keys:

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  id: 1,
  name: "Diana Prince",
  roles: ["admin", "editor"]
};

const userName = getProperty(user, "name");   // Type: string
const userRoles = getProperty(user, "roles"); // Type: string[]
// getProperty(user, "unknownKey"); // Error: Argument of type '"unknownKey"' is not assignable to parameter of type '"id" | "name" | "roles"'.
```

---

## 5. Generic Defaults

You can provide default types for type parameters:

```typescript
interface ApiResponse<TData = Record<string, unknown>, TMeta = { timestamp: number }> {
  data: TData;
  meta: TMeta;
}

// Defaults used:
const defaultResp: ApiResponse = {
  data: { status: "ok" },
  meta: { timestamp: Date.now() }
};

// Explicit type used:
const customResp: ApiResponse<string[]> = {
  data: ["item1", "item2"],
  meta: { timestamp: Date.now() }
};
```

---

## 6. The Golden Rule of Generics
> [!TIP]
> **Use type parameters ONLY when they relate multiple values or connect an input to an output.**
>
> If a type parameter appears only once in the signature and does not relate to the return type, you probably don't need a generic!

```typescript
//  Bad: Generic parameter appears only once
function logItem<T>(item: T): void {
  console.log(item);
}

//  Good: Simpler and identical behavior
function logItem(item: unknown): void {
  console.log(item);
}
```

