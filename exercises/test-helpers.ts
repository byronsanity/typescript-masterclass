/**
 * Standard Type Testing Utilities for TypeScript Mastery
 */

// Evaluates whether X and Y are identical types
export type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false;

// Evaluates whether X is NOT equal to Y
export type NotEqual<X, Y> = Equal<X, Y> extends true ? false : true;

// Forces a compile error if condition T is false
export type Expect<T extends true> = T;

// Forces a compile error if condition T is true
export type ExpectFalse<T extends false> = T;

