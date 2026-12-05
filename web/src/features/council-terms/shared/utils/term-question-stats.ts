import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { termForSessionKey } from "@/features/general-questions/shared/utils/council-terms";
import {
  compactMemberName,
  groupQuestionsBySession,
} from "@/features/general-questions/shared/utils/group-questions";
import type {
  TermRoster,
  TermRosterMember,
} from "@/features/members/shared/utils/term-rosters";

/** 任期の中で一般質問があった定例会1つ */
export interface TermQuestionSession {
  sessionKey: string;
  sessionName: string;
  /** 一般質問の最初の日。通告だけで日付がまだ無ければ null */
  firstDate: string | null;
}

/** 議員1人の、任期の中の一般質問の回数 */
export interface MemberQuestionCount {
  member: TermRosterMember;
  /** 一般質問をした定例会の数 */
  asked: number;
  /**
   * 分母: 在任中に一般質問があった定例会のうち、議長でなかった定例会の数。
   * 補欠選挙で入った人・途中で退任した人は、在任中の分だけを数える
   */
  possible: number;
  /** 議長だったので分母から外した定例会の数 */
  chairSkipped: number;
}

export interface TermQuestionStats {
  /** その任期に一般質問があった定例会（古い順） */
  sessions: TermQuestionSession[];
  /** 議員ごとの回数（名簿の並び） */
  members: MemberQuestionCount[];
}

/** 日付が期間に入るか（両端を含む） */
function within(date: string, from: string, to: string): boolean {
  return from <= date && date <= to;
}

/**
 * 任期の議員ごとに「一般質問があった定例会〇回のうち〇回質問した」を数える。
 *
 * - 分母は 16 と決め打ちせず、その任期に一般質問があった定例会を数える
 *   （平成23年第1回定例会は震災で一般質問が中止になったので、記録が無く数に入らない）
 * - 期の途中で入った人・出た人は、在任中に開かれた分だけを分母にする
 * - 議長だった定例会は分母から外す（議長は一般質問をしない）
 * - 日付がまだ無い定例会（通告だけ出ている会期）は任期の終わりの日として扱い、
 *   その時点で在任している人の分母に入れる
 */
export function countTermQuestions(
  roster: TermRoster,
  records: readonly GeneralQuestionRecord[]
): TermQuestionStats {
  const inTerm = records.filter(
    (record) => termForSessionKey(record.sessionKey)?.id === roster.id
  );
  const sessions: TermQuestionSession[] = groupQuestionsBySession(inTerm)
    .map((group) => ({
      sessionKey: group.sessionKey,
      sessionName: group.sessionName,
      firstDate: group.firstDate,
    }))
    .reverse();

  const askedKeys = new Map<string, Set<string>>();
  for (const record of inTerm) {
    const key = compactMemberName(record.memberName);
    const set = askedKeys.get(key) ?? new Set<string>();
    set.add(record.sessionKey);
    askedKeys.set(key, set);
  }

  const members = roster.members.map((member) => {
    let possible = 0;
    let chairSkipped = 0;
    for (const session of sessions) {
      const date = session.firstDate ?? roster.endsOn;
      if (!within(date, member.servedFrom, member.servedTo)) continue;
      if (member.chairPeriods.some((p) => within(date, p.from, p.to))) {
        chairSkipped += 1;
      } else {
        possible += 1;
      }
    }
    return {
      member,
      asked: askedKeys.get(member.key)?.size ?? 0,
      possible,
      chairSkipped,
    };
  });

  return { sessions, members };
}
