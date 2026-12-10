import { parseJapaneseEraDate } from "@/lib/utils/japanese-era";
import {
  COUNCIL_SEATS,
  DEPARTED_MEMBERS,
  getMemberProfile,
  MEMBER_PROFILES,
  MID_TERM_JOINS,
  presidingOfficerTermsOf,
  toMemberKey,
} from "../data/member-profiles";
import {
  type CouncilTerm,
  PAST_TERMS,
  type TermMember,
} from "../data/member-terms";

/**
 * 6つの任期（合併直後の在任特例〜今の任期）の議員を、同じ形にそろえたもの。
 * 前の5期は member-terms.ts、今期は member-profiles.ts（現職・途中就任・途中退任）から作る。
 * 任期ごとのまとめ（一般質問の回数など）と、議員ページの「これまでの任期」で使う
 */

/** 今の任期の id */
export const CURRENT_TERM_ID = "2022-12";

/** 今の任期（令和4年12月24日〜令和8年12月23日） */
const CURRENT_TERM_PERIOD = {
  startsOn: "2022-12-24",
  endsOn: "2026-12-23",
  label: "令和4年12月〜令和8年12月",
} as const;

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
  /** 期の初めの議席（途中で就任した人は指定された議席。今期は今の議席、退任した人は退任時の議席） */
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
  /** 定数についての補足（前の期だけ） */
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

/** 今期の議長だった期間（会議録で確かめた CURRENT_TERM_PRESIDING_OFFICERS から） */
function currentChairPeriods(key: string): ChairPeriod[] {
  const { startsOn, endsOn } = CURRENT_TERM_PERIOD;
  return presidingOfficerTermsOf(key)
    .filter((term) => term.role === "議長")
    .map((term) => ({
      from: roleDate(term.from, startsOn),
      to: roleDate(term.to, endsOn),
    }));
}

function currentRoster(): TermRoster {
  const { startsOn, endsOn, label } = CURRENT_TERM_PERIOD;
  const joinByKey = new Map(MID_TERM_JOINS.map((j) => [j.memberKey, j]));
  const serving: TermRosterMember[] = Object.entries(MEMBER_PROFILES).map(
    ([key, profile]) => {
      const join = joinByKey.get(key);
      const chairPeriods = currentChairPeriods(key);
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
  const departed: TermRosterMember[] = DEPARTED_MEMBERS.map((member) => ({
    key: toMemberKey(member.fullName),
    fullName: member.fullName,
    reading: member.reading,
    seat: member.seat,
    joinedOn: null,
    leftOn: member.leftOn,
    servedFrom: startsOn,
    servedTo: parseJapaneseEraDate(member.leftOn) ?? endsOn,
    chairPeriods: currentChairPeriods(toMemberKey(member.fullName)),
    isChairNow: false,
  }));
  return {
    id: CURRENT_TERM_ID,
    label,
    startsOn,
    endsOn,
    isCurrent: true,
    seats: COUNCIL_SEATS,
    seatsNote: null,
    members: [...serving, ...departed].sort(bySeat),
  };
}

/** 6つの任期。新しい順 */
export const TERM_ROSTERS: readonly TermRoster[] = [
  currentRoster(),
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
  /** ふりがな。どの任期の資料にも無ければ null */
  reading: string | null;
}

/**
 * 今は議員でない、前の任期までに在籍した議員（在任特例の議員、今期の途中で退任した人を含む）。
 * ふりがなの五十音順に並べ、ふりがなの資料が無い人は最後に、新しい任期の議席の順でまとめる
 */
export function listPastMembersByReading(): PastMemberEntry[] {
  const byKey = new Map<string, PastMemberEntry>();
  for (const roster of TERM_ROSTERS) {
    for (const member of roster.members) {
      if (isCurrentMember(member.key)) continue;
      const entry = byKey.get(member.key);
      if (entry) {
        entry.reading = entry.reading ?? member.reading;
      } else {
        byKey.set(member.key, {
          key: member.key,
          fullName: member.fullName,
          reading: member.reading,
        });
      }
    }
  }
  const entries = [...byKey.values()];
  const withReading = entries
    .filter((entry) => entry.reading !== null)
    .sort((a, b) => (a.reading ?? "").localeCompare(b.reading ?? "", "ja"));
  const withoutReading = entries.filter((entry) => entry.reading === null);
  return [...withReading, ...withoutReading];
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
