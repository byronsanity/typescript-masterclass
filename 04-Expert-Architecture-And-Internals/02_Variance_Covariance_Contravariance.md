# Module 4.2: Subtyping & Variance (Covariance, Contravariance, Invariance, Bivariance)

---

## 1. Subtyping Basics: The Substitution Principle

A type `S` is a **subtype** of `T` (written $S <: T$) if an instance of `S` can safely be used anywhere an instance of `T` is expected (Liskov Substitution Principle).

```typescript
class Animal { name!: string }
class Dog extends Animal { bark() {} }

// Dog is a subtype of Animal (Dog <: Animal)
const a: Animal = new Dog(); // OK
```

---

## 2. The Four Kinds of Variance

Variance describes how the subtyping relationship between complex types (like `Array<T>` or `(arg: T) => void`) relates to the subtyping relationship of their component types.

| Variance | Rule | Where it appears in TypeScript |
| :--- | :--- | :--- |
| **Covariant** | $A <: B \implies F(A) <: F(B)$ | **Return types**, read-only collections |
| **Contravariant** | $A <: B \implies F(B) <: F(A)$ | **Function parameter types** (under `strictFunctionTypes`) |
| **Invariant** | $F(A) <: F(B)$ only if $A = B$ | Mutable read/write properties in certain contexts |
| **Bivariant** | $F(A) <: F(B)$ if $A <: B$ or $B <: A$ | Method shorthand syntax (for legacy JS compatibility) |

---

## 3. Why Function Return Types are Covariant

If a function returns a `Dog`, it is safely returning an `Animal`:

```typescript
type ProduceAnimal = () => Animal;
type ProduceDog    = () => Dog;

let getAnimal: ProduceAnimal;
let getDog: ProduceDog = () => new Dog();

getAnimal = getDog; // OK! (Covariant: Dog <: Animal => ProduceDog <: ProduceAnimal)
```

---

## 4. Why Function Parameters are Contravariant (The Inverted Direction)

Consider who is calling the function:
If a callback expects to receive an `Animal` and do something to it (like `animal.name`), you can safely give it a function that knows how to handle **any generic Animal**.
You **CANNOT** safely give it a function that expects a specific `Dog` (because the caller might pass a `Cat` or a base `Animal`, which lacks `.bark()`)!

```typescript
type AcceptAnimal = (a: Animal) => void;
type AcceptDog    = (d: Dog) => void;

let handleDog: AcceptDog;
let handleAnimal: AcceptAnimal = (a: Animal) => console.log(a.name);

// Can handleDog use handleAnimal?
handleDog = handleAnimal; //  OK! Contravariant! Dog <: Animal => AcceptAnimal <: AcceptDog

let handleDogSpecific: AcceptDog = (d: Dog) => d.bark();
// let illegal: AcceptAnimal = handleDogSpecific; 
//  Error under strictFunctionTypes:
// Type 'AcceptDog' is not assignable to type 'AcceptAnimal'.
// If caller calls illegal(new Cat()), Cat does not have bark()!
```

---

## 5. The Method Shorthand Trap (Bivariance Hole)

In TypeScript, methods declared with shorthand syntax are checked **bivariantly** (even with `strictFunctionTypes: true`) to preserve compatibility with `Array.prototype.push`:

```typescript
// Bivariant method shorthand (UNSAFE):
interface UnsafeListener<T> {
  on(event: T): void; // Method syntax -> Bivariant!
}

// Strict Contravariant function property (SAFE):
interface SafeListener<T> {
  on: (event: T) => void; // Property syntax -> Contravariant!
}

let unsafeDogListener!: UnsafeListener<Dog>;
let unsafeAnimalListener!: UnsafeListener<Animal>;
unsafeAnimalListener = unsafeDogListener; //  Silently compiles despite potential runtime crash!

let safeDogListener!: SafeListener<Dog>;
let safeAnimalListener!: SafeListener<Animal>;
// safeAnimalListener = safeDogListener; 
//  Caught! Error: Type 'Dog' is not assignable to type 'Animal'.
```

> [!IMPORTANT]
> **Best Practice**: Always define callback parameters on interfaces as **function properties** (`(arg: T) => void`), not method shorthands, to enforce contravariance and prevent runtime type corruption.

---

## 6. Explicit Variance Annotations (`in` and `out` in TS 4.7+)

In TypeScript 4.7+, you can annotate type parameters with `in` (contravariant) and `out` (covariant) to optimize compiler type-checking speed and explicitly document your intent:

```typescript
// Producer (only returns T) -> Covariant 'out'
interface Producer<out T> {
  produce(): T;
}

// Consumer (only accepts T) -> Contravariant 'in'
interface Consumer<in T> {
  consume(arg: T): void;
}

// Invariant (both accepts and returns T) -> 'in out'
interface Store<in out T> {
  get(): T;
  set(val: T): void;
}
```

