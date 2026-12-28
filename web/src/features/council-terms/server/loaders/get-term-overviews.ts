import "server-only";

import { getSessionArchive } from "@/features/diet-sessions/server/loaders/get-session-archive";
import {
  type CouncilTerm,
  getCouncilTermById,
  termForDate,
} from "@/features/general-questions/shared/utils/council-terms";
import {
  TERM_ROSTERS,
  type TermRoster,
} from "@/features/members/shared/utils/term-rosters";
import {
  sumTermResults,
  type TermOverviewBase,
} from "../../shared/utils/term-overview";

export interface TermOverview extends TermOverviewBase {
  term: CouncilTerm;
  roster: TermRoster;
}

/**
 * 7つの任期（新しい順。先頭は令和8年12月24日からの今の任期）それぞれに、
 * その任期の会期と議案の数をまとめる。会期は開始日で任期に分ける（12月24日からは次の任期）
 */
export async function getTermOverviews(): Promise<TermOverview[]> {
  const items = await getSessionArchive();
  return TERM_ROSTERS.flatMap((roster) => {
    const term = getCouncilTermById(roster.id);
    if (!term) return [];
    const sessions = items.filter(
      (item) => termForDate(item.session.start_date)?.id === roster.id
    );
    return [{ term, roster, ...sumTermResults(roster, sessions) }];
  });
}

/** 1つの任期のまとめ。無ければ null */
export async function getTermOverview(
  termId: string
): Promise<TermOverview | null> {
  const overviews = await getTermOverviews();
  return overviews.find((o) => o.roster.id === termId) ?? null;
}
