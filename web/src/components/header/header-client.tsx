"use client";

import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  FileText,
  Landmark,
  MessageSquareText,
  Network,
  Search,
  UsersRound,
} from "lucide-react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { InterviewHeaderActions } from "@/features/interview-session/client/components/interview-header-actions";
import { isInterviewPage } from "@/lib/page-layout-utils";
import { routes, SESSION_ARCHIVE_LABEL } from "@/lib/routes";
import { SITE_NAME } from "@/lib/seo/share-metadata";
import { cn } from "@/lib/utils";
import { COUNCIL_GUIDE_NAV_LINKS } from "./council-guide-nav-links";
import { HamburgerMenu } from "./hamburger-menu";
import { useHideOnScroll } from "./use-hide-on-scroll";

type NavLinkItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** true のとき、任期の一覧を縦に出す（PCはカーソルを合わせる、スマホは押す） */
  withSessionMenu?: boolean;
};

/** ナビの「任期ごとのまとめ」の下に並べる任期（id は "2018-12" のような任期の id） */
export type HeaderSessionLink = { id: string; name: string };

// 「くわしく調べるシリーズ」の中分類。PCとスマホで同じ並び
const MAIN_NAV_LINKS: NavLinkItem[] = [
  { label: "議案を検索", href: routes.search(), icon: FileText },
  {
    label: "一般質問を検索",
    href: routes.questions(),
    icon: MessageSquareText,
  },
  { label: "議員一覧", href: routes.memberArchive(), icon: UsersRound },
  { label: "委員会一覧", href: routes.committees(), icon: Network },
  {
    label: SESSION_ARCHIVE_LABEL,
    href: routes.sessionArchive(),
    icon: Landmark,
    withSessionMenu: true,
  },
];

type NavCategory = {
  label: string;
  icon: LucideIcon;
  items: NavLinkItem[];
};

// 大分類2つ。PCはカーソルを合わせると、スマホは押すと中分類が開く
const NAV_CATEGORIES: NavCategory[] = [
  {
    label: "そもそもを知るシリーズ",
    icon: BookOpen,
    items: COUNCIL_GUIDE_NAV_LINKS,
  },
  {
    label: "くわしく調べるシリーズ",
    icon: Search,
    items: MAIN_NAV_LINKS,
  },
];

const DESKTOP_LINK_CLASS =
  "flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-[13px] font-medium text-mirai-text transition-colors hover:bg-muted/50 xl:px-3 xl:text-sm";

// 幅375pxでも大分類2つが横に並ぶよう、sm未満は文字を詰めてアイコンを省く
const MOBILE_LINK_CLASS =
  "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-mirai-border bg-white px-2.5 py-1.5 text-[13px] font-medium text-mirai-text transition-all hover:bg-mirai-surface-key active:scale-95 sm:gap-1.5 sm:px-3 sm:text-sm";

const MENU_ITEM_BASE_CLASS =
  "block whitespace-nowrap rounded-md px-3 py-2 transition-colors hover:bg-muted/50 focus:bg-muted/50 focus-visible:bg-muted/50";
const SESSION_ITEM_CLASS = cn(MENU_ITEM_BASE_CLASS, "text-sm text-mirai-text");
const SESSION_ALL_CLASS = cn(
  MENU_ITEM_BASE_CLASS,
  "text-xs font-medium text-mirai-text-muted"
);
const SESSION_ALL_TEXT = "一覧で見る";

const DESKTOP_ITEM_CLASS =
  "flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-mirai-text transition-colors hover:bg-muted/50 focus-visible:bg-muted/50";

/**
 * PC版の大分類: カーソルを合わせる（キーボードならフォーカスする）と中分類を縦に並べて出す。
 * CSS だけで開閉するので JS の状態を持たない。ヘッダーの右端に近いので右揃えで開く
 */
