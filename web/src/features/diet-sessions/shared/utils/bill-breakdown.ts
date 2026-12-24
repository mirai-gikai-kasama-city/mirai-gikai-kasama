import type { Bill } from "@/features/bills/shared/types";
import type { ProposerType } from "@/features/members/shared/utils/proposer";
import { parsePetitionName } from "@/features/petitions/shared/utils/kasama-petitions";
import { proposerFromTags } from "@/features/search/shared/utils/term-proposer";
import { classifyBillResult } from "./session-summary";

/**
 * 会期・任期の「数字で見る」欄で、bills の行を議案・請願・陳情・選挙・番号の無い議事に分けて数える部品。
 *
 * - 議案: 提出者のタグ（市長提出・議員提出・委員会提出）が付いた行。議案の検索の「提出者」と同じ決め方
 * - 請願・陳情: 名前が「請願第○号」「陳情第○号」で始まる行。請願・陳情一覧（/petitions）と同じ決め方
 * - 選挙: 名前が「選挙第」で始まる行
 * - 番号の無い議事: 残り（会期の決定、委員の選任、諸般の報告など）
 */

export type BillKind = "bill" | "petition" | "election" | "unnumbered";

export interface BillBreakdownInput
  extends Pick<Bill, "status" | "status_note"> {
  name: string;
  /** タグの名前 */
  tags: readonly string[];
  /** 議員ごとの賛否（member_votes）が登録されているか */
  hasMemberVotes: boolean;
}

/** 行を議案・請願・陳情・選挙・番号の無い議事に分ける。提出者のタグが付いた請願・陳情はデータの誤りなので止める */
export function classifyBillKind(input: {
  name: string;
  tags: readonly string[];
}): BillKind {
  const proposer = proposerFromTags(input.tags);
  const isPetition = parsePetitionName(input.name) !== null;
  if (proposer && isPetition) {
    throw new Error(
      `提出者のタグが付いた請願・陳情があります（議案か請願・陳情か決められません）: ${input.name}`
    );
  }
  if (proposer) return "bill";
  if (isPetition) return "petition";
  if (input.name.trim().startsWith("選挙第")) return "election";
  return "unnumbered";
}

/** 可決などにも否決などにも入らない結果（「〜が N件」の注記に使う） */
export interface OtherResult {
  label: string;
  count: number;
}

export interface BillResultBreakdown {
  total: number;
  /** 可決・同意・承認・認定など（修正可決を含む） */
  passed: number;
  /** 否決・不認定 */
  rejected: number;
  /** 議員ごとの賛否が登録されている（賛否が分かれた）数 */
  splitCount: number;
  others: OtherResult[];
  /** 提出者の区分ごとの数 */
  proposerCounts: Record<ProposerType, number>;
}

export interface PetitionResultBreakdown {
  total: number;
  adopted: number;
  /** 趣旨採択（採択とは分けて数える） */
  adoptedInPrinciple: number;
  rejected: number;
  splitCount: number;
  others: OtherResult[];
}

export interface BillBreakdown {
  bills: BillResultBreakdown;
  petitions: PetitionResultBreakdown;
  electionCount: number;
  unnumberedCount: number;
}

const PENDING_BILL_LABEL = "結果がまだ公表されていない議案";
const PENDING_PETITION_LABEL = "結果がまだ公表されていない請願・陳情";

/** 可決などに入らない議案の結果の書き方 */
function otherBillLabel(bill: BillBreakdownInput): string {
  if (bill.status === "introduced" || bill.status_note === null) {
    return PENDING_BILL_LABEL;
  }
  if (bill.status_note === "棄却すべきと答申") {
    return "「棄却すべきと答申」の諮問";
  }
  return `「${bill.status_note}」の議案`;
}

type PetitionResult = "adopted" | "inPrinciple" | "rejected" | "other";

/**
 * 請願・陳情1件の結果。「趣旨採択」「不採択」は「採択」を含むので先に見る。
 * 本会議でまだ議決されていないもの（会期中）は数えない
 */
