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
 * - 議長だった定例会は分母から外す（議長は慣例で一般質問をしていない。会議規則で禁じられてはいない）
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

/**
 * 2つのまとまりに分けて並べる（12/20 運営者の指示）。
 * - 上: 分母（機会）がその任期の定例会の数と同じ人（任期中ずっと在任し、議長でもなかった人）
 * - 下: 分母がそれより少ない人（途中で就任・退任した人、議長だった人など）
 *
 * それぞれの中は一般質問の回数が多い順。同じ回数なら分母（機会）が少ない人を先に、
 * それも同じなら元の並び（名簿の順）のまま。
 * 機会が無かった人（議長など）は最後に回す。
 * 下のまとまりの中も回数の多い順（12/20 運営者が今のままでよいとした）
 */
export function sortByQuestionCount(
  members: readonly MemberQuestionCount[],
  sessionCount: number
): MemberQuestionCount[] {
  const partial = (count: MemberQuestionCount) =>
    count.possible < sessionCount ? 1 : 0;
  return members
    .map((count, index) => ({ count, index }))
    .sort((a, b) => {
      const noChanceA = a.count.possible === 0 ? 1 : 0;
      const noChanceB = b.count.possible === 0 ? 1 : 0;
      return (
        partial(a.count) - partial(b.count) ||
        noChanceA - noChanceB ||
        b.count.asked - a.count.asked ||
        a.count.possible - b.count.possible ||
        a.index - b.index
      );
    })
    .map(({ count }) => count);
}

/**
 * sortByQuestionCount の並びのまま、上のまとまり（full）と下のまとまり（partial）に分けて返す。
 * 画面では下のまとまりの前に小見出しを入れる（12/20 運営者の指示）
 */
export function splitByQuestionCount(
  members: readonly MemberQuestionCount[],
  sessionCount: number
): { full: MemberQuestionCount[]; partial: MemberQuestionCount[] } {
  const sorted = sortByQuestionCount(members, sessionCount);
  return {
    full: sorted.filter((count) => count.possible >= sessionCount),
    partial: sorted.filter((count) => count.possible < sessionCount),
  };
}

/** ゲージの長さ（%）。「〇回中〇回」の割合。機会が無ければ 0 */
export function questionGaugePercent(count: MemberQuestionCount): number {
  if (count.possible === 0) return 0;
  return Math.min(100, Math.round((count.asked / count.possible) * 100));
}
