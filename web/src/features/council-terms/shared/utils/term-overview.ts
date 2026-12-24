import type { SessionArchiveItem } from "@/features/diet-sessions/server/loaders/get-session-archive";
import {
  type BillBreakdown,
  mergeBillBreakdowns,
} from "@/features/diet-sessions/shared/utils/bill-breakdown";
import type { SessionResultsSummary } from "@/features/diet-sessions/shared/utils/session-summary";

/**
 * 議員ごとの賛否の記録が始まった日。議会だより第44号（平成28年12月の定例会の分）から
 * 賛否が分かれた議案の議員ごとの賛否が載る。それより前は議会だより・会議録に議員ごとの記録が無い
 */
export const SPLIT_VOTE_RECORDS_FROM = "2016-12-01";

/** 任期の中で、賛否の記録がどこまであるか */
export type SplitVoteCoverage = "none" | "partial" | "full";

export function splitVoteCoverage(term: {
  startsOn: string;
  endsOn: string;
}): SplitVoteCoverage {
  if (term.endsOn < SPLIT_VOTE_RECORDS_FROM) return "none";
  return term.startsOn < SPLIT_VOTE_RECORDS_FROM ? "partial" : "full";
}

export interface TermOverviewBase {
  /** その任期の会期（開始日の新しい順） */
  sessions: SessionArchiveItem[];
  /** 定例会の数（臨時会などを除く） */
  regularSessionCount: number;
  /** 会期の議決の結果を足し合わせたもの */
  summary: SessionResultsSummary;
  /** 会期の議案・請願・陳情・選挙・番号の無い議事の数を足し合わせたもの */
  breakdown: BillBreakdown;
  splitVoteCoverage: SplitVoteCoverage;
}

/** 任期の会期の議案の数を足し合わせる */
export function sumTermResults(
  term: { startsOn: string; endsOn: string },
  sessions: SessionArchiveItem[]
): TermOverviewBase {
  const summary: SessionResultsSummary = {
    total: 0,
    passed: 0,
    rejected: 0,
    other: 0,
    splitCount: 0,
  };
  for (const { summary: s } of sessions) {
    summary.total += s.total;
    summary.passed += s.passed;
    summary.rejected += s.rejected;
    summary.other += s.other;
    summary.splitCount += s.splitCount;
  }
  return {
    sessions,
    regularSessionCount: sessions.filter((item) =>
      item.session.name.includes("定例会")
    ).length,
    summary,
    breakdown: mergeBillBreakdowns(sessions.map((item) => item.breakdown)),
    splitVoteCoverage: splitVoteCoverage(term),
  };
}
