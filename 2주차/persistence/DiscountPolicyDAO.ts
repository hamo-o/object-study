import { DiscountPolicy } from "../domain/DiscountPolicy";

export interface DiscountPolicyDAO {
  selectDiscountPolicy(movieId: number): DiscountPolicy | null;

  insert(discountPolicy: DiscountPolicy): void;
}
