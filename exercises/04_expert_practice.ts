import { Expect, Equal } from "./test-helpers.js";

// 1. Branded Nominal Types
declare const BrandSym: unique symbol;
export type Brand<T, B extends string> = T & { readonly [BrandSym]: B };

export type OrderId = Brand<string, "OrderId">;
export type CustomerId = Brand<string, "CustomerId">;

export function fulfillOrder(orderId: OrderId, customerId: CustomerId): string {
  return `Fulfilling ${orderId} for customer ${customerId}`;
}

const ord = "ord_101" as OrderId;
const cust = "cust_505" as CustomerId;
const result = fulfillOrder(ord, cust);

export type TestBranded = Expect<Equal<typeof result, string>>;

// 2. satisfies validation with 'as const' preserving literal types
const config = {
  endpoint: "https://api.v1.domain.com",
  retries: 3,
  tags: ["prod", "us-east"]
} as const satisfies Record<string, unknown>;

// Verifying satisfies retained exact string literal & number literal:
export type TestSatisfiesEndpoint = Expect<Equal<typeof config.endpoint, "https://api.v1.domain.com">>;
export type TestSatisfiesRetries = Expect<Equal<typeof config.retries, 3>>;

// 3. Compile-Time Type-Level Addition using Tuples
type BuildTuple<L extends number, T extends any[] = []> =
  T["length"] extends L ? T : BuildTuple<L, [...T, unknown]>;

export type Add<A extends number, B extends number> =
  [...BuildTuple<A>, ...BuildTuple<B>]["length"];

export type TestAdd1 = Expect<Equal<Add<3, 4>, 7>>;
export type TestAdd2 = Expect<Equal<Add<10, 20>, 30>>;

