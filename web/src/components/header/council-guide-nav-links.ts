import {
  CalendarDays,
  FilePenLine,
  Gavel,
  Landmark,
  type LucideIcon,
  UsersRound,
} from "lucide-react";
import type { CouncilGuidePageKey } from "@/features/council-guide/shared/data/council-guide";
import { councilGuideNavItems } from "@/features/council-guide/shared/utils/council-guide-nav";

const ICONS: Record<CouncilGuidePageKey, LucideIcon> = {
  // 「市議会とは」のページの二元代表制の図で市議会議員に使っている建物のアイコンとそろえる
  // （天秤は裁判を思わせるのでやめた。「任期ごとのまとめ」と同じになるのは構わない。12/5 運営者の判断）
  overview: Landmark,
  organization: UsersRound,
  operation: CalendarDays,
  powers: Gavel,
  // 文書で出すことから、ペンと書類のアイコン。くわしく調べるページの「請願・陳情」（一覧、Inbox）とは別にする
  petitions: FilePenLine,
};

/** 「そもそもを知るページ」の5ページへのリンク（ヘッダーとハンバーガーメニューで共通） */
export const COUNCIL_GUIDE_NAV_LINKS: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = councilGuideNavItems().map((item) => ({
  label: item.title,
  href: item.href,
  icon: ICONS[item.key],
}));