function DesktopCategoryMenu({
  category: { label, icon: Icon, items },
  sessions,
}: {
  category: NavCategory;
  sessions: HeaderSessionLink[];
}) {
  return (
    <div className="group/cat relative">
      <button type="button" className={DESKTOP_LINK_CLASS}>
        <Icon className="hidden h-4 w-4 shrink-0 text-primary-accent xl:block" />
        {label}
        <ChevronDown
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-mirai-text-muted transition-transform group-hover/cat:rotate-180 group-focus-within/cat:rotate-180"
        />
      </button>
      {/* pt で見出しとの隙間を埋め、カーソルを下へ動かしても閉じないようにする */}
      <div className="invisible absolute top-full right-0 z-50 pt-1 opacity-0 transition-opacity group-hover/cat:visible group-hover/cat:opacity-100 group-focus-within/cat:visible group-focus-within/cat:opacity-100">
        <ul className="min-w-56 rounded-md border border-mirai-border bg-white p-1 shadow-md">
          {items.map((item) => (
            <li key={item.label}>
              {item.withSessionMenu && sessions.length > 0 ? (
                <DesktopSessionMenu item={item} sessions={sessions} />
              ) : (
                <Link href={item.href as Route} className={DESKTOP_ITEM_CLASS}>
                  <item.icon className="h-4 w-4 shrink-0 text-primary-accent" />
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * PC版の「任期ごとのまとめ」: 大分類の中で、カーソルを合わせると任期の一覧を左側に出す。
 * 見出し自体も一覧ページへのリンクのまま残す。
 * 一覧は見えていなくても DOM にあるので、ページを開くたびに全任期を先読みしないよう prefetch を切る
 */
function DesktopSessionMenu({
  item: { label, href, icon: Icon },
  sessions,
}: {
  item: NavLinkItem;
  sessions: HeaderSessionLink[];
}) {
  return (
    <div className="group/sess relative">
      <Link href={href as Route} className={DESKTOP_ITEM_CLASS}>
        <ChevronLeft
          aria-hidden="true"
          className="-ml-1 h-3.5 w-3.5 shrink-0 text-mirai-text-muted"
        />
        <Icon className="h-4 w-4 shrink-0 text-primary-accent" />
        {label}
      </Link>
      {/* pr で隙間を埋め、カーソルを左へ動かしても閉じないようにする */}
      <div className="invisible absolute top-0 right-full z-50 pr-1 opacity-0 transition-opacity group-hover/sess:visible group-hover/sess:opacity-100 group-focus-within/sess:visible group-focus-within/sess:opacity-100">
        <ul className="max-h-[70vh] min-w-56 overflow-y-auto rounded-md border border-mirai-border bg-white p-1 shadow-md">
          {sessions.map((session) => (
            <li key={session.id}>
              <Link
                href={routes.sessionTerm(session.id) as Route}
                prefetch={false}
                className={SESSION_ITEM_CLASS}
              >
                {session.name}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-mirai-border pt-1">
            <Link href={href as Route} className={SESSION_ALL_CLASS}>
              {SESSION_ALL_TEXT}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

const MOBILE_ITEM_CLASS =
  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-mirai-text";

/**
 * スマホ版の大分類: 押すと中分類が下に開く。横に開く場所が無いので、
 * 「任期ごとのまとめ」は押すと任期の一覧がメニューの中で下に広がる（メニューは閉じない）。
 * 一覧ページへは、広がった一覧の最後の「一覧で見る」から移る
 */
function MobileCategoryMenu({
  category: { label, icon: Icon, items },
  sessions,
}: {
  category: NavCategory;
  sessions: HeaderSessionLink[];
}) {
  const [sessionsOpen, setSessionsOpen] = useState(false);
  return (
    <DropdownMenu
      modal={false}
      onOpenChange={(open) => {
        if (!open) setSessionsOpen(false);
      }}
    >
      <DropdownMenuTrigger className={cn("group", MOBILE_LINK_CLASS)}>
        <Icon className="hidden h-4 w-4 shrink-0 text-primary-accent sm:block" />
        {label}
        <ChevronDown
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-mirai-text-muted transition-transform group-data-[state=open]:rotate-180"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="max-h-[70vh] min-w-56 border-mirai-border bg-white"
      >
        {items.map((item) =>
          item.withSessionMenu && sessions.length > 0 ? (
            <Fragment key={item.label}>
              <DropdownMenuItem
                aria-expanded={sessionsOpen}
                onSelect={(event) => {
                  event.preventDefault();
                  setSessionsOpen((v) => !v);
                }}
                className={MOBILE_ITEM_CLASS}
              >
                <item.icon className="h-4 w-4 shrink-0 text-primary-accent" />
                {item.label}
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "ml-auto h-3.5 w-3.5 shrink-0 text-mirai-text-muted transition-transform",
                    sessionsOpen && "rotate-180"
                  )}
                />
              </DropdownMenuItem>
              {sessionsOpen && (
                <div className="ml-5 border-l border-mirai-border pl-1">
                  {sessions.map((session) => (
                    <DropdownMenuItem key={session.id} asChild>
                      <Link
                        href={routes.sessionTerm(session.id) as Route}
                        className={SESSION_ITEM_CLASS}
                      >
                        {session.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator className="bg-mirai-border" />
                  <DropdownMenuItem asChild>
                    <Link
                      href={item.href as Route}
                      className={SESSION_ALL_CLASS}
                    >
                      {SESSION_ALL_TEXT}
                    </Link>
                  </DropdownMenuItem>
                </div>
              )}
            </Fragment>
          ) : (
            <DropdownMenuItem key={item.label} asChild>
              <Link href={item.href as Route} className={MOBILE_ITEM_CLASS}>
                <item.icon className="h-4 w-4 shrink-0 text-primary-accent" />
                {item.label}
              </Link>
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * スマホ・タブレット（lg未満）用の大分類ボタン。ヘッダー2段目と、
 * TOPのヒーロー（見出しの下）で同じものを使う
 */
export function QuickNavLinks({ sessions }: { sessions: HeaderSessionLink[] }) {
  return NAV_CATEGORIES.map((category) => (
    <MobileCategoryMenu
      key={category.label}
      category={category}
      sessions={sessions}
    />
  ));
}

// 難易度切り替え（説明をもっと詳しく）は、田川市版では hard 難易度の
// 議案本文を用意していないため一時的に非表示にしている。
// hard 版コンテンツを用意した際に DifficultySelector を復活させること。
export function HeaderClient({ sessions }: { sessions: HeaderSessionLink[] }) {
  const pathname = usePathname();
  const showInterviewActions = isInterviewPage(pathname);
  // モバイルではヘッダーが画面の約15%を占めるため、下スクロール中は隠して
  // 本文を広く見せる（上スクロールで即座に再表示）。lg以上では常に表示
  const isHidden = useHideOnScroll();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-white border-b border-mirai-border-muted transition-transform duration-300 lg:translate-y-0 ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2">
          {/* Logo / Site Title */}
          <Link
            href={routes.home()}
            className="flex min-w-0 flex-1 items-center space-x-2 lg:flex-none"
            aria-label="ホーム"
          >
            <Image
              src="/img/logo.svg"
              alt={SITE_NAME}
              width={42}
              height={36}
              className="shrink-0"
            />
            <Image
              src="/img/service-logo.svg"
              alt={SITE_NAME}
              width={115}
              height={21}
              className="h-auto w-[96px] shrink-0 sm:w-[115px]"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-1">
            {/* デスクトップ用テキストナビ（lg以上のみ表示） */}
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="主要ナビゲーション"
            >
              {/* アイコンは xl 以上でだけ出し、lg（1024px）では余白も詰める */}
              {NAV_CATEGORIES.map((category) => (
                <DesktopCategoryMenu
                  key={category.label}
                  category={category}
                  sessions={sessions}
                />
              ))}
            </nav>

            {/* モバイル用検索アイコン（lg未満のみ表示） */}
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="h-10 w-10 lg:hidden"
            >
              <Link href={routes.search()} aria-label="議案を検索">
                <Search className="h-5 w-5" />
              </Link>
            </Button>

            {showInterviewActions && <InterviewHeaderActions />}
            <HamburgerMenu />
          </div>
        </div>

        {/* モバイル用クイックナビ（lg未満のみ表示、横スクロール）。
            TOPではヒーローの見出しの下に出すので、globals.css の
            `body:has([data-top-hero]) .header-quick-nav` で隠す */}
        <div className="header-quick-nav relative lg:hidden">
          <nav
            className="flex items-center gap-1.5 overflow-x-auto pt-0.5 pb-2.5 pr-6 scrollbar-hide"
            aria-label="クイックナビゲーション"
          >
            <QuickNavLinks sessions={sessions} />
          </nav>
          {/* 右端のフェード: ナビが横スクロールできることを視覚的に示す */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent"
          />
        </div>
      </div>
    </header>
  );
}
