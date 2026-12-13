import { Screening } from "../domain/Screening";

export interface ScreeningDAO {
  selectScreening(screeningId: number): Screening | null;

  insert(screening: Screening): void;
}
