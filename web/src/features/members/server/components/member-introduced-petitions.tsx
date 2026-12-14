import type { Route } from "next";
import Link from "next/link";
import { Disclosure } from "@/components/ui/disclosure";
import { BillStatusBadge } from "@/features/bills/client/components/bill-list/bill-status-badge";
import { getBillsLite } from "@/features/bills/server/loaders/get-bills";
import {
  PETITION_INTRODUCERS_NOTE,
  petitionsIntroducedBy,
} from "@/features/petitions/shared/utils/petition-introducers";
import { routes } from "@/lib/routes";

/**
 * 議員ページの「紹介議員になった請願」。請願の番号・件名（議案ページへのリンク）・結果を
 * 議決日の新しい順に並べる（最初は閉じておく）。1件も無い議員には出さない
 */
export async function MemberIntroducedPetitions({
  memberKey,
}: {
  memberKey: string;
}) {
  const petitions = petitionsIntroducedBy(memberKey);
  if (petitions.length === 0) return null;

  // 結果の札は議案ページと同じもの（公開済みの議案から引く）
  const bills = await getBillsLite();
  const billById = new Map(bills.map((bill) => [bill.id, bill]));

  return (
    <section className="mb-8 flex flex-col gap-3">
      <Disclosure
        variant="outer"
        summary={
          <h2 className="text-sm font-bold text-mirai-text">
            紹介議員になった請願
            <span className="ml-2 font-medium text-mirai-text-muted">
              {petitions.length}件
            </span>
          </h2>
        }
      >
        <ul className="flex flex-col gap-1">
          {petitions.map((petition) => {
            const bill = billById.get(petition.billId);
            return (
              <li
                key={petition.billId}
                className="flex flex-col gap-1 rounded-md bg-mirai-surface-muted px-3 py-2.5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-mirai-text-secondary">
                    {petition.sessionName} {petition.billNumberLabel}
                  </span>
                  {bill && (
                    <BillStatusBadge
                      status={bill.status}
                      statusNote={bill.status_note}
                    />
                  )}
                </div>
                <Link
                  href={routes.billDetail(petition.billId) as Route}
                  className="text-sm leading-[1.6] text-primary-accent underline underline-offset-[3px] hover:opacity-70"
                >
                  {petition.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </Disclosure>
      <p className="text-xs text-mirai-text-note">
        ※{PETITION_INTRODUCERS_NOTE}
      </p>
    </section>
  );
}
