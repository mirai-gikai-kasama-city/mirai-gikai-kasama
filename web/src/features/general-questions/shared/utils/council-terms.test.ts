import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { describe, expect, it } from "vitest";
import {
  COUNCIL_TERMS,
  groupByTerm,
  groupQuestionsByTerm,
  NEW_TERM_ID,
  NEW_TERM_PERIOD,
  sessionKeyYear,
  termForDate,
  termForSessionKey,
  withNewTermGroup,
} from "./council-terms";

describe("sessionKeyYear", () => {
  it("笠間市の会期のキー（kasama- 付き）も読み、元号の年を西暦にする", () => {
    expect(sessionKeyYear("kasama-r8-3-teirei")).toBe(2026);
    expect(sessionKeyYear("kasama-h26-3-teirei")).toBe(2014);
    expect(sessionKeyYear("r1-2")).toBe(2019);
    expect(sessionKeyYear("その他")).toBeNull();
  });
});

describe("termForSessionKey", () => {
  it("12月の改選の前の定例会は、その年に終わる任期に入る", () => {
    expect(termForSessionKey("kasama-r4-4-teirei")?.endYear).toBe(2022);
    expect(termForSessionKey("kasama-r5-1-teirei")?.endYear).toBe(2026);
    expect(termForSessionKey("kasama-h31-1-teirei")?.endYear).toBe(2022);
    expect(termForSessionKey("kasama-h26-3-teirei")?.endYear).toBe(2014);
  });

  it("平成18〜22年も任期に入る。合併直後（平成18年）は在任特例の短い任期", () => {
    expect(termForSessionKey("kasama-h20-1-teirei")?.endYear).toBe(2010);
    expect(termForSessionKey("kasama-h19-1-teirei")?.endYear).toBe(2010);
    expect(termForSessionKey("kasama-h18-3-teirei")?.endYear).toBe(2006);
  });

  it("表に無い年（合併の前）は null", () => {
    expect(termForSessionKey("kasama-h17-1-teirei")).toBeNull();
  });
});

describe("termForDate", () => {
  it("12月24日からは次の任期に入る", () => {
    expect(termForDate("2022-12-23")?.endYear).toBe(2022);
    expect(termForDate("2022-12-24")?.endYear).toBe(2026);
    expect(termForDate("2019-03-15")?.endYear).toBe(2022);
    expect(termForDate("2018-12-20")?.endYear).toBe(2018);
  });

  it("表に無い日付や読めない文字列は null", () => {
    expect(termForDate("2005-06-01")).toBeNull();
    expect(termForDate("不明")).toBeNull();
  });

  it("令和8年12月24日からは新しい任期（令和12年12月23日まで）", () => {
    expect(termForDate("2026-11-27")?.id).toBe("2022-12");
    expect(termForDate("2026-12-23")?.id).toBe("2022-12");
    expect(termForDate("2026-12-24")?.id).toBe(NEW_TERM_ID);
    expect(termForDate("2026-12-25")?.id).toBe(NEW_TERM_ID);
    expect(termForDate("2030-12-23")?.id).toBe(NEW_TERM_ID);
    expect(termForDate("2030-12-24")).toBeNull();
  });
});

describe("新しい任期", () => {
  it("COUNCIL_TERMS の先頭にある", () => {
    expect(COUNCIL_TERMS[0].id).toBe(NEW_TERM_ID);
    expect(COUNCIL_TERMS[0].endYear).toBe(2030);
    expect(NEW_TERM_PERIOD).toEqual({
      startsOn: "2026-12-24",
      endsOn: "2030-12-23",
    });
  });

  it("令和8年の会期のキーは前の任期、令和9〜12年は新しい任期に入る", () => {
    expect(termForSessionKey("kasama-r8-4-teirei")?.id).toBe("2022-12");
    expect(termForSessionKey("kasama-r9-1-teirei")?.id).toBe(NEW_TERM_ID);
    expect(termForSessionKey("kasama-r12-4-teirei")?.id).toBe(NEW_TERM_ID);
    expect(termForSessionKey("kasama-r13-1-teirei")).toBeNull();
  });
});

describe("withNewTermGroup", () => {
  it("新しい任期に記録が無ければ、記録0件の新しい任期を先頭に足す", () => {
    const groups = withNewTermGroup(
      groupByTerm(["2023-03-01"], (d) => termForDate(d))
    );
    expect(groups.map((g) => [g.term.id, g.records])).toEqual([
      [NEW_TERM_ID, []],
      ["2022-12", ["2023-03-01"]],
    ]);
  });

  it("新しい任期に記録があれば、そのまま", () => {
    const groups = withNewTermGroup(
      groupByTerm(["2027-03-01", "2023-03-01"], (d) => termForDate(d))
    );
    expect(groups.map((g) => [g.term.id, g.records])).toEqual([
      [NEW_TERM_ID, ["2027-03-01"]],
      ["2022-12", ["2023-03-01"]],
    ]);
  });
});

describe("groupByTerm", () => {
  it("任期の分からない記録は入れない", () => {
    const groups = groupByTerm(
      ["2023-03-01", "2005-01-01", "2021-06-01"],
      (d) => termForDate(d)
    );
    expect(groups.map((g) => [g.term.endYear, g.records])).toEqual([
      [2026, ["2023-03-01"]],
      [2022, ["2021-06-01"]],
    ]);
  });
});

describe("groupQuestionsByTerm", () => {
  const record = (id: string, sessionKey: string) =>
    ({ id, sessionKey }) as GeneralQuestionRecord;

  it("新しい任期から並べ、記録の無い任期は出さない", () => {
    const groups = groupQuestionsByTerm([
      record("a", "kasama-r8-3-teirei"),
      record("b", "kasama-r2-1-teirei"),
      record("c", "kasama-r7-1-teirei"),
    ]);
    expect(groups.map((g) => g.term.endYear)).toEqual([2026, 2022]);
    expect(groups[0].records.map((r) => r.id)).toEqual(["a", "c"]);
  });
});
