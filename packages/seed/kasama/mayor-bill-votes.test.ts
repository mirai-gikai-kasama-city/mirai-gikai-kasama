import {
  DEPARTED_MEMBERS,
  MEMBER_PROFILES,
  toMemberKey,
} from "@mirai-gikai/shared/council/kasama-member-profiles";
import { PAST_TERMS } from "@mirai-gikai/shared/council/kasama-member-terms";
import {
  KASAMA_MAYOR_BILL_VOTES,
  MAYOR_BILL_VOTES_SCOPE,
} from "@mirai-gikai/shared/council/kasama-mayor-bill-votes";
import type { MayorBillVoteCounts } from "@mirai-gikai/shared/council/kasama-mayor-bill-votes-types";
import { describe, expect, it } from "vitest";
import { seedId } from "./csv-rows";
import { MAYOR_BILL_ATTENDANCE } from "./mayor-bill-attendance";
import {
  aggregateMayorBillVotes,
  decideAllMayorBills,
  decideMayorBill,
  resolveMarkWithMinutes,
  termIdForDate,
} from "./mayor-bill-votes";
import { KASAMA_SESSIONS } from "./sessions";
import type { KasamaBill, KasamaSession } from "./types";

const { decisions, excluded } = decideAllMayorBills(
  KASAMA_SESSIONS,
  MAYOR_BILL_ATTENDANCE
);

function decisionOf(sessionName: string, label: string) {
  const found = decisions.find(
    (d) => d.session.name === sessionName && d.bill.billNumberLabel === label
  );
  if (!found) throw new Error(`${sessionName} ${label} が対象に無い`);
  return found;
}

describe("数える議案", () => {
  it("平成28年第4回定例会から令和8年第3回定例会まで", () => {
    expect(MAYOR_BILL_VOTES_SCOPE.firstSessionName).toBe(
      "平成28年第4回定例会"
    );
    expect(MAYOR_BILL_VOTES_SCOPE.lastSessionName).toBe("令和8年第3回定例会");
    expect(decisions[0].session.name).toBe("平成28年第4回定例会");
  });

  it("審査請求に関する諮問（3件）は数えない", () => {
    expect(
      excluded.map((d) => `${d.session.name} ${d.bill.billNumberLabel}`)
    ).toEqual([
      "令和6年第2回定例会 諮問第3号",
      "令和7年第2回定例会 諮問第1号",
      "令和8年第1回定例会 諮問第1号",
    ]);
    expect(decisions.some((d) => d.bill.title.includes("審査請求"))).toBe(
      false
    );
    expect(MAYOR_BILL_VOTES_SCOPE.excludedBillCount).toBe(3);
  });

  it("議員提出・委員会提出・請願は入らない", () => {
    expect(decisions.every((d) => d.bill.submitter === undefined)).toBe(true);
  });
});

describe("賛否一覧と会議録が食い違うときは会議録に合わせる", () => {
  it("令和2年第1回臨時会の議案第35・36号で、小薗江一三議員は欠席（賛否一覧は ○）", () => {
    for (const label of ["議案第35号", "議案第36号"]) {
      const d = decisionOf("令和2年第1回臨時会", label);
      expect(d.statuses.get("小薗江一三")).toBe("absent");
      expect(d.conflicts).toContainEqual({
        member: "小薗江一三",
        mark: "○",
        minutes: "absent",
        counted: "absent",
      });
    }
  });

  it("平成30年第3回定例会の最終日、議長席にいなかった海老澤勝議員は欠席（賛否一覧は －）", () => {
    const d = decisionOf("平成30年第3回定例会", "議案第68号");
    expect(d.statuses.get("海老澤勝")).toBe("absent");
    expect(d.statuses.get("石松俊雄")).toBe("chair");
  });

  it("会議録が「不明」で賛否一覧が「欠」なら欠席", () => {
    const d = decisionOf("令和4年第1回定例会", "報告第1号");
    expect(d.statuses.get("大関久義")).toBe("absent");
  });

  it("食い違いは14件（下調べの compare.tsv と同じ）", () => {
    expect(decisions.flatMap((d) => d.conflicts)).toHaveLength(14);
  });

  it("記号と会議録の組み合わせ", () => {
    expect(resolveMarkWithMinutes("○", "present")).toBe("yes");
    expect(resolveMarkWithMinutes("●", "present")).toBe("no");
    expect(resolveMarkWithMinutes("○", "absent")).toBe("absent");
    expect(resolveMarkWithMinutes("－", "absent")).toBe("absent");
    expect(resolveMarkWithMinutes("欠", "unknown")).toBe("absent");
    expect(resolveMarkWithMinutes("欠", "chair")).toBe("chair");
    expect(resolveMarkWithMinutes("欠", "present")).toBe("unknown");
  });
});

