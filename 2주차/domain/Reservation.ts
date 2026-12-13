import { Money } from "../generic/Money";

export class Reservation {
  private id: number | null;
  private customerId: number;
  private screeningId: number;
  private audienceCount: number;
  private fee: Money;

  constructor(
    id: number | null,
    customerId: number,
    screeningId: number,
    audienceCount: number,
    fee: Money,
  ) {
    this.id = id;
    this.customerId = customerId;
    this.screeningId = screeningId;
    this.audienceCount = audienceCount;
    this.fee = fee;
  }

  getId(): number {
    return this.id as number;
  }

  setId(id: number): void {
    this.id = id;
  }

  getCustomerId(): number {
    return this.customerId;
  }

  setCustomerId(customerId: number): void {
    this.customerId = customerId;
  }

  getScreeningId(): number {
    return this.screeningId;
  }

  setScreeningId(screeningId: number): void {
    this.screeningId = screeningId;
  }

  getAudienceCount(): number {
    return this.audienceCount;
  }

  setAudienceCount(audienceCount: number): void {
    this.audienceCount = audienceCount;
  }

  getFee(): Money {
    return this.fee;
  }

  setFee(fee: Money): void {
    this.fee = fee;
  }
}
