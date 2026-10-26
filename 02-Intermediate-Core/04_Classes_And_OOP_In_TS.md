# Module 2.4: Classes & OOP in TypeScript

---

## 1. Class Members and Parameter Properties

TypeScript allows you to declare and initialize constructor parameters directly into class properties using access modifiers (called **Parameter Properties**):

```typescript
// Traditional verbose way:
class VerboseAccount {
  public id: string;
  private balance: number;
  constructor(id: string, balance: number) {
    this.id = id;
    this.balance = balance;
  }
}

// Idiomatic TypeScript concise way (Parameter Properties):
class BankAccount {
  constructor(
    public readonly id: string,
    private balance: number,
    protected tier: "standard" | "vip" = "standard"
  ) {}

  public deposit(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.balance += amount;
  }

  public getBalance(): number {
    return this.balance;
  }
}
```

---

## 2. Access Modifiers Breakdown

| Modifier | Accessible from Self | Accessible from Subclasses | Accessible from Instances | At Runtime |
| :--- | :--- | :--- | :--- | :--- |
| `public` (default) |  Yes |  Yes |  Yes | Public |
| `protected` |  Yes |  Yes |  No | Public in JS! |
| `private` |  Yes |  No |  No | Public in JS! |
| `#private` (ES2022) |  Yes |  No |  No | Truly private |

### `private` vs `#private` (Hard Privacy)
TypeScript's `private` keyword is **erased at compile time**. It is checked by `tsc`, but at runtime in plain JS, anyone can access `(account as any).balance`.
If you require true runtime privacy, use ECMAScript `#` private fields:

```typescript
class SecureVault {
  #secretPasscode: string;

  constructor(code: string) {
    this.#secretPasscode = code;
  }

  verify(code: string): boolean {
    return this.#secretPasscode === code;
  }
}
// Object.keys(new SecureVault("1234")) -> []
```

---

## 3. Abstract Classes

An `abstract` class cannot be instantiated directly; it serves as a base blueprint for subclasses:

```typescript
abstract class PaymentProcessor {
  constructor(protected apiKey: string) {}

  // Concrete method shared by all subclasses
  protected logTransaction(id: string, amount: number): void {
    console.log(`[AUDIT] Processed ${id} for $${amount}`);
  }

  // Abstract method MUST be implemented by child classes
  abstract processPayment(amount: number): Promise<boolean>;
}

class StripeProcessor extends PaymentProcessor {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`Charging $${amount} via Stripe...`);
    this.logTransaction("tx_stripe_99", amount);
    return true;
  }
}
```

---

## 4. Method Overriding and `override` Keyword

When subclassing, you can enable `"noImplicitOverride": true` in `tsconfig.json`. This forces you to explicitly write `override` when replacing a base class method:

```typescript
class BaseService {
  handle() {
    console.log("Base handler");
  }
}

class UserService extends BaseService {
  // If BaseService renames 'handle' to 'execute', TS catches the broken override!
  override handle() {
    console.log("User handler");
  }
}
```

---

## 5. Implementing Interfaces

A class can implement one or more interfaces:

```typescript
interface Serializable {
  serialize(): string;
}

interface Loggable {
  log(): void;
}

class DataRecord implements Serializable, Loggable {
  constructor(public id: number, public payload: Record<string, unknown>) {}

  serialize(): string {
    return JSON.stringify(this.payload);
  }

  log(): void {
    console.log(`Record #${this.id}: ${this.serialize()}`);
  }
}
```

