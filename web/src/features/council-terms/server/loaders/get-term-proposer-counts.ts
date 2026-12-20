import "server-only";

import { getBillsLite } from "@/features/bills/server/loaders/get-bills";
import { getAllDietSessions } from "@/features/diet-sessions/server/loaders/get-all-diet-sessions";
import type { ProposerType } from "@/features/members/shared/utils/proposer";
import {
  buildTermIdBySessionId,
  countProposersInTerm,
  proposerFromTags,
} from "@/features/search/shared/utils/term-proposer";

/**
 * 任期の中の、提出者の区分（市長提出・議員提出・委員会提出）ごとの議案の数。
 * 議案の検索（/search?term=&proposer=）の絞り込みと同じデータ・同じ決め方で数える
 * （会期の初日で任期に分け、提出者はタグで決める）
 */
export async function getTermProposerCounts(
  termId: string
): Promise<Record<ProposerType, number>> {
  const [bills, sessions] = await Promise.all([
    getBillsLite(),
    getAllDietSessions(),
  ]);
  const termIdBySessionId = buildTermIdBySessionId(sessions);
  return countProposersInTerm(
    bills.map((bill) => ({
      termId: bill.diet_session_id
        ? (termIdBySessionId.get(bill.diet_session_id) ?? null)
        : null,
      proposer: proposerFromTags(bill.tags.map((tag) => tag.label)),
    })),
    termId
  );
}
