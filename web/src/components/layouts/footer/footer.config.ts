import { SITE_NAME } from "@mirai-gikai/shared/municipality";
import { councilGuideNavItems } from "@/features/council-guide/shared/utils/council-guide-nav";
import { routes, SESSION_ARCHIVE_LABEL } from "@/lib/routes";

type FooterLink = {
  label: string;
  href: string;
};

// ヘッダー・ハンバーガーメニューと同じ順（そもそもを知るページ → くわしく調べるページ）。2026-12-06 運営者の依頼
export const primaryLinks: FooterLink[] = [
  {
    label: "TOP",
    href: routes.home(),
  },
  // 「そもそもを知るページ」の5ページ
  ...councilGuideNavItems().map((item) => ({
    label: item.title,
    href: item.href,
  })),
  {
    label: "議案を検索",
    href: routes.search(),
  },
  {
    label: "一般質問を検索",
    href: routes.questions(),
  },
  {
    label: "請願・陳情一覧",
    href: routes.petitions(),
  },
  {
    label: "議員一覧",
    href: routes.memberArchive(),
  },
  {
    label: "委員会一覧",
    href: routes.committees(),
  },
  {
    label: SESSION_ARCHIVE_LABEL,
    href: routes.sessionArchive(),
  },
  {
    label: "情報のもと（出典）",
    href: routes.sources(),
  },
  {
    label: `${SITE_NAME}とは`,
    href: `${routes.home()}#about`,
  },
];

export const policyLinks: FooterLink[] = [
  {
    label: "利用規約",
    href: routes.terms(),
  },
  {
    label: "プライバシーポリシー",
    href: routes.privacy(),
  },
];