export function classifyPetitionResult(
  petition: Pick<BillBreakdownInput, "status" | "status_note">
): PetitionResult {
  if (petition.status === "introduced") return "other";
  const note = petition.status_note;
  if (note === null) {
    if (petition.status === "enacted") return "adopted";
    if (petition.status === "rejected") return "rejected";
    return "other";
  }
  if (note.includes("趣旨採択")) return "inPrinciple";
  if (/不採択|否決/.test(note)) return "rejected";
  if (note.includes("採択")) return "adopted";
  return "other";
}

function otherPetitionLabel(petition: BillBreakdownInput): string {
  if (petition.status === "introduced" || petition.status_note === null) {
    return PENDING_PETITION_LABEL;
  }
  return `「${petition.status_note}」の請願・陳情`;
}

function addOther(map: Map<string, number>, label: string, count = 1) {
  map.set(label, (map.get(label) ?? 0) + count);
}

function isPendingLabel(label: string): boolean {
  return label === PENDING_BILL_LABEL || label === PENDING_PETITION_LABEL;
}

/** 結果がまだ公表されていないものを先に、あとは件数の多い順（同じなら名前の順） */
function sortOthers(map: Map<string, number>): OtherResult[] {
  return [...map]
    .map(([label, count]) => ({ label, count }))
    .sort(
      (a, b) =>
        Number(isPendingLabel(b.label)) - Number(isPendingLabel(a.label)) ||
        b.count - a.count ||
        a.label.localeCompare(b.label)
    );
}

export function emptyBillBreakdown(): BillBreakdown {
  return {
    bills: {
      total: 0,
      passed: 0,
      rejected: 0,
      splitCount: 0,
      others: [],
      proposerCounts: { mayor: 0, member: 0, committee: 0 },
    },
    petitions: {
      total: 0,
      adopted: 0,
      adoptedInPrinciple: 0,
      rejected: 0,
      splitCount: 0,
      others: [],
    },
    electionCount: 0,
    unnumberedCount: 0,
  };
}

/** 会期の行を、議案・請願・陳情・選挙・番号の無い議事に分けて数える */
export function summarizeBillBreakdown(
  items: readonly BillBreakdownInput[]
): BillBreakdown {
  const result = emptyBillBreakdown();
  const billOthers = new Map<string, number>();
  const petitionOthers = new Map<string, number>();

  for (const item of items) {
    switch (classifyBillKind(item)) {
      case "bill": {
        const bills = result.bills;
        bills.total += 1;
        if (item.hasMemberVotes) bills.splitCount += 1;
        const proposer = proposerFromTags(item.tags);
        if (proposer) bills.proposerCounts[proposer] += 1;
        const outcome = classifyBillResult(item);
        if (outcome === "passed") bills.passed += 1;
        else if (outcome === "rejected") bills.rejected += 1;
        else addOther(billOthers, otherBillLabel(item));
        break;
      }
      case "petition": {
        const petitions = result.petitions;
        petitions.total += 1;
        if (item.hasMemberVotes) petitions.splitCount += 1;
        const outcome = classifyPetitionResult(item);
        if (outcome === "adopted") petitions.adopted += 1;
        else if (outcome === "inPrinciple") petitions.adoptedInPrinciple += 1;
        else if (outcome === "rejected") petitions.rejected += 1;
        else addOther(petitionOthers, otherPetitionLabel(item));
        break;
      }
      case "election":
        result.electionCount += 1;
        break;
      default:
        result.unnumberedCount += 1;
        break;
    }
  }

  result.bills.others = sortOthers(billOthers);
  result.petitions.others = sortOthers(petitionOthers);
  return result;
}

