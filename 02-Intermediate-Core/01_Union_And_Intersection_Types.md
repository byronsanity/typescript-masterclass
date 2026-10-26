# Module 2.1: Union & Intersection Types

---

## 1. Union Types (`|`)

A **Union Type** describes a value that can be one of several types. We use the vertical bar (`|`) to separate each type.

```typescript
type StringOrNumber = string | number;

function formatId(id: StringOrNumber): string {
  // At this point, you can only access properties shared by BOTH string and number!
  // id.toUpperCase(); // Error: Property 'toUpperCase' does not exist on type 'number'.
  
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0);
}
```

### The "Union Member Property" Trap
A common misconception for beginners:
> *"If `type C = A | B`, does `C` have properties of both `A` and `B`?"*
> **NO!** You can only access properties that are common to **all** members of the union without narrowing!

```typescript
type Fish = { swim: () => void; name: string };
type Bird = { fly: () => void; name: string };

function move(animal: Fish | Bird) {
  console.log(animal.name); //  Valid: 'name' exists on both
  // animal.swim();         //  Error: Property 'swim' does not exist on type 'Bird'.
}
```

---

## 2. Intersection Types (`&`)

An **Intersection Type** combines multiple types into one. The resulting type has **all** properties of all constituent types.

```typescript
interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

interface Identifiable {
  id: string;
}

interface UserProfile {
  username: string;
  email: string;
}

// Combines all three into one complete entity:
type UserEntity = Identifiable & Timestamped & UserProfile;

const admin: UserEntity = {
  id: "usr_101",
  username: "admin_sarah",
  email: "sarah@corp.com",
  createdAt: new Date(),
  updatedAt: new Date()
};
```

---

## 3. Property Conflicts in Intersections (`never`)

If two types intersect with conflicting primitive types for the same property name, TypeScript resolves that property to `never`:

```typescript
type PersonA = { id: string; name: string };
type PersonB = { id: number; age: number };

type ImpossiblePerson = PersonA & PersonB;

// Inferred shape:
// {
//   id: string & number; // Resolves to 'never'!
//   name: string;
//   age: number;
// }

// const bad: ImpossiblePerson = { id: "123", name: "Bob", age: 30 };
// Error: Type 'string' is not assignable to type 'never'.
```

However, if the properties are objects or interfaces, the sub-properties are recursively intersected:
```typescript
type ConfigA = { server: { host: string } };
type ConfigB = { server: { port: number } };

type MergedConfig = ConfigA & ConfigB;
// Inferred: { server: { host: string; port: number } }
```

---

## 4. Real-World Architectural Pattern: Discriminated Result Unions

Instead of throwing exceptions or returning `null`, modern TypeScript APIs return **Result Unions**:

```typescript
type Success<T> = {
  success: true;
  data: T;
};

type Failure = {
  success: false;
  error: { code: string; message: string };
};

type ApiResult<T> = Success<T> | Failure;

function fetchUser(id: string): ApiResult<{ name: string }> {
  if (id === "valid") {
    return { success: true, data: { name: "Alice" } };
  }
  return { success: false, error: { code: "NOT_FOUND", message: "User does not exist" } };
}

const res = fetchUser("test");

if (res.success) {
  // TypeScript narrows res to Success<{ name: string }>
  console.log(res.data.name);
} else {
  // TypeScript narrows res to Failure
  console.error(res.error.message);
}
```

