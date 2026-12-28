import {
  formatJapaneseEraDate,
  parseJapaneseEraDate,
} from "@/lib/utils/japanese-era";
import {
  getProfileRoster,
  type ProfileTermRoster,
} from "../data/member-profiles";
import { getPastTerm } from "../data/member-terms";
import { TERM_ROSTERS, type TermRoster } from "./term-rosters";

/**
 * 合併（平成18年3月）からの歴代の議長・副議長を、任期ごとにまとめたもの。
 * 前の5期は member-terms.ts の各議員の roles、令和4年12月からの任期と今の任期は member-profiles.ts の
 * presidingOfficers から作る
 */

export type PresidingRole = "議長" | "副議長";

export const PRESIDING_ROLES: readonly PresidingRole[] = ["議長", "副議長"];

export interface PresidingOfficer {
  role: PresidingRole;
  /** 議員ページのキー */
  key: string;
  fullName: string;
  /** 就任の日（表示用。「平成18年4月4日」の形） */
  from: string;
  /** 退任の日（表示用）。任期の終わりまで務めた人は任期の終わりの日、務めている途中なら null */
  to: string | null;
  /** 就任・退任の日（ISO 形式）。読めなければ null */
  fromDate: string | null;
  toDate: string | null;
  /** 替わった理由（「辞職を許可」「任期満了」「議会の解散」）。務めている途中なら null */
  endReason: string | null;
  sources: string[];
}

export interface TermPresidingOfficers {
  roster: TermRoster;
  /** 期の最初の会議の日（議長・副議長の選挙の日、ISO 形式） */
  firstSittingOn: string;
  /** 就任の順 */
  chairs: PresidingOfficer[];
  viceChairs: PresidingOfficer[];
}

/** 任期の終わりまで務めた人の、終わり方。合併直後の在任特例の期は解散で終わった */
function termEndReason(termId: string): string {
  return termId === "2006-03" ? "議会の解散" : "任期満了";
}

/** 「平成20年12月16日（辞職を許可）」を日付と理由に分ける */
export function splitRoleDate(text: string): {
  date: string;
  note: string | null;
} {
  const match = /^(.+?日)(?:（(.+)）)?$/.exec(text);
  return match
    ? { date: match[1], note: match[2] ?? null }
    : { date: text, note: null };
}

function byFrom(a: PresidingOfficer, b: PresidingOfficer): number {
  return (a.fromDate ?? "").localeCompare(b.fromDate ?? "");
}

function isPresidingRole(role: string): role is PresidingRole {
  return role === "議長" || role === "副議長";
}

function pastOfficers(roster: TermRoster): PresidingOfficer[] {
  const term = getPastTerm(roster.id);
  if (!term) return [];
  const endLabel = formatJapaneseEraDate(term.endsOn) ?? term.endsOn;
  return term.members.flatMap((member) =>
    member.roles.flatMap((role) => {
      if (!isPresidingRole(role.role) || !role.from) return [];
      const end = role.to ? splitRoleDate(role.to) : null;
      const to = end?.date ?? endLabel;
      return [
        {
          role: role.role,
          key: member.key,
          fullName: member.fullName,
          from: role.from,
          to,
          fromDate: parseJapaneseEraDate(role.from),
          toDate: parseJapaneseEraDate(to),
          endReason: end ? end.note : termEndReason(term.id),
          sources: [...role.sources],
        },
      ];
    })
  );
}

/**
 * 名簿から写した任期（令和4年12月からの任期と今の任期）の議長・副議長。
 * to は「辞職が許可された日」（PresidingOfficerTerm の決まり）。to の無い人は、
 * 今の任期なら務めている途中、終わった任期なら任期満了まで務めた
 */
function profileOfficers(
  roster: TermRoster,
  profile: ProfileTermRoster
): PresidingOfficer[] {
  const nameByKey = new Map(roster.members.map((m) => [m.key, m.fullName]));
  const endLabel = formatJapaneseEraDate(roster.endsOn) ?? roster.endsOn;
  return profile.presidingOfficers.map((term) => {
    const to = term.to ?? (roster.isCurrent ? null : endLabel);
    return {
      role: term.role,
      key: term.memberKey,
      fullName: nameByKey.get(term.memberKey) ?? term.memberKey,
      from: term.from,
      to,
      fromDate: parseJapaneseEraDate(term.from),
      toDate: to ? parseJapaneseEraDate(to) : null,
      endReason: term.to
        ? "辞職を許可"
        : roster.isCurrent
          ? null
          : termEndReason(roster.id),
      sources: term.sources.map((s) => s.label),
    };
  });
}

/** 7つの任期の議長・副議長。新しい任期から */
export function listPresidingOfficers(): TermPresidingOfficers[] {
  return TERM_ROSTERS.map((roster) => {
    const profile = getProfileRoster(roster.id);
    const officers = profile
      ? profileOfficers(roster, profile)
      : pastOfficers(roster);
    return {
      roster,
      firstSittingOn: profile
        ? profile.firstSittingOn
        : (getPastTerm(roster.id)?.firstSittingOn ?? roster.startsOn),
      chairs: officers.filter((o) => o.role === "議長").sort(byFrom),
      viceChairs: officers.filter((o) => o.role === "副議長").sort(byFrom),
    };
  });
}

/**
 * 議長（または副議長）が切れ目なくつながっているかを確かめ、つながらない所を返す。
 * 最初の人は期の最初の会議の日に就任し、次の人は前の人が退任した日に就任し、
 * 最後の人は任期の終わりまで（今の任期なら務めている途中）であること
 */
export function findPresidingGaps(
  officers: readonly PresidingOfficer[],
  firstSittingOn: string,
  roster: Pick<TermRoster, "endsOn" | "isCurrent">
): string[] {
  const gaps: string[] = [];
  if (officers.length === 0) return ["記録なし"];
  if (officers[0].fromDate !== firstSittingOn) {
    gaps.push(
      `最初の就任 ${officers[0].fromDate} ≠ 最初の会議 ${firstSittingOn}`
    );
  }
  officers.forEach((officer, index) => {
    const next = officers[index + 1];
    if (next && officer.toDate !== next.fromDate) {
      gaps.push(
        `${officer.fullName} の退任 ${officer.toDate} ≠ ${next.fullName} の就任 ${next.fromDate}`
      );
    }
  });
  const last = officers.at(-1);
  const expectedEnd = roster.isCurrent ? null : roster.endsOn;
  if (last && last.toDate !== expectedEnd) {
    gaps.push(
      `${last.fullName} の退任 ${last.toDate} ≠ 任期の終わり ${expectedEnd}`
    );
  }
  return gaps;
}
