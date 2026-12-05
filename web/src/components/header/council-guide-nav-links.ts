import {
  CalendarDays,
  Gavel,
  type LucideIcon,
  Scale,
  UsersRound,
} from "lucide-react";
import type { CouncilGuidePageKey } from "@/features/council-guide/shared/data/council-guide";
import { councilGuideNavItems } from "@/features/council-guide/shared/utils/council-guide-nav";

const ICONS: Record<CouncilGuidePageKey, LucideIcon> = {
  overview: Scale,
  organization: UsersRound,
  operation: CalendarDays,
  powers: Gavel,
};

/** 「そもそもを知るシリーズ」の4ページへのリンク（ヘッダーとハンバーガーメニューで共通） */
export const COUNCIL_GUIDE_NAV_LINKS: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = councilGuideNavItems().map((item) => ({
  label: item.title,
  href: item.href,
  icon: ICONS[item.key],
}));
