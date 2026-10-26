# Module 3.3: Template Literal Types

---

## 1. What are Template Literal Types?

**Template Literal Types** build on string literal types and can expand into many strings via unions. They share the exact same `${}` syntax as JavaScript ES6 template strings, but operate strictly in **type-space**.

```typescript
type World = "world";
type Greeting = `hello ${World}`; // "hello world"

type Alignment = "top" | "bottom";
type Orientation = "left" | "right";

// Cartesian product of unions:
type Position = `${Alignment}-${Orientation}`;
// "top-left" | "top-right" | "bottom-left" | "bottom-right"
```

---

## 2. Intrinsic String Manipulation Types

TypeScript provides four compiler-intrinsic string utilities:

```typescript
type Upper = Uppercase<"hello">;      // "HELLO"
type Lower = Lowercase<"HELLO">;      // "hello"
type Cap   = Capitalize<"hello">;     // "Hello"
type Uncap = Uncapitalize<"Hello">;   // "hello"
```

---

## 3. Strongly-Typed Event Emitters

Using template literal types, we can strongly type dynamic event subscriber methods:

```typescript
type EventName = "userLogin" | "userLogout" | "itemAdded";

type EventHandlers<T extends string> = {
  [K in T as `on${Capitalize<K>}`]: (callback: (payload: any) => void) => void;
};

type AppEventAPI = EventHandlers<EventName>;
// {
//   onUserLogin: (callback: (payload: any) => void) => void;
//   onUserLogout: (callback: (payload: any) => void) => void;
//   onItemAdded: (callback: (payload: any) => void) => void;
// }
```

---

## 4. Route Parameter Extraction (Next.js / Express Style)

By combining template literal types with `infer` and recursion, we can extract URL path parameters directly from route strings:

```typescript
type ExtractRouteParams<T extends string> =
  T extends `${string}:${infer Param}/${infer Rest}`
    ? { [K in Param | keyof ExtractRouteParams<`/${Rest}`>]: string }
    : T extends `${string}:${infer Param}`
    ? { [K in Param]: string }
    : {};

type UserPostRoute = "/users/:userId/posts/:postId/comments/:commentId";
type RouteParams = ExtractRouteParams<UserPostRoute>;
// Inferred Result:
// {
//   userId: string;
//   postId: string;
//   commentId: string;
// }

function handleRoute<T extends string>(route: T, handler: (params: ExtractRouteParams<T>) => void) {
  // ...
}

handleRoute("/users/:id", (params) => {
  console.log(params.id); // Auto-completed and strictly typed!
});
```

---

## 5. Type-Safe Dot-Notation Paths (Deep Key Paths)

Generating dot-notation string paths for nested objects (like lodash `get`):

```typescript
type NestedPath<T> = T extends object
  ? {
      [K in keyof T & string]:
        | K
        | (T[K] extends object ? `${K}.${NestedPath<T[K]>}` : never);
    }[keyof T & string]
  : never;

interface UserProfile {
  name: string;
  address: {
    street: string;
    city: {
      name: string;
      zipCode: number;
    };
  };
}

type UserPaths = NestedPath<UserProfile>;
// "name" | "address" | "address.street" | "address.city" | "address.city.name" | "address.city.zipCode"
```

