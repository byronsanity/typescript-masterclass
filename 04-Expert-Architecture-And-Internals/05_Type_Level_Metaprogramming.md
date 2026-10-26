# Module 4.5: Type-Level Metaprogramming & The `satisfies` Operator

---

## 1. The `satisfies` Operator (TS 4.9+)

Before TS 4.9, you faced a dilemma when checking that an object matched a type:
1. **Type Annotation**: Guarantees conformance, but **widens** the type (losing specific literals).
2. **Type Assertion (`as`)**: Preserves literals, but turns off safety checks for missing fields or typos.

**The `satisfies` operator solves this completely**: It validates that an expression matches a type, **without mutating or widening the inferred type**!

```typescript
type Color = string | [r: number, g: number, b: number];
type Theme = Record<string, Color>;

// Old Dilemma:
const themeWidened: Theme = {
  primary: "#3b82f6",
  accent: [255, 107, 107]
};
// themeWidened.primary.toUpperCase(); // Error! 'primary' is widened to string | [number, number, number]

// Modern Solution with 'satisfies':
const themeSafe = {
  primary: "#3b82f6",
  accent: [255, 107, 107]
} satisfies Theme;

//  Type safety enforced: if you typo a property, TS throws an error.
//  Exact literal retained:
themeSafe.primary.toUpperCase(); //  OK! TS knows primary is strictly 'string'!
themeSafe.accent.map((c) => c * 2); //  OK! TS knows accent is strictly a 3-tuple of numbers!
```

---

## 2. Compile-Time Type-Level Arithmetic

Because TypeScript's type system is **Turing-complete**, we can perform arithmetic calculations entirely inside the type checker at compile time using tuple lengths as Peano numbers:

```typescript
// Helper: construct a tuple of length N
type BuildTuple<L extends number, T extends any[] = []> =
  T["length"] extends L
    ? T
    : BuildTuple<L, [...T, unknown]>;

// Addition: Add<2, 3> -> 5
type Add<A extends number, B extends number> =
  [...BuildTuple<A>, ...BuildTuple<B>]["length"];

type TwoPlusThree = Add<2, 3>; // 5
type TenPlusFive   = Add<10, 5>; // 15

// Subtraction: Subtract<5, 2> -> 3
type Subtract<A extends number, B extends number> =
  BuildTuple<A> extends [...BuildTuple<B>, ...infer Rest]
    ? Rest["length"]
    : never;

type FiveMinusTwo = Subtract<5, 2>; // 3
type TenMinusFour = Subtract<10, 4>; // 6
```

---

## 3. Compile-Time Query String Parser

Let's build a type that parses URL query parameters (`"foo=bar&page=2"`) into a strongly typed object:

```typescript
type ParseParam<Param extends string> =
  Param extends `${infer Key}=${infer Val}`
    ? { [K in Key]: Val }
    : { [K in Param]: true };

type MergeParams<A, B> = Omit<A, keyof B> & B;

type ParseQueryString<Q extends string> =
  Q extends `${infer First}&${infer Rest}`
    ? MergeParams<ParseParam<First>, ParseQueryString<Rest>>
    : ParseParam<Q>;

type Query = ParseQueryString<"search=typescript&limit=25&active=true">;
// Inferred Result:
// {
//   search: "typescript";
//   limit: "25";
//   active: "true";
// }
```

---

## 4. Compile-Time Hex Color Validator

Reject invalid CSS hex color strings at compile-time:

```typescript
type HexDigit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" |
                "a" | "b" | "c" | "d" | "e" | "f" | "A" | "B" | "C" | "D" | "E" | "F";

type IsHexColor<S extends string> =
  S extends `#${infer R1}${infer R2}${infer R3}`
    ? R1 extends HexDigit
      ? R2 extends HexDigit
        ? R3 extends HexDigit
          ? true
          : false
        : false
      : false
    : false;

function setHeaderColor<T extends string>(hex: IsHexColor<T> extends true ? T : never) {
  // ...
}

setHeaderColor("#fff"); // OK
setHeaderColor("#abc"); // OK
// setHeaderColor("#xyz"); // Error: Argument of type '"#xyz"' is not assignable to parameter of type 'never'!
```

