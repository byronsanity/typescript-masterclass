# Module 4.3: Declaration Files (`.d.ts`) & Module Augmentation

---

## 1. What are `.d.ts` Files?

A **Declaration File** (`.d.ts`) contains **only type metadata** and no executable JavaScript code. They are used to:
1. Provide static types for vanilla JavaScript libraries (e.g. DefinitelyTyped `@types/*`).
2. Export your library's type definitions when published to npm (via `"declaration": true` in `tsconfig.json`).

---

## 2. The `declare` Keyword & Ambient Declarations

The `declare` keyword tells the compiler: *"Trust me, this variable, function, or class exists in the global runtime environment (e.g. loaded via a CDN `<script>` tag)."*

```typescript
// types/globals.d.ts

// 1. Ambient Global Variable
declare const __API_BASE_URL__: string;
declare const analytics: {
  track(event: string, properties?: Record<string, unknown>): void;
};

// 2. Ambient Global Function
declare function initializeSDK(apiKey: string): Promise<boolean>;

// Usage in any application file:
analytics.track("page_view"); // 100% type-checked!
```

---

## 3. Shimming Untyped Third-Party Modules

If you install an npm package that does not provide types and has no `@types/` package:

```typescript
// types/legacy-math.d.ts
declare module "legacy-math" {
  export function fastSum(numbers: number[]): number;
  export function matrixMultiply(a: number[][], b: number[][]): number[][];
}
```

Now you can import and use it with full autocomplete:
```typescript
import { fastSum } from "legacy-math";
const total = fastSum([1, 2, 3]); // number
```

---

## 4. Module Augmentation (Extending 3rd-Party Libraries)

Often you need to add custom properties to an existing library's types (for example, adding `user` or `tenantId` to an Express `Request` or Fastify `FastifyRequest`).

```typescript
// types/express-augmentation.d.ts
import "express"; // MUST have at least one top-level import/export to make this an ES module!

declare module "express" {
  export interface Request {
    currentUser?: {
      id: string;
      email: string;
      roles: string[];
    };
    correlationId: string;
  }
}
```

Now inside your Express route handlers:
```typescript
import { Request, Response } from "express";

function authMiddleware(req: Request, res: Response) {
  // req.currentUser and req.correlationId are recognized with full type safety!
  if (req.currentUser?.roles.includes("admin")) {
    console.log(`Admin correlation: ${req.correlationId}`);
  }
}
```

---

## 5. Global Augmentation (`declare global`)

When working inside a module file (which has `import` or `export`), to add properties to the global scope (like `window`, `process.env`, or `Array.prototype`), wrap declarations in `declare global`:

```typescript
// src/typings/env.d.ts
export {}; // Ensure this is treated as a module

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production" | "test";
      PORT: string;
      DATABASE_URL: string;
      JWT_SECRET: string;
    }
  }

  interface Window {
    __REDUX_DEVTOOLS_EXTENSION__?: any;
  }
}
```

---

## 6. Wildcard Module Declarations (Static Assets)

By default, TypeScript throws an error if you import non-code assets (CSS, images, SVGs). You fix this with wildcard ambient module declarations:

```typescript
// types/assets.d.ts
declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export default classes;
}
```

