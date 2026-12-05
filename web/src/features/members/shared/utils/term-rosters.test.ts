import { describe, expect, it } from "vitest";
import {
  ALL_MEMBER_KEYS,
  CURRENT_TERM_ID,
  countTermChanges,
  getTermRoster,
  listMemberTerms,
  TERM_ROSTERS,
} from "./term-rosters";

describe("TERM_ROSTERS", () => {
  it("6つの任期が新しい順に並ぶ", () => {
    expect(TERM_ROSTERS.map((t) => t.id)).toEqual([
      "2022-12",
      "2018-12",
      "2014-12",
      "2010-12",
      "2006-12",
      "2006-03",
    ]);
    expect(TERM_ROSTERS[0].id).toBe(CURRENT_TERM_ID);
    expect(TERM_ROSTERS[0].isCurrent).toBe(true);
  });

  it("在任の始まり・終わりは任期の中にあり、始まり ≦ 終わり", () => {
    for (const term of TERM_ROSTERS) {
      for (const m of term.members) {
        expect(m.servedFrom >= term.startsOn, `${term.id} ${m.key}`).toBe(true);
        expect(m.servedTo <= term.endsOn, `${term.id} ${m.key}`).toBe(true);
        expect(m.servedFrom <= m.servedTo, `${term.id} ${m.key}`).toBe(true);
      }
    }
  });

  it("今期は期の初めの22人と、補欠選挙の1人・退任の3人", () => {
    const current = getTermRoster(CURRENT_TERM_ID);
    if (!current) throw new Error("今期が無い");
    expect(countTermChanges(current)).toEqual({
      initial: 22,
      joined: 1,
      left: 3,
    });
    // 今の議長も議長になった日が分かっているので、断りの印は立たない
    expect(current.members.some((m) => m.isChairNow)).toBe(false);
  });

  it("今期の議長の期間を会議録の日付から読む（大関→畑岡、令和6年12月13日に交代）", () => {
    const current = getTermRoster(CURRENT_TERM_ID);
    const chair = (key: string) =>
      current?.members.find((m) => m.key === key)?.chairPeriods;
    expect(chair("大関久義")).toEqual([
      { from: "2022-12-27", to: "2024-12-13" },
    ]);
    expect(chair("畑岡洋二")).toEqual([
      { from: "2024-12-13", to: "2026-12-23" },
    ]);
    // 副議長は議長の期間に入れない
    expect(chair("田村幸子")).toEqual([]);
    expect(chair("内桶克之")).toEqual([]);
  });

  it("補欠選挙で入った人は投票日から在任（就任日ではない）", () => {
    const iida = getTermRoster("2006-12")?.members.find(
      (m) => m.key === "飯田正憲"
    );
    expect(iida?.servedFrom).toBe("2010-04-11");
    expect(iida?.joinedOn).toBe("平成22年4月11日（無投票）");
  });

  it("退任の日が資料に無い人は、表示用の文の日付で区切る", () => {
    const nishiyama = getTermRoster("2006-03")?.members.find(
      (m) => m.key === "西山猛"
    );
    expect(nishiyama?.servedTo).toBe("2006-10-31");
  });

  it("議長の期間を役職の日付から読む", () => {
    const ishizaki = getTermRoster("2006-12")?.members.find(
      (m) => m.key === "石﨑勝三"
    );
    expect(ishizaki?.chairPeriods).toEqual([
      { from: "2007-01-05", to: "2008-12-16" },
    ]);
  });
});

describe("listMemberTerms / ALL_MEMBER_KEYS", () => {
  it("前の期だけの議員も議員ページのキーに入る", () => {
    expect(ALL_MEMBER_KEYS.has("鈴木努")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("長谷川愛子")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("畑岡洋二")).toBe(true);
  });

  it("何期も出ている人は、出ていた任期を新しい順に返す", () => {
    expect(listMemberTerms("石﨑勝三").map((e) => e.roster.id)).toEqual([
      "2022-12",
      "2018-12",
      "2014-12",
      "2010-12",
      "2006-12",
      "2006-03",
    ]);
    expect(listMemberTerms("鈴木努").map((e) => e.roster.id)).toEqual([
      "2006-03",
    ]);
  });
});
