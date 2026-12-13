import { Money } from "../generic/Money";
import { DiscountCondition } from "./DiscountCondition";
import { Movie } from "./Movie";
import { Screening } from "./Screening";

export enum PolicyType {
  PERCENT_POLICY = "PERCENT_POLICY",
  AMOUNT_POLICY = "AMOUNT_POLICY",
}

export class DiscountPolicy {
  private id: number | null;
  private movieId: number;
  private policyType: PolicyType;
  private amount: Money | null;
  private percent: number | null;
  private conditions: DiscountCondition[];

  constructor(
    id: number | null,
    movieId: number,
    policyType: PolicyType,
    amount: Money | null,
    percent: number | null,
    conditions: DiscountCondition[] = [],
  ) {
    this.id = id;
    this.movieId = movieId;
    this.policyType = policyType;
    this.amount = amount;
    this.percent = percent;
    this.conditions = conditions;
  }

  static of(
    movieId: number,
    policyType: PolicyType,
    amount: Money | null,
    percent: number | null,
    conditions: DiscountCondition[] = [],
  ): DiscountPolicy {
    return new DiscountPolicy(
      null,
      movieId,
      policyType,
      amount,
      percent,
      conditions,
    );
  }

  findDiscountCondition(screening: Screening): boolean {
    for (const condition of this.conditions) {
      if (condition.isSatisfiedBy(screening)) {
        return true;
      }
    }

    return false;
  }

  calculateDiscount(movie: Movie): Money {
    if (this.isAmountPolicy()) {
      return this.amount as Money;
    } else if (this.isPercentPolicy()) {
      return movie.getFee().times(this.percent as number);
    }

    return Money.ZERO;
  }

  getId(): number {
    return this.id as number;
  }

  getMovieId(): number {
    return this.movieId;
  }

  setDiscountConditions(conditions: DiscountCondition[]): void {
    this.conditions = conditions;
  }

  private isAmountPolicy(): boolean {
    return PolicyType.AMOUNT_POLICY === this.policyType;
  }

  private isPercentPolicy(): boolean {
    return PolicyType.PERCENT_POLICY === this.policyType;
  }
}
