# Module 3.2: Mapped Types & Key Remapping

---

## 1. What are Mapped Types?

A **Mapped Type** is a generic type which uses a syntax similar to a `for...in` loop to iterate over keys (often produced by `keyof`) to create a new object type.

```typescript
// Basic syntax:
// type Mapped<T> = { [K in keyof T]: NewType };

type Booleanify<T> = {
  [K in keyof T]: boolean;
};

interface User {
  id: number;
  name: string;
}

type UserFlags = Booleanify<User>;
// { id: boolean; name: boolean }
```

---

## 2. Property Modifiers (`+` and `-`)

You can add or remove `readonly` and `?` (optional) modifiers by prefixing with `+` or `-`:

```typescript
// 1. Concrete (removes optional ? from all keys)
type Concrete<T> = {
  [K in keyof T]-?: T[K];
};

// 2. Mutable (removes readonly from all keys)
type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

interface LockedProfile {
  readonly id: string;
  readonly bio?: string;
}

type EditableProfile = Mutable<Concrete<LockedProfile>>;
// Result: { id: string; bio: string }
```

---

## 3. Key Remapping via `as`

TypeScript 4.1 introduced the `as` clause in mapped types, allowing you to **transform, rename, or filter keys**.

### 1. Generating Getters & Setters
```typescript
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

interface Person {
  name: string;
  age: number;
}

type PersonGetters = Getters<Person>;
// {
//   getName: () => string;
//   getAge: () => number;
// }
```

### 2. Filtering Keys by Returning `never`
If a key remapping resolves to `never`, TypeScript completely excludes that key from the resulting object type:

```typescript
// Pick properties where value is a function:
type FunctionKeysOnly<T> = {
  [K in keyof T as T[K] extends Function ? K : never]: T[K];
};

interface Service {
  id: string;
  connect(): void;
  disconnect(): Promise<void>;
  retries: number;
}

type ServiceMethods = FunctionKeysOnly<Service>;
// {
//   connect: () => void;
//   disconnect: () => Promise<void>;
// }
```

---

## 4. Deep Mapped Types: `DeepReadonly` & `DeepPartial`

Mapped types can be applied recursively to handle arbitrarily nested data trees:

```typescript
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends Function
    ? T[K]
    : T[K] extends object
    ? DeepReadonly<T[K]>
    : T[K];
};

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Function
    ? T[K]
    : T[K] extends object
    ? DeepPartial<T[K]>
    : T[K];
};

interface CompanyConfig {
  info: {
    name: string;
    location: {
      city: string;
      coordinates: [number, number];
    };
  };
}

const lockedConfig: DeepReadonly<CompanyConfig> = {
  info: {
    name: "Acme Corp",
    location: {
      city: "Neo Tokyo",
      coordinates: [35.6762, 139.6503]
    }
  }
};

// lockedConfig.info.location.city = "Osaka"; 
// Error: Cannot assign to 'city' because it is a read-only property.
```

