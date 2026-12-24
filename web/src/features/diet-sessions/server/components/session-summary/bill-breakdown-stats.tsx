import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  type BillBreakdown,
  billStatCards,
  formatOtherResultsNote,
  formatRestNote,
  petitionStatCards,
  type StatCardItem,
} from "../../../shared/utils/bill-breakdown";

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex h-full flex-col items-center gap-1 rounded-lg border border-mirai-border bg-white px-2 py-5 text-center">
      <span className="text-3xl font-bold text-mirai-text">{value}</span>
      <span className="text-xs font-medium text-mirai-text-muted">{label}</span>
    </div>
  );
}

function StatCardGrid({
  cards,
  className,
}: {
  cards: StatCardItem[];
  className: string;
}) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {cards.map((card) => (
        <li key={card.key}>
          <StatCard label={card.label} value={card.value} />
        </li>
      ))}
    </ul>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs leading-[1.8] text-mirai-text-muted">{children}</p>
  );
}

interface BillBreakdownStatsProps {
  breakdown: BillBreakdown;
  /** 見出し（会期のページは「数字で見るこの会期」、任期のページは「数字で見るこの任期」） */
  heading: string;
  /** 議案の欄の下に足すもの（任期のページの「提出者ごと」） */
  billsExtra?: ReactNode;
  /** 請願・陳情の欄の下に足すもの（任期のページの一覧へのリンク） */
  petitionsExtra?: ReactNode;
  /** 欄の最後に足す注記 */
  footnote?: ReactNode;
}

/**
 * 「数字で見るこの会期／任期」。議案と請願・陳情を分けて、件数と結果の内訳をカードで見せる。
 * 選挙と番号の無い議事は注記の件数だけ。請願・陳情が1件も無ければ、その欄は出さない
 */
export function BillBreakdownStats({
  breakdown,
  heading,
  billsExtra,
  petitionsExtra,
  footnote,
}: BillBreakdownStatsProps) {
  const { bills, petitions } = breakdown;
  const billNote = formatOtherResultsNote(bills.others);
  const petitionNote = formatOtherResultsNote(petitions.others);
  const restNote = formatRestNote(breakdown);

  return (
    <section className="flex flex-col gap-3">
      <SectionHeading>{heading}</SectionHeading>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-bold text-mirai-text">議案</h3>
        <StatCardGrid
          cards={billStatCards(bills)}
          className="grid-cols-2 sm:grid-cols-4"
        />
        {billNote && <Note>{billNote}</Note>}
        {billsExtra}
      </div>

      {petitions.total > 0 && (
        <div className="mt-2 flex flex-col gap-2">
          <h3 className="text-sm font-bold text-mirai-text">請願・陳情</h3>
          <StatCardGrid
            cards={petitionStatCards(petitions)}
            className="grid-cols-3 sm:grid-cols-5"
          />
          {petitionNote && <Note>{petitionNote}</Note>}
          {petitionsExtra}
        </div>
      )}

      {(restNote || footnote) && (
        <div className="flex flex-col">
          {restNote && <Note>{restNote}</Note>}
          {footnote}
        </div>
      )}
    </section>
  );
}
