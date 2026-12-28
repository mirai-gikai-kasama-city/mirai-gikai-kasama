import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card } from "@/components/ui/card";
import { routes, SESSION_ARCHIVE_LABEL } from "@/lib/routes";
import {
  formatTermPeriod,
  NO_SESSIONS_YET,
} from "../../shared/utils/term-labels";
import type { TermOverview } from "../loaders/get-term-overviews";

interface TermListPageProps {
  overviews: TermOverview[];
}

/**
 * 任期の一覧（/sessions）。合併直後の在任特例から令和8年12月24日からの今の任期まで、
 * 7つの任期を新しい順に並べる（会期がまだ無い任期は数字を出さない）。
 * 任期を選ぶと、その任期の会期・議案の数・一般質問の回数をまとめたページを開く
 */
export function TermListPage({ overviews }: TermListPageProps) {
  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="flex flex-col gap-8">
          <Breadcrumb
            items={[
              { label: "TOP", href: routes.home() },
              { label: SESSION_ARCHIVE_LABEL },
            ]}
          />

          <header className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold leading-[1.4] text-mirai-text">
              {SESSION_ARCHIVE_LABEL}
            </h1>
            <p className="text-sm font-medium text-mirai-text-muted">
              市議会議員の任期（普通は4年）ごとに、その間に開かれた会期（定例会・臨時会）と議案の数、議員ごとの一般質問の回数をまとめています。任期を選ぶと、その任期のまとめと会期の一覧を開きます。
            </p>
          </header>

          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {overviews.map(({ term, roster, sessions, breakdown }) => (
              <li key={roster.id}>
                <Link
                  href={routes.sessionTerm(roster.id) as Route}
                  className="group block h-full"
                >
                  <Card className="h-full border-mirai-border p-4 transition-colors hover:bg-muted/50">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 flex-col gap-1">
                        <h2 className="text-[15px] font-bold leading-[1.6] text-mirai-text">
                          {term.label}
                        </h2>
                        <p className="text-xs text-mirai-text-muted">
                          {formatTermPeriod(roster)}
                        </p>
                        {sessions.length === 0 ? (
                          // 今の任期（令和8年12月24日〜）は、会期が開かれるまで会期・議案の数を出さない。
                          // 名簿から出せる議員定数だけ添える（仮。12/28）
                          <>
                            <p className="text-xs font-bold text-mirai-text-secondary">
                              {NO_SESSIONS_YET}
                            </p>
                            {roster.members.length > 0 &&
                              roster.seats !== null && (
                                <p className="text-xs font-bold text-primary-accent">
                                  議員定数{roster.seats}人
                                </p>
                              )}
                          </>
                        ) : (
                          <p className="text-xs font-bold text-primary-accent">
                            会期{sessions.length}回
                            <span className="ml-2">
                              議案{breakdown.bills.total}件
                            </span>
                            <span className="ml-2">
                              請願・陳情{breakdown.petitions.total}件
                            </span>
                            <span className="ml-2">
                              議員定数
                              {roster.seats === null
                                ? "記録なし"
                                : `${roster.seats}人`}
                            </span>
                          </p>
                        )}
                      </div>
                      <ChevronRight className="h-5 w-5 shrink-0 text-gray-600 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
