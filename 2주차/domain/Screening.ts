import { DayOfWeek } from "../generic/DayOfWeek";
import { LocalTime } from "../generic/TimeInterval";
import { DiscountPolicy } from "./DiscountPolicy";

export class Screening {
  private id: number | null;
  private movieId: number;
  private sequence: number;
  private screeningTime: Date;

  constructor(
    id: number | null,
    movieId: number,
    sequence: number,
    screeningTime: Date,
  ) {
    this.id = id;
    this.movieId = movieId;
    this.sequence = sequence;
    this.screeningTime = screeningTime;
  }

  getId(): number {
    return this.id as number;
  }

  setId(id: number): void {
    this.id = id;
  }

  getMovieId(): number {
    return this.movieId;
  }

  setMovieId(movieId: number): void {
    this.movieId = movieId;
  }

  getSequence(): number {
    return this.sequence;
  }

  setSequence(sequence: number): void {
    this.sequence = sequence;
  }

  getScreeningTime(): Date {
    return this.screeningTime;
  }

  setScreeningTime(screeningTime: Date): void {
    this.screeningTime = screeningTime;
  }

  isPlayedIn(
    dayOfWeek: DayOfWeek,
    startTime: LocalTime,
    endTime: LocalTime,
  ): boolean {
    const hh = String(this.screeningTime.getHours()).padStart(2, "0");
    const mm = String(this.screeningTime.getMinutes()).padStart(2, "0");
    const time = `${hh}:${mm}`;

    return (
      this.screeningTime.getDay() === dayOfWeek &&
      time >= startTime &&
      time <= endTime
    );
  }

  isDiscounting(policy: DiscountPolicy) {
    return policy.findDiscountCondition(this);
  }
}
