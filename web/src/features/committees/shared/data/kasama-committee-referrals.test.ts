import { describe, expect, it } from "vitest";
import { COMMITTEE_REFERRALS } from "./kasama-committee-referrals";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe("COMMITTEE_REFERRALS", () => {
  it("データが入っている", () => {
    expect(COMMITTEE_REFERRALS.length).toBeGreaterThan(0);
  });

  it("billId はDBの形のUUID", () => {
    const bad = COMMITTEE_REFERRALS.filter((r) => !UUID_RE.test(r.billId));
    expect(bad).toEqual([]);
  });

  it("同じ billId と committee の組が重複しない", () => {
    const seen = new Set<string>();
    const dup: string[] = [];
    for (const r of COMMITTEE_REFERRALS) {
      const key = `${r.billId}|${r.committee}`;
      if (seen.has(key)) dup.push(key);
      seen.add(key);
    }
    expect(dup).toEqual([]);
  });

  it("committee は空でなく「委員会」で終わる", () => {
    const bad = COMMITTEE_REFERRALS.filter(
      (r) => r.committee.trim() === "" || !r.committee.endsWith("委員会")
    );
    expect(bad).toEqual([]);
  });

  it("sessionKey はDBの会期の形（例 kasama-r8-3-teirei）", () => {
    const bad = COMMITTEE_REFERRALS.filter(
      (r) => !/^kasama-(h|r)\d+-\d+-(teirei|rinji)$/.test(r.sessionKey)
    );
    expect(bad).toEqual([]);
  });

  it("billLabel と source は空でない", () => {
    const bad = COMMITTEE_REFERRALS.filter(
      (r) => r.billLabel.trim() === "" || r.source.trim() === ""
    );
    expect(bad).toEqual([]);
  });

  it("同じ billId は同じ会期・同じ表示名で入っている", () => {
    const byId = new Map<string, string>();
    const bad: string[] = [];
    for (const r of COMMITTEE_REFERRALS) {
      const v = `${r.sessionKey}|${r.billLabel}`;
      const prev = byId.get(r.billId);
      if (prev !== undefined && prev !== v) bad.push(r.billId);
      byId.set(r.billId, v);
    }
    expect(bad).toEqual([]);
  });

  it("予算の款ごとに複数の委員会へ付託された議案を委員会ごとに持つ（令和6年第2回 議案第54号）", () => {
    const committees = COMMITTEE_REFERRALS.filter(
      (r) =>
        r.sessionKey === "kasama-r6-2-teirei" &&
        r.billLabel.startsWith("議案第54号")
    ).map((r) => r.committee);
    expect(committees.sort()).toEqual(
      ["建設産業委員会", "教育福祉委員会", "総務企画委員会"].sort()
    );
  });
});
