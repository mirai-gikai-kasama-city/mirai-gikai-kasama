import { describe, expect, it } from "vitest";
import type { SessionArchiveItem } from "@/features/diet-sessions/server/loaders/get-session-archive";
import { emptyBillBreakdown } from "@/features/diet-sessions/shared/utils/bill-breakdown";
import { splitVoteCoverage, sumTermResults } from "./term-overview";

function item(
  name: string,
  summary: Partial<SessionArchiveItem["summary"]>
): SessionArchiveItem {
  const full = {
    total: 0,
    passed: 0,
    rejected: 0,
    other: 0,
    splitCount: 0,
    ...summary,
  };
  return {
    session: { name } as SessionArchiveItem["session"],
    billCount: full.total,
    splitVoteCount: full.splitCount,
    summary: full,
    breakdown: emptyBillBreakdown(),
  };
}

describe("splitVoteCoverage", () => {
  it("平成28年12月より前に終わった任期は記録なし、またぐ任期は一部", () => {
    expect(
      splitVoteCoverage({ startsOn: "2010-12-24", endsOn: "2014-12-23" })
    ).toBe("none");
    expect(
      splitVoteCoverage({ startsOn: "2014-12-24", endsOn: "2018-12-23" })
    ).toBe("partial");
    expect(
      splitVoteCoverage({ startsOn: "2018-12-24", endsOn: "2022-12-23" })
    ).toBe("full");
  });
});

describe("sumTermResults", () => {
  it("会期ごとの数を足し、定例会の数を数える", () => {
    const result = sumTermResults(
      { startsOn: "2018-12-24", endsOn: "2022-12-23" },
      [
        item("令和元年第4回定例会", { total: 20, passed: 19, rejected: 1 }),
        item("令和元年第1回臨時会", { total: 3, passed: 3, splitCount: 1 }),
        item("令和2年第1回定例会", { total: 30, passed: 28, other: 2 }),
      ]
    );
    expect(result.summary).toEqual({
      total: 53,
      passed: 50,
      rejected: 1,
      other: 2,
      splitCount: 1,
    });
    expect(result.regularSessionCount).toBe(2);
    expect(result.splitVoteCoverage).toBe("full");
  });

  it("会期がまだ無い任期（令和8年12月24日〜）は、分けた数もすべて0件で空の注記になる", () => {
    const result = sumTermResults(
      { startsOn: "2026-12-24", endsOn: "2030-12-23" },
      []
    );
    expect(result.sessions).toEqual([]);
    expect(result.regularSessionCount).toBe(0);
    expect(result.summary).toEqual({
      total: 0,
      passed: 0,
      rejected: 0,
      other: 0,
      splitCount: 0,
    });
    expect(result.breakdown).toEqual(emptyBillBreakdown());
    expect(result.splitVoteCoverage).toBe("full");
  });
});
