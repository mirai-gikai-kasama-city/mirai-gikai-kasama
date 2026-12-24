import { CalendarDays, ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { DietSessionArchiveItem } from "@/features/bills/server/loaders/get-diet-session-archive";
import {
  groupByTerm,
  NO_SESSIONS_IN_TERM,
  termForDate,
  withNewTermGroup,
} from "@/features/general-questions/shared/utils/council-terms";
import { formatQuestionPeriod } from "@/features/general-questions/shared/utils/group-questions";
import { routes } from "@/lib/routes";

interface SessionTermListProps {
  /** 全会期と議案の件数（新しい順） */
  items: readonly DietSessionArchiveItem[];
}

/**
 * 議案を検索（/search）の「任期・会期で探す」。
 * 一般質問を検索（/questions）の同じ欄にそろえ、任期ごとに会期を並べて会期の議案一覧へ送る。
 * 議案の無い会期は並べない。任期は会期の初日で決める
 */
export function SessionTermList({ items }: SessionTermListProps) {
  const sessions = items.filter(
    (item): item is DietSessionArchiveItem & { session: { slug: string } } =>
      item.billCount > 0 && item.session.slug !== null
  );
  const grouped = groupByTerm(sessions, (item) =>
    termForDate(item.session.start_date)
  );
  if (grouped.length === 0) return null;
  // 会期がまだ無い新しい任期（令和8年12月24日〜）も見出しだけ出す
  const byTerm = withNewTermGroup(grouped);

  return (
    <section className="flex flex-col gap-3">
      {/* 見出しは上の「キーワードで探す」などとそろえる */}
      <h2 className="text-base font-bold text-mirai-text">任期・会期で探す</h2>
      <div className="flex flex-col gap-3">
        {byTerm.map(({ term, records }) => (
          <details
            key={term.id}
            className="group rounded-md border border-mirai-border bg-white"
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
              <ChevronRight
                aria-hidden
                className="size-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
              />
              <span className="text-[15px] font-bold text-mirai-text">
                {term.label}
              </span>
              <span className="text-xs text-mirai-text-muted">
                {records.length}会期
              </span>
            </summary>
            <div className="flex flex-col gap-2 border-t border-mirai-border px-3 py-3">
              {records.length === 0 && (
                <p className="px-1 text-sm text-mirai-text-muted">
                  {NO_SESSIONS_IN_TERM}
                </p>
              )}
              {records.map((item) => (
                <SessionRow
                  key={item.session.id}
                  slug={item.session.slug}
                  name={item.session.name}
                  startDate={item.session.start_date}
                  endDate={item.session.end_date}
                  billCount={item.billCount}
                />
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

interface SessionRowProps {
  slug: string;
  name: string;
  startDate: string;
  endDate: string;
  billCount: number;
}

function SessionRow({
  slug,
  name,
  startDate,
  endDate,
  billCount,
}: SessionRowProps) {
  return (
    <Link
      href={routes.archiveSessionBills(slug) as Route}
      className="flex flex-col rounded-lg border border-mirai-border bg-white px-4 py-3 transition-colors hover:bg-muted/50"
    >
      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-[15px] font-bold text-mirai-text">{name}</span>
        <span className="inline-flex items-center gap-1 text-xs text-mirai-text-muted">
          <CalendarDays aria-hidden className="size-3.5" />
          {formatQuestionPeriod({ firstDate: startDate, lastDate: endDate })}・
          {billCount}件
        </span>
      </span>
    </Link>
  );
}
