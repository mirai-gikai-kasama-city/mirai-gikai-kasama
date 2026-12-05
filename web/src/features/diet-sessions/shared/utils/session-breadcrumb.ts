import type { BreadcrumbItem } from "@/components/ui/breadcrumb";
import { termForDate } from "@/features/general-questions/shared/utils/council-terms";
import { routes, SESSION_ARCHIVE_LABEL } from "@/lib/routes";

/**
 * 会期まとめページのパンくず項目（TOP > 任期ごとのまとめ > 任期 > 会期のまとめ）。
 * 開始日の任期が表に無ければ、任期を挟まない 3 段にする
 */
export function buildSessionSummaryBreadcrumbItems(
  sessionName: string,
  startDate: string
): BreadcrumbItem[] {
  const term = termForDate(startDate);
  return [
    { label: "TOP", href: routes.home() },
    { label: SESSION_ARCHIVE_LABEL, href: routes.sessionArchive() },
    ...(term ? [{ label: term.label, href: routes.sessionTerm(term.id) }] : []),
    { label: `${sessionName}のまとめ` },
  ];
}
