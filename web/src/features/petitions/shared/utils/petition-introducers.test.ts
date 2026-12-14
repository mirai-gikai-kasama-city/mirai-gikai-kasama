import { PETITION_INTRODUCERS } from "@mirai-gikai/shared/council/kasama-petition-introducers";
import { describe, expect, it } from "vitest";
import {
  formatIntroducerSource,
  getPetitionIntroducers,
  petitionsIntroducedBy,
  toIntroducerName,
} from "./petition-introducers";

const find = (billNumberLabel: string) => {
  const record = PETITION_INTRODUCERS.find(
    (r) => r.billNumberLabel === billNumberLabel
  );
  if (!record) throw new Error(billNumberLabel);
  return record;
};

describe("toIntroducerName", () => {
  it("議員ページがある名前はリンクのキーを持つ", () => {
    expect(toIntroducerName("石松俊雄")).toEqual({
      name: "石松俊雄",
      memberKey: "石松俊雄",
      suffix: null,
    });
  });

  it("手本にいない「大貫久義」は添え書きを付け、リンクにしない", () => {
    expect(toIntroducerName("大貫久義")).toEqual({
      name: "大貫久義",
      memberKey: null,
      suffix: "（文書表の表記のまま）（※ただしそのような議員はいない）",
    });
  });

  it("紹介議員の名前はどれも、例外を除いて議員ページがある", () => {
    const names = new Set(PETITION_INTRODUCERS.flatMap((r) => r.introducers));
    const withoutPage = [...names].filter(
      (name) => toIntroducerName(name).memberKey === null
    );
    expect(withoutPage).toEqual(["大貫久義"]);
  });
});

describe("getPetitionIntroducers / formatIntroducerSource", () => {
  it("議案ページの id から引き、出典は受理した会期の文書表", () => {
    const record = getPetitionIntroducers(find("請願第21-1号").billId);
    expect(record?.sessionName).toBe("平成22年第4回定例会");
    expect(record?.source && formatIntroducerSource(record.source)).toBe(
      "請願陳情文書表（平成21年第2回定例会の会議録資料）"
    );
  });

  it("請願でない議案は null", () => {
    expect(getPetitionIntroducers("not-a-petition")).toBeNull();
  });
});

describe("petitionsIntroducedBy", () => {
  it("議決日の新しい順、同じ日は番号の大きい順", () => {
    const list = petitionsIntroducedBy("石松俊雄");
    const dates = list.map((r) => r.decidedOn);
    expect(dates).toEqual([...dates].sort().reverse());
    const h27 = list
      .filter((r) => r.sessionSlug === "kasama-h27-3-teirei")
      .map((r) => r.billNumberLabel);
    expect(h27).toEqual(["請願第27-11号", "請願第27-8号", "請願第27-7号"]);
  });

  it("紹介議員になっていない名前は空", () => {
    expect(petitionsIntroducedBy("大貫久義の別人")).toEqual([]);
  });
});
