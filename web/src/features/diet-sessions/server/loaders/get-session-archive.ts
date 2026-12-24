import { unstable_cache } from "next/cache";
import { getDifficultyLevel } from "@/features/bill-difficulty/server/loaders/get-difficulty-level";
import type { DifficultyLevelEnum } from "@/features/bill-difficulty/shared/types";
import {
  type BillResultRow,
  findBillResultRowsGroupedByDietSession,
} from "@/features/bills/server/repositories/bill-repository";
import { CACHE_TAGS } from "@/lib/cache-tags";
import type { DietSession } from "../../shared/types";
import {
  type BillBreakdown,
  emptyBillBreakdown,
  summarizeBillBreakdown,
} from "../../shared/utils/bill-breakdown";
import {
  type SessionResultsSummary,
  summarizeSessionResults,
} from "../../shared/utils/session-summary";
import { getAllDietSessions } from "./get-all-diet-sessions";

export type SessionArchiveItem = {
  session: DietSession;
  billCount: number;
  splitVoteCount: number;
  /** 議決の結果の内訳（可決・否決など） */
  summary: SessionResultsSummary;
  /** 議案・請願・陳情・選挙・番号の無い議事に分けた数と結果の内訳 */
  breakdown: BillBreakdown;
};

/**
 * 会期の一覧（任期ごとのまとめ）用に、全会期を開始日の新しい順に、
 * それぞれの公開済み議案数・議決の結果の内訳・賛否が分かれた議案数とあわせて取得する
 */
export async function getSessionArchive(): Promise<SessionArchiveItem[]> {
  const difficultyLevel = await getDifficultyLevel();
  const [sessions, summaries] = await Promise.all([
    getAllDietSessions(),
    _getCachedSummariesByDietSession(difficultyLevel),
  ]);

  return sessions.map((session) => {
    const entry = summaries[session.id];
    const summary = entry?.summary ?? summarizeSessionResults([]);
    return {
      session,
      billCount: summary.total,
      splitVoteCount: summary.splitCount,
      summary,
      breakdown: entry?.breakdown ?? emptyBillBreakdown(),
    };
  });
}

interface SessionSummaries {
  summary: SessionResultsSummary;
  breakdown: BillBreakdown;
}

/** 会期ごとの議案の行を、議決の結果の内訳にまとめる */
function summarizeRows(rows: BillResultRow[]): SessionSummaries {
  return {
    summary: summarizeSessionResults(
      rows.map((row) => ({
        status: row.status,
        status_note: row.status_note,
        // 内訳の計算は賛否データの有無だけを見る
        member_votes: row.hasMemberVotes ? {} : null,
      }))
    ),
    breakdown: summarizeBillBreakdown(rows),
  };
}

// unstable_cache はキャッシュ結果をJSONシリアライズするため、Map ではなく
// プレーンオブジェクト（Record）で返す。
// 返す形を変えたときは、古い形のキャッシュを読まないようにキーを変える
const _getCachedSummariesByDietSession = unstable_cache(
  async (
    difficultyLevel: DifficultyLevelEnum
  ): Promise<Record<string, SessionSummaries>> => {
    const rows = await findBillResultRowsGroupedByDietSession(difficultyLevel);
    return Object.fromEntries(
      [...rows].map(([sessionId, list]) => [sessionId, summarizeRows(list)])
    );
  },
  ["session-archive-bill-summaries-v2"],
  {
    revalidate: 86400, // 1日（データの更新は /api/revalidate のタグで即時に反映する）
    tags: [CACHE_TAGS.BILLS],
  }
);
