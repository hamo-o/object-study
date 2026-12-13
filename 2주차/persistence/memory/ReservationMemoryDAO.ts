import { Reservation } from "../../domain/Reservation";
import { ReservationDAO } from "../ReservationDAO";
import { InMemoryDAO } from "./InMemoryDAO";

export class ReservationMemoryDAO
  extends InMemoryDAO<Reservation>
  implements ReservationDAO
{
  insert(reservation: Reservation): void {
    super.insert(reservation);
  }
}