/** 会期ごとの数を足し合わせる（任期のまとめ用） */
export function mergeBillBreakdowns(
  list: readonly BillBreakdown[]
): BillBreakdown {
  const result = emptyBillBreakdown();
  const billOthers = new Map<string, number>();
  const petitionOthers = new Map<string, number>();
  for (const b of list) {
    result.bills.total += b.bills.total;
    result.bills.passed += b.bills.passed;
    result.bills.rejected += b.bills.rejected;
    result.bills.splitCount += b.bills.splitCount;
    result.bills.proposerCounts.mayor += b.bills.proposerCounts.mayor;
    result.bills.proposerCounts.member += b.bills.proposerCounts.member;
    result.bills.proposerCounts.committee += b.bills.proposerCounts.committee;
    for (const o of b.bills.others) addOther(billOthers, o.label, o.count);
    result.petitions.total += b.petitions.total;
    result.petitions.adopted += b.petitions.adopted;
    result.petitions.adoptedInPrinciple += b.petitions.adoptedInPrinciple;
    result.petitions.rejected += b.petitions.rejected;
    result.petitions.splitCount += b.petitions.splitCount;
    for (const o of b.petitions.others) {
      addOther(petitionOthers, o.label, o.count);
    }
    result.electionCount += b.electionCount;
    result.unnumberedCount += b.unnumberedCount;
  }
  result.bills.others = sortOthers(billOthers);
  result.petitions.others = sortOthers(petitionOthers);
  return result;
}

export interface StatCardItem {
  key: string;
  label: string;
  value: number;
}

/** 件数の1枚と「結果ごと」の数枚に分けたカード */
export interface TotalAndResultCards {
  total: StatCardItem;
  results: StatCardItem[];
}

/**
 * 議案のカード。1段目に「提出数」、その下の「結果ごと」に3枚（運営者 12/24）。
 * 「否決・不認定」も0件のとき「0」と出す（運営者 12/24）
 */
export function billStatCards(bills: BillResultBreakdown): TotalAndResultCards {
  return {
    total: { key: "total", label: "提出数", value: bills.total },
    results: [
      { key: "passed", label: "可決・同意・承認・認定", value: bills.passed },
      { key: "rejected", label: "否決・不認定", value: bills.rejected },
      { key: "split", label: "賛否が分かれた", value: bills.splitCount },
    ],
  };
}

/**
 * 請願・陳情のカード。1段目に「件数」、その下の「結果ごと」に4枚（運営者 12/24）。
 * 採択・趣旨採択・不採択も0件のとき「0」と出す（運営者 12/24）。
 * 請願・陳情が1件も無い会期・任期は欄ごと出さない（呼び出し側で total を見る）
 */
export function petitionStatCards(
  petitions: PetitionResultBreakdown
): TotalAndResultCards {
  return {
    total: { key: "total", label: "件数", value: petitions.total },
    results: [
      { key: "adopted", label: "採択", value: petitions.adopted },
      {
        key: "inPrinciple",
        label: "趣旨採択",
        value: petitions.adoptedInPrinciple,
      },
      { key: "rejected", label: "不採択", value: petitions.rejected },
      { key: "split", label: "賛否が分かれた", value: petitions.splitCount },
    ],
  };
}

/** 「※ 〜が10件、〜が3件あります」の注記。該当が無ければ null */
export function formatOtherResultsNote(
  others: readonly OtherResult[]
): string | null {
  const parts = others
    .filter((o) => o.count > 0)
    .map((o) => `${o.label}が${o.count}件`);
  return parts.length > 0 ? `※ ${parts.join("、")}あります` : null;
}

/** 「※ ほかに、選挙が18件、〜番号の無い議事が106件あります。」の注記。どちらも0件なら null */
export function formatRestNote(breakdown: {
  electionCount: number;
  unnumberedCount: number;
}): string | null {
  const parts: string[] = [];
  if (breakdown.electionCount > 0) {
    parts.push(`選挙が${breakdown.electionCount}件`);
  }
  if (breakdown.unnumberedCount > 0) {
    parts.push(
      `会期の決定や委員の選任など番号の無い議事が${breakdown.unnumberedCount}件`
    );
  }
  return parts.length > 0 ? `※ ほかに、${parts.join("、")}あります。` : null;
}