describe("賛否が分かれたのに議員ごとの記録が無い議案", () => {
  it("平成29年第1回定例会の議案第2・3号は、出席者が全員「不明」", () => {
    for (const label of ["議案第2号", "議案第3号"]) {
      const d = decisionOf("平成29年第1回定例会", label);
      const counted = [...d.statuses.values()];
      expect(counted).not.toContain("yes");
      expect(counted).not.toContain("no");
      expect(counted.filter((s) => s === "unknown").length).toBeGreaterThan(
        15
      );
    }
  });
});

describe("反対者のいなかった議案", () => {
  const session: KasamaSession = {
    slug: "kasama-test",
    name: "テスト会期",
    startDate: "2020-03-01",
    endDate: "2020-03-20",
    sourceUrl: "",
    sourceTitle: "",
    voteSourceUrl: "",
    members: ["甲", "乙", "丙", "丁"],
    bills: [],
  };
  const bill = {
    billNumberLabel: "議案第1号",
    title: "テスト",
    resultLabel: "原案可決",
    decidedOn: "2020-03-20",
  } as KasamaBill;

  it("欠席・議長・不明でない人は全員「賛成」", () => {
    const d = decideMayorBill(session, bill, {
      label: "議案第1号",
      decidedOn: "2020-03-20",
      chair: ["丁"],
      absent: ["乙"],
      unknown: ["丙"],
      reasons: {},
    });
    expect(Object.fromEntries(d.statuses)).toEqual({
      甲: "yes",
      乙: "absent",
      丙: "unknown",
      丁: "chair",
    });
  });

  it("会期の名簿が無い会期は、会議録の出欠欄の名簿を使う", () => {
    const d = decideMayorBill({ ...session, members: [] }, bill, {
      label: "議案第1号",
      decidedOn: "2020-03-20",
      chair: ["戊"],
      absent: [],
      unknown: [],
      reasons: {},
      roster: ["甲", "戊"],
    });
    expect(Object.fromEntries(d.statuses)).toEqual({ 甲: "yes", 戊: "chair" });
  });
});

describe("任期の区切り（12月24日から次の任期）", () => {
  it.each([
    ["2016-12-01", "2014-12"],
    ["2018-12-23", "2014-12"],
    ["2018-12-24", "2018-12"],
    ["2022-12-20", "2018-12"],
    ["2022-12-24", "2022-12"],
    ["2026-12-23", "2022-12"],
    ["2026-12-24", "2026-12"],
  ])("%s は %s の任期", (date, termId) => {
    expect(termIdForDate(date)).toBe(termId);
  });
});

/**
 * 下調べ（kasama-work/mayor-votes/rates.tsv）の数。食い違い・諮問に関係しない議員と任期。
 * 令和3年第2回定例会の議案第66号（2026-12-20 に足した、異議なく可決）の分、平成30〜令和4年の賛成は下調べより1件多い
 */
