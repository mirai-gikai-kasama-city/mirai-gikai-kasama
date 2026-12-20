import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { describe, expect, it } from "vitest";
import { GENERAL_QUESTIONS } from "@/features/general-questions/shared/data/general-questions-data";
import { MINUTES_GENERAL_QUESTIONS } from "@/features/general-questions/shared/data/general-questions-minutes";
import { PENDING_GENERAL_QUESTIONS } from "@/features/general-questions/shared/data/general-questions-pending";
import {
  getTermRoster,
  TERM_ROSTERS,
  type TermRoster,
} from "@/features/members/shared/utils/term-rosters";
import {
  countTermQuestions,
  type MemberQuestionCount,
  questionGaugePercent,
  sortByQuestionCount,
  splitByQuestionCount,
} from "./term-question-stats";

// 読み込み側（get-general-questions.ts）と同じ合わせ方。同じ会期が自動生成のほうにあればそちらを使う
const scraped = new Set(GENERAL_QUESTIONS.map((r) => r.sessionKey));
const ALL: readonly GeneralQuestionRecord[] = [
  ...PENDING_GENERAL_QUESTIONS.filter((r) => !scraped.has(r.sessionKey)),
  ...GENERAL_QUESTIONS,
  ...MINUTES_GENERAL_QUESTIONS,
];

function roster(id: string): TermRoster {
  const found = getTermRoster(id);
  if (!found) throw new Error(`${id} が無い`);
  return found;
}

function countOf(id: string, key: string) {
  const found = countTermQuestions(roster(id), ALL).members.find(
    (m) => m.member.key === key
  );
  if (!found) throw new Error(`${id} に ${key} が無い`);
  return found;
}

describe("countTermQuestions", () => {
  it("分母は、その任期に一般質問があった定例会の数", () => {
    expect(countTermQuestions(roster("2022-12"), ALL).sessions).toHaveLength(
      16
    );
    expect(countTermQuestions(roster("2006-03"), ALL).sessions).toHaveLength(3);
  });

  it("平成23年第1回定例会（震災で一般質問が中止）は数に入らない", () => {
    const sessions = countTermQuestions(roster("2010-12"), ALL).sessions;
    expect(sessions.map((s) => s.sessionKey)).not.toContain(
      "kasama-h23-1-teirei"
    );
    expect(sessions).toHaveLength(15);
    expect(sessions[0].sessionKey).toBe("kasama-h23-2-teirei");
  });

  it("任期の全員が、質問した回数 ≦ 分母になっている（在任期間と議長の期間の確かめ）", () => {
    for (const term of TERM_ROSTERS) {
      for (const m of countTermQuestions(term, ALL).members) {
        expect(m.asked, `${term.id} ${m.member.key}`).toBeLessThanOrEqual(
          m.possible
        );
      }
    }
  });

  it("任期の一般質問の記録は、すべてその任期の議員のもの", () => {
    for (const term of TERM_ROSTERS) {
      const stats = countTermQuestions(term, ALL);
      const total = stats.members.reduce((sum, m) => sum + m.asked, 0);
      const sessionsByMember = new Set(
        ALL.filter((r) =>
          stats.sessions.some((s) => s.sessionKey === r.sessionKey)
        ).map((r) => `${r.sessionKey}/${r.memberName.replace(/\s+/g, "")}`)
      );
      expect(total, term.id).toBe(sessionsByMember.size);
    }
  });

  it("在任特例の期の議長（大関久義）は、全部の定例会が議長の期間", () => {
    expect(countOf("2006-03", "大関久義")).toMatchObject({
      asked: 0,
      possible: 0,
      chairSkipped: 3,
    });
  });

  it("期の途中で議長が替わったら、議長だった定例会だけ分母から外す", () => {
    // 石﨑勝三: 平成19年1月〜平成20年12月16日まで議長
    const ishizaki = countOf("2006-12", "石﨑勝三");
    expect(ishizaki.chairSkipped).toBe(8);
    expect(ishizaki.possible).toBe(8);
  });

  it("今期: 大関久義は令和4年12月27日〜令和6年12月13日、畑岡洋二はそれ以後が議長", () => {
    // 令和6年第4回定例会の一般質問（12月9〜11日）は、議長交代（12月13日）より前なので大関議長の期間
    const ozeki = countOf("2022-12", "大関久義");
    expect(ozeki.chairSkipped).toBe(8); // 令和5年第1回〜令和6年第4回
    expect(ozeki.possible).toBe(8); // 令和7年第1回〜令和8年第4回
    const hataoka = countOf("2022-12", "畑岡洋二");
    expect(hataoka.chairSkipped).toBe(8); // 令和7年第1回〜令和8年第4回
    expect(hataoka.possible).toBe(8); // 令和5年第1回〜令和6年第4回
  });

  it("補欠選挙で入った人は、投票日より後の定例会だけを分母にする", () => {
    // 飯田正憲: 平成22年4月11日（無投票）→ 平成22年第2〜4回
    expect(countOf("2006-12", "飯田正憲").possible).toBe(3);
    // 長沼恵: 令和8年4月12日 → 令和8年第2〜4回
    expect(countOf("2022-12", "長沼恵").possible).toBe(3);
  });

  it("途中で退任した人は、退任の日までの定例会だけを分母にする", () => {
    // 内桶克之: 令和8年1月31日に辞職 → 令和5年第1回〜令和7年第4回の12回
    expect(countOf("2022-12", "内桶克之").possible).toBe(12);
  });
});

