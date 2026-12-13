import { DiscountCondition } from "../../domain/DiscountCondition";
import { DiscountPolicy } from "../../domain/DiscountPolicy";
import { DiscountConditionDAO } from "../DiscountConditionDAO";
import { DiscountPolicyDAO } from "../DiscountPolicyDAO";
import { InMemoryDAO } from "./InMemoryDAO";

export class DiscountPolicyMemoryDAO
  extends InMemoryDAO<DiscountPolicy>
  implements DiscountPolicyDAO
{
  private discountConditionDAO: DiscountConditionDAO;

  constructor(discountConditionDAO: DiscountConditionDAO) {
    super();
    this.discountConditionDAO = discountConditionDAO;
  }

  selectDiscountPolicy(movieId: number): DiscountPolicy | null {
    const result = this.findOne((policy) => policy.getMovieId() === movieId);
    if (result === null) {
      return null;
    }

    const conditions: DiscountCondition[] =
      this.discountConditionDAO.selectDiscountConditions(result.getId());
    result.setDiscountConditions(conditions);

    return result;
  }
}
