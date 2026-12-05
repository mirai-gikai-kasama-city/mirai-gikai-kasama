import { describe, expect, it } from "vitest";
import {
  COUNCIL_SEATS,
  CURRENT_TERM_PRESIDING_OFFICERS,
  DEPARTED_MEMBERS,
  formatPresidingOfficerTerm,
  getMemberProfile,
  MEMBER_PROFILES,
  presidingOfficerTermsOf,
  toMemberKey,
  VACANT_SEATS,
} from "./member-profiles";

describe("CURRENT_TERM_PRESIDING_OFFICERS（今期の議長・副議長）", () => {
  const labels = (key: string) =>
    presidingOfficerTermsOf(key).map(formatPresidingOfficerTerm);

  it("期間は「役職（から〜まで）」の形で、今も務めていれば「まで」が空", () => {
    expect(labels("大関久義")).toEqual([
      "議長（令和4年12月27日〜令和6年12月13日）",
    ]);
    expect(labels("畑岡洋二")).toEqual(["議長（令和6年12月13日〜）"]);
    expect(labels("田村幸子")).toEqual(["副議長（令和6年12月13日〜）"]);
  });

  it("今も務めている人は、名簿の役職（role）と一致する", () => {
    const now = CURRENT_TERM_PRESIDING_OFFICERS.filter((t) => t.to === null);
    expect(now.map((t) => t.role).sort()).toEqual(["副議長", "議長"].sort());
    for (const term of now) {
      expect(getMemberProfile(term.memberKey)?.role).toBe(term.role);
    }
    const withRole = Object.values(MEMBER_PROFILES).filter((p) => p.role);
    expect(withRole).toHaveLength(now.length);
  });

  it("どの期間にも出典がある", () => {
    for (const term of CURRENT_TERM_PRESIDING_OFFICERS) {
      expect(term.sources.length).toBeGreaterThan(0);
    }
  });

  it("退任した議員の役職の欄にも、同じ期間を書いている（内桶克之の副議長）", () => {
    for (const member of DEPARTED_MEMBERS) {
      for (const label of labels(toMemberKey(member.fullName))) {
        expect(member.roles).toContain(label);
      }
    }
    expect(labels("内桶克之")).toHaveLength(1);
  });
});

describe("MEMBER_PROFILES", () => {
  const entries = Object.entries(MEMBER_PROFILES);

  it("キーは空白を除いたフルネームと一致する（賛否データの氏名と同じ形）", () => {
    for (const [key, profile] of entries) {
      expect(toMemberKey(profile.fullName)).toBe(key);
    }
  });

  it("フルネームとふりがなは「姓 名」の形", () => {
    for (const [, profile] of entries) {
      expect(profile.fullName).toMatch(/^\S+ \S+$/);
      expect(profile.reading).toMatch(/^\S+ \S+$/);
    }
  });

  it("議席は欠員を除いてちょうど1人ずつ埋まっている", () => {
    const seats = entries
      .map(([, profile]) => profile.seat)
      .sort((a, b) => a - b);
    const expected = Array.from(
      { length: COUNCIL_SEATS },
      (_, i) => i + 1
    ).filter((seat) => !VACANT_SEATS.includes(seat));
    expect(seats).toEqual(expected);
  });

  it("同じ名字の議員（田村幸子・田村泰之）を別の人として持つ", () => {
    expect(getMemberProfile("田村幸子")?.faction).toBeNull();
    expect(getMemberProfile("田村泰之")?.faction).toBe("市政会");
  });

  it("名簿に無い人やプロトタイプのプロパティ名は null", () => {
    expect(getMemberProfile("長谷川愛子")).toBeNull();
    expect(getMemberProfile("constructor")).toBeNull();
  });
});
