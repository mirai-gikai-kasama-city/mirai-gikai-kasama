import {
  PETITION_INTRODUCERS,
  type PetitionIntroducerRecord,
  type PetitionIntroducerSource,
  UNLISTED_INTRODUCER_NAMES,
} from "@mirai-gikai/shared/council/kasama-petition-introducers";
import { getMemberProfile } from "@/features/members/shared/data/member-profiles";
import { listMemberTerms } from "@/features/members/shared/utils/term-rosters";
import { comparePetitions } from "./kasama-petitions";

/**
 * 請願の紹介議員（会議録資料の請願陳情文書表から）を、一覧・議案ページ・議員ページで引く部品
 */

export type { PetitionIntroducerRecord };

/** 3か所に付ける出典の文 */
export const PETITION_INTRODUCERS_NOTE =
  "会議録の資料（請願陳情文書表）をもとにまとめました。";

const recordByBillId = new Map(PETITION_INTRODUCERS.map((r) => [r.billId, r]));

/** 議案ページの id から紹介議員の記録を引く。請願でない議案・一覧に無い請願は null */
export function getPetitionIntroducers(
  billId: string
): PetitionIntroducerRecord | null {
  return recordByBillId.get(billId) ?? null;
}

/** 紹介議員の名前1つの表示 */
export interface IntroducerName {
  name: string;
  /** 議員ページのキー。ページが無い名前は null */
  memberKey: string | null;
  /** 名前の後ろに添える書き方（手本にいない名前だけ） */
  suffix: string | null;
}

/** 議員ページ（/members/[名前]）がある名前か。今期の名簿か前の任期の名簿にいれば、ページがある */
function hasMemberPage(name: string): boolean {
  return getMemberProfile(name) !== null || listMemberTerms(name).length > 0;
}

export function toIntroducerName(name: string): IntroducerName {
  const suffix = UNLISTED_INTRODUCER_NAMES[name] ?? null;
  return {
    name,
    memberKey: suffix === null && hasMemberPage(name) ? name : null,
    suffix,
  };
}

/** 「請願陳情文書表（平成27年第1回定例会の会議録資料）」の形 */
export function formatIntroducerSource(
  source: PetitionIntroducerSource
): string {
  return `請願陳情文書表（${source.sessionName}の会議録資料）`;
}

/** 紹介議員の記録が無い請願に出す文 */
export const NO_INTRODUCER_RECORD = "記録なし";
export const NO_INTRODUCER_RECORD_REASON =
  "記録なし（この会期の会議録資料に文書表がありません）";

/** この議員が紹介議員になった請願（議決日の新しい順） */
export function petitionsIntroducedBy(
  memberKey: string
): PetitionIntroducerRecord[] {
  return PETITION_INTRODUCERS.filter((r) => r.introducers.includes(memberKey))
    .slice()
    .sort(
      (a, b) =>
        b.decidedOn.localeCompare(a.decidedOn) ||
        comparePetitions(asParsed(b), asParsed(a))
    );
}

function asParsed(r: PetitionIntroducerRecord) {
  return {
    kind: "請願" as const,
    numberLabel: r.billNumberLabel,
    title: r.title,
  };
}
