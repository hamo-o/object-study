import { DayOfWeek } from "../generic/DayOfWeek";
import { LocalTime, TimeInterval } from "../generic/TimeInterval";
import { Screening } from "./Screening";

export abstract class DiscountCondition {
  private id: number | null;
  private policyId: number;

  constructor(id: number | null, policyId: number) {
    this.id = id;
    this.policyId = policyId;
  }

  abstract isSatisfiedBy(screening: Screening): boolean;

  getPolicyId(): number {
    return this.policyId;
  }
}

export class PeriodDiscountCondition extends DiscountCondition {
  private dayOfWeek: DayOfWeek | null;
  private interval: TimeInterval | null;

  constructor(
    id: number | null,
    policyId: number,
    dayOfWeek: DayOfWeek,
    startTime: LocalTime,
    endTime: LocalTime,
  ) {
    super(id, policyId);
    this.dayOfWeek = dayOfWeek;
    this.interval = this.#calcInterval(startTime, endTime);
  }

  isSatisfiedBy(screening: Screening): boolean {
    if (this.#isPlayedIn(screening)) {
      return true;
    }

    return false;
  }

  #isPlayedIn(screening: Screening): boolean {
    if (this.dayOfWeek === null || this.interval === null) {
      return false;
    }

    return screening.isPlayedIn(
      this.dayOfWeek,
      this.interval.getStartTime(),
      this.interval.getEndTime(),
    );
  }

  #calcInterval(
    startTime: LocalTime | null,
    endTime: LocalTime | null,
  ): TimeInterval | null {
    if (startTime === null || endTime === null) return null;
    const interval = new TimeInterval(startTime, endTime);

    return interval;
  }
}

export class SequenceDiscountCondition extends DiscountCondition {
  protected sequence: number | null;

  constructor(id: number | null, policyId: number, sequence: number | null) {
    super(id, policyId);
    this.sequence = sequence;
  }

  isSatisfiedBy(screening: Screening): boolean {
    if (this.sequence === screening.getSequence()) {
      return true;
    }

    return false;
  }
}

export class CombinedDiscountCondition extends DiscountCondition {
  private periodDiscountCondition: PeriodDiscountCondition;
  private sequenceDiscountCondition: SequenceDiscountCondition;

  constructor(
    id: number | null,
    policyId: number,
    dayOfWeek: DayOfWeek,
    startTime: LocalTime,
    endTime: LocalTime,
    sequence: number,
  ) {
    super(id, policyId);
    this.periodDiscountCondition = new PeriodDiscountCondition(
      id,
      policyId,
      dayOfWeek,
      startTime,
      endTime,
    );
    this.sequenceDiscountCondition = new SequenceDiscountCondition(
      id,
      policyId,
      sequence,
    );
  }

  isSatisfiedBy(screening: Screening): boolean {
    if (
      this.periodDiscountCondition.isSatisfiedBy(screening) &&
      this.sequenceDiscountCondition.isSatisfiedBy(screening)
    ) {
      return true;
    }

    return false;
  }
}
