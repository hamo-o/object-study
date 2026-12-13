import { DayOfWeek } from "../generic/DayOfWeek";
import { LocalTime, TimeInterval } from "../generic/TimeInterval";
import { Screening } from "./Screening";

export enum ConditionType {
  PERIOD_CONDITION = "PERIOD_CONDITION",
  SEQUENCE_CONDITION = "SEQUENCE_CONDITION",
  COMBINED_CONDITION = "COMBINED_CONDITION",
}

export class DiscountCondition {
  private id: number | null;
  private policyId: number;
  private conditionType: ConditionType;
  private dayOfWeek: DayOfWeek | null;
  private interval: TimeInterval | null;
  private sequence: number | null;

  constructor(
    id: number | null,
    policyId: number,
    conditionType: ConditionType,
    dayOfWeek: DayOfWeek | null,
    interval: TimeInterval | null,
    sequence: number | null,
  ) {
    this.id = id;
    this.policyId = policyId;
    this.conditionType = conditionType;
    this.dayOfWeek = dayOfWeek;
    this.interval = interval;
    this.sequence = sequence;
  }

  static of(
    policyId: number,
    conditionType: ConditionType,
    dayOfWeek: DayOfWeek | null,
    startTime: LocalTime | null,
    endTime: LocalTime | null,
    sequence: number | null,
  ): DiscountCondition {
    return new DiscountCondition(
      null,
      policyId,
      conditionType,
      dayOfWeek,
      startTime !== null && endTime !== null
        ? TimeInterval.of(startTime, endTime)
        : null,
      sequence,
    );
  }

  isSatisfiedBy(screening: Screening): boolean {
    if (this.isPeriodCondition()) {
      if (
        this.isPlayedIn(screening)
      ) {
        return true;
      }
    } else if (this.isSequenceCondition()) {
      if (this.sequence === screening.getSequence()) {
        return true;
      }
    } else if (this.isCombinedCondition()) {
      if (
        this.isPlayedIn(screening) &&
        this.sequence === screening.getSequence()
      ) {
        return true;
      }
    }

    return false;
  }

  getPolicyId(): number {
    return this.policyId;
  }

  private isPlayedIn(screening: Screening): boolean {
    if (this.dayOfWeek === null || this.interval === null) {
      return false;
    }

    return screening.isPlayedIn(
      this.dayOfWeek,
      this.interval.getStartTime(),
      this.interval.getEndTime(),
    );
  }

  private isPeriodCondition(): boolean {
    return ConditionType.PERIOD_CONDITION === this.conditionType;
  }

  private isSequenceCondition(): boolean {
    return ConditionType.SEQUENCE_CONDITION === this.conditionType;
  }

  private isCombinedCondition(): boolean {
    return ConditionType.COMBINED_CONDITION === this.conditionType;
  }
}
