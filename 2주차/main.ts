import {
  SequenceDiscountCondition,
  PeriodDiscountCondition,
} from "./domain/DiscountCondition";
import { AmountDiscountPolicy } from "./domain/DiscountPolicy";
import { Movie } from "./domain/Movie";
import { Screening } from "./domain/Screening";
import { DayOfWeek } from "./generic/DayOfWeek";
import { Money } from "./generic/Money";
import { TimeInterval } from "./generic/TimeInterval";
import { DiscountConditionMemoryDAO } from "./persistence/memory/DiscountConditionMemoryDAO";
import { DiscountPolicyMemoryDAO } from "./persistence/memory/DiscountPolicyMemoryDAO";
import { MovieMemoryDAO } from "./persistence/memory/MovieMemoryDAO";
import { ReservationMemoryDAO } from "./persistence/memory/ReservationMemoryDAO";
import { ScreeningMemoryDAO } from "./persistence/memory/ScreeningMemoryDAO";
import { ReservationService } from "./service/ReservationService";

export class Main {
  private screeningDAO = new ScreeningMemoryDAO();
  private movieDAO = new MovieMemoryDAO();
  private discountConditionDAO = new DiscountConditionMemoryDAO();
  private discountPolicyDAO = new DiscountPolicyMemoryDAO(
    this.discountConditionDAO,
  );
  private reservationDAO = new ReservationMemoryDAO();

  private reservationService = new ReservationService({
    screeningDAO: this.screeningDAO,
    movieDAO: this.movieDAO,
    discountPolicyDAO: this.discountPolicyDAO,
    discountConditionDAO: this.discountConditionDAO,
    reservationDAO: this.reservationDAO,
  });

  private initializeData(): Screening {
    const movie = new Movie(null, "한산", 150, Money.wons(10000));
    this.movieDAO.insert(movie);

    const discountPolicy = new AmountDiscountPolicy(
      null,
      movie.getId(),
      Money.wons(1000),
    );
    this.discountPolicyDAO.insert(discountPolicy);

    this.discountConditionDAO.insert(
      new SequenceDiscountCondition(null, discountPolicy.getId(), 1),
    );
    this.discountConditionDAO.insert(
      new SequenceDiscountCondition(null, discountPolicy.getId(), 10),
    );
    this.discountConditionDAO.insert(
      new PeriodDiscountCondition(
        null,
        discountPolicy.getId(),
        DayOfWeek.MONDAY,
        new TimeInterval("10:00", "12:00"),
      ),
    );
    this.discountConditionDAO.insert(
      new PeriodDiscountCondition(
        null,
        discountPolicy.getId(),
        DayOfWeek.WEDNESDAY,
        new TimeInterval("18:00", "21:00"),
      ),
    );

    const screening = new Screening(
      null,
      movie.getId(),
      7,
      new Date(2024, 11, 11, 18, 0),
    );
    this.screeningDAO.insert(screening);

    return screening;
  }

  run(): void {
    const screening = this.initializeData();

    const reservation = this.reservationService.reserveScreening(
      1,
      screening.getId(),
      2,
    );

    console.log(
      `관객수 : ${reservation.getAudienceCount()}, 요금: ${reservation.getFee()}`,
    );
  }
}

new Main().run();
