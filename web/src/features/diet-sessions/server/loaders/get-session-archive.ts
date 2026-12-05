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
    const summary = summaries[session.id] ?? summarizeSessionResults([]);
    return {
      session,
      billCount: summary.total,
      splitVoteCount: summary.splitCount,
      summary,
    };
  });
}

/** 会期ごとの議案の行を、議決の結果の内訳にまとめる */
function summarizeRows(rows: BillResultRow[]): SessionResultsSummary {
  return summarizeSessionResults(
    rows.map((row) => ({
      status: row.status,
      status_note: row.status_note,
      // 内訳の計算は賛否データの有無だけを見る
      member_votes: row.hasMemberVotes ? {} : null,
    }))
  );
}

// unstable_cache はキャッシュ結果をJSONシリアライズするため、Map ではなく
// プレーンオブジェクト（Record）で返す
const _getCachedSummariesByDietSession = unstable_cache(
  async (
    difficultyLevel: DifficultyLevelEnum
  ): Promise<Record<string, SessionResultsSummary>> => {
    const rows = await findBillResultRowsGroupedByDietSession(difficultyLevel);
    return Object.fromEntries(
      [...rows].map(([sessionId, list]) => [sessionId, summarizeRows(list)])
    );
  },
  ["session-archive-bill-summaries"],
  {
    revalidate: 86400, // 1日（データの更新は /api/revalidate のタグで即時に反映する）
    tags: [CACHE_TAGS.BILLS],
  }
);
