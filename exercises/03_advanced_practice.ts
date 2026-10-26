import { Expect, Equal } from "./test-helpers.js";

// 1. IsNever Non-Distributive Check
export type IsNever<T> = [T] extends [never] ? true : false;

export type TestNever1 = Expect<Equal<IsNever<never>, true>>;
export type TestNever2 = Expect<Equal<IsNever<string>, false>>;

// 2. Head and Tail of Tuple
export type Head<T extends any[]> = T extends [infer H, ...any[]] ? H : never;
export type Tail<T extends any[]> = T extends [any, ...infer Rest] ? Rest : [];

export type TestHead = Expect<Equal<Head<[string, number, boolean]>, string>>;
export type TestTail = Expect<Equal<Tail<[string, number, boolean]>, [number, boolean]>>;

// 3. String Snake to Camel Case
export type SnakeToCamel<S extends string> =
  S extends `${infer P1}_${infer P2}`
    ? `${P1}${Capitalize<SnakeToCamel<P2>>}`
    : S;

export type TestSnake = Expect<Equal<SnakeToCamel<"user_first_name">, "userFirstName">>;

// 4. Dot-Notation Object Path Resolver
export type DeepGet<T, Path extends string> =
  Path extends `${infer Key}.${infer Rest}`
    ? Key extends keyof T
      ? DeepGet<T[Key], Rest>
      : never
    : Path extends keyof T
    ? T[Path]
    : never;

interface DatabaseSchema {
  server: {
    host: string;
    port: number;
    ssl: {
      enabled: boolean;
    };
  };
}

export type TestDeepGet1 = Expect<Equal<DeepGet<DatabaseSchema, "server.host">, string>>;
export type TestDeepGet2 = Expect<Equal<DeepGet<DatabaseSchema, "server.ssl.enabled">, boolean>>;
export type TestDeepGet3 = Expect<Equal<DeepGet<DatabaseSchema, "server.invalid">, never>>;

