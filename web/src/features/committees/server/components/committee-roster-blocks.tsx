import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import type {
  CommitteeRosterView,
  RosterRow,
  RosterSourceView,
} from "../../shared/utils/past-committee-rosters";

const ROW_CLASS = "flex items-center gap-2 px-4 py-2.5";

function RowName({ row }: { row: RosterRow }) {
  return (
    <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-mirai-text">
      {row.displayName}
      {row.position && (
        <span className="rounded bg-mirai-surface-key px-1.5 py-0.5 text-xs font-medium">
          {row.position}
        </span>
      )}
    </span>
  );
}

/** 名簿の名前の一覧。議員ページがある人だけリンクにする */
export function RosterRowList({ rows }: { rows: readonly RosterRow[] }) {
  return (
    <ul className="grid grid-cols-1 overflow-hidden rounded-md border border-mirai-border bg-white sm:grid-cols-2">
      {rows.map((row) => (
        <li
          key={`${row.position ?? ""}${row.name}`}
          className="border-b border-mirai-border"
        >
          {row.memberKey ? (
            <Link
              href={routes.memberDetail(row.memberKey) as Route}
              className={`${ROW_CLASS} transition-colors hover:bg-muted/50`}
            >
              <RowName row={row} />
              <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
            </Link>
          ) : (
            <div className={ROW_CLASS}>
              <RowName row={row} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/** 名簿の出典（小さい字） */
export function RosterSourceLine({ source }: { source: RosterSourceView }) {
  return (
    <p className="text-xs leading-[1.7] text-mirai-text-note">
      出典：
      {source.url ? (
        <TextLink external href={source.url} className="text-xs">
          {source.label}
        </TextLink>
      ) : (
        source.label
      )}
      {source.note && <>（{source.note}）</>}
    </p>
  );
}

/** 補足（※） */
export function RosterNote({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs leading-[1.7] text-mirai-text-muted">※{children}</p>
  );
}

/** 1つの時点の名簿（見出し・いきさつ・名前・補足・出典） */
export function RosterSnapshotBlock({
  view,
  heading,
}: {
  view: CommitteeRosterView;
  heading: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-0.5">
        <h3 className="text-sm font-bold text-mirai-text">{heading}</h3>
        <p className="text-xs leading-[1.7] text-mirai-text-secondary">
          {view.occasion}
        </p>
      </div>
      <RosterRowList rows={view.rows} />
      {view.note && <RosterNote>{view.note}</RosterNote>}
      <RosterSourceLine source={view.source} />
    </div>
  );
}

/** 畳める枠（委員会のページの会期・任期の details と同じ形） */
export function RosterDetails({
  open,
  summary,
  children,
}: {
  open: boolean;
  summary: ReactNode;
  children: ReactNode;
}) {
  return (
    <details
      open={open}
      className="group rounded-md border border-mirai-border bg-white"
    >
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <ChevronRight
          aria-hidden
          className="h-4 w-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
        />
        <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {summary}
        </span>
      </summary>
      <div className="flex flex-col gap-4 border-t border-mirai-border px-4 py-4">
        {children}
      </div>
    </details>
  );
}