const RATES_TSV: Array<[string, string, MayorBillVoteCounts]> = [
  // [任期, 議員, 件数]
  [
    "ALL",
    "横倉きん",
    { yes: 209, no: 39, absent: 0, chair: 0, unknown: 2 },
  ],
  ["ALL", "藤枝浩", { yes: 695, no: 2, absent: 23, chair: 26, unknown: 2 }],
  ["ALL", "野口圓", { yes: 238, no: 0, absent: 10, chair: 0, unknown: 2 }],
  ["ALL", "萩原瑞子", { yes: 248, no: 0, absent: 0, chair: 0, unknown: 2 }],
  [
    "2014-12",
    "石井栄",
    { yes: 209, no: 39, absent: 0, chair: 0, unknown: 2 },
  ],
  [
    "2014-12",
    "藤枝浩",
    { yes: 221, no: 0, absent: 1, chair: 26, unknown: 2 },
  ],
  [
    "2018-12",
    "石井栄",
    { yes: 431, no: 67, absent: 0, chair: 0, unknown: 0 },
  ],
  [
    "2018-12",
    "林田美代子",
    { yes: 427, no: 71, absent: 0, chair: 0, unknown: 0 },
  ],
  [
    "2018-12",
    "藤枝浩",
    { yes: 474, no: 2, absent: 22, chair: 0, unknown: 0 },
  ],
];

describe("書き出したデータ（kasama-mayor-bill-votes.ts）", () => {
  it("今の会期データと会議録の出欠から作り直したものと同じ（作り直し忘れが無い）", () => {
    const rebuilt = aggregateMayorBillVotes(decisions, (session, bill) =>
      seedId(`bill:${session.slug}:${bill.billNumberLabel}`)
    );
    expect(JSON.parse(JSON.stringify(KASAMA_MAYOR_BILL_VOTES))).toEqual(
      Object.fromEntries(
        rebuilt.map((m) => [m.key, JSON.parse(JSON.stringify(m))])
      )
    );
    expect(MAYOR_BILL_VOTES_SCOPE.billCount).toBe(decisions.length);
  });

  it.each(RATES_TSV)("%s %s は下調べの rates.tsv と同じ数", (scope, key, counts) => {
    const member = KASAMA_MAYOR_BILL_VOTES[key];
    const actual =
      scope === "ALL"
        ? member.total
        : member.terms.find((t) => t.termId === scope)?.counts;
    expect(actual).toEqual(counts);
  });

  it("令和2年第1回臨時会の分だけ、小薗江一三議員の平成30〜令和4年の賛成が下調べより2件少なく、欠席が2件多い", () => {
    const counts = KASAMA_MAYOR_BILL_VOTES.小薗江一三.terms.find(
      (t) => t.termId === "2018-12"
    )?.counts;
    // 下調べ（賛否一覧どおり）は 賛成 457・反対 6・欠席 34。議案第66号（後から足した）の分、賛成は1件多い
    expect(counts).toEqual({
      yes: 456,
      no: 6,
      absent: 36,
      chair: 0,
      unknown: 0,
    });
  });

  it("件数の合計は、数えた議案の数とその時の名簿の人数の積の和", () => {
    const expected = decisions.reduce((n, d) => n + d.statuses.size, 0);
    const actual = Object.values(KASAMA_MAYOR_BILL_VOTES).reduce(
      (n, m) =>
        n +
        m.total.yes +
        m.total.no +
        m.total.absent +
        m.total.chair +
        m.total.unknown,
      0
    );
    expect(actual).toBe(expected);
  });

  it("任期ごとの件数を足すと全体になり、反対した議案の数は反対の件数と同じ", () => {
    for (const m of Object.values(KASAMA_MAYOR_BILL_VOTES)) {
      const sum = { yes: 0, no: 0, absent: 0, chair: 0, unknown: 0 };
      for (const t of m.terms) {
        for (const k of Object.keys(sum) as (keyof typeof sum)[]) {
          sum[k] += t.counts[k];
        }
      }
      expect(sum).toEqual(m.total);
      expect(m.opposed).toHaveLength(m.total.no);
    }
  });

  it("議員のキーは、手本の議員データにある名前", () => {
    const known = new Set([
      ...Object.keys(MEMBER_PROFILES),
      ...DEPARTED_MEMBERS.map((m) => toMemberKey(m.fullName)),
      ...PAST_TERMS.flatMap((t) => t.members.map((m) => m.key)),
    ]);
    const unknown = Object.keys(KASAMA_MAYOR_BILL_VOTES).filter(
      (key) => !known.has(key)
    );
    expect(unknown).toEqual([]);
  });
});
