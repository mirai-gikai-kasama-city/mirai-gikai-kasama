"use client";

import { ChevronLeft, Search } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ShowMoreList } from "@/components/ui/show-more-list";
import { BillStatusBadge } from "@/features/bills/client/components/bill-list/bill-status-badge";
import { withBillDateLabel } from "@/features/bills/shared/utils/bill-status";
import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import { PROPOSER_LABELS } from "@/features/members/shared/utils/proposer";
import { routes } from "@/lib/routes";
import { formatDateWithDots } from "@/lib/utils/date";
import { countByTheme, findBillTheme } from "../../shared/data/bill-themes";
import type { SearchItem } from "../../shared/types";
import { collectPopularTags } from "../../shared/utils/collect-popular-tags";
import {
  searchBills,
  selectBillsByTheme,
  sortByDateDesc,
} from "../../shared/utils/search-bills";
import {
  filterByTermAndProposer,
  readTermProposerFilter,
  type TermProposerFilter,
} from "../../shared/utils/term-proposer";
import {
  replaceSearchParams,
  ThemeGrid,
  ThemeResultHeader,
} from "./theme-grid";

/** 初期状態で表示するタグ数 */
const POPULAR_TAG_LIMIT = 12;

interface SearchClientProps {
  items: SearchItem[];
  /** 「タグで探す」の下に出す欄（任期・会期で探す）。キーワードやテーマで絞り込んでいる間は出さない */
  children?: ReactNode;
}

/**
 * 議案の検索。「キーワードで探す」「テーマで探す」「タグで探す」の3つの入口を持つ。
 * キーワードとテーマは同時には使わない（片方を選ぶともう片方は外す）
 */
