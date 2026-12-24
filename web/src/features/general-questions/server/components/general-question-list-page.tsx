import { CalendarDays, ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { MEMBER_PROFILES } from "@/features/members/shared/data/member-profiles";
import { listMembersBySeat } from "@/features/members/shared/utils/group-members";
import { listPastMembersByLastJoined } from "@/features/members/shared/utils/term-rosters";
import { routes } from "@/lib/routes";
import { QuestionSearch } from "../../client/components/question-search";
import {
  groupByTerm,
  NO_SESSIONS_IN_TERM,
  termForSessionKey,
  withNewTermGroup,
} from "../../shared/utils/council-terms";
import {
  formatQuestionPeriod,
  type QuestionSessionGroup,
} from "../../shared/utils/group-questions";
import {
  getQuestionSearchItems,
  type QuestionLinkContext,
} from "../loaders/get-general-questions";
import { QuestionIntro, QuestionSourceNote } from "./question-intro";

interface GeneralQuestionListPageProps {
  groups: readonly QuestionSessionGroup[];
  /** 会期ページへのリンクを作るときの手がかり（今の一覧では使っていない） */
  context?: QuestionLinkContext;
}

/**
 * 一般質問の一覧ページ（/questions）。
 * キーワード・テーマ・議員で探す入口と、「任期・会期で探す」（任期ごとに会期を並べ、
 * 会期ページへ送る）を載せる。いちばん新しい定例会も同じ一覧に入れる
 */
export function GeneralQuestionListPage({
  groups,
}: GeneralQuestionListPageProps) {
  const searchItems = getQuestionSearchItems();
  const countOf = (key: string) =>
    searchItems.filter((item) => item.memberKey === key).length;
  // 「議員で探す」には現職を議席番号の順に並べ、その下に前の任期までの議員を着任日の新しい順に並べる
  const members = listMembersBySeat(MEMBER_PROFILES).map(
    ({ key, profile }) => ({
      key,
      fullName: profile.fullName,
      count: countOf(key),
    })
  );
  const pastMembers = listPastMembersByLastJoined().map(
    ({ key, fullName }) => ({ key, fullName, count: countOf(key) })
  );
  // 会期がまだ無い新しい任期（令和8年12月24日〜）も見出しだけ出す
  const byTerm = withNewTermGroup(
    groupByTerm(groups, (group) => termForSessionKey(group.sessionKey))
  );

  return (
    <div data-wide-column>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="py-8">
          <h1 className="text-2xl font-bold text-mirai-text">一般質問を検索</h1>
          <div className="mt-2">
            <QuestionIntro withSearchGuide />
          </div>
        </Container>
      </div>

      <Container className="py-8">
        {groups.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">
            一般質問の記録はまだありません
          </p>
        ) : (
          <QuestionSearch
            items={searchItems}
            members={members}
            pastMembers={pastMembers}
          >
            <div className="flex flex-col gap-12">
              <section className="flex flex-col gap-3">
                {/* 見出しは上の「キーワード・テーマ・議員で探す」とそろえる */}
                <h2 className="text-base font-bold text-mirai-text">
                  任期・会期で探す
                </h2>
                <div className="flex flex-col gap-3">
                  {byTerm.map(({ term, records }) => (
                    <details
                      key={term.id}
                      className="group rounded-md border border-mirai-border bg-white"
                    >
                      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
                        <ChevronRight
                          aria-hidden
                          className="size-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
                        />
                        <span className="text-[15px] font-bold text-mirai-text">
                          {term.label}
                        </span>
                        <span className="text-xs text-mirai-text-muted">
                          {records.length}会期
                        </span>
                      </summary>
                      <div className="flex flex-col gap-2 border-t border-mirai-border px-3 py-3">
                        {records.length === 0 && (
                          <p className="px-1 text-sm text-mirai-text-muted">
                            {NO_SESSIONS_IN_TERM}
                          </p>
                        )}
                        {records.map((group) => (
                          <SessionRow key={group.sessionKey} group={group} />
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              <QuestionSourceNote />
            </div>
          </QuestionSearch>
        )}
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[{ label: "TOP", href: routes.home() }, { label: "一般質問" }]}
        />
      </Container>
    </div>
  );
}

function SessionRow({ group }: { group: QuestionSessionGroup }) {
  return (
    <Link
      href={routes.questionSession(group.sessionKey) as Route}
      className="flex flex-col rounded-lg border border-mirai-border bg-white px-4 py-3 transition-colors hover:bg-muted/50"
    >
      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-[15px] font-bold text-mirai-text">
          {group.sessionName}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-mirai-text-muted">
          <CalendarDays aria-hidden className="size-3.5" />
          {formatQuestionPeriod(group)}・{group.records.length}人
        </span>
      </span>
    </Link>
  );
}
