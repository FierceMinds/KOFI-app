import { describe, expect, it } from "vitest";
import { add, money } from "./money";

describe("money", () => {
  it("adds exactly, with no float drift", () => {
    expect(add(money(10n, "PLN"), money(20n, "PLN")).minor).toBe(30n);
  });

  it("refuses to add different currencies", () => {
    expect(() => add(money(1n, "PLN"), money(1n, "EUR"))).toThrow();
  });

  it("rejects an invalid currency code", () => {
    expect(() => money(1n, "zł")).toThrow();
  });
});
