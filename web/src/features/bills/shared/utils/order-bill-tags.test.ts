import { describe, expect, it } from "vitest";
import { orderBillTags } from "./order-bill-tags";

const tag = (label: string) => ({ id: label, label });

describe("orderBillTags", () => {
  it("追加のタグ（専決処分）を主のタグの後ろに回す", () => {
    expect(
      orderBillTags([tag("専決処分"), tag("予算")]).map((t) => t.label)
    ).toEqual(["予算", "専決処分"]);
  });

  it.each([
    "市長提出",
    "議員提出",
    "委員会提出",
  ])("提出者のタグ（%s）も主のタグの後ろに回す", (proposer) => {
    expect(
      orderBillTags([tag(proposer), tag("専決処分"), tag("予算")]).map(
        (t) => t.label
      )
    ).toEqual(["予算", proposer, "専決処分"]);
  });

  it("追加のタグが無ければ並びを変えない", () => {
    expect(
      orderBillTags([tag("条例"), tag("予算")]).map((t) => t.label)
    ).toEqual(["条例", "予算"]);
  });

  it("渡した配列は書き換えない", () => {
    const tags = [tag("専決処分"), tag("予算")];
    orderBillTags(tags);
    expect(tags[0].label).toBe("専決処分");
  });
});
