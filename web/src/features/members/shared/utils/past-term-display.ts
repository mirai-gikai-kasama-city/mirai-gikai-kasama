import {
  formatJapaneseEraDate,
  parseJapaneseEraDate,
} from "@/lib/utils/japanese-era";
import type {
  Affiliation,
  CouncilTerm,
  TermMember,
} from "../data/member-terms";

/**
 * 前の期（member-terms.ts）の議員を一覧・議員ページに出すときの表示の決まり。
 * 資料に無い項目（null・空）は空欄にせず「記録なし」と出す（運営者の判断 2026-12-05）。
 * ただし役職は、無ければ行そのものを出さない（roleLines）。
 * データそのものは書き換えず、表示の側で扱う
 */

/** 資料に無い項目の表示 */
export const NO_RECORD = "記録なし";

/** その期で最後に確かめた会派・党派。無ければ null */
export function latestAffiliation(member: TermMember): Affiliation | null {
  return member.affiliations.at(-1) ?? null;
}

/** 会派・党派の表示（出典の言葉どおり。無ければ「記録なし」） */
export function affiliationText(member: TermMember): string {
  return latestAffiliation(member)?.asWritten ?? NO_RECORD;
}

/** 党派・会派ごとにまとめるときの名前（会派、無ければ政党、無ければ出典の言葉。無ければ「記録なし」） */
export function factionGroupLabel(member: TermMember): string {
  const aff = latestAffiliation(member);
  if (!aff) return NO_RECORD;
  return aff.faction ?? aff.party ?? aff.asWritten;
}

/**
 * 党派・会派ごとの見せ方を出せる期か。会派の資料が無い人が4分の1を超える期は、
 * まとめると「記録なし」ばかりになるので出さない
 */
export function hasFactionView(term: CouncilTerm): boolean {
  const missing = term.members.filter((m) => m.affiliations.length === 0);
  return missing.length * 4 <= term.members.length;
}

/** 会派の資料が無い人の数 */
export function countMissingAffiliations(term: CouncilTerm): number {
  return term.members.filter((m) => m.affiliations.length === 0).length;
}

/**
 * 会派の欄に1か所だけ添える断り。議員ごとには繰り返さない。
 * 平成22年12月より前の期は、会派を書いた資料が見つかっていない
 */
export function affiliationNote(term: CouncilTerm): string | null {
  if (countMissingAffiliations(term) === 0) return null;
  if (term.startsOn < "2010-12-01") {
    return "平成22年より前は会派を書いた資料が見つかっていません。会議録で党派を名乗った議員だけを載せ、ほかは「記録なし」としています。";
  }
  return "会派・党派は、会派別名簿や会議録の名乗りで確かめられた議員だけを載せています。確かめられなかった議員は「記録なし」としています。";
}

/** 議長・副議長（一覧のカードに出す役職）。期の途中で替わった人も出す */
export function chairRoles(member: TermMember): string[] {
  return member.roles
    .filter((r) => r.role === "議長" || r.role === "副議長")
    .map((r) => r.role)
    .filter((role, index, list) => list.indexOf(role) === index);
}

/** 役職の表示（「議長（平成19年1月5日〜平成20年12月16日（辞職を許可））」など） */
export function formatRole(role: TermMember["roles"][number]): string {
  if (!role.from && !role.to) return role.role;
  return `${role.role}（${role.from ?? ""}〜${role.to ?? ""}）`;
}

/**
 * 議員ページの「出ていた任期」の役職の行。役職が無い人は空で、そのときは行そのものを出さない
 * （「記録なし」とは出さない。運営者の判断 2026-12-05。会派・議席などの「記録なし」はそのまま）
 */
export function roleLines(member: TermMember): string[] {
  return member.roles.map(formatRole);
}

/** 期の初めの議席（途中で就任した人は指定された議席） */
export function firstSeat(member: TermMember): number | null {
  return member.initialSeat ?? member.joined?.seat ?? null;
}

