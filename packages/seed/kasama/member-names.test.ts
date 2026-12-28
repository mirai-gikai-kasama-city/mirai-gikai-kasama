import {
  profileRosterMemberKeys,
  profileRosterOn,
} from "@mirai-gikai/shared/council/kasama-member-profiles";
import { PAST_TERMS } from "@mirai-gikai/shared/council/kasama-member-terms";
import { describe, expect, it } from "vitest";
import { KASAMA_SESSIONS } from "./sessions";

/**
 * 会期の議員名簿（members）の名前は、手本の議員データ（packages/shared の kasama-member-terms.ts・
 * kasama-member-profiles.ts）と同じ表記でなければならない。旧字（﨑・髙・澤など）や空白の違いもずれとして落とす
 */

/** 会期の初日が入る任期の議員（公式名簿から写した任期は、名簿の議員と途中で退任した人） */
function termKeysOn(date: string): ReadonlySet<string> | null {
  const roster = profileRosterOn(date);
  if (roster) return new Set(profileRosterMemberKeys(roster));
  const term = PAST_TERMS.find(
    (t) => t.startsOn <= date && date <= t.endsOn
  );
  return term ? new Set(term.members.map((m) => m.key)) : null;
}

const sessionsWithMembers = KASAMA_SESSIONS.filter(
  (session) => session.members.length > 0
);

describe("会期の議員名簿の名前", () => {
  it("名簿を持つ会期がある", () => {
    expect(sessionsWithMembers.length).toBeGreaterThan(0);
  });

  it.each(sessionsWithMembers)(
    "$name の名簿は、その任期の手本の議員データと同じ表記",
    (session) => {
      const keys = termKeysOn(session.startDate);
      expect(keys).not.toBeNull();
      const unknown = session.members.filter((name) => !keys?.has(name));
      expect(unknown).toEqual([]);
    }
  );
});
