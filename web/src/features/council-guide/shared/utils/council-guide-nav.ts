import { routes } from "@/lib/routes";
import {
  COUNCIL_GUIDE_PAGES,
  type CouncilGuidePageKey,
} from "../data/council-guide";

const HREFS: Record<CouncilGuidePageKey, string> = {
  overview: routes.council(),
  organization: routes.councilOrganization(),
  operation: routes.councilOperation(),
  powers: routes.councilPowers(),
  petitions: routes.councilPetitions(),
};

export type CouncilGuideNavItem = {
  key: CouncilGuidePageKey;
  title: string;
  summary: string;
  href: string;
};

/** シリーズの5ページを、市のページの並びで、リンク先つきで返す */
export function councilGuideNavItems(): CouncilGuideNavItem[] {
  return COUNCIL_GUIDE_PAGES.map((page) => ({
    key: page.key,
    title: page.title,
    summary: page.summary,
    href: HREFS[page.key],
  }));
}

/** 指定したページの、前と次のページ（端ではそれぞれ null） */
export function councilGuideNeighbors(key: CouncilGuidePageKey): {
  prev: CouncilGuideNavItem | null;
  next: CouncilGuideNavItem | null;
} {
  const items = councilGuideNavItems();
  const index = items.findIndex((item) => item.key === key);
  return {
    prev: index > 0 ? items[index - 1] : null,
    next: index >= 0 && index < items.length - 1 ? items[index + 1] : null,
  };
}
