import { describe, expect, it } from "vitest";
import {
  buildTermIdBySessionId,
  countProposersInTerm,
  filterByTermAndProposer,
  proposerFromTags,
  readTermProposerFilter,
  termProposerSearchHref,
} from "./term-proposer";

describe("buildTermIdBySessionId", () => {
  it("会期の初日で任期を決める（12月24日からは次の任期）", () => {
    const map = buildTermIdBySessionId([
      { id: "a", start_date: "2022-12-01" },
      { id: "b", start_date: "2022-12-24" },
      { id: "c", start_date: "1990-01-01" },
    ]);
    expect(map.get("a")).toBe("2018-12");
    expect(map.get("b")).toBe("2022-12");
    expect(map.has("c")).toBe(false);
  });
});

describe("proposerFromTags", () => {
  it("提出者のタグから区分を返す", () => {
    expect(proposerFromTags(["条例", "市長提出"])).toBe("mayor");
    expect(proposerFromTags(["議員提出", "意見書"])).toBe("member");
    expect(proposerFromTags(["委員会提出"])).toBe("committee");
  });

  it("提出者のタグが無ければ null", () => {
    expect(proposerFromTags(["請願"])).toBeNull();
    expect(proposerFromTags([])).toBeNull();
  });
});

const items = [
  { id: "1", termId: "2022-12", proposer: "mayor" as const },
  { id: "2", termId: "2022-12", proposer: "mayor" as const },
  { id: "3", termId: "2022-12", proposer: "member" as const },
  { id: "4", termId: "2022-12", proposer: null },
  { id: "5", termId: "2018-12", proposer: "mayor" as const },
  { id: "6", termId: null, proposer: "committee" as const },
];

describe("countProposersInTerm", () => {
  it("任期の中の区分ごとの数を返し、0件の区分も返す", () => {
    expect(countProposersInTerm(items, "2022-12")).toEqual({
      mayor: 2,
      member: 1,
      committee: 0,
    });
  });

  it("絞り込みの件数と一致する", () => {
    const counts = countProposersInTerm(items, "2022-12");
    for (const proposer of ["mayor", "member", "committee"] as const) {
      expect(filterByTermAndProposer(items, "2022-12", proposer)).toHaveLength(
        counts[proposer]
      );
    }
  });
});

describe("filterByTermAndProposer", () => {
  it("任期と区分の両方が合うものだけを返す", () => {
    expect(
      filterByTermAndProposer(items, "2022-12", "mayor").map((i) => i.id)
    ).toEqual(["1", "2"]);
    expect(
      filterByTermAndProposer(items, "2018-12", "mayor").map((i) => i.id)
    ).toEqual(["5"]);
  });
});

describe("termProposerSearchHref / readTermProposerFilter", () => {
  it("議案の検索の URL に任期と区分を入れる", () => {
    expect(
      termProposerSearchHref({ termId: "2022-12", proposer: "member" })
    ).toBe("/search?term=2022-12&proposer=member");
  });

  it("URL の引数を読み戻せる", () => {
    const href = termProposerSearchHref({
      termId: "2018-12",
      proposer: "committee",
    });
    const params = new URL(href, "https://example.com").searchParams;
    expect(readTermProposerFilter(params)).toEqual({
      termId: "2018-12",
      proposer: "committee",
    });
  });

  it("どちらかが無い・知らない区分なら null", () => {
    expect(
      readTermProposerFilter(new URLSearchParams("term=2022-12"))
    ).toBeNull();
    expect(
      readTermProposerFilter(new URLSearchParams("term=2022-12&proposer=x"))
    ).toBeNull();
    expect(
      readTermProposerFilter(new URLSearchParams("proposer=mayor"))
    ).toBeNull();
  });
});
