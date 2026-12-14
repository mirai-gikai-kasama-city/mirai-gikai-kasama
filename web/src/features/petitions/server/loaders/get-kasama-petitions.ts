import { getBillsLite } from "@/features/bills/server/loaders/get-bills";
import type { BillStatusEnum } from "@/features/bills/shared/types";
import { COMMITTEE_REFERRALS } from "@/features/committees/shared/data/kasama-committee-referrals";
import { getAllDietSessions } from "@/features/diet-sessions/server/loaders/get-all-diet-sessions";
import {
  buildCommitteesByBillId,
  groupPetitionsByTerm,
  type PetitionBillInput,
  type PetitionTermGroup,
} from "../../shared/utils/kasama-petitions";

/** 一覧に出す議案の項目だけ（議員ごとの賛否などは持たない） */
export type PetitionBill = PetitionBillInput & { status: BillStatusEnum };

/**
 * 請願・陳情の一覧（/petitions）のデータ。公開済みの議案（キャッシュ済み）から
 * 請願・陳情の本体を拾い、任期・会期ごとに分け、付託先の委員会を添える
 */
export async function getKasamaPetitionTermGroups(): Promise<
  PetitionTermGroup<PetitionBill>[]
> {
  const [bills, sessions] = await Promise.all([
    getBillsLite(),
    getAllDietSessions(),
  ]);
  const slimBills: PetitionBill[] = bills.map((bill) => ({
    id: bill.id,
    name: bill.name,
    status: bill.status,
    status_note: bill.status_note,
    diet_session_id: bill.diet_session_id,
  }));
  return groupPetitionsByTerm(
    slimBills,
    sessions.map(({ id, name, start_date, end_date }) => ({
      id,
      name,
      start_date,
      end_date,
    })),
    buildCommitteesByBillId(COMMITTEE_REFERRALS)
  );
}
