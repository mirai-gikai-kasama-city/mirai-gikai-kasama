import { describe, expect, it } from "vitest";
import type { MemberProfile } from "@/features/members/shared/data/member-profiles";
import type { CommitteeReferral } from "../data/kasama-committee-referrals";
import {
  findChair,
  formatSessionKey,
  groupReferralsForCommittee,
  listCommitteeMembers,
  resolveReferralCommittee,
} from "./kasama-committee-view";

function member(
  seat: number,
  fullName: string,
  committees: string[],
  role: string | null = null
): MemberProfile {
  return {
    seat,
    fullName,
    reading: "よみ がな",
    faction: null,
    party: null,
    role,
    committees,
  };
}

const PROFILES: Record<string, MemberProfile> = {
  甲: member(3, "甲 一", ["教育福祉委員会"]),
  乙: member(1, "乙 二", ["教育福祉委員会（副委員長）", "広報委員会"]),
  丙: member(5, "丙 三", ["教育福祉委員会（委員長）"]),
  丁: member(2, "丁 四", ["総務企画委員会"]),
  議長: member(9, "議 長", [], "議長"),
};

describe("listCommitteeMembers", () => {
  it("その委員会の委員を委員長・副委員長・議席番号の順に返す", () => {
    const members = listCommitteeMembers(PROFILES, "教育福祉委員会");
    expect(members.map((m) => [m.key, m.position])).toEqual([
      ["丙", "委員長"],
      ["乙", "副委員長"],
      ["甲", null],
    ]);
  });

  it("名簿に無い委員会は空の配列", () => {
    expect(listCommitteeMembers(PROFILES, "建設産業委員会")).toEqual([]);
  });
});

describe("findChair", () => {
  it("委員長を返し、いなければ null", () => {
    expect(
      findChair(listCommitteeMembers(PROFILES, "教育福祉委員会"))?.key
    ).toBe("丙");
    expect(findChair(listCommitteeMembers(PROFILES, "広報委員会"))).toBeNull();
  });
});

describe("resolveReferralCommittee", () => {
  it("今の名前はそのまま結びつける", () => {
    expect(resolveReferralCommittee("総務企画委員会")).toEqual({
      slug: "somu-kikaku",
      formerName: null,
    });
  });

  it("「常任委員会」の書き方もそろえる", () => {
    expect(resolveReferralCommittee("建設産業常任委員会")).toEqual({
      slug: "kensetsu-sangyo",
      formerName: null,
    });
  });

  it("確かめた昔の名前は今の委員会に結びつけ、当時の名前を残す", () => {
    expect(resolveReferralCommittee("総務産業委員会")).toEqual({
      slug: "somu-kikaku",
      formerName: "総務産業委員会",
    });
    expect(resolveReferralCommittee("予算特別委員会")).toEqual({
      slug: "yosan-kessan",
      formerName: "予算特別委員会",
    });
  });

  it("対応を確かめていない名前は結びつけない", () => {
    expect(resolveReferralCommittee("文教厚生委員会")).toBeNull();
    expect(resolveReferralCommittee("総務委員会")).toBeNull();
  });
});

describe("formatSessionKey", () => {
  it("会期のキーを和暦の名前にする", () => {
    expect(formatSessionKey("kasama-r8-3-teirei")).toBe("令和8年第3回定例会");
    expect(formatSessionKey("kasama-h18-2-rinji")).toBe("平成18年第2回臨時会");
    expect(formatSessionKey("kasama-r1-4-teirei")).toBe("令和元年第4回定例会");
  });

  it("形の違うキーはそのまま返す", () => {
    expect(formatSessionKey("other-key")).toBe("other-key");
  });
});

describe("groupReferralsForCommittee", () => {
  const referral = (
    billId: string,
    sessionKey: string,
    committee: string,
    source = "会議録"
  ): CommitteeReferral => ({
    billId,
    sessionKey,
    billLabel: `議案${billId}`,
    committee,
    source,
  });

  it("その委員会の付託だけを会期の新しい順にまとめる", () => {
    const sessions = groupReferralsForCommittee(
      [
        referral("a", "kasama-r5-4-teirei", "総務産業委員会", "R5-4"),
        referral("b", "kasama-r8-3-teirei", "総務企画委員会", "R8-3"),
        referral("c", "kasama-r8-3-teirei", "教育福祉委員会"),
        referral("d", "kasama-h30-1-teirei", "総務委員会"),
        referral("e", "kasama-r8-3-teirei", "総務企画委員会", "R8-3"),
      ],
      "somu-kikaku"
    );
    expect(sessions.map((s) => s.sessionLabel)).toEqual([
      "令和8年第3回定例会",
      "令和5年第4回定例会",
    ]);
    expect(sessions[0].items.map((i) => i.billId)).toEqual(["b", "e"]);
    expect(sessions[0].sources).toEqual(["R8-3"]);
    expect(sessions[1].items[0].formerName).toBe("総務産業委員会");
  });

  it("同じ年の平成と令和も西暦で並べる", () => {
    const sessions = groupReferralsForCommittee(
      [
        referral("a", "kasama-h31-1-teirei", "教育福祉委員会"),
        referral("b", "kasama-r1-3-teirei", "教育福祉委員会"),
      ],
      "kyoiku-fukushi"
    );
    expect(sessions.map((s) => s.sessionKey)).toEqual([
      "kasama-r1-3-teirei",
      "kasama-h31-1-teirei",
    ]);
  });

  it("平成31年第1回定例会は令和元年第1回臨時会より前に置く", () => {
    const sessions = groupReferralsForCommittee(
      [
        referral("a", "kasama-r1-1-rinji", "教育福祉委員会"),
        referral("b", "kasama-h31-1-teirei", "教育福祉委員会"),
        referral("c", "kasama-r1-2-teirei", "教育福祉委員会"),
      ],
      "kyoiku-fukushi"
    );
    expect(sessions.map((s) => s.sessionKey)).toEqual([
      "kasama-r1-2-teirei",
      "kasama-r1-1-rinji",
      "kasama-h31-1-teirei",
    ]);
  });

  it("付託が無ければ空の配列", () => {
    expect(groupReferralsForCommittee([], "somu-kikaku")).toEqual([]);
  });
});
