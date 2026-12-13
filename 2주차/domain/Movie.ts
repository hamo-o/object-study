import { Money } from "../generic/Money";

export class Movie {
  private id: number | null;
  private title: string;
  private runningTime: number;
  private fee: Money;

  constructor(
    id: number | null,
    title: string,
    runningTime: number,
    fee: Money,
  ) {
    this.id = id;
    this.title = title;
    this.runningTime = runningTime;
    this.fee = fee;
  }

  getId(): number {
    return this.id as number;
  }

  setId(id: number): void {
    this.id = id;
  }

  getTitle(): string {
    return this.title;
  }

  setTitle(title: string): void {
    this.title = title;
  }

  getRunningTime(): number {
    return this.runningTime;
  }

  setRunningTime(runningTime: number): void {
    this.runningTime = runningTime;
  }

  getFee(): Money {
    return this.fee;
  }

  setFee(fee: Money): void {
    this.fee = fee;
  }
}
