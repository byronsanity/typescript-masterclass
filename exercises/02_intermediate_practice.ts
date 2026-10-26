import { Expect, Equal } from "./test-helpers.js";

// 1. Generic Key Lookup
export function getField<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const sampleUser = { id: "usr_1", age: 30, isActive: true };
const userAge = getField(sampleUser, "age");
export type TestGetField = Expect<Equal<typeof userAge, number>>;

// 2. Custom Type Guard
export interface Fish {
  swim: () => void;
}
export interface Bird {
  fly: () => void;
}

export function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet && typeof (pet as Fish).swim === "function";
}

// 3. Re-implementing Standard Utility Types
export type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

export type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

export type MyExclude<T, U> = T extends U ? never : T;

export type MyOmit<T, K extends keyof any> = MyPick<T, MyExclude<keyof T, K>>;

interface Person {
  id: string;
  name: string;
  age: number;
}

export type TestMyPartial = Expect<Equal<MyPartial<Person>, { id?: string; name?: string; age?: number }>>;
export type TestMyPick = Expect<Equal<MyPick<Person, "id" | "name">, { id: string; name: string }>>;
export type TestMyOmit = Expect<Equal<MyOmit<Person, "age">, { id: string; name: string }>>;

