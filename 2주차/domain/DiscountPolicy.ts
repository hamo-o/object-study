import { Money } from "../generic/Money";
import { DiscountCondition } from "./DiscountCondition";
import { Screening } from "./Screening";

export abstract class DiscountPolicy {
  private id: number | null;
  private movieId: number;
  private conditions: DiscountCondition[];

  constructor(
    id: number | null,
    movieId: number,
    conditions: DiscountCondition[] = [],
  ) {
    this.id = id;
    this.movieId = movieId;
    this.conditions = conditions;
  }

  findDiscountCondition(screening: Screening): boolean {
    for (const condition of this.conditions) {
      if (condition.isSatisfiedBy(screening)) {
        return true;
      }
    }

    return false;
  }

  abstract calculateDiscount(fee: Money): Money;

  getId(): number {
    return this.id as number;
  }

  getMovieId(): number {
    return this.movieId;
  }

  setDiscountConditions(conditions: DiscountCondition[]): void {
    this.conditions = conditions;
  }
}
export class AmountDiscountPolicy extends DiscountPolicy {
  private amount: Money | null;

  constructor(
    id: number | null,
    movieId: number,
    amount: Money | null,
    conditions: DiscountCondition[] = [],
  ) {
    super(id, movieId, conditions);
    this.amount = amount;
  }

  calculateDiscount(): Money {
    if (!this.amount) return Money.ZERO;
    return this.amount;
  }
}

export class PercentDiscountPolicy extends DiscountPolicy {
  private percent: number | null;

  constructor(
    id: number | null,
    movieId: number,
    percent: number | null,
    conditions: DiscountCondition[] = [],
  ) {
    super(id, movieId, conditions);
    this.percent = percent;
  }

  calculateDiscount(fee: Money): Money {
    if (!this.percent) return Money.ZERO;
    return fee.times(this.percent);
  }
}
