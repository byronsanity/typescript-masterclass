# Module 3.4: Indexed Access Types & `keyof`

---

## 1. Indexed Access Types (`T[K]`)

An **Indexed Access Type** (or lookup type) allows you to look up a specific property on another type:

```typescript
interface DatabaseUser {
  id: string;
  profile: {
    avatarUrl: string;
    bio: string;
  };
  roles: string[];
}

type UserProfile = DatabaseUser["profile"];       // { avatarUrl: string; bio: string }
type UserAvatar  = DatabaseUser["profile"]["avatarUrl"]; // string
```

---

## 2. Indexing with Unions

You can index an object with a union of its keys to get a union of the corresponding value types:

```typescript
type IdOrProfile = DatabaseUser["id" | "profile"];
// string | { avatarUrl: string; bio: string }

// Indexing with keyof T gives a union of ALL value types in T:
type AllUserValues = DatabaseUser[keyof DatabaseUser];
// string | { avatarUrl: string; bio: string } | string[]
```

---

## 3. Indexing Arrays and Tuples (`T[number]`)

### Arrays
Using `number` as the index type extracts the element type of an array:

```typescript
const roles = ["admin", "moderator", "guest"] as const;

// 1. Look up element type from array type
type Role = (typeof roles)[number];
// "admin" | "moderator" | "guest"
```

### Tuples
In tuples, you can index with specific numeric literal types (`0`, `1`, etc.) or `number`:

```typescript
type KeyValuePair = [string, number];

type KeyType = KeyValuePair[0];   // string
type ValueType = KeyValuePair[1]; // number
type AllTupleTypes = KeyValuePair[number]; // string | number
```

---

## 4. `keyof any`

In TypeScript, valid object property keys in JavaScript can only be strings, numbers, or symbols:

```typescript
type ValidKeys = keyof any;
// string | number | symbol
```

This is commonly used in generic constraints:
```typescript
type Dictionary<K extends keyof any, V> = {
  [P in K]: V;
};
```

---

## 5. Reverse Mapping: Value-to-Key Lookup

Given an object type, how do you find the key associated with a specific value type?

```typescript
type KeysMatchingValue<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never;
}[keyof T];

interface MachineState {
  id: number;
  label: string;
  isOnline: boolean;
  isActive: boolean;
}

type BooleanKeys = KeysMatchingValue<MachineState, boolean>;
// "isOnline" | "isActive"

type StringKeys = KeysMatchingValue<MachineState, string>;
// "label"
```

