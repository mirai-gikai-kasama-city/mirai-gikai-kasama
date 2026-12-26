import { unstable_cache } from "next/cache";
import { cache } from "react";
import { getDifficultyLevel } from "@/features/bill-difficulty/server/loaders/get-difficulty-level";
import type { DifficultyLevelEnum } from "@/features/bill-difficulty/shared/types";
import { CACHE_TAGS } from "@/lib/cache-tags";
import type { BillCardItem, BillsByTag } from "../../shared/types";
import { toBillCardItem } from "../../shared/utils/bill-card-item";
import { mapBillsTagRowsToBills } from "../../shared/utils/map-bills-tag-rows";
import {
  findBillIdsWithPublicInterview,
  findPublishedBillsByTag,
  findTagById,
} from "../repositories/bill-repository";

type TagBillCards = Pick<BillsByTag, "tag"> & { bills: BillCardItem[] };

/**
 * 指定タグに紐づく公開済み議案を、全会期を横断して議決日の新しい順に取得する
 * （「すべて見る」ページ用。ホームページのタグ横断セクションとは異なり件数制限なし）
 *
 * 議案の多いタグでもページとキャッシュが重くならないよう、カードの表示に使う項目だけにする。
 * それでも2,000件を超えるようなタグは1件2MBの上限を超えてここには保存されないことがあるが、
 * ページ自体が1日キャッシュされるため、DBから読むのはページを作り直すときだけになる。
 * React cache() で、generateMetadata とページ本体からの二重の読み取りを1回にまとめる
 */
export const getBillsByTag = cache(
  async (tagId: string): Promise<TagBillCards | null> => {
    const difficultyLevel = await getDifficultyLevel();
    return _getCachedBillsByTag(tagId, difficultyLevel);
  }
);

const _getCachedBillsByTag = unstable_cache(
  async (
    tagId: string,
    difficultyLevel: DifficultyLevelEnum
  ): Promise<TagBillCards | null> => {
    // タグ情報と議案データは互いに依存しないため並列取得する
    const [tag, data] = await Promise.all([
      findTagById(tagId),
      findPublishedBillsByTag(tagId, difficultyLevel, null),
    ]);

    if (!tag || !data) {
      return null;
    }

    const bills = mapBillsTagRowsToBills(data);
    const interviewBillIds = await findBillIdsWithPublicInterview(
      bills.map((b) => b.id)
    );

    return {
      tag: {
        id: tag.id,
        label: tag.label,
        description: tag.description ?? undefined,
        priority: -1,
      },
      bills: bills.map((bill) =>
        toBillCardItem({
          ...bill,
          hasPublicInterview: interviewBillIds.has(bill.id),
        })
      ),
    };
  },
  // キャッシュはデプロイをまたいで残るため、保存する形を変えるときはキーも変える
  ["bills-by-tag-cards"],
  {
    revalidate: 86400, // 1日（データの更新は /api/revalidate のタグで即時に反映する）
    tags: [CACHE_TAGS.BILLS, CACHE_TAGS.INTERVIEW_CONFIGS],
  }
);
