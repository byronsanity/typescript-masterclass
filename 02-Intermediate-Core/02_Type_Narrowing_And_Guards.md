# Module 2.2: Type Narrowing & Type Guards

---

## 1. What is Type Narrowing?

**Type Narrowing** is the process by which TypeScript's **Control Flow Analysis (CFA)** refines a broad type (like `string | number | null`) into a more specific type as execution flows through conditional branches.

---

## 2. Built-in Type Guards

### 1. `typeof` Guard
Handles primitive types: `"string" | "number" | "bigint" | "boolean" | "symbol" | "undefined" | "object" | "function"`.
*(Note: `typeof null === "object"` in JavaScript, so `typeof x === "object"` does not exclude null!)*

```typescript
function printValue(val: string | number | null) {
  if (typeof val === "string") {
    console.log("String length:", val.length);
  } else if (typeof val === "number") {
    console.log("Number fixed:", val.toFixed(2));
  } else {
    console.log("Null value encountered");
  }
}
```

### 2. `instanceof` Guard
Checks whether an object is an instance of a specific class constructor:

```typescript
function handleError(error: unknown) {
  if (error instanceof TypeError) {
    console.error("Type mistake:", error.message);
  } else if (error instanceof Error) {
    console.error("General error:", error.message);
  } else {
    console.error("Unknown throw:", error);
  }
}
```

### 3. Truthiness & Equality Narrowing
```typescript
function processName(name: string | null | undefined) {
  // Truthiness guard: filters out null, undefined, and empty string ""
  if (name) {
    console.log(name.toUpperCase());
  }

  // Equality guard:
  if (name === null) {
    // name is strictly 'null' here
  }
}
```

### 4. The `in` Operator Guard
Checks if a property exists on an object:

```typescript
type Admin = { name: string; privileges: string[] };
type Customer = { name: string; cartId: string };

function renderDashboard(user: Admin | Customer) {
  if ("privileges" in user) {
    // TypeScript knows user is Admin!
    console.log("Privileges:", user.privileges.join(", "));
  } else {
    // TypeScript knows user is Customer!
    console.log("Cart ID:", user.cartId);
  }
}
```

---

## 3. Discriminated Unions (Tagged Unions)

A **Discriminated Union** is a design pattern where each type in a union shares a common literal property (the "discriminant" or "tag").

```typescript
interface Circle {
  kind: "circle";
  radius: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

interface Triangle {
  kind: "triangle";
  base: number;
  height: number;
}

type Shape = Circle | Rectangle | Triangle;

function calculateArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return 0.5 * shape.base * shape.height;
    default: {
      const _exhaustiveCheck: never = shape;
      throw new Error(`Unhandled shape: ${_exhaustiveCheck}`);
    }
  }
}
```

---

## 4. User-Defined Type Guards (`param is Type`)

When type checking logic is complex, you can extract it into a custom type guard function returning a **type predicate**:

```typescript
interface Vehicle {
  vin: string;
}

interface ElectricCar extends Vehicle {
  batteryCapacityKWh: number;
  charge(): void;
}

// Type Predicate: vehicle is ElectricCar
function isElectricCar(vehicle: Vehicle): vehicle is ElectricCar {
  return "batteryCapacityKWh" in vehicle && typeof (vehicle as any).charge === "function";
}

function serviceVehicle(v: Vehicle) {
  if (isElectricCar(v)) {
    // v is narrowed to ElectricCar!
    v.charge();
    console.log(`Capacity: ${v.batteryCapacityKWh} kWh`);
  } else {
    // v remains Vehicle
    console.log(`Standard vehicle: ${v.vin}`);
  }
}
```

---

## 5. Assertion Functions (`asserts condition`)

Introduced in TypeScript 3.7, assertion functions tell the compiler that if the function returns without throwing an error, the condition or type predicate holds true for the remainder of the containing scope:

```typescript
function assertIsDefined<T>(val: T, msg?: string): asserts val is NonNullable<T> {
  if (val === null || val === undefined) {
    throw new Error(msg ?? `Expected value to be defined, got ${val}`);
  }
}

function processOrder(orderId: string | null) {
  assertIsDefined(orderId, "orderId cannot be null");
  
  // orderId is automatically narrowed from 'string | null' to 'string'!
  console.log("Processing:", orderId.toUpperCase());
}
```

