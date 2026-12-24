import { NEW_TERM_ID } from "@/features/general-questions/shared/utils/council-terms";

/**
 * 令和8年12月24日から始まった新しい任期の議員一覧（名簿はまだ載せていない）。
 * 任期の切り替えのボタンは COUNCIL_TERMS の shortLabel（「今の任期（準備中）」）で出し、
 * 押した先（/members/terms/2026-12）は準備中のページにする（本番・手元・試し公開のどこでも）。
 * 名簿を載せるときは member-terms.ts・term-rosters.ts の側に移し、ここを消す
 */

/** 準備中のページに出す文（仮） */
export const NEW_TERM_PREPARING_MESSAGE =
  "令和8年12月24日からの任期の議員一覧は準備中です。";

/** 新しい任期（議員一覧は準備中）の id か */
export function isNewTermId(termId: string): boolean {
  return termId === NEW_TERM_ID;
}