describe("sortByQuestionCount と questionGaugePercent", () => {
  const count = (
    key: string,
    asked: number,
    possible: number,
    chairSkipped = 0
  ): MemberQuestionCount =>
    ({
      member: { key } as MemberQuestionCount["member"],
      asked,
      possible,
      chairSkipped,
    }) as MemberQuestionCount;

  it("回数の多い順。同じ回数なら機会の少ない人、それも同じなら元の並び。機会の無い人は最後", () => {
    const sorted = sortByQuestionCount(
      [
        count("議長", 0, 0, 16),
        count("a", 10, 16),
        count("b", 12, 16),
        count("c", 10, 12),
        count("d", 10, 16),
        count("e", 0, 16),
        count("f", 10, 12),
      ],
      16
    );
    expect(sorted.map((c) => c.member.key)).toEqual([
      "b",
      "a",
      "d",
      "e",
      "c",
      "f",
      "議長",
    ]);
  });

  it("全期在任の人が上、機会が少ない人（途中で就任・退任、議長だった）が下。それぞれの中は回数の多い順", () => {
    const sorted = sortByQuestionCount(
      [
        count("途中退任", 15, 15),
        count("全期在任a", 15, 16),
        count("議長半分", 8, 8, 8),
        count("全期在任b", 16, 16),
        count("補欠", 3, 3),
        count("全期在任c", 2, 16),
        count("全期議長", 0, 0, 16),
      ],
      16
    );
    expect(sorted.map((c) => c.member.key)).toEqual([
      "全期在任b",
      "全期在任a",
      "全期在任c",
      "途中退任",
      "議長半分",
      "補欠",
      "全期議長",
    ]);
  });

  it("splitByQuestionCount は同じ並びのまま上と下のまとまりに分ける", () => {
    const members = [
      count("途中退任", 15, 15),
      count("全期在任a", 15, 16),
      count("全期在任b", 16, 16),
      count("補欠", 3, 3),
      count("全期議長", 0, 0, 16),
    ];
    const { full, partial } = splitByQuestionCount(members, 16);
    expect(full.map((c) => c.member.key)).toEqual(["全期在任b", "全期在任a"]);
    expect(partial.map((c) => c.member.key)).toEqual([
      "途中退任",
      "補欠",
      "全期議長",
    ]);
    expect([...full, ...partial]).toEqual(sortByQuestionCount(members, 16));
  });

  it("下のまとまりが0人なら partial は空", () => {
    const { full, partial } = splitByQuestionCount(
      [count("a", 3, 16), count("b", 5, 16)],
      16
    );
    expect(full.map((c) => c.member.key)).toEqual(["b", "a"]);
    expect(partial).toEqual([]);
  });

  it("ゲージは「〇回中〇回」の割合。機会が無ければ 0", () => {
    expect(questionGaugePercent(count("a", 8, 16))).toBe(50);
    expect(questionGaugePercent(count("b", 16, 16))).toBe(100);
    expect(questionGaugePercent(count("c", 0, 0, 16))).toBe(0);
  });

  it("実データ（すべての任期）でも元の人数のまま並べ替わり、全期在任の人が上にそろう", () => {
    for (const term of TERM_ROSTERS) {
      const stats = countTermQuestions(term, ALL);
      const total = stats.sessions.length;
      const sorted = sortByQuestionCount(stats.members, total);
      expect(sorted, term.id).toHaveLength(stats.members.length);
      const full = sorted.filter((c) => c.possible === total);
      expect(sorted.slice(0, full.length), term.id).toEqual(full);
      for (let i = 1; i < sorted.length; i++) {
        const prev = sorted[i - 1];
        const cur = sorted[i];
        if (cur.possible === 0) continue;
        if ((prev.possible === total) !== (cur.possible === total)) continue;
        expect(
          prev.asked,
          `${term.id} ${cur.member.key}`
        ).toBeGreaterThanOrEqual(cur.asked);
      }
    }
  });

  it("今期: 坂本奈央子（途中退任）より林田美代子（全期在任）が上", () => {
    const stats = countTermQuestions(roster("2022-12"), ALL);
    const keys = sortByQuestionCount(stats.members, stats.sessions.length).map(
      (c) => c.member.key
    );
    expect(keys.indexOf("林田美代子")).toBeLessThan(keys.indexOf("坂本奈央子"));
  });
});
