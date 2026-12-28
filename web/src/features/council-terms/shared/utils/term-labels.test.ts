import { describe, expect, it } from "vitest";
import type { TermRosterMember } from "@/features/members/shared/utils/term-rosters";
import {
  describeQuestionCountNote,
  describeServedPeriod,
  formatQuestionCount,
  formatTermPeriod,
} from "./term-labels";
import type { MemberQuestionCount } from "./term-question-stats";

const member = (patch: Partial<TermRosterMember> = {}): TermRosterMember => ({
  key: "笠間太郎",
  fullName: "笠間 太郎",
  reading: null,
  seat: 1,
  joinedOn: null,
  leftOn: null,
  servedFrom: "2018-12-24",
  servedTo: "2022-12-23",
  chairPeriods: [],
  isChairNow: false,
  ...patch,
});

const count = (
  patch: Partial<MemberQuestionCount> = {}
): MemberQuestionCount => ({
  member: member(),
  asked: 3,
  possible: 16,
  chairSkipped: 0,
  ...patch,
});

describe("formatTermPeriod", () => {
  it("和暦の始まりと終わり", () => {
    expect(
      formatTermPeriod({ startsOn: "2018-12-24", endsOn: "2022-12-23" })
    ).toBe("平成30年12月24日〜令和4年12月23日");
  });
});

describe("describeServedPeriod", () => {
  it("期の初めから終わりまでいた人は null", () => {
    expect(describeServedPeriod(member())).toBeNull();
  });

  it("補欠選挙の投票日と退任を書く", () => {
    expect(
      describeServedPeriod(member({ joinedOn: "平成22年4月11日（無投票）" }))
    ).toBe("平成22年4月11日（無投票）の補欠選挙で就任");
    expect(describeServedPeriod(member({ leftOn: "平成21年6月19日" }))).toBe(
      "退任：平成21年6月19日"
    );
  });
});

describe("formatQuestionCount / describeQuestionCountNote", () => {
  it("〇回中〇回", () => {
    expect(formatQuestionCount(count())).toBe("16回中3回");
    expect(describeQuestionCountNote(count())).toBeNull();
  });

  it("ずっと議長だった人は「議長（慣例で一般質問をしていない）」", () => {
    expect(
      formatQuestionCount(count({ asked: 0, possible: 0, chairSkipped: 3 }))
    ).toBe("議長（慣例で一般質問をしていない）");
  });

  it("在任中に一般質問のある定例会が無かった人（すぐ辞職した人など）", () => {
    expect(formatQuestionCount(count({ asked: 0, possible: 0 }))).toBe(
      "在任中に一般質問の機会なし"
    );
  });

  it("途中まで議長だった人は、除いた回数を添える", () => {
    expect(
      describeQuestionCountNote(count({ possible: 8, chairSkipped: 8 }))
    ).toBe(
      "議長だった8回の定例会は除いています（議長は慣例で一般質問をしていないため）"
    );
  });

  it("今の議長は、議長になった日が無いことを断る", () => {
    expect(
      describeQuestionCountNote(count({ member: member({ isChairNow: true }) }))
    ).toContain("今の議長です");
  });
});
