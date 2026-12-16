"use client";

import { SITE_NAME } from "@mirai-gikai/shared/municipality";
import {
  FileText,
  Home,
  Inbox,
  Info,
  Landmark,
  type LucideIcon,
  Menu,
  MessageSquareText,
  Network,
  UsersRound,
} from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { routes, SESSION_ARCHIVE_LABEL } from "@/lib/routes";
import { RubyToggle } from "@/lib/rubyful";
import { COUNCIL_GUIDE_NAV_LINKS } from "./council-guide-nav-links";

type NavLinkItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type NavGroup = {
  /** 見出し（無ければ出さない） */
  heading: string | null;
  links: NavLinkItem[];
};

/**
 * ヘッダーのメニューと同じ順（そもそもを知るページ → くわしく調べるページ）に並べる。
 * ホームとかさま議会ノートとはは、見出し無しで最初と最後に置く（2026-12-06 運営者の依頼）
 */
const NAV_GROUPS: NavGroup[] = [
  {
    heading: null,
    links: [{ label: "ホーム", href: routes.home(), icon: Home }],
  },
  {
    heading: "そもそもを知るページ",
    links: COUNCIL_GUIDE_NAV_LINKS,
  },
  {
    heading: "くわしく調べるページ",
    links: [
      { label: "議案を検索", href: routes.search(), icon: FileText },
      {
        label: "一般質問を検索",
        href: routes.questions(),
        icon: MessageSquareText,
      },
      { label: "請願・陳情一覧", href: routes.petitions(), icon: Inbox },
      { label: "議員一覧", href: routes.memberArchive(), icon: UsersRound },
      { label: "委員会一覧", href: routes.committees(), icon: Network },
      {
        label: SESSION_ARCHIVE_LABEL,
        href: routes.sessionArchive(),
        icon: Landmark,
      },
    ],
  },
  {
    heading: null,
    // トップページのAboutセクション（id="about"）へのアンカーリンク
    links: [
      {
        label: `${SITE_NAME}とは`,
        href: `${routes.home()}#about`,
        icon: Info,
      },
    ],
  },
];

type InfoLinkItem = {
  label: string;
  href: string;
};

const INFO_LINKS: InfoLinkItem[] = [
  { label: "情報のもと（出典）", href: routes.sources() },
  { label: "利用規約", href: routes.terms() },
  { label: "プライバシーポリシー", href: routes.privacy() },
];

export function HamburgerMenu() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10"
          aria-label="メニューを開く"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-2" align="end">
        <nav className="flex flex-col gap-1" aria-label="メインナビゲーション">
          {NAV_GROUPS.map((group) => (
            <div
              key={group.heading ?? group.links[0].href}
              className="flex flex-col"
            >
              {group.heading && (
                <span className="px-2 pt-2 pb-1 text-xs font-bold text-mirai-text-muted">
                  {group.heading}
                </span>
              )}
              {group.links.map(({ label, href, icon: Icon }) => (
                <PopoverClose key={href} asChild>
                  <Link
                    href={href as Route}
                    className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-mirai-text transition-colors hover:bg-muted/50"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-primary-accent" />
                    {label}
                  </Link>
                </PopoverClose>
              ))}
            </div>
          ))}
        </nav>

        <div className="my-2 border-t border-mirai-border" />

        <div className="px-2 py-1.5">
          <RubyToggle />
        </div>

        <div className="my-2 border-t border-mirai-border" />

        <div className="flex flex-col gap-1 px-2 py-1">
          {INFO_LINKS.map((link) => (
            <PopoverClose key={link.href} asChild>
              <Link
                href={link.href as Route}
                className="py-1 text-xs font-medium text-mirai-text-muted transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            </PopoverClose>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
