import {
  PETITION_INTRODUCERS,
  UNLISTED_INTRODUCER_NAMES,
} from "@mirai-gikai/shared/council/kasama-petition-introducers";
import { describe, expect, it } from "vitest";
import {
  DEPARTED_MEMBERS,
  MEMBER_PROFILES,
  toMemberKey,
} from "../../../web/src/features/members/shared/data/member-profiles";
import { PAST_TERMS } from "../../../web/src/features/members/shared/data/member-terms";
import { seedId } from "./csv-rows";
import { KASAMA_SESSIONS } from "./sessions";

/**
 * 請願の紹介議員（packages/shared の kasama-petition-introducers.ts）の名前は、
 * 文書表が載っている会期の任期の、手本の議員データ
 * （web/src/features/members/shared/data の member-terms.ts・member-profiles.ts）と同じ表記でなければならない。
 * 例外は UNLISTED_INTRODUCER_NAMES（請願第27-2号の「大貫久義」）だけ
 */

const currentTermKeys = new Set([
  ...Object.keys(MEMBER_PROFILES),
  ...DEPARTED_MEMBERS.map((member) => toMemberKey(member.fullName)),
]);
const lastPastTermEnd = PAST_TERMS.map((term) => term.endsOn).sort().at(-1);

function termKeysOn(date: string): ReadonlySet<string> | null {
  if (lastPastTermEnd && date > lastPastTermEnd) return currentTermKeys;
  const term = PAST_TERMS.find((t) => t.startsOn <= date && date <= t.endsOn);
  return term ? new Set(term.members.map((m) => m.key)) : null;
}

const sessionByName = new Map(KASAMA_SESSIONS.map((s) => [s.name, s]));

describe("請願の紹介議員", () => {
  it("会期データの請願がすべて1件ずつ入っている", () => {
    const petitions = KASAMA_SESSIONS.flatMap((s) =>
      s.bills
        .filter((b) => b.billNumberLabel.startsWith("請願第"))
        .map((b) => `${s.slug}:${b.billNumberLabel}`)
    );
    expect(
      PETITION_INTRODUCERS.map((r) => `${r.sessionSlug}:${r.billNumberLabel}`)
    ).toEqual(expect.arrayContaining(petitions));
    expect(PETITION_INTRODUCERS).toHaveLength(petitions.length);
  });

  it("議案ページの id が会期データの議案と合う", () => {
    for (const r of PETITION_INTRODUCERS) {
      expect(r.billId).toBe(seedId(`bill:${r.sessionSlug}:${r.billNumberLabel}`));
    }
  });

  it("記録が無いのは請願第23-1号（平成23年第2回臨時会）だけ", () => {
    const noRecord = PETITION_INTRODUCERS.filter(
      (r) => r.introducers.length === 0
    );
    expect(noRecord.map((r) => `${r.sessionName} ${r.billNumberLabel}`)).toEqual([
      "平成23年第2回臨時会 請願第23-1号",
    ]);
    expect(noRecord[0].source).toBeNull();
  });

  it.each(PETITION_INTRODUCERS.filter((r) => r.source !== null))(
    "$sessionName $billNumberLabel の紹介議員は、文書表の会期の任期の手本の表記",
    (record) => {
      const session = sessionByName.get(record.source?.sessionName ?? "");
      expect(session).toBeDefined();
      const keys = termKeysOn(session?.startDate ?? "");
      expect(keys).not.toBeNull();
      const unknown = record.introducers.filter((name) => !keys?.has(name));
      if (
        record.sessionSlug === "kasama-h27-1-teirei" &&
        record.billNumberLabel === "請願第27-2号"
      ) {
        expect(unknown).toEqual(["大貫久義"]);
      } else {
        expect(unknown).toEqual([]);
      }
    }
  );

  it("手本にいない名前の例外は「大貫久義」の1つだけで、どの任期の名簿にもいない", () => {
    expect(Object.keys(UNLISTED_INTRODUCER_NAMES)).toEqual(["大貫久義"]);
    const allKeys = new Set([
      ...currentTermKeys,
      ...PAST_TERMS.flatMap((t) => t.members.map((m) => m.key)),
    ]);
    expect(allKeys.has("大貫久義")).toBe(false);
  });
});
