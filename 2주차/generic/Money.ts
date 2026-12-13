export class Money {
  static readonly ZERO: Money = Money.wons(0);

  private readonly amount: number;

  static wons(amount: number): Money {
    return new Money(amount);
  }

  static sum<T>(bags: T[], monetary: (bag: T) => Money): Money {
    return bags
      .map((bag) => monetary(bag))
      .reduce((acc, cur) => acc.plus(cur), Money.ZERO);
  }

  constructor(amount: number) {
    this.amount = amount;
  }

  plus(amount: Money): Money {
    return new Money(this.amount + amount.amount);
  }

  minus(amount: Money): Money {
    return new Money(this.amount - amount.amount);
  }

  times(percent: number): Money {
    return new Money(this.amount * percent);
  }

  divide(divisor: number): Money {
    return new Money(this.amount / divisor);
  }

  isLessThan(other: Money): boolean {
    return this.amount < other.amount;
  }

  isGreaterThanOrEqual(other: Money): boolean {
    return this.amount >= other.amount;
  }

  getAmount(): number {
    return this.amount;
  }

  longValue(): number {
    return Math.trunc(this.amount);
  }

  doubleValue(): number {
    return this.amount;
  }

  toString(): string {
    return this.amount.toString() + "원";
  }

  equals(other: unknown): boolean {
    if (this === other) {
      return true;
    }

    if (other === null || !(other instanceof Money)) {
      return false;
    }

    return this.amount === other.amount;
  }
}
