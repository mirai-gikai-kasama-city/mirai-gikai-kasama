import { parseJapaneseEraDate } from "@/lib/utils/japanese-era";
import {
  CURRENT_PROFILE_ROSTER,
  getMemberProfile,
  PROFILE_ROSTERS,
  type ProfileTermRoster,
  presidingOfficerTermsOf,
  toMemberKey,
} from "../data/member-profiles";
import {
  type CouncilTerm,
  PAST_TERMS,
  type TermMember,
} from "../data/member-terms";

/**
 * 7つの任期（合併直後の在任特例〜今の任期）の議員を、同じ形にそろえたもの。
 * 前の5期は member-terms.ts、令和4年12月からの任期と今の任期は member-profiles.ts
 * （名簿の議員・途中就任・途中退任）から作る。
 * 任期ごとのまとめ（一般質問の回数など）と、議員ページの「これまでの任期」で使う
 */

/** 今の任期の id（令和8年12月24日〜令和12年12月23日） */
export const CURRENT_TERM_ID = CURRENT_PROFILE_ROSTER.id;

/** 議長だった期間（ISO 形式、両端を含む） */
export interface ChairPeriod {
  from: string;
  to: string;
}

export interface TermRosterMember {
  /** 空白なしのフルネーム（議員ページのキー） */
  key: string;
  fullName: string;
  /** ふりがな。資料に無ければ null */
  reading: string | null;
  /** 期の初めの議席（途中で就任した人は指定された議席。名簿から写した任期は名簿の議席、退任した人は退任時の議席） */
  seat: number | null;
  /** 補欠選挙の投票日（表示用）。期の初めからの人は null */
  joinedOn: string | null;
  /** 退任した日（表示用）。期の終わりまでの人は null */
  leftOn: string | null;
  /** 在任の始まりと終わり（ISO 形式）。補欠選挙で入った人は投票日から、退任した人は退任の日まで */
  servedFrom: string;
  servedTo: string;
  /** 議長だった期間。いつからかの資料が無い今の議長は入らない（isChairNow を見る） */
  chairPeriods: ChairPeriod[];
  /** 今の任期の名簿で議長だが、議長になった日がこのサイトの資料に無い */
  isChairNow: boolean;
}

export interface TermRoster {
  id: string;
  /** 例: 「平成30年12月〜令和4年12月」 */
  label: string;
  startsOn: string;
  endsOn: string;
  isCurrent: boolean;
  /** 議員定数。資料に無ければ null */
  seats: number | null;
  /** 定数についての補足（前の期と、定数が変わった今の任期） */
  seatsNote: string | null;
  /** 議席の順（期の初めからの人 → 途中で就任した人） */
  members: TermRosterMember[];
}

/** 役職の「から」「まで」の文（「平成20年12月16日（辞職を許可）」など）から日付を読む */
function roleDate(text: string | null, fallback: string): string {
  return (text && parseJapaneseEraDate(text)) ?? fallback;
}

function fromPastMember(
  term: CouncilTerm,
  member: TermMember
): TermRosterMember {
  const joinedDate = member.joined
    ? (parseJapaneseEraDate(member.joined.byElectionDay) ??
      member.joined.seatAssignedOn)
    : null;
  // 退任の日が資料に無い人は、表示用の文の日付（辞職願の日など）で区切る
  const leftDate = member.left
    ? (member.left.date ?? parseJapaneseEraDate(member.left.on))
    : null;
  return {
    key: member.key,
    fullName: member.fullName,
    reading: member.reading,
    seat: member.initialSeat ?? member.joined?.seat ?? null,
    joinedOn: member.joined?.byElectionDay ?? null,
    leftOn: member.left?.on ?? null,
    servedFrom: joinedDate ?? term.startsOn,
    servedTo: leftDate ?? term.endsOn,
    chairPeriods: member.roles
      .filter((role) => role.role === "議長")
      .map((role) => ({
        from: roleDate(role.from, term.startsOn),
        to: roleDate(role.to, term.endsOn),
      })),
    isChairNow: false,
  };
}

function bySeat(a: TermRosterMember, b: TermRosterMember): number {
  const joinedA = a.joinedOn ? 1 : 0;
  const joinedB = b.joinedOn ? 1 : 0;
  return (
    joinedA - joinedB ||
    (a.seat ?? Number.MAX_SAFE_INTEGER) - (b.seat ?? Number.MAX_SAFE_INTEGER)
  );
}

function pastRoster(term: CouncilTerm): TermRoster {
  return {
    id: term.id,
    label: term.label,
    startsOn: term.startsOn,
    endsOn: term.endsOn,
    isCurrent: false,
    seats: term.seats,
    seatsNote: term.seatsNote,
    members: term.members.map((m) => fromPastMember(term, m)).sort(bySeat),
  };
}

/** 名簿から写した任期の、議長だった期間（presidingOfficers から） */
function profileChairPeriods(
  roster: ProfileTermRoster,
  key: string
): ChairPeriod[] {
  const { startsOn, endsOn } = roster;
  return presidingOfficerTermsOf(key, roster)
    .filter((term) => term.role === "議長")
    .map((term) => ({
      from: roleDate(term.from, startsOn),
      to: roleDate(term.to, endsOn),
    }));
}

