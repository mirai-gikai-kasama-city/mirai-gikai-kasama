import type { Route } from "next";
import Link from "next/link";
import { Disclosure } from "@/components/ui/disclosure";
import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import { routes } from "@/lib/routes";
import {
  describeExcluded,
  excludedCount,
  formatApprovalRate,
  getMemberMayorBillVotes,
  groupOpposedBySession,
  type MayorBillVoteCounts,
  mayorBillVotesCoverage,
} from "../../shared/utils/mayor-bill-votes";
import { MayorBillVotesNote } from "./mayor-bill-votes-note";

interface MemberMayorBillVotesProps {
  memberKey: string;
}

function CountsRow({
  label,
  note,
  counts,
}: {
  label: string;
  note?: string;
  counts: MayorBillVoteCounts;
}) {
  const excluded = excludedCount(counts);
  const breakdown = describeExcluded(counts);
  return (
    <div className="flex flex-col gap-1 border-b border-mirai-border px-4 py-3 last:border-b-0">
      <dt className="text-sm font-bold text-mirai-text">
        {label}
        {note && (
          <span className="ml-1 text-xs font-medium text-mirai-text-muted">
            {note}
          </span>
        )}
      </dt>
      <dd className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <span className="text-sm text-mirai-text">
          賛成率{" "}
          <span className="text-lg font-bold tabular-nums">
            {formatApprovalRate(counts)}
          </span>
        </span>
        <span className="text-sm tabular-nums text-mirai-text">
          賛成{counts.yes}件・反対{counts.no}件
        </span>
      </dd>
      <dd className="text-xs tabular-nums text-mirai-text-muted">
        分母に入れなかったもの {excluded}件{breakdown && `（${breakdown}）`}
      </dd>
    </div>
  );
}

/**
 * 議員ページの「市長が出した議案への賛否」。期間全体と任期ごとの賛成率・件数と、
 * 反対した議案の一覧（最初は閉じておく）。対象の期間（平成28年12月〜）に在籍していない議員には出さない
 */
export function MemberMayorBillVotes({ memberKey }: MemberMayorBillVotesProps) {
  const votes = getMemberMayorBillVotes(memberKey);
  if (!votes) return null;
  // 任期は新しい順
  const terms = [...votes.terms].reverse();
  const sessions = groupOpposedBySession(votes.opposed);

  return (
    <section className="mb-8 flex flex-col gap-3">
      <h2 className="text-lg font-bold text-mirai-text">
        市長が出した議案への賛否
      </h2>
      <dl className="overflow-hidden rounded-md border border-mirai-border bg-white">
        <CountsRow
          label="全体"
          note="（平成28年12月から）"
          counts={votes.total}
        />
        {terms.map(({ termId, counts }) => (
          <CountsRow
            key={termId}
            label={getCouncilTermById(termId)?.label ?? termId}
            note={
              mayorBillVotesCoverage(termId) === "partial"
                ? "（平成28年12月から）"
                : undefined
            }
            counts={counts}
          />
        ))}
      </dl>

      {votes.opposed.length === 0 ? (
        <p className="text-xs text-mirai-text-secondary">
          反対した議案はありません。
        </p>
      ) : (
        <Disclosure
          variant="outer"
          summary={
            <h3 className="text-sm font-bold text-mirai-text">
              反対した議案
              <span className="ml-2 font-medium text-mirai-text-muted">
                {votes.opposed.length}件
              </span>
            </h3>
          }
        >
          {sessions.map((session) => (
            <div
              key={session.sessionSlug}
              className="flex flex-col gap-1 rounded-md bg-mirai-surface-muted px-3 py-2.5"
            >
              <h4 className="text-xs font-bold text-mirai-text-muted">
                {session.sessionName}
              </h4>
              <ul className="flex flex-col gap-1">
                {session.bills.map((bill) => (
                  <li key={bill.billId}>
                    <Link
                      href={routes.billDetail(bill.billId) as Route}
                      className="text-sm leading-[1.6] text-primary-accent underline underline-offset-[3px] hover:opacity-70"
                    >
                      {bill.billNumberLabel} {bill.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Disclosure>
      )}

      <MayorBillVotesNote />
    </section>
  );
}