/** 議席の表示（「3番」「1番 → 2番（平成26年6月3日から）」）。無ければ「記録なし」 */
export function seatText(member: TermMember): string {
  const first = firstSeat(member);
  if (first === null) return NO_RECORD;
  return [
    `${first}番`,
    ...member.seatChanges.map(
      (c) => `${c.seat}番（${formatJapaneseEraDate(c.date) ?? c.date}から）`
    ),
  ].join(" → ");
}

/** 一覧の議席の順（期の初めからの人 → 途中で就任した人） */
export function sortBySeat(members: readonly TermMember[]): TermMember[] {
  return [...members].sort(
    (a, b) =>
      (a.joined ? 1 : 0) - (b.joined ? 1 : 0) ||
      (firstSeat(a) ?? Number.MAX_SAFE_INTEGER) -
        (firstSeat(b) ?? Number.MAX_SAFE_INTEGER)
  );
}

/** 並べ替えのための日付。読めなければいちばん後ろ */
const LAST = "9999-12-31";

/** 期の途中で就任した議員。補欠選挙の投票日の順、同じ日なら議席の順 */
export function midTermJoins(term: CouncilTerm): TermMember[] {
  const dayOf = (m: TermMember) =>
    (m.joined && parseJapaneseEraDate(m.joined.byElectionDay)) ?? LAST;
  return sortBySeat(term.members.filter((m) => m.joined)).sort((a, b) =>
    dayOf(a).localeCompare(dayOf(b))
  );
}

/**
 * 期の途中で退任した議員。退任した順、同じ日なら議席の順。
 * 退任の日が資料に無い人（left.date が null）は、表示用の文（left.on）の最初の日付
 * （辞職願の日など）で並べる
 */
export function midTermDepartures(term: CouncilTerm): TermMember[] {
  const dayOf = (m: TermMember) =>
    m.left?.date ?? (m.left && parseJapaneseEraDate(m.left.on)) ?? LAST;
  return sortBySeat(term.members.filter((m) => m.left)).sort((a, b) =>
    dayOf(a).localeCompare(dayOf(b))
  );
}

/** 退任したときの議席（期の途中の議席の変更を反映）。無ければ null */
export function seatWhenLeft(member: TermMember): number | null {
  const leftOn = member.left?.date ?? null;
  const changes = member.seatChanges.filter(
    (c) => leftOn === null || c.date <= leftOn
  );
  return changes.at(-1)?.seat ?? firstSeat(member);
}

/**
 * 前の期の議員一覧のリード文（出だしの後ろ）。一覧の並び（途中で就任した人は最後）と、
 * 一覧の下の「期の途中で就任・退任した議員」の欄に合わせる
 */
export function pastTermListLead(joined: number, left: number): string {
  const order =
    joined > 0
      ? "議席は任期の初めのもので、任期の途中で就任した議員は最後に並べています。"
      : "議席は任期の初めのものです。";
  const changes = [joined > 0 && "就任", left > 0 && "退任"]
    .filter(Boolean)
    .join("・");
  // 就任した議員がいれば前の文で「任期の途中で」と言っているので、ここでは省く
  const below =
    joined > 0
      ? `${changes}の経緯は、ページの下にまとめています。`
      : left > 0
        ? "任期の途中で退任した議員の経緯は、ページの下にまとめています。"
        : "";
  // 「議席番号順に並べています」の出だしは MemberListShell が付ける
  return `${order}${below}`;
}

export interface PastFactionGroup {
  label: string;
  members: TermMember[];
}

/** 前の期の議員を党派・会派ごとにまとめる。人数の多い順、「記録なし」は最後 */
export function groupPastMembersByFaction(
  term: CouncilTerm
): PastFactionGroup[] {
  const byLabel = new Map<string, TermMember[]>();
  for (const member of sortBySeat(term.members)) {
    const label = factionGroupLabel(member);
    byLabel.set(label, [...(byLabel.get(label) ?? []), member]);
  }
  return [...byLabel.entries()]
    .map(([label, members]) => ({ label, members }))
    .sort((a, b) => {
      if (a.label === NO_RECORD) return 1;
      if (b.label === NO_RECORD) return -1;
      return (
        b.members.length - a.members.length ||
        a.label.localeCompare(b.label, "ja")
      );
    });
}
