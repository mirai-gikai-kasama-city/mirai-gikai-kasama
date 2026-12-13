import {
  CITY_NAME,
  OFFICIAL_SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  COUNCIL_GUIDE_PAGES,
  COUNCIL_GUIDE_SERIES_LABEL,
  type CouncilGuidePageKey,
} from "../../shared/data/council-guide";
import {
  councilGuideNavItems,
  councilGuideNeighbors,
} from "../../shared/utils/council-guide-nav";

/** 本文の文字（4ページ共通） */
export const GUIDE_TEXT = "text-sm leading-relaxed text-mirai-text";
/** 補足の文字（4ページ共通） */
export const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";

/** シリーズの4ページへの目次。いまのページは色を変え、リンクにしない */
function SeriesTabs({ current }: { current: CouncilGuidePageKey }) {
  return (
    <nav aria-label={COUNCIL_GUIDE_SERIES_LABEL}>
      <ol className="grid grid-cols-2 gap-2 md:grid-cols-5">
        {councilGuideNavItems().map((item, index) => {
          const active = item.key === current;
          const inner = (
            <>
              <span className="text-xs text-mirai-text-muted">{index + 1}</span>
              <span className="text-sm font-bold leading-tight">
                {item.title}
              </span>
            </>
          );
          const className = cn(
            "flex h-full flex-col gap-0.5 rounded-lg border px-3 py-2",
            active
              ? "border-primary-accent bg-white text-mirai-text"
              : "border-mirai-border bg-white/60 text-mirai-text transition-colors hover:bg-white"
          );
          return (
            <li key={item.key}>
              {active ? (
                <span aria-current="page" className={className}>
                  {inner}
                </span>
              ) : (
                <Link href={item.href as Route} className={className}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** ページの下の「前へ・次へ」 */
function PrevNext({ current }: { current: CouncilGuidePageKey }) {
  const { prev, next } = councilGuideNeighbors(current);
  const box =
    "flex flex-1 items-center gap-2 rounded-lg border border-mirai-border bg-white px-3 py-3 text-sm transition-colors hover:bg-mirai-surface";
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {prev ? (
        <Link href={prev.href as Route} className={box}>
          <ChevronLeft
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-mirai-text-muted"
          />
          <span className="flex flex-col">
            <span className="text-xs text-mirai-text-muted">前へ</span>
            <span className="font-bold text-mirai-text">{prev.title}</span>
          </span>
        </Link>
      ) : (
        <div className="hidden flex-1 sm:block" />
      )}
      {next ? (
        <Link href={next.href as Route} className={cn(box, "justify-end")}>
          <span className="flex flex-col text-right">
            <span className="text-xs text-mirai-text-muted">次へ</span>
            <span className="font-bold text-mirai-text">{next.title}</span>
          </span>
          <ChevronRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-mirai-text-muted"
          />
        </Link>
      ) : (
        <div className="hidden flex-1 sm:block" />
      )}
    </div>
  );
}

/**
 * 「そもそもを知るページ」の各ページの枠。
 * 見出し・シリーズの目次・本文・このページのもと（対応する市のページ）・前へ次へ・パンくずを並べる
 */
export function CouncilGuideLayout({
  pageKey,
  lead,
  children,
}: {
  pageKey: CouncilGuidePageKey;
  lead: ReactNode;
  children: ReactNode;
}) {
  const page = COUNCIL_GUIDE_PAGES.find((p) => p.key === pageKey);
  if (!page) throw new Error(`unknown council guide page: ${pageKey}`);
  // 市のページの最終更新日（書いてあるページだけ「（令和6年4月1日更新）」の形で添える）
  const sourceUpdated = "updated" in page.source ? page.source.updated : null;

  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-4 py-8">
          {/*
            ページ名は目次の「いまのページ」と重なるので画面には出さない（運営者の判断 2026-12-05）。
            読み上げと検索のために h1 は見えない形で残す。紹介文は目次の下に置く
          */}
          <span className="text-xs font-bold text-primary-accent">
            {COUNCIL_GUIDE_SERIES_LABEL}
          </span>
          <h1 className="sr-only">{page.title}</h1>
          <SeriesTabs current={pageKey} />
          <p className={SUB_TEXT}>{lead}</p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          {children}

          <section className="flex flex-col gap-3">
            <SectionHeading>このページのもと</SectionHeading>
            <p className={SUB_TEXT}>
              {OFFICIAL_SITE_NAME}の「{page.source.label}」
              {sourceUpdated && `（${sourceUpdated}）`}
              をもとにまとめました。
              正確な内容は、市のページで確かめてください。
            </p>
            <TextLink external href={page.source.url} className="text-sm">
              {page.source.label}（{CITY_NAME}）
            </TextLink>
          </section>

          <PrevNext current={pageKey} />
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[{ label: "TOP", href: routes.home() }, { label: page.title }]}
        />
      </Container>
    </div>
  );
}