export function SearchClient({ items, children }: SearchClientProps) {
  const [query, setQuery] = useState("");
  const [themeId, setThemeId] = useState<string | null>(null);
  const [termFilter, setTermFilter] = useState<TermProposerFilter | null>(null);

  // 検索エンジンのSearchAction（/search?q=...）や共有URL（?theme=）、
  // 任期ごとのまとめからの絞り込み（?term=&proposer=）の状態は表示後に読む。
  // useSearchParams を使うと Suspense の外に出せず、ページ本体（children の
  // 「任期・会期で探す」）がサーバーで描画されなくなるため（一般質問の検索と同じ）
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) {
      setQuery(q);
      return;
    }
    const filter = readTermProposerFilter(params);
    const sharedTheme = findBillTheme(params.get("theme"));
    if (filter && getCouncilTermById(filter.termId)) {
      setTermFilter(filter);
    } else if (sharedTheme) {
      setThemeId(sharedTheme.id);
    } else {
      return;
    }
    // 結果を開くときは、キーワード欄の autoFocus を外す（スマホでキーボードが出ないように）
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, []);
  const trimmedQuery = query.trim();
  const theme = findBillTheme(themeId);
  const filterTerm = termFilter ? getCouncilTermById(termFilter.termId) : null;

  const results = useMemo(
    () => (trimmedQuery === "" ? [] : searchBills(items, query)),
    [items, query, trimmedQuery]
  );
  const themeResults = useMemo(
    () => (themeId ? selectBillsByTheme(items, themeId) : []),
    [items, themeId]
  );
  const termResults = useMemo(
    () =>
      termFilter
        ? sortByDateDesc(
            filterByTermAndProposer(
              items,
              termFilter.termId,
              termFilter.proposer
            )
          )
        : [],
    [items, termFilter]
  );
  const themeCounts = useMemo(() => countByTheme(items), [items]);
  const popularTags = useMemo(
    () => collectPopularTags(items, POPULAR_TAG_LIMIT),
    [items]
  );

  const changeQuery = (value: string) => {
    setQuery(value);
    setThemeId(null);
    setTermFilter(null);
    replaceSearchParams({
      q: value.trim(),
      theme: null,
      term: null,
      proposer: null,
    });
  };
  const chooseTheme = (id: string | null) => {
    setThemeId(id);
    setQuery("");
    setTermFilter(null);
    replaceSearchParams({ q: null, theme: id, term: null, proposer: null });
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h2 className="text-base font-bold text-mirai-text">
          キーワードで探す
        </h2>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-mirai-text-muted" />
          <Input
            type="search"
            autoFocus={!theme && !termFilter}
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            placeholder="例: 給食費、水道、防災 …"
            aria-label="議案をキーワードで検索"
            className="h-12 rounded-lg border-mirai-border bg-white pl-11 text-sm"
          />
        </div>
        {trimmedQuery === "" && !theme && !termFilter && (
          <p className="text-xs text-mirai-text-secondary">
            全{items.length}
            件の議案からキーワードで検索できます。議案名・概要・タグに含まれる言葉で絞り込めます。
          </p>
        )}
      </section>

      {trimmedQuery !== "" ? (
        <BillResults
          items={results}
          header={`${results.length}件`}
          emptyMessage="別の言葉で検索するか、テーマやタグからお探しください。"
        />
      ) : termFilter && filterTerm ? (
        <section className="flex flex-col gap-3">
          <div className="flex flex-col gap-3">
            <Link
              href={routes.sessionTerm(termFilter.termId) as Route}
              className="inline-flex w-fit items-center gap-1 text-xs text-primary-accent underline-offset-[3px] hover:underline"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              {filterTerm.label}のまとめにもどる
            </Link>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-bold text-mirai-text">
                {filterTerm.label}の{PROPOSER_LABELS[termFilter.proposer]}
                の議案
                <span className="ml-2 text-sm font-medium text-mirai-text-muted">
                  {termResults.length}件
                </span>
              </h2>
              <p className="text-xs text-mirai-text-secondary">
                初日がこの任期に入る会期の議案です。
              </p>
            </div>
          </div>
          <BillResults
            items={termResults}
            emptyMessage="この任期のこの提出者の議案はありません。"
            paged
          />
        </section>
      ) : theme ? (
        <section className="flex flex-col gap-3">
          <ThemeResultHeader
            theme={theme}
            count={themeResults.length}
            unit="件"
            onBack={() => chooseTheme(null)}
          />
          <BillResults
            items={themeResults}
            emptyMessage="このテーマに入る議案はまだありません。"
            paged
          />
        </section>
      ) : (
        <>
          <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-bold text-mirai-text">
                テーマで探す
              </h2>
              <p className="text-xs leading-[1.7] text-mirai-text-secondary">
                議案名と概要に含まれる言葉で、テーマごとにまとめています。1つの議案が複数のテーマに入ることもあります。どのテーマにも当てはまらない議案は「その他」にまとめています。
              </p>
            </div>
            <ThemeGrid counts={themeCounts} onSelect={chooseTheme} unit="件" />
          </section>

          {popularTags.length > 0 && (
            <section className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <h2 className="text-base font-bold text-mirai-text">
                  タグで探す
                </h2>
                <p className="text-xs text-mirai-text-secondary">
                  予算・条例など、議案の種類で探せます。
                </p>
              </div>
              <div className="flex flex-wrap gap-2 rounded-lg bg-white p-5">
                {popularTags.map((tag) => (
                  <Button
                    key={tag}
                    variant="outline"
                    size="sm"
                    onClick={() => changeQuery(tag)}
                    className="rounded-md border-mirai-border bg-white px-4 text-xs font-medium text-mirai-text-secondary shadow-none hover:bg-mirai-surface-tag"
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </section>
          )}

          {children}
        </>
      )}
    </div>
  );
}

interface BillResultsProps {
  items: SearchItem[];
  /** 一覧の上に出す件数など */
  header?: string;
  emptyMessage: string;
  /** 件数が多いときに「もっと見る」で段階表示する */
  paged?: boolean;
}

/** 検索・テーマの結果一覧 */
function BillResults({ items, header, emptyMessage, paged }: BillResultsProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-2 rounded-lg bg-white p-6 text-center">
        <p className="text-sm font-bold text-mirai-text">
          見つかりませんでした
        </p>
        <p className="text-xs leading-[1.8] text-mirai-text-secondary">
          {emptyMessage}
        </p>
      </div>
    );
  }

  const cards = items.map((item) => (
    <BillResultCard key={item.id} item={item} />
  ));
  return (
    <div className="flex flex-col gap-3">
      {header && <p className="text-xs text-mirai-text-secondary">{header}</p>}
      {paged ? (
        <ShowMoreList
          initialCount={20}
          step={50}
          className="flex flex-col gap-3"
        >
          {cards}
        </ShowMoreList>
      ) : (
        <div className="flex flex-col gap-3">{cards}</div>
      )}
    </div>
  );
}

function BillResultCard({ item }: { item: SearchItem }) {
  return (
    <Link href={routes.billDetail(item.id) as Route} aria-label={item.title}>
      <Card className="flex flex-col gap-2 border-mirai-border p-4 transition-colors hover:bg-muted/50">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-[1.6] text-mirai-text">
          {item.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <BillStatusBadge
            status={item.status}
            statusNote={item.statusNote}
            className="w-fit"
          />
          {item.submittedDate && (
            <time className="whitespace-nowrap text-xs text-mirai-text-muted">
              {withBillDateLabel(
                formatDateWithDots(item.submittedDate),
                item.status,
                item.statusNote
              )}
            </time>
          )}
        </div>
        {item.summary && (
          <p className="line-clamp-2 text-xs leading-relaxed text-mirai-text-secondary">
            {item.summary}
          </p>
        )}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center justify-center rounded-md bg-mirai-surface-tag px-3 py-1 text-xs font-medium text-mirai-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </Card>
    </Link>
  );
}
