import {
  type CouncilTerm,
  groupByTerm,
  termForDate,
} from "@/features/general-questions/shared/utils/council-terms";

/**
 * 笠間市議会の請願・陳情の一覧（/petitions）を組み立てる部品。
 *
 * 請願・陳情は議案と同じ bills に入っている。載せるのは名前が「請願第○号」「陳情第○号」で
 * 始まる本体だけ。番号の無い議事に当サイトが付けた「付託-1　請願・陳情について」のような
 * 手続の行は、名前の先頭が「付託-」なので入らない。
 * 選ぶのは名前の番号で、主のタグ（請願・陳情）は使わない。以前は件名に「請願」「陳情」を
 * 含まない本体（「〜を求める意見書の提出について」など）が主のタグでは別の分類になっていたが、
 * 今はシードで番号が「請願第」「陳情第」で始まるものの主のタグを請願・陳情にしている
 */

export type PetitionKind = "請願" | "陳情";

export interface ParsedPetitionName {
  kind: PetitionKind;
  /** 「請願第5-1号」の形 */
  numberLabel: string;
  /** 番号を除いた件名 */
  title: string;
}

const PETITION_NAME_PATTERN = /^(請願|陳情)第([^号\s　]+)号[\s　]*(.*)$/;

/** bills.name が請願・陳情の本体なら、種類・番号・件名に分ける。本体でなければ null */
export function parsePetitionName(name: string): ParsedPetitionName | null {
  const m = PETITION_NAME_PATTERN.exec(name.trim());
  if (!m) return null;
  const kind = m[1] as PetitionKind;
  return {
    kind,
    numberLabel: `${kind}第${m[2]}号`,
    title: m[3].trim(),
  };
}

/** 一覧に使う議案の項目（getBillsLite の行の一部） */
export interface PetitionBillInput {
  id: string;
  name: string;
  status: string;
  status_note: string | null;
  diet_session_id: string | null;
}

/** 一覧に使う会期の項目（getAllDietSessions の行の一部） */
export interface PetitionSessionInput {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
}

export interface PetitionItem<B extends PetitionBillInput = PetitionBillInput>
  extends ParsedPetitionName {
  bill: B;
  /** 付託先の委員会（会議録の表記のまま）。分からなければ空 */
  committees: readonly string[];
}

export interface PetitionSessionGroup<
  B extends PetitionBillInput = PetitionBillInput,
> {
  session: PetitionSessionInput;
  items: PetitionItem<B>[];
}

export interface PetitionTermGroup<
  B extends PetitionBillInput = PetitionBillInput,
> {
  term: CouncilTerm;
  sessions: PetitionSessionGroup<B>[];
}

/** 付託の記録（委員会ごとに1行）から、議案ごとの付託先を引く表を作る（同じ委員会は1つにまとめる） */
export function buildCommitteesByBillId(
  referrals: readonly { billId: string; committee: string }[]
): Map<string, string[]> {
  const byBill = new Map<string, string[]>();
  for (const { billId, committee } of referrals) {
    const list = byBill.get(billId);
    if (!list) {
      byBill.set(billId, [committee]);
    } else if (!list.includes(committee)) {
      list.push(committee);
    }
  }
  return byBill;
}

/** 番号（「5-1」「21-3」など）を数の並びにする。数でない部分は無視する */
function numberParts(numberLabel: string): number[] {
  return (numberLabel.match(/\d+/g) ?? []).map(Number);
}

/** 会期の中の並び: 請願を先、陳情を後に、それぞれ番号の順 */
export function comparePetitions(
  a: ParsedPetitionName,
  b: ParsedPetitionName
): number {
  if (a.kind !== b.kind) return a.kind === "請願" ? -1 : 1;
  const pa = numberParts(a.numberLabel);
  const pb = numberParts(b.numberLabel);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? -1) - (pb[i] ?? -1);
    if (diff !== 0) return diff;
  }
  return a.numberLabel.localeCompare(b.numberLabel);
}

/**
 * 請願・陳情を、任期ごと・会期ごとに分ける。任期も会期も新しい順。
 * 会期の分からない議案、任期の表に無い会期の議案は入らない。請願・陳情の無い会期は返さない
 */
export function groupPetitionsByTerm<B extends PetitionBillInput>(
  bills: readonly B[],
  sessions: readonly PetitionSessionInput[],
  committeesByBillId: ReadonlyMap<string, readonly string[]>
): PetitionTermGroup<B>[] {
  const itemsBySession = new Map<string, PetitionItem<B>[]>();
  for (const bill of bills) {
    const parsed = parsePetitionName(bill.name);
    if (!parsed || !bill.diet_session_id) continue;
    const item: PetitionItem<B> = {
      ...parsed,
      bill,
      committees: committeesByBillId.get(bill.id) ?? [],
    };
    const list = itemsBySession.get(bill.diet_session_id);
    if (list) {
      list.push(item);
    } else {
      itemsBySession.set(bill.diet_session_id, [item]);
    }
  }

  const sessionGroups = [...sessions]
    .sort((a, b) => b.start_date.localeCompare(a.start_date))
    .flatMap((session) => {
      const items = itemsBySession.get(session.id);
      return items
        ? [{ session, items: [...items].sort(comparePetitions) }]
        : [];
    });

  return groupByTerm(sessionGroups, (group) =>
    termForDate(group.session.start_date)
  ).map(({ term, records }) => ({ term, sessions: records }));
}

/** 任期・会期の中の件数（請願・陳情それぞれ） */
export function countPetitionKinds(
  items: readonly { kind: PetitionKind }[]
): Record<PetitionKind, number> {
  return {
    請願: items.filter((item) => item.kind === "請願").length,
    陳情: items.filter((item) => item.kind === "陳情").length,
  };
}
