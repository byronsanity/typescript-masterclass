# Module 2.5: Built-in Utility Types

---

## 1. Overview of Utility Types

TypeScript comes with standard built-in utility types that transform types. Understanding how they work internally is essential for advancing to expert-level type engineering.

---

## 2. Object Mutation Utilities

### 1. `Partial<T>`
Makes all properties of `T` optional.
```typescript
// TS Standard Implementation:
type Partial<T> = {
  [P in keyof T]?: T[P];
};

interface User {
  id: string;
  name: string;
  email: string;
}

// All fields optional for update operations
type UpdateUserDto = Partial<User>; // { id?: string; name?: string; email?: string }
```

### 2. `Required<T>`
Makes all properties of `T` required (removes optional `?`).
```typescript
// TS Standard Implementation:
type Required<T> = {
  [P in keyof T]-?: T[P];
};

interface Props {
  title?: string;
  onClick?: () => void;
}

type DefiniteProps = Required<Props>; // { title: string; onClick: () => void }
```

### 3. `Readonly<T>`
Makes all properties of `T` readonly.
```typescript
// TS Standard Implementation:
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type FrozenUser = Readonly<User>;
```

### 4. `Record<K, T>`
Constructs an object type whose property keys are `K` and values are `T`.
```typescript
// TS Standard Implementation:
type Record<K extends keyof any, T> = {
  [P in K]: T;
};

type Role = "admin" | "editor" | "viewer";
const permissions: Record<Role, string[]> = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  viewer: ["read"]
};
```

---

## 3. Object Selection Utilities

### 1. `Pick<T, K>`
Selects a set of properties `K` from `T`.
```typescript
// TS Standard Implementation:
type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

type UserSummary = Pick<User, "id" | "name">; // { id: string; name: string }
```

### 2. `Omit<T, K>`
Removes a set of properties `K` from `T`.
```typescript
// TS Standard Implementation:
type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;

type CreateUserDto = Omit<User, "id">; // { name: string; email: string }
```

---

## 4. Union Manipulation Utilities

### 1. `Exclude<T, U>`
Excludes from `T` those types that are assignable to `U`.
```typescript
// TS Standard Implementation:
type Exclude<T, U> = T extends U ? never : T;

type AllEvents = "click" | "hover" | "scroll" | "keydown";
type MouseEvents = Exclude<AllEvents, "scroll" | "keydown">; // "click" | "hover"
```

### 2. `Extract<T, U>`
Extracts from `T` those types that are assignable to `U`.
```typescript
// TS Standard Implementation:
type Extract<T, U> = T extends U ? T : never;

type StringOrNum = Extract<string | number | boolean, string | number>; // string | number
```

### 3. `NonNullable<T>`
Constructs a type by excluding `null` and `undefined` from `T`.
```typescript
// TS Standard Implementation:
type NonNullable<T> = T extends null | undefined ? never : T;

type RawToken = string | null | undefined;
type ValidToken = NonNullable<RawToken>; // string
```

---

## 5. Function & Promise Inspection Utilities

### 1. `ReturnType<T>`
Extracts the return type of a function type.
```typescript
// TS Standard Implementation:
type ReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : any;

function createConnection() {
  return { host: "127.0.0.1", port: 5432, status: "connected" as const };
}

type Connection = ReturnType<typeof createConnection>;
// { host: string; port: number; status: "connected" }
```

### 2. `Parameters<T>`
Extracts tuple of parameter types of a function type.
```typescript
// TS Standard Implementation:
type Parameters<T extends (...args: any) => any> = T extends (...args: infer P) => any ? P : never;

function logEvent(action: string, count: number, immediate: boolean) {}

type LogArgs = Parameters<typeof logEvent>; // [action: string, count: number, immediate: boolean]
```

### 3. `Awaited<T>`
Recursively unwraps the resolved type of a Promise (or thenable).
```typescript
type P = Promise<Promise<string>>;
type Unwrapped = Awaited<P>; // string
```

---

## 6. Quick Reference Summary Table

| Utility | Input | Transformation | Output Example |
| :--- | :--- | :--- | :--- |
| `Partial<T>` | Object | All keys become optional | `{ [K in keyof T]?: T[K] }` |
| `Required<T>` | Object | All keys become required | `{ [K in keyof T]-?: T[K] }` |
| `Readonly<T>` | Object | All keys become readonly | `{ readonly [K in keyof T]: T[K] }` |
| `Record<K, T>` | Keys, Type | Map keys to value type | `{ [P in K]: T }` |
| `Pick<T, K>` | Object, Keys | Keep specified keys | Subset of `T` |
| `Omit<T, K>` | Object, Keys | Strip specified keys | Remainder of `T` |
| `Exclude<T, U>` | Union, Filter | Remove `U` from union `T` | Filtered union |
| `Extract<T, U>` | Union, Filter | Retain only `U` from union `T` | Matched union |
| `NonNullable<T>`| Union | Remove `null` and `undefined` | Clean union |
| `ReturnType<T>` | Function | Unwraps function return | Value returned |
| `Parameters<T>` | Function | Unwraps argument list | Tuple of params |
| `Awaited<T>` | Promise | Deeply unwrapped Promise type | Inner value |