function profileRoster(roster: ProfileTermRoster): TermRoster {
  const { startsOn, endsOn, label } = roster;
  const joinByKey = new Map(roster.midTermJoins.map((j) => [j.memberKey, j]));
  const serving: TermRosterMember[] = Object.entries(roster.profiles).map(
    ([key, profile]) => {
      const join = joinByKey.get(key);
      const chairPeriods = profileChairPeriods(roster, key);
      return {
        key,
        fullName: profile.fullName,
        reading: profile.reading,
        seat: profile.seat,
        joinedOn: join?.byElectionDay ?? null,
        leftOn: null,
        servedFrom:
          (join && parseJapaneseEraDate(join.byElectionDay)) ?? startsOn,
        servedTo: endsOn,
        chairPeriods,
        // 議長になった日が分かっていれば期間で数えるので、断りを出す印は立てない
        isChairNow: profile.role === "議長" && chairPeriods.length === 0,
      };
    }
  );
  const departed: TermRosterMember[] = roster.departedMembers.map((member) => ({
    key: toMemberKey(member.fullName),
    fullName: member.fullName,
    reading: member.reading,
    seat: member.seat,
    joinedOn: null,
    leftOn: member.leftOn,
    servedFrom: startsOn,
    servedTo: parseJapaneseEraDate(member.leftOn) ?? endsOn,
    chairPeriods: profileChairPeriods(roster, toMemberKey(member.fullName)),
    isChairNow: false,
  }));
  return {
    id: roster.id,
    label,
    startsOn,
    endsOn,
    isCurrent: roster.id === CURRENT_TERM_ID,
    seats: roster.councilSeats,
    seatsNote: roster.councilSeatsNote,
    members: [...serving, ...departed].sort(bySeat),
  };
}

/** 7つの任期。新しい順（今の任期、令和4年12月からの任期、前の5期） */
export const TERM_ROSTERS: readonly TermRoster[] = [
  ...PROFILE_ROSTERS.map(profileRoster),
  ...[...PAST_TERMS].reverse().map(pastRoster),
];

/** 任期の id から任期を引く。無ければ null */
export function getTermRoster(id: string): TermRoster | null {
  return TERM_ROSTERS.find((term) => term.id === id) ?? null;
}

/** どれかの任期にいた議員のキー（議員ページを持つ議員） */
export const ALL_MEMBER_KEYS: ReadonlySet<string> = new Set(
  TERM_ROSTERS.flatMap((term) => term.members.map((m) => m.key))
);

/** 前の任期までの議員（今は議員でない人）の1人分 */
export interface PastMemberEntry {
  key: string;
  fullName: string;
  /** いちばん最後に在籍した任期での着任日（ISO 形式。任期の初めからなら任期の始まり、補欠選挙なら投票日） */
  lastJoinedOn: string;
  /** その任期の議席 */
  seat: number | null;
}

/**
 * 今は議員でない、前の任期までに在籍した議員（在任特例の議員、任期の途中で退任した人を含む）。
 * 着任日の新しい順（何期も務めた議員は、最後の任期の着任日）。着任日が同じ人どうしは、その任期の議席の順
 */
export function listPastMembersByLastJoined(): PastMemberEntry[] {
  const byKey = new Map<string, PastMemberEntry>();
  // TERM_ROSTERS は新しい順なので、最初に出てきた任期がその議員の最後の任期
  for (const roster of TERM_ROSTERS) {
    for (const member of roster.members) {
      if (isCurrentMember(member.key) || byKey.has(member.key)) continue;
      byKey.set(member.key, {
        key: member.key,
        fullName: member.fullName,
        lastJoinedOn: member.servedFrom,
        seat: member.seat,
      });
    }
  }
  return [...byKey.values()].sort(
    (a, b) =>
      b.lastJoinedOn.localeCompare(a.lastJoinedOn) ||
      (a.seat ?? Number.MAX_SAFE_INTEGER) - (b.seat ?? Number.MAX_SAFE_INTEGER)
  );
}

/** 現職の議員か（今の名簿に載っているか） */
export function isCurrentMember(key: string): boolean {
  return getMemberProfile(key) !== null;
}

/** ある議員が在任した任期（新しい順）と、その任期での記録 */
export interface MemberTermEntry {
  roster: TermRoster;
  member: TermRosterMember;
}

export function listMemberTerms(key: string): MemberTermEntry[] {
  return TERM_ROSTERS.flatMap((roster) => {
    const member = roster.members.find((m) => m.key === key);
    return member ? [{ roster, member }] : [];
  });
}

/**
 * 任期の中で、途中で就任した人・退任した人の数と、期の初めの人数
 */
export function countTermChanges(roster: TermRoster): {
  initial: number;
  joined: number;
  left: number;
} {
  return {
    initial: roster.members.filter((m) => m.joinedOn === null).length,
    joined: roster.members.filter((m) => m.joinedOn !== null).length,
    left: roster.members.filter((m) => m.leftOn !== null).length,
  };
}
