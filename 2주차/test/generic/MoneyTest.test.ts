import { describe, expect, it } from "vitest";
import { Money } from "../../generic/Money";

describe("MoneyTest", () => {
  it("plus", () => {
    const won1000 = Money.wons(1000);
    const won2000 = Money.wons(2000);
    const won3000 = won1000.plus(won2000);

    expect(won3000).toEqual(Money.wons(3000));
    expect(won1000).toEqual(Money.wons(1000));
    expect(won2000).toEqual(Money.wons(2000));
  });

  it("minus", () => {
    const won3000 = Money.wons(3000);
    const won2000 = Money.wons(2000);
    const won1000 = won3000.minus(won2000);

    expect(won1000).toEqual(Money.wons(1000));
    expect(won3000).toEqual(Money.wons(3000));
    expect(won2000).toEqual(Money.wons(2000));
  });

  it("times", () => {
    const won1000 = Money.wons(1000);
    const won2000 = won1000.times(2);

    expect(won2000).toEqual(Money.wons(2000));
    expect(won1000).toEqual(Money.wons(1000));
  });

  it("divideBy", () => {
    const won2000 = Money.wons(2000);
    const won1000 = won2000.divide(2);

    expect(won1000).toEqual(Money.wons(1000));
    expect(won2000).toEqual(Money.wons(2000));
  });

  it("isLessThan", () => {
    const won1000 = Money.wons(1000);
    const won2000 = Money.wons(2000);

    expect(won1000.isLessThan(won2000)).toBe(true);
  });

  it("isGreaterThanOrEqual", () => {
    const won2000 = Money.wons(2000);

    expect(won2000.isGreaterThanOrEqual(won2000)).toBe(true);
  });
});
