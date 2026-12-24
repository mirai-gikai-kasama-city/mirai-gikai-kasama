import type { Route } from "next";
import Link from "next/link";
import { COUNCIL_TERMS } from "@/features/general-questions/shared/utils/council-terms";
import { cn } from "@/lib/utils";
import {
  availableViews,
  type MemberListView,
  memberListHref,
} from "../../shared/utils/member-list-href";

export const CHIP_CLASS =
  "inline-flex rounded-full border px-3 py-1.5 text-xs font-medium transition-colors";
export const CHIP_CURRENT =
  "border-primary-accent bg-primary-accent text-white";
export const CHIP_OTHER =
  "border-mirai-border bg-white text-mirai-text hover:bg-muted/50";

interface MemberTermNavProps {
  /** 選んでいる任期の id */
  termId: string;
  /** 今の見せ方。任期を切り替えるときは、その任期で出せる見せ方なら同じ見せ方のまま移る */
  view: MemberListView;
}

/** 議員一覧の「任期を選ぶ」（新しい任期が先頭。ボタンの名前は COUNCIL_TERMS の shortLabel） */
export function MemberTermNav({ termId, view }: MemberTermNavProps) {
  const hrefForTerm = (id: string) =>
    memberListHref(availableViews(id).includes(view) ? view : "seat", id);

  return (
    <nav aria-label="任期" className="mb-3">
      <p className="mb-1.5 text-xs font-bold text-mirai-text-muted">
        任期を選ぶ
      </p>
      <ul className="flex flex-wrap gap-2">
        {COUNCIL_TERMS.map((term) => {
          const current = term.id === termId;
          return (
            <li key={term.id}>
              <Link
                href={hrefForTerm(term.id) as Route}
                aria-current={current ? "page" : undefined}
                className={cn(CHIP_CLASS, current ? CHIP_CURRENT : CHIP_OTHER)}
              >
                {term.shortLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
