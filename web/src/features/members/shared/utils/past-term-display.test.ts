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
  NO_RECORD,
  roleLines,
  seatText,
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
