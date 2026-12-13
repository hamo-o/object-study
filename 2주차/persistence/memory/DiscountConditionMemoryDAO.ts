import { DiscountCondition } from "../../domain/DiscountCondition";
import { DiscountConditionDAO } from "../DiscountConditionDAO";
import { InMemoryDAO } from "./InMemoryDAO";

export class DiscountConditionMemoryDAO
  extends InMemoryDAO<DiscountCondition>
  implements DiscountConditionDAO
{
  selectDiscountConditions(policyId: number): DiscountCondition[] {
    return this.findMany((condition) => condition.getPolicyId() === policyId);
  }
}
