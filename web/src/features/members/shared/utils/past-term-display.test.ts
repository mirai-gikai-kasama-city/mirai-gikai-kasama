import { describe, expect, it } from "vitest";
import {
  type CouncilTerm,
  findTermMember,
  getPastTerm,
  PAST_TERMS,
  type TermMember,
} from "../data/member-terms";
import {
  affiliationNote,
  affiliationText,
  chairRoles,
  countMissingAffiliations,
  groupPastMembersByFaction,
  hasFactionView,
  midTermDepartures,
  midTermJoins,
  NO_RECORD,
  pastTermListLead,
  roleLines,
  seatText,
  seatWhenLeft,
  sortBySeat,
} from "./past-term-display";

function term(id: string): CouncilTerm {
  const found = getPastTerm(id);
  if (!found) throw new Error(`${id} が無い`);
  return found;
}

function member(termId: string, key: string): TermMember {
  const found = findTermMember(term(termId), key);
  if (!found) throw new Error(`${termId} に ${key} が無い`);
  return found;
}

describe("会派の欠け", () => {
  it("資料に会派の無い人の数（運営者に伝えた実数と同じ）", () => {
    expect(PAST_TERMS.map((t) => [t.id, countMissingAffiliations(t)])).toEqual([
      ["2006-03", 51],
      ["2006-12", 26],
      ["2010-12", 2],
      ["2014-12", 8],
      ["2018-12", 5],
    ]);
  });

  it("会派の無い人は「記録なし」", () => {
    expect(affiliationText(member("2006-03", "鈴木努"))).toBe(NO_RECORD);
    expect(affiliationText(member("2006-03", "鈴木貞夫"))).toBe("日本共産党");
  });

  it("党派・会派ごとの見せ方は、欠けが4分の1までの期だけ", () => {
    expect(PAST_TERMS.filter(hasFactionView).map((t) => t.id)).toEqual([
      "2010-12",
      "2018-12",
    ]);
  });

  it("平成22年より前の期は、会派の資料が見つかっていないことを断る", () => {
    expect(affiliationNote(term("2006-12"))).toContain(
      "平成22年より前は会派を書いた資料が見つかっていません"
    );
    expect(affiliationNote(term("2014-12"))).toContain("記録なし");
  });

  it("党派・会派ごとにまとめると「記録なし」は最後", () => {
    const groups = groupPastMembersByFaction(term("2010-12"));
    expect(groups.at(-1)?.label).toBe(NO_RECORD);
    expect(groups.at(-1)?.members.map((m) => m.key)).toEqual([
      "菅井信",
      "大貫千尋",
    ]);
    expect(groups.reduce((n, g) => n + g.members.length, 0)).toBe(26);
  });
});

describe("期の途中の就任・退任", () => {
  it("各期の就任・退任の人数", () => {
    expect(
      PAST_TERMS.map((t) => [
        t.id,
        midTermJoins(t).length,
        midTermDepartures(t).length,
      ])
    ).toEqual([
      ["2006-03", 0, 5],
      ["2006-12", 1, 1],
      ["2010-12", 2, 2],
      ["2014-12", 0, 1],
      ["2018-12", 1, 1],
    ]);
  });

  it("前の期の途中の就任は全員補欠選挙（欄の説明を「補欠選挙で」と書ける）", () => {
    const joins = PAST_TERMS.flatMap(midTermJoins);
    expect(joins.length).toBeGreaterThan(0);
    for (const m of joins) {
      expect(m.joined?.how).toContain("補欠選挙");
    }
  });

  it("退任は退任した順。日付が資料に無い人は表示用の文の日付で並べる", () => {
    expect(midTermDepartures(term("2006-03")).map((m) => m.key)).toEqual([
      "渡辺浩一",
      "大貫千尋",
      "小池忠",
      "西山猛",
      "町田征久",
    ]);
    expect(midTermDepartures(term("2010-12")).map((m) => m.key)).toEqual([
      "上野登",
      "西山猛",
    ]);
  });

  it("退任の日が資料に無い人は、表示用の文をそのまま持つ（「記録なし」にしない）", () => {
    const left = member("2006-03", "渡辺浩一").left;
    expect(left?.date).toBeNull();
    expect(left?.on).toBe(
      "平成18年5月12日付で辞職願（許可した日は会議録に無い）"
    );
  });

  it("就任は投票日の順、同じ日なら議席の順", () => {
    expect(midTermJoins(term("2010-12")).map((m) => m.key)).toEqual([
      "菅井信",
      "大貫千尋",
    ]);
  });

  it("リード文は一覧の並びと下の欄に合わせる", () => {
    expect(pastTermListLead(1, 1)).toBe(
      "議席番号の順に並べています。議席は任期の初めのもので、任期の途中で就任した議員は最後に並べています。就任・退任の経緯は、ページの下にまとめています。"
    );
    expect(pastTermListLead(0, 5)).toBe(
      "議席番号の順に並べています。議席は任期の初めのものです。任期の途中で退任した議員の経緯は、ページの下にまとめています。"
    );
    expect(pastTermListLead(0, 0)).toBe(
      "議席番号の順に並べています。議席は任期の初めのものです。"
    );
  });
});

describe("議席と役職", () => {
  it("議席の変更を矢印でつなぐ", () => {
    expect(seatText(member("2010-12", "畑岡洋二"))).toBe(
      "1番 → 2番（平成26年6月3日から）"
    );
    expect(seatText(member("2006-12", "飯田正憲"))).toBe("2番");
  });

  it("途中で就任した人は最後に並ぶ", () => {
    const keys = sortBySeat(term("2010-12").members).map((m) => m.key);
    expect(keys.slice(-2)).toEqual(["菅井信", "大貫千尋"]);
    expect(keys[0]).toBe("畑岡洋二");
  });

  it("退任したときの議席は、期の途中の議席の変更を反映する", () => {
    expect(seatWhenLeft(member("2006-03", "小池忠"))).toBe(54);
    expect(seatWhenLeft(member("2006-03", "大貫千尋"))).toBe(41);
    expect(seatWhenLeft(member("2006-03", "西山猛"))).toBe(12);
  });

  it("議長・副議長だけをカードの役職にする", () => {
    expect(chairRoles(member("2006-12", "石﨑勝三"))).toEqual(["議長"]);
    expect(chairRoles(member("2006-12", "常井好美"))).toEqual([]);
  });

  it("役職の行は期間つきで出し、役職が無い人は空（行を出さない。「記録なし」にしない）", () => {
    expect(roleLines(member("2006-12", "石﨑勝三"))[0]).toMatch(
      /^議長（平成19年1月5日〜平成20年12月16日/
    );
    expect(roleLines(member("2006-03", "鈴木努"))).toEqual([]);
    expect(roleLines(member("2006-03", "鈴木努"))).not.toContain(NO_RECORD);
  });
});
