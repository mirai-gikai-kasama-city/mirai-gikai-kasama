import type { TermRosterMember } from "@/features/members/shared/utils/term-rosters";
import { formatJapaneseEraDate } from "@/lib/utils/japanese-era";
import type { MemberQuestionCount } from "./term-question-stats";

/** 会期がまだ無い任期（令和8年12月24日からの新しい任期）に出す文（仮） */
export const NO_SESSIONS_YET = "この任期の会期はまだありません。";

/** 「令和4年12月24日〜令和8年12月23日」 */
export function formatTermPeriod(term: {
  startsOn: string;
  endsOn: string;
}): string {
  const from = formatJapaneseEraDate(term.startsOn) ?? term.startsOn;
  const to = formatJapaneseEraDate(term.endsOn) ?? term.endsOn;
  return `${from}〜${to}`;
}

/**
 * 任期の途中で入った・出た議員の在任の断り（期の初めから終わりまでいた人は null）。
 * 補欠選挙で入った人は就任日でなく補欠選挙の投票日で書く
 */
export function describeServedPeriod(
  member: Pick<TermRosterMember, "joinedOn" | "leftOn">
): string | null {
  const parts = [
    member.joinedOn && `${member.joinedOn}の補欠選挙で就任`,
    member.leftOn && `退任：${member.leftOn}`,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join("／") : null;
}

/** 一般質問の回数の表示（「16回中12回」「議長（慣例で一般質問をしていない）」） */
export function formatQuestionCount(count: MemberQuestionCount): string {
  if (count.possible === 0 && count.chairSkipped > 0) {
    return "議長（慣例で一般質問をしていない）";
  }
  if (count.possible === 0) {
    return "在任中に一般質問の機会なし";
  }
  return `${count.possible}回中${count.asked}回`;
}

/** 回数に添える断り（議長だった定例会を除いたことなど）。無ければ null */
export function describeQuestionCountNote(
  count: MemberQuestionCount
): string | null {
  if (count.possible > 0 && count.chairSkipped > 0) {
    return `議長だった${count.chairSkipped}回の定例会は除いています（議長は慣例で一般質問をしていないため）`;
  }
  if (count.member.isChairNow) {
    return "今の議長です（議長は慣例で一般質問をしていない）。議長になった日の資料が無いため、在任中の定例会を全て数えています";
  }
  return null;
}
