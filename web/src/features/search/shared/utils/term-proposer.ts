import { termForDate } from "@/features/general-questions/shared/utils/council-terms";
import {
  isProposerType,
  PROPOSER_LABELS,
  PROPOSER_TYPES,
  type ProposerType,
} from "@/features/members/shared/utils/proposer";
import { routes } from "@/lib/routes";

/**
 * 会期の id → その会期が入る任期の id。任期は会期の初日で決める
 * （任期ごとのまとめのほかの数と同じ分け方。12月24日からは次の任期）
 */
export function buildTermIdBySessionId(
  sessions: readonly { id: string; start_date: string }[]
): Map<string, string> {
  const map = new Map<string, string>();
  for (const session of sessions) {
    const term = termForDate(session.start_date);
    if (term) map.set(session.id, term.id);
  }
  return map;
}

const TYPE_BY_LABEL = new Map<string, ProposerType>(
  PROPOSER_TYPES.map((type) => [PROPOSER_LABELS[type], type])
);

/**
 * 議案のタグ（「市長提出」「議員提出」「委員会提出」）から提出者の区分を決める。
 * 提出者のタグはシードで getProposerType と同じ決め方で付けている。
 * 請願・陳情、選挙、番号の無い議事には付かないので null
 */
export function proposerFromTags(tags: readonly string[]): ProposerType | null {
  for (const tag of tags) {
    const type = TYPE_BY_LABEL.get(tag);
    if (type) return type;
  }
  return null;
}

interface TermProposerItem {
  termId: string | null;
  proposer: ProposerType | null;
}

/** 任期の中の、提出者の区分ごとの議案の数（0件の区分も返す） */
export function countProposersInTerm(
  items: readonly TermProposerItem[],
  termId: string
): Record<ProposerType, number> {
  const counts: Record<ProposerType, number> = {
    mayor: 0,
    member: 0,
    committee: 0,
  };
  for (const item of items) {
    if (item.termId === termId && item.proposer) counts[item.proposer] += 1;
  }
  return counts;
}

/** 任期と提出者の区分で絞り込む（並び順は入力のまま） */
export function filterByTermAndProposer<T extends TermProposerItem>(
  items: readonly T[],
  termId: string,
  proposer: ProposerType
): T[] {
  return items.filter(
    (item) => item.termId === termId && item.proposer === proposer
  );
}

export interface TermProposerFilter {
  termId: string;
  proposer: ProposerType;
}

/** 議案の検索（/search）で、任期と提出者の区分で絞り込んだ画面の URL */
export function termProposerSearchHref({
  termId,
  proposer,
}: TermProposerFilter): string {
  const params = new URLSearchParams({ term: termId, proposer });
  return `${routes.search()}?${params.toString()}`;
}

/**
 * URL の引数（?term=2022-12&proposer=mayor）を読む。どちらかが無い・知らない値なら null。
 * 任期の id が任期の表にあるかは、表示する側で確かめる
 */
export function readTermProposerFilter(
  params: URLSearchParams
): TermProposerFilter | null {
  const termId = params.get("term");
  const proposer = params.get("proposer");
  if (!termId || !proposer || !isProposerType(proposer)) return null;
  return { termId, proposer };
}
