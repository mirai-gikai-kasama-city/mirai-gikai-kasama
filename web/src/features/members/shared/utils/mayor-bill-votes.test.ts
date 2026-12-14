import { KASAMA_MAYOR_BILL_VOTES } from "@mirai-gikai/shared/council/kasama-mayor-bill-votes";
import { describe, expect, it } from "vitest";
import {
  COUNCIL_TERMS,
  termForDate,
} from "@/features/general-questions/shared/utils/council-terms";
import {
  approvalRate,
  describeExcluded,
  excludedCount,
  formatApprovalRate,
  getMemberMayorBillVotes,
  getMemberTermMayorBillVotes,
  groupOpposedBySession,
  mayorBillVotesCoverage,
} from "./mayor-bill-votes";
import { getTermRoster } from "./term-rosters";

const counts = (
  yes: number,
  no: number,
  absent = 0,
  chair = 0,
  unknown = 0
) => ({
  yes,
  no,
  absent,
  chair,
  unknown,
});

describe("賛成率", () => {
  it("賛成 ÷（賛成＋反対）。欠席・議長・不明は分母に入れない", () => {
    expect(approvalRate(counts(3, 1, 5, 6, 7))).toBe(75);
    expect(formatApprovalRate(counts(989, 169))).toBe("85.4%");
    expect(formatApprovalRate(counts(10, 0))).toBe("100.0%");
  });

  it("賛成・反対が無ければ「—」", () => {
    expect(approvalRate(counts(0, 0, 0, 12))).toBeNull();
    expect(formatApprovalRate(counts(0, 0, 0, 12))).toBe("—");
  });

  it("分母に入れなかった件数と内わけ", () => {
    expect(excludedCount(counts(1, 1, 2, 3, 4))).toBe(9);
    expect(describeExcluded(counts(1, 1, 2, 0, 4))).toBe("欠席2件・不明4件");
    expect(describeExcluded(counts(1, 1))).toBe("");
  });
});

describe("任期の記録の範囲", () => {
  it("平成26〜30年の任期は途中から、それより前は無い", () => {
    expect(mayorBillVotesCoverage("2022-12")).toBe("full");
    expect(mayorBillVotesCoverage("2018-12")).toBe("full");
    expect(mayorBillVotesCoverage("2014-12")).toBe("partial");
    expect(mayorBillVotesCoverage("2010-12")).toBe("none");
    expect(mayorBillVotesCoverage("2006-03")).toBe("none");
  });
});

describe("議員ごとのデータ", () => {
  it("対象の期間に在籍していない議員は null", () => {
    // 平成26年12月より前だけの議員
    expect(getMemberMayorBillVotes("存在しない議員")).toBeNull();
    expect(getMemberTermMayorBillVotes("石井栄", "2010-12")).toBeNull();
  });

  it("任期の id はサイトの任期にあり、反対した議案の任期は議決日の任期と同じ", () => {
    const termIds = new Set(COUNCIL_TERMS.map((t) => t.id));
    for (const member of Object.values(KASAMA_MAYOR_BILL_VOTES)) {
      for (const term of member.terms) {
        expect(termIds.has(term.termId)).toBe(true);
      }
      for (const ref of member.opposed) {
        expect(termForDate(ref.decidedOn)?.id).toBe(ref.termId);
      }
    }
  });

  it("記録のある議員は、その任期の名簿に載っている", () => {
    const missing: string[] = [];
    for (const member of Object.values(KASAMA_MAYOR_BILL_VOTES)) {
      for (const term of member.terms) {
        const roster = getTermRoster(term.termId);
        if (!roster?.members.some((m) => m.key === member.key)) {
          missing.push(`${term.termId} ${member.key}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("反対した議案を会期ごとにまとめる（並びはそのまま）", () => {
    const opposed = getMemberMayorBillVotes("石井栄")?.opposed ?? [];
    const groups = groupOpposedBySession(opposed);
    expect(groups.flatMap((g) => g.bills)).toEqual(opposed);
    expect(new Set(groups.map((g) => g.sessionSlug)).size).toBe(groups.length);
  });
});
