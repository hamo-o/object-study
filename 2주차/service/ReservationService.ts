import { Money } from "../generic/Money";
import { Movie } from "../domain/Movie";
import { Reservation } from "../domain/Reservation";
import { DiscountConditionDAO } from "../persistence/DiscountConditionDAO";
import { DiscountPolicyDAO } from "../persistence/DiscountPolicyDAO";
import { MovieDAO } from "../persistence/MovieDAO";
import { ReservationDAO } from "../persistence/ReservationDAO";
import { ScreeningDAO } from "../persistence/ScreeningDAO";

interface ReservationServiceDeps {
  screeningDAO: ScreeningDAO;
  movieDAO: MovieDAO;
  discountConditionDAO: DiscountConditionDAO;
  discountPolicyDAO: DiscountPolicyDAO;
  reservationDAO: ReservationDAO;
}

export class ReservationService {
  private screeningDAO: ScreeningDAO;
  private movieDAO: MovieDAO;
  private discountConditionDAO: DiscountConditionDAO;
  private discountPolicyDAO: DiscountPolicyDAO;
  private reservationDAO: ReservationDAO;

  constructor({
    screeningDAO,
    movieDAO,
    discountConditionDAO,
    discountPolicyDAO,
    reservationDAO,
  }: ReservationServiceDeps) {
    this.screeningDAO = screeningDAO;
    this.movieDAO = movieDAO;
    this.discountConditionDAO = discountConditionDAO;
    this.discountPolicyDAO = discountPolicyDAO;
    this.reservationDAO = reservationDAO;
  }

  reserveScreening(
    customerId: number,
    screeningId: number,
    audienceCount: number,
  ): Reservation {
    const screening = this.screeningDAO.selectScreening(screeningId)!;
    const movie = this.movieDAO.selectMovie(screening.getMovieId())!;
    const policy = this.discountPolicyDAO.selectDiscountPolicy(movie.getId())!;
    const found = policy.findDiscountCondition(screening);

    let fee: Money;
    if (found) {
      fee = movie.getFee().minus(policy.calculateDiscount(movie.getFee()));
    } else {
      fee = movie.getFee();
    }

    const reservation = this.makeReservation(
      customerId,
      screeningId,
      audienceCount,
      fee,
    );
    this.reservationDAO.insert(reservation);

    return reservation;
  }

  private makeReservation(
    customerId: number,
    screeningId: number,
    audienceCount: number,
    fee: Money,
  ): Reservation {
    return new Reservation(
      null,
      customerId,
      screeningId,
      audienceCount,
      fee.times(audienceCount),
    );
  }
}
