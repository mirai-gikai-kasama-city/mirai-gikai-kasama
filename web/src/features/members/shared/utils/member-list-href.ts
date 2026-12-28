import { routes } from "@/lib/routes";
import { getPastTerm } from "../data/member-terms";
import { hasFactionView } from "./past-term-display";
import { CURRENT_TERM_ID } from "./term-rosters";

/** 議員一覧の見せ方 */
export type MemberListView = "seat" | "faction" | "committee";

/**
 * 任期と見せ方に合う議員一覧の URL。今の任期は /members（と by-faction・by-committee）、
 * 前の任期は /members/terms/[termId]
 */
export function memberListHref(view: MemberListView, termId: string): string {
  if (termId === CURRENT_TERM_ID) {
    if (view === "faction") return routes.memberByFaction();
    if (view === "committee") return routes.memberByCommittee();
    return routes.memberArchive();
  }
  if (view === "faction") return routes.memberTermByFaction(termId);
  if (view === "committee") return routes.memberTermByCommittee(termId);
  return routes.memberTermArchive(termId);
}

/** その任期で出せる見せ方（前の期は会派の資料が足りないと「党派・会派ごと」を出さない） */
export function availableViews(termId: string): MemberListView[] {
  const past = getPastTerm(termId);
  const views: MemberListView[] = ["seat", "faction", "committee"];
  return views.filter(
    (view) => view !== "faction" || !past || hasFactionView(past)
  );
}
