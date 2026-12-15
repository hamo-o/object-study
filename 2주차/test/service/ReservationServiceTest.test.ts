import { beforeEach, describe, expect, it } from "vitest";
import {
  PeriodDiscountCondition,
  SequenceDiscountCondition,
} from "../../domain/DiscountCondition";
import {
  AmountDiscountPolicy,
  DiscountPolicy,
  PercentDiscountPolicy,
} from "../../domain/DiscountPolicy";
import { Movie } from "../../domain/Movie";
import { Reservation } from "../../domain/Reservation";
import { Screening } from "../../domain/Screening";
import { DayOfWeek } from "../../generic/DayOfWeek";
import { Money } from "../../generic/Money";
import { TimeInterval } from "../../generic/TimeInterval";
import { DiscountConditionDAO } from "../../persistence/DiscountConditionDAO";
import { DiscountPolicyDAO } from "../../persistence/DiscountPolicyDAO";
import { MovieDAO } from "../../persistence/MovieDAO";
import { ReservationDAO } from "../../persistence/ReservationDAO";
import { ScreeningDAO } from "../../persistence/ScreeningDAO";
import { ReservationService } from "../../service/ReservationService";

describe("ReservationServiceTest", () => {
  const customerId = 1;
  const screeningId = 1;
  const movieId = 1;
  const policyId = 1;

  let screening: Screening;
  let movie: Movie;
  let policy: DiscountPolicy | null;

  // Mockito @Mock 대신 필요한 메서드만 구현한 스텁
  const screeningDAO: ScreeningDAO = {
    selectScreening: (id) => (id === screeningId ? screening : null),
    insert: () => {},
  };
  const movieDAO: MovieDAO = {
    selectMovie: (id) => (id === movieId ? movie : null),
    insert: () => {},
  };
  const discountPolicyDAO: DiscountPolicyDAO = {
    selectDiscountPolicy: (id) => (id === movieId ? policy : null),
    insert: () => {},
  };
  const discountConditionDAO: DiscountConditionDAO = {
    selectDiscountConditions: () => [],
    insert: () => {},
  };
  const reservationDAO: ReservationDAO = { insert: () => {} };

  let reservationService: ReservationService;

  const conditions = () => [
    new SequenceDiscountCondition(1, policyId, 1),
    new SequenceDiscountCondition(2, policyId, 10),
    new PeriodDiscountCondition(
      3,
      policyId,
      DayOfWeek.MONDAY,
      new TimeInterval("10:12", "12:00"),
    ),
    new PeriodDiscountCondition(
      4,
      policyId,
      DayOfWeek.WEDNESDAY,
      new TimeInterval("18:00", "21:00"),
    ),
  ];

  beforeEach(() => {
    reservationService = new ReservationService({
      screeningDAO,
      movieDAO,
      discountPolicyDAO,
      discountConditionDAO,
      reservationDAO,
    });

    screening = new Screening(
      screeningId,
      movieId,
      1,
      new Date(2024, 11, 11, 18, 0),
    );
    movie = new Movie(movieId, "한신", 120, Money.wons(10000));
  });

  it("금액할인정책_계산", () => {
    // given
    policy = new AmountDiscountPolicy(
      policyId,
      movieId,
      Money.wons(1000),
      conditions(),
    );

    // when
    const reservation: Reservation = reservationService.reserveScreening(
      customerId,
      screeningId,
      2,
    );

    // then
    expect(reservation.getFee()).toEqual(Money.wons(18000));
  });

  it("비율할인정책_계산", () => {
    // given
    policy = new PercentDiscountPolicy(policyId, movieId, 0.1, conditions());

    // when
    const reservation: Reservation = reservationService.reserveScreening(
      customerId,
      screeningId,
      2,
    );

    // then
    expect(reservation.getFee()).toEqual(Money.wons(18000));
  });
});
