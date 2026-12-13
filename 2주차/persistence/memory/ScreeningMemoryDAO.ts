import { Screening } from "../../domain/Screening";
import { ScreeningDAO } from "../ScreeningDAO";
import { InMemoryDAO } from "./InMemoryDAO";

export class ScreeningMemoryDAO
  extends InMemoryDAO<Screening>
  implements ScreeningDAO
{
  selectScreening(id: number): Screening | null {
    return this.findOne((screening) => screening.getId() === id);
  }
}
