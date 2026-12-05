import { COUNCIL_TERMS } from "@/features/general-questions/shared/utils/council-terms";
import { HeaderClient, type HeaderSessionLink } from "./header-client";

/**
 * ナビの「任期ごとのまとめ」（SESSION_ARCHIVE_LABEL）のメニューに並べる任期（新しい順）。
 * 任期は静的データなので DB は引かない
 */
export async function loadSessionLinks(): Promise<HeaderSessionLink[]> {
  return COUNCIL_TERMS.map(({ id, label }) => ({ id, name: label }));
}

export async function Header() {
  return <HeaderClient sessions={await loadSessionLinks()} />;
}
