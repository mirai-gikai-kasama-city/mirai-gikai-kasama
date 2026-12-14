import {
  KASAMA_MAYOR_BILL_VOTES,
  type MayorBillRef,
  type MayorBillVoteCounts,
  type MemberMayorBillVotes,
} from "@mirai-gikai/shared/council/kasama-mayor-bill-votes";

/**
 * 市長が出した議案への議員ごとの賛否（packages/shared の kasama-mayor-bill-votes.ts、自動生成）を
 * 議員ページ・任期ごとのまとめで出すための関数
 */

export type { MayorBillRef, MayorBillVoteCounts, MemberMayorBillVotes };

/** 途中からしか記録の無い任期（議会だより第44号＝平成28年12月の定例会から） */
export const MAYOR_BILL_VOTES_PARTIAL_TERM_ID = "2014-12";

/** 任期の記録の範囲。全部ある・途中から・無い */
export type MayorBillVotesCoverage = "full" | "partial" | "none";

/** 任期の id（"2018-12" など）の記録の範囲 */
export function mayorBillVotesCoverage(termId: string): MayorBillVotesCoverage {
  if (termId === MAYOR_BILL_VOTES_PARTIAL_TERM_ID) return "partial";
  return termId > MAYOR_BILL_VOTES_PARTIAL_TERM_ID ? "full" : "none";
}

/** 議員の記録。対象の期間に在籍していない議員は null */
export function getMemberMayorBillVotes(
  memberKey: string
): MemberMayorBillVotes | null {
  return KASAMA_MAYOR_BILL_VOTES[memberKey] ?? null;
}

/** 議員のある任期の件数。その任期の記録が無ければ null */
export function getMemberTermMayorBillVotes(
  memberKey: string,
  termId: string
): MayorBillVoteCounts | null {
  return (
    getMemberMayorBillVotes(memberKey)?.terms.find((t) => t.termId === termId)
      ?.counts ?? null
  );
}

/** 賛成率（％）。賛成・反対が1件も無ければ null */
export function approvalRate(counts: MayorBillVoteCounts): number | null {
  const denominator = counts.yes + counts.no;
  return denominator === 0 ? null : (100 * counts.yes) / denominator;
}

/** 賛成率を小数1桁の「97.6%」の形に。賛成・反対が無ければ「—」 */
export function formatApprovalRate(counts: MayorBillVoteCounts): string {
  const rate = approvalRate(counts);
  return rate === null ? "—" : `${rate.toFixed(1)}%`;
}

/** 分母に入れなかった件数（欠席・議長・不明） */
export function excludedCount(counts: MayorBillVoteCounts): number {
  return counts.absent + counts.chair + counts.unknown;
}

/** 分母に入れなかった件数の内わけ（例: 「欠席3件・議長2件」）。無ければ空文字 */
export function describeExcluded(counts: MayorBillVoteCounts): string {
  return [
    ["欠席", counts.absent],
    ["議長", counts.chair],
    ["不明", counts.unknown],
  ]
    .filter(([, n]) => (n as number) > 0)
    .map(([label, n]) => `${label}${n}件`)
    .join("・");
}

/** 反対した議案を会期ごとにまとめる（並びは入力のまま＝議決日の新しい順） */
export function groupOpposedBySession(
  opposed: readonly MayorBillRef[]
): { sessionSlug: string; sessionName: string; bills: MayorBillRef[] }[] {
  const bySession = new Map<
    string,
    { sessionSlug: string; sessionName: string; bills: MayorBillRef[] }
  >();
  for (const ref of opposed) {
    const group = bySession.get(ref.sessionSlug) ?? {
      sessionSlug: ref.sessionSlug,
      sessionName: ref.sessionName,
      bills: [],
    };
    group.bills.push(ref);
    bySession.set(ref.sessionSlug, group);
  }
  return [...bySession.values()];
}
