# Module 4.1: Branded & Nominal Types

---

## 1. The Problem: "Primitive Obsession" in Structural Typing

Because TypeScript uses **structural typing**, two types with the same underlying primitive (like `string` or `number`) are completely interchangeable to the compiler:

```typescript
type UserId = string;
type OrderId = string;

function cancelOrder(userId: UserId, orderId: OrderId) {
  // ...
}

const user: UserId = "usr_991";
const order: OrderId = "ord_552";

// Disastrous bug: Swapping arguments compiles with ZERO errors!
cancelOrder(order, user);
```

To prevent this, production architectures use **Nominal Typing (Branded Types)**.

---

## 2. Implementing Branded Types

A **Branded Type** attaches a unique, non-existent compile-time discriminator (a "brand") to a primitive type. At runtime, the value remains a zero-overhead native primitive.

```typescript
// 1. Declare a unique symbol brand key
declare const BrandSymbol: unique symbol;

// 2. Define generic Brand utility
export type Brand<T, TBrand extends string> = T & {
  readonly [BrandSymbol]: TBrand;
};

// 3. Define nominal types
export type UserId = Brand<string, "UserId">;
export type OrderId = Brand<string, "OrderId">;
export type UsdAmount = Brand<number, "USD">;
export type EurAmount = Brand<number, "EUR">;
```

Now look at what happens if we try to swap them:

```typescript
function cancelOrder(userId: UserId, orderId: OrderId) {
  console.log(`Cancelling order ${orderId} for user ${userId}`);
}

const userId = "usr_101" as UserId;
const orderId = "ord_882" as OrderId;

cancelOrder(userId, orderId); //  OK!

// cancelOrder(orderId, userId); 
//  Compile Error! Type '"OrderId"' is not assignable to type '"UserId"'.
```

---

## 3. Safe Construction & Smart Constructors

Instead of forcing developers to use unsafe `as UserId` assertions everywhere, create **Smart Constructor Validators**:

```typescript
export function makeUserId(raw: string): UserId {
  if (!raw.startsWith("usr_")) {
    throw new Error(`Invalid UserId format: ${raw}`);
  }
  return raw as UserId;
}

export function makeUsdAmount(num: number): UsdAmount {
  if (num < 0 || !Number.isFinite(num)) {
    throw new Error(`Invalid USD amount: ${num}`);
  }
  return num as UsdAmount;
}
```

---

## 4. Flavoring vs. Branding

- **Branded Types**: Strictly incompatible with raw primitives. (Must be explicitly created or asserted).
- **Flavored Types**: Allows assigning raw primitives to the flavored type, but prevents assigning incompatible flavors to each other.

```typescript
declare const FlavorSymbol: unique symbol;

export type Flavor<T, TFlavor extends string> = T & {
  readonly [FlavorSymbol]?: TFlavor; // Note the optional '?'!
};

type Inches = Flavor<number, "Inches">;
type Meters = Flavor<number, "Meters">;

let len: Inches = 50; // OK: Raw number assignable to Inches because brand is optional!
let meters: Meters = 100;

// len = meters; // Error: Type '"Meters"' is not assignable to type '"Inches"'.
```

---

## 5. Sanitized String Security Pattern (XSS Prevention)

```typescript
export type SanitizedHtml = Brand<string, "SanitizedHtml">;

function sanitizeInput(dirtyHtml: string): SanitizedHtml {
  // Strip script tags, escape entities, etc.
  const cleaned = dirtyHtml.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
  return cleaned as SanitizedHtml;
}

function renderToDom(html: SanitizedHtml) {
  // Only vetted, sanitized HTML can be passed here!
  document.body.innerHTML = html;
}

const userComment = "<script>stealCookies()</script><b>Hello!</b>";
// renderToDom(userComment); //  Compile error: raw string cannot be rendered!

const safe = sanitizeInput(userComment);
renderToDom(safe); //  Safe and verified!
```

