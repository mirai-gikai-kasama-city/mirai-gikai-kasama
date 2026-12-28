import { describe, expect, it } from "vitest";
import {
  COUNCIL_SEATS,
  CURRENT_PROFILE_ROSTER,
  CURRENT_TERM_PRESIDING_OFFICERS,
  formatPresidingOfficerTerm,
  getMemberProfile,
  getProfileRoster,
  MEMBER_PROFILES,
  PROFILE_ROSTERS,
  type ProfileTermRoster,
  presidingOfficerTermsOf,
  toMemberKey,
  VACANT_SEATS,
} from "./member-profiles";

function previousRoster(): ProfileTermRoster {
  const roster = getProfileRoster("2022-12");
  if (!roster) throw new Error("令和4年12月からの任期が無い");
  return roster;
}

describe("CURRENT_TERM_PRESIDING_OFFICERS（今の任期の議長・副議長）", () => {
  const labels = (key: string) =>
    presidingOfficerTermsOf(key).map(formatPresidingOfficerTerm);

  it("令和8年12月25日に議長 西山猛・副議長 田村泰之（務めている途中なので「まで」が空）", () => {
    expect(labels("西山猛")).toEqual(["議長（令和8年12月25日〜）"]);
    expect(labels("田村泰之")).toEqual(["副議長（令和8年12月25日〜）"]);
    // 前の任期の議長・副議長は、今の任期の期間には入らない
    expect(labels("畑岡洋二")).toEqual([]);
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
    for (const roster of PROFILE_ROSTERS) {
      for (const term of roster.presidingOfficers) {
        expect(term.sources.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("令和4年12月からの任期の議長・副議長", () => {
  const roster = previousRoster();
  const labels = (key: string) =>
    presidingOfficerTermsOf(key, roster).map(formatPresidingOfficerTerm);

  it("大関久義→畑岡洋二（令和6年12月13日に交代）", () => {
    expect(labels("大関久義")).toEqual([
      "議長（令和4年12月27日〜令和6年12月13日）",
    ]);
    expect(labels("畑岡洋二")).toEqual(["議長（令和6年12月13日〜）"]);
    expect(labels("田村幸子")).toEqual(["副議長（令和6年12月13日〜）"]);
  });

  it("退任した議員の役職の欄にも、同じ期間を書いている（内桶克之の副議長）", () => {
    for (const member of roster.departedMembers) {
      for (const label of labels(toMemberKey(member.fullName))) {
        expect(member.roles).toContain(label);
      }
    }
    expect(labels("内桶克之")).toHaveLength(1);
  });
});

describe.each(
  PROFILE_ROSTERS.map((roster) => [roster.id, roster] as const)
)("名簿（%s）", (_, roster) => {
  const entries = Object.entries(roster.profiles);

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
      { length: roster.councilSeats },
      (_, i) => i + 1
    ).filter((seat) => !roster.vacantSeats.includes(seat));
    expect(seats).toEqual(expected);
  });
});

describe("MEMBER_PROFILES（今の任期）", () => {
  it("令和8年12月25日現在の名簿の20人で、定数20・欠員なし", () => {
    expect(Object.keys(MEMBER_PROFILES)).toHaveLength(20);
    expect(COUNCIL_SEATS).toBe(20);
    expect(VACANT_SEATS).toEqual([]);
    expect(CURRENT_PROFILE_ROSTER.councilSeatsNote).toContain(
      "令和7年第4回定例会"
    );
  });

  it("今の任期には、まだ途中の就任・退任が無い", () => {
    expect(CURRENT_PROFILE_ROSTER.midTermJoins).toEqual([]);
    expect(CURRENT_PROFILE_ROSTER.departedMembers).toEqual([]);
  });

  it("同じ名字の議員（田村幸子・田村泰之）を別の人として持つ", () => {
    expect(getMemberProfile("田村幸子")?.faction).toBe("公明党");
    expect(getMemberProfile("田村泰之")?.faction).toBe("市政会");
  });

  it("名簿に無い人やプロトタイプのプロパティ名は null", () => {
    expect(getMemberProfile("長谷川愛子")).toBeNull();
    expect(getMemberProfile("constructor")).toBeNull();
  });

  it("前の任期の名簿は任期を渡して引く（令和8年10月1日現在）", () => {
    const roster = previousRoster();
    expect(getMemberProfile("長谷川愛子", roster)).toBeNull();
    expect(getMemberProfile("酒井正輝", roster)?.seat).toBe(3);
    expect(getMemberProfile("酒井正輝")).toBeNull();
    expect(roster.vacantSeats).toEqual([2, 7]);
  });
});
