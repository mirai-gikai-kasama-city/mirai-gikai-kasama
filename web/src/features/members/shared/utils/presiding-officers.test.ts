import { describe, expect, it } from "vitest";
import {
  findPresidingGaps,
  listPresidingOfficers,
  type PresidingOfficer,
  splitRoleDate,
} from "./presiding-officers";
import { ALL_MEMBER_KEYS } from "./term-rosters";

const terms = listPresidingOfficers();

describe("listPresidingOfficers", () => {
  it("7つの任期が新しい順に並ぶ", () => {
    expect(terms.map((t) => t.roster.id)).toEqual([
      "2026-12",
      "2022-12",
      "2018-12",
      "2014-12",
      "2010-12",
      "2006-12",
      "2006-03",
    ]);
  });

  it("どの任期でも議長・副議長が切れ目なくつながる（最初の会議から任期の終わりまで）", () => {
    for (const term of terms) {
      for (const officers of [term.chairs, term.viceChairs]) {
        expect(
          findPresidingGaps(officers, term.firstSittingOn, term.roster),
          term.roster.id
        ).toEqual([]);
      }
    }
  });

  it("任期ごとの人数（会議録で確かめた選挙の回数）", () => {
    expect(
      terms.map((t) => [t.roster.id, t.chairs.length, t.viceChairs.length])
    ).toEqual([
      ["2026-12", 1, 1],
      ["2022-12", 2, 2],
      ["2018-12", 2, 2],
      ["2014-12", 2, 2],
      ["2010-12", 2, 2],
      ["2006-12", 2, 2],
      ["2006-03", 1, 1],
    ]);
  });

  it("全員が議員ページを持ち、出典がある", () => {
    for (const term of terms) {
      for (const o of [...term.chairs, ...term.viceChairs]) {
        expect(ALL_MEMBER_KEYS.has(o.key), o.key).toBe(true);
        expect(o.sources.length, o.key).toBeGreaterThan(0);
        expect(o.fromDate, o.key).not.toBeNull();
      }
    }
  });

  it("途中で替わった人は辞職の許可、最後の人は任期満了（在任特例の期は解散、今の任期は務めている途中）", () => {
    for (const term of terms) {
      for (const officers of [term.chairs, term.viceChairs]) {
        for (const o of officers.slice(0, -1)) {
          expect(o.endReason, o.key).toBe("辞職を許可");
        }
        const last = officers.at(-1);
        const expected = term.roster.isCurrent
          ? null
          : term.roster.id === "2006-03"
            ? "議会の解散"
            : "任期満了";
        expect(last?.endReason, term.roster.id).toBe(expected);
      }
    }
  });

  it("今の任期は令和8年12月25日の選挙（議長 西山猛・副議長 田村泰之、務めている途中）", () => {
    const current = terms[0];
    expect(current.firstSittingOn).toBe("2026-12-25");
    expect(current.chairs.map((o) => [o.key, o.from, o.to])).toEqual([
      ["西山猛", "令和8年12月25日", null],
    ]);
    expect(current.viceChairs.map((o) => [o.key, o.from, o.to])).toEqual([
      ["田村泰之", "令和8年12月25日", null],
    ]);
  });

  it("令和4年12月からの任期は令和4年12月27日の選挙と令和6年12月13日の交代、最後の人は12月23日の任期満了まで", () => {
    const previous = terms[1];
    expect(previous.chairs.map((o) => [o.key, o.from, o.to])).toEqual([
      ["大関久義", "令和4年12月27日", "令和6年12月13日"],
      ["畑岡洋二", "令和6年12月13日", "令和8年12月23日"],
    ]);
    expect(previous.viceChairs.map((o) => [o.key, o.from, o.to])).toEqual([
      ["内桶克之", "令和4年12月27日", "令和6年12月13日"],
      ["田村幸子", "令和6年12月13日", "令和8年12月23日"],
    ]);
    expect(previous.chairs.at(-1)?.endReason).toBe("任期満了");
  });
});

describe("splitRoleDate", () => {
  it("日付と、かっこ書きの理由に分ける", () => {
    expect(splitRoleDate("平成20年12月16日（辞職を許可）")).toEqual({
      date: "平成20年12月16日",
      note: "辞職を許可",
    });
    expect(splitRoleDate("令和2年12月16日")).toEqual({
      date: "令和2年12月16日",
      note: null,
    });
  });
});

describe("findPresidingGaps", () => {
  const officer = (
    fullName: string,
    fromDate: string,
    toDate: string | null
  ): PresidingOfficer => ({
    role: "議長",
    key: fullName,
    fullName,
    from: fromDate,
    to: toDate,
    fromDate,
    toDate,
    endReason: null,
    sources: ["会議録"],
  });
  const past = { endsOn: "2010-12-23", isCurrent: false };

  it("つながっていれば空", () => {
    expect(
      findPresidingGaps(
        [
          officer("甲", "2007-01-05", "2008-12-16"),
          officer("乙", "2008-12-16", "2010-12-23"),
        ],
        "2007-01-05",
        past
      )
    ).toEqual([]);
  });

  it("前の人の退任と次の人の就任がずれていれば知らせる", () => {
    expect(
      findPresidingGaps(
        [
          officer("甲", "2007-01-05", "2008-12-10"),
          officer("乙", "2008-12-16", "2010-12-23"),
        ],
        "2007-01-05",
        past
      )
    ).toHaveLength(1);
  });

  it("最初の会議の日に就任していない・任期の終わりまで届かない・誰もいないときも知らせる", () => {
    expect(
      findPresidingGaps(
        [officer("甲", "2007-02-01", "2010-12-01")],
        "2007-01-05",
        past
      )
    ).toHaveLength(2);
    expect(findPresidingGaps([], "2007-01-05", past)).toEqual(["記録なし"]);
  });

  it("今の任期は、最後の人が務めている途中（退任の日が無い）ならつながっている", () => {
    expect(
      findPresidingGaps([officer("甲", "2022-12-27", null)], "2022-12-27", {
        endsOn: "2026-12-23",
        isCurrent: true,
      })
    ).toEqual([]);
  });
});
