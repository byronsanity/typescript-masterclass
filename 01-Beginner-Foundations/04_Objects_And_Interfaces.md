# Module 1.4: Objects & Interfaces

---

## 1. Object Types: `type` vs `interface`

TypeScript offers two primary ways to define the shape of an object: `interface` and `type` alias.

```typescript
// 1. Interface
interface UserInterface {
  id: number;
  name: string;
  email: string;
}

// 2. Type Alias
type UserType = {
  id: number;
  name: string;
  email: string;
};
```

### The Ultimate Comparison: `interface` vs `type`

| Feature | `interface` | `type` Alias |
| :--- | :--- | :--- |
| **Objects & Methods** |  Yes |  Yes |
| **Primitives / Unions / Tuples** |  No |  Yes (`type ID = string \| number`) |
| **Inheritance Syntax** | `extends` (`interface B extends A`) | `&` intersection (`type B = A & { ... }`) |
| **Declaration Merging** |  Yes (automatic merging if defined twice) |  Duplicate identifier error |
| **Performance** | Slightly faster compiler caching for flat shapes | Evaluated recursively |

---

## 2. Declaration Merging in Interfaces

When two interfaces share the same name in the same scope, TypeScript automatically merges their declarations:

```typescript
interface WindowConfig {
  title: string;
  width: number;
}

// Later in another file or library:
interface WindowConfig {
  height: number;
  fullscreen: boolean;
}

// Merged result:
const config: WindowConfig = {
  title: "Dashboard",
  width: 1920,
  height: 1080,
  fullscreen: true
};
```
> [!NOTE]
> Declaration merging is essential for extending external npm libraries (such as adding properties to Express's `Request` object).

---

## 3. Readonly Properties

The `readonly` modifier prevents mutation of properties after initialization:

```typescript
interface ImmutableUser {
  readonly id: string;
  name: string;
}

const user: ImmutableUser = { id: "usr_9912", name: "Alice" };
user.name = "Bob";     // OK
// user.id = "usr_0000"; // Error: Cannot assign to 'id' because it is a read-only property.
```

> [!WARNING]
> `readonly` is shallow by default. If a property points to an object or array, its internal properties can still be modified unless explicitly typed with `readonly` or `ReadonlyArray`.

---

## 4. Index Signatures

When you do not know the exact property names in advance, use an **index signature**:

```typescript
interface CacheStore {
  [key: string]: string | number;
}

const memoryCache: CacheStore = {};
memoryCache["token"] = "abc123xyz";
memoryCache["ttl"] = 3600;
// memoryCache["flag"] = true; // Error: boolean not assignable to string | number
```

### With `noUncheckedIndexedAccess: true`
In modern TypeScript with strict index checks:
```typescript
const val = memoryCache["nonExistentKey"]; // Type is: string | number | undefined!
```

---

## 5. Excess Property Checks

TypeScript prevents accidental typos when creating object literals:

```typescript
interface ClientOptions {
  timeoutMs?: number;
  retries?: number;
}

function initializeClient(options: ClientOptions) {}

// Error! Typo 'timeOutMs' caught:
initializeClient({ timeOutMs: 5000 }); 
// Error: Object literal may only specify known properties, and 'timeOutMs' does not exist in type 'ClientOptions'. Did you mean 'timeoutMs'?

// Bypass via variable reference (Width subtyping):
const opts = { timeOutMs: 5000, extra: true };
initializeClient(opts); // Passes excess property check because it's not a fresh object literal
```

