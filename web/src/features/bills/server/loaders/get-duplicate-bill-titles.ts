import { unstable_cache } from "next/cache";
import { getDifficultyLevel } from "@/features/bill-difficulty/server/loaders/get-difficulty-level";
import type { DifficultyLevelEnum } from "@/features/bill-difficulty/shared/types";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { findDuplicateBillTitles } from "../../shared/utils/bill-seo";
import { findPublishedBillTitles } from "../repositories/bill-repository";

/**
 * 2件以上の議案で同じになっている題名の集合を取得する（議案詳細ページの <title> 用）。
 *
 * Vercel のキャッシュの読み取りは8KBごとに1回と数えられる。議案詳細は約3,500ページあり、
 * 1ページ作るたびに全議案の一覧（getBillsLite、数MB）を読むと無料枠（月100万回）を使い切るため、
 * 判定の結果だけをキャッシュする
 */
export async function getDuplicateBillTitles(): Promise<ReadonlySet<string>> {
  const difficultyLevel = await getDifficultyLevel();
  return new Set(await _getCachedDuplicateBillTitles(difficultyLevel));
}

const _getCachedDuplicateBillTitles = unstable_cache(
  // Set は JSON にできないため、配列で保存する
  async (difficultyLevel: DifficultyLevelEnum): Promise<string[]> => {
    const rows = await findPublishedBillTitles(difficultyLevel);
    return [
      ...findDuplicateBillTitles(
        rows.map((row) => ({
          name: row.name,
          bill_content: row.bill_contents[0],
        }))
      ),
    ];
  },
  ["duplicate-bill-titles"],
  {
    revalidate: 86400, // 1日（データの更新は /api/revalidate のタグで即時に反映する）
    tags: [CACHE_TAGS.BILLS],
  }
);
