// "HH:mm" 또는 "HH:mm:ss" 형식의 시각 문자열
export type LocalTime = string;

export class TimeInterval {
  private startTime: LocalTime;
  private endTime: LocalTime;

  static of(startTime: LocalTime, endTime: LocalTime): TimeInterval {
    return new TimeInterval(startTime, endTime);
  }

  private constructor(startTime: LocalTime, endTime: LocalTime) {
    this.startTime = startTime;
    this.endTime = endTime;
  }

  getStartTime(): LocalTime {
    return this.startTime;
  }

  setStartTime(startTime: LocalTime): void {
    this.startTime = startTime;
  }

  getEndTime(): LocalTime {
    return this.endTime;
  }

  setEndTime(endTime: LocalTime): void {
    this.endTime = endTime;
  }
}
