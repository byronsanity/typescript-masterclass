import { Expect, Equal } from "./test-helpers.js";

// 1. Primitive and Special Types Test
export function formatUserProfile(id: number, name: string, email?: string): string {
  if (email) {
    return `User #${id}: ${name} (${email.toLowerCase()})`;
  }
  return `User #${id}: ${name}`;
}

const res1 = formatUserProfile(1, "Alice");
const res2 = formatUserProfile(2, "Bob", "BOB@CORP.COM");

export type TestFormat1 = Expect<Equal<typeof res1, string>>;
export type TestFormat2 = Expect<Equal<typeof res2, string>>;

// 2. Modern Enum as const
export const LogLevel = {
  DEBUG: 10,
  INFO: 20,
  WARN: 30,
  ERROR: 40
} as const;

export type LogLevel = (typeof LogLevel)[keyof typeof LogLevel];

export type TestLogLevel = Expect<Equal<LogLevel, 10 | 20 | 30 | 40>>;

// 3. Exhaustive check with never
export type TrafficLight = "red" | "yellow" | "green";

export function getAction(light: TrafficLight): string {
  switch (light) {
    case "red":
      return "Stop";
    case "yellow":
      return "Slow down";
    case "green":
      return "Go";
    default: {
      const _exhaustiveCheck: never = light;
      return _exhaustiveCheck;
    }
  }
}

