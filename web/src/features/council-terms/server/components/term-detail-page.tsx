import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { SessionArchiveList } from "@/features/diet-sessions/server/components/session-archive/session-archive-list";
import { BillBreakdownStats } from "@/features/diet-sessions/server/components/session-summary/bill-breakdown-stats";
import { getAllGeneralQuestions } from "@/features/general-questions/server/loaders/get-general-questions";
import { getPastTerm } from "@/features/members/shared/data/member-terms";
import { memberListHref } from "@/features/members/shared/utils/member-list-href";
import {
  PROPOSER_LABELS,
  PROPOSER_TYPES,
  type ProposerType,
} from "@/features/members/shared/utils/proposer";
import { countTermChanges } from "@/features/members/shared/utils/term-rosters";
import { termProposerSearchHref } from "@/features/search/shared/utils/term-proposer";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes, SESSION_ARCHIVE_LABEL } from "@/lib/routes";
import {
  describeQuestionCountNote,
  describeServedPeriod,
  formatQuestionCount,
  formatTermPeriod,
  NO_SESSIONS_YET,
} from "../../shared/utils/term-labels";
import {
  countTermQuestions,
  type MemberQuestionCount,
  questionGaugePercent,
  splitByQuestionCount,
} from "../../shared/utils/term-question-stats";
import type { TermOverview } from "../loaders/get-term-overviews";
import { TermMayorBillVotesSection } from "./term-mayor-bill-votes-section";

interface TermDetailPageProps {
  overview: TermOverview;
  /** 提出者の区分ごとの議案の数（get-term-proposer-counts） */
  proposerCounts: Record<ProposerType, number>;
}

/**
 * 提出者の区分ごとの議案の数。数字の出し方は「数字で見るこの任期」のカードにそろえる。
 * 押すと議案の検索（任期と提出者で絞り込んだ画面）に移る。0件なら押せない形にする
 */
function ProposerCount({
  termId,
  proposer,
  count,
}: {
  termId: string;
  proposer: ProposerType;
  count: number;
}) {
  const body = (
    <>
      <span className="text-3xl font-bold text-mirai-text">{count}</span>
      <span className="inline-flex items-center gap-0.5 text-xs font-medium text-mirai-text-muted">
        {PROPOSER_LABELS[proposer]}
        {count > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5" />}
      </span>
    </>
  );
  const className =
    "flex h-full flex-col items-center gap-1 rounded-lg border border-mirai-border bg-white px-2 py-5 text-center";
  if (count === 0) return <div className={className}>{body}</div>;
  return (
    <Link
      href={termProposerSearchHref({ termId, proposer }) as Route}
      className={`${className} transition-colors hover:bg-muted/50`}
    >
      {body}
    </Link>
  );
}

/** 議員ごとの一般質問の回数の一覧（枠1つ分） */
function QuestionCountList({
  counts,
}: {
  counts: readonly MemberQuestionCount[];
}) {
  return (
    <ul className="overflow-hidden rounded-md border border-mirai-border bg-white">
      {counts.map((count) => {
        const served = describeServedPeriod(count.member);
        const note = describeQuestionCountNote(count);
        return (
          <li
            key={count.member.key}
            className="border-b border-mirai-border last:border-b-0"
          >
            <Link
              href={routes.memberDetail(count.member.key) as Route}
              className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/50"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-sm font-bold text-mirai-text">
                  {count.member.fullName}
                </span>
                {served && (
                  <span className="text-xs text-mirai-text-muted">
                    {served}
                  </span>
                )}
                {note && (
                  <span className="text-xs text-mirai-text-muted">{note}</span>
                )}
              </span>
              <span className="flex w-28 shrink-0 flex-col items-end gap-1 sm:w-44">
                <span className="text-right text-sm font-bold tabular-nums text-mirai-text">
                  {formatQuestionCount(count)}
                </span>
                {count.possible > 0 && (
                  <span
                    aria-hidden
                    className="h-2 w-full overflow-hidden rounded-full bg-mirai-progress-track"
                  >
                    <span
                      className="block h-full rounded-full bg-primary"
                      style={{
                        width: `${questionGaugePercent(count)}%`,
                      }}
                    />
                  </span>
                )}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-md border border-mirai-border bg-white px-3 py-2.5">
      <dt className="text-xs text-mirai-text-muted">{label}</dt>
      <dd className="text-lg font-bold text-mirai-text">{value}</dd>
    </div>
  );
}

/**
 * 会期がまだ無い任期（令和8年12月24日からの今の任期）のまとめ。
 * 数字・一般質問の欄は中身が作れないので出さず、名前と期間と断りと、名簿から出せる議員の欄（定数・人数）だけを出す
 */
export function EmptyTermDetailPage({
  overview,
}: {
  overview: Pick<TermOverview, "term" | "roster">;
}) {
  const { term, roster } = overview;
  const changes = countTermChanges(roster);
  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="flex flex-col gap-10">
          <Breadcrumb
            items={[
              { label: "TOP", href: routes.home() },
              { label: SESSION_ARCHIVE_LABEL, href: routes.sessionArchive() },
              { label: term.label },
            ]}
          />

          <header className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold leading-[1.4] text-mirai-text">
              {term.label}
            </h1>
            <p className="text-sm font-medium text-mirai-text-muted">
              {formatTermPeriod(roster)}
            </p>
          </header>

          <p className="rounded-md bg-white px-4 py-6 text-sm leading-[1.8] text-mirai-text">
            {NO_SESSIONS_YET}
          </p>

          {/* 議員の名簿があれば、定数と人数だけを出す（仮。12/28） */}
          {roster.members.length > 0 && (
            <section className="flex flex-col gap-3">
              <SectionHeading>議員</SectionHeading>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Fact
                  label="議員定数"
                  value={
                    roster.seats === null ? "記録なし" : `${roster.seats}人`
                  }
                />
                <Fact label="任期の初めの人数" value={`${changes.initial}人`} />
              </dl>
              {roster.seatsNote && (
                <p className="text-xs leading-[1.8] text-mirai-text-muted">
                  ※ 議員定数：{roster.seatsNote}
                </p>
              )}
              <TextLink
                href={memberListHref("seat", roster.id) as Route}
                className="w-fit text-sm font-bold"
              >
                この任期の議員一覧を見る
              </TextLink>
            </section>
          )}
        </div>
      </Container>
    </div>
  );
}

/**
 * 任期ごとのまとめ（/sessions/terms/[termId]）。
 * その任期の数字（会期・議案・議決の結果・賛否が分かれた議案）、議員の人数と出入り、
 * 議員ごとの一般質問の回数、市長が出した議案への議員ごとの賛否、会期の一覧（会期ごとのページへのリンク）を載せる。
 * 議員の顔ぶれ（名簿）は議員一覧の役目なので、ここには載せずリンクだけを置く
 */
export function TermDetailPage({
  overview,
  proposerCounts,
}: TermDetailPageProps) {
  const { term, roster, sessions, breakdown, regularSessionCount } = overview;
  if (sessions.length === 0) return <EmptyTermDetailPage overview={overview} />;
  const pastTerm = getPastTerm(roster.id);
  const changes = countTermChanges(roster);
  const questions = countTermQuestions(roster, getAllGeneralQuestions());
  const questionGroups = splitByQuestionCount(
    questions.members,
    questions.sessions.length
  );
  const coverage = overview.splitVoteCoverage;

  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="flex flex-col gap-10">
          <Breadcrumb
            items={[
              { label: "TOP", href: routes.home() },
              { label: SESSION_ARCHIVE_LABEL, href: routes.sessionArchive() },
              { label: term.label },
            ]}
          />

          <header className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold leading-[1.4] text-mirai-text">
              {term.label}
            </h1>
            <p className="text-sm font-medium text-mirai-text-muted">
              {formatTermPeriod(roster)}
            </p>
            {pastTerm && (
              <p className="text-xs leading-[1.8] text-mirai-text-secondary">
                {pastTerm.periodNote}
              </p>
            )}
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <SourceBadge
                kind="official"
                detail="会議録・議会だより・議員名簿"
                className="bg-white"
              />
            </div>
          </header>

          <BillBreakdownStats
            breakdown={breakdown}
            heading="数字で見るこの任期"
            billsExtra={
              <div className="mt-1 flex flex-col gap-2">
                <h4 className="text-xs font-bold text-mirai-text-secondary">
                  提出者ごと
                </h4>
                <ul className="grid grid-cols-3 gap-3">
                  {PROPOSER_TYPES.map((proposer) => (
                    <li key={proposer}>
                      <ProposerCount
                        termId={roster.id}
                        proposer={proposer}
                        count={proposerCounts[proposer]}
                      />
                    </li>
                  ))}
                </ul>
                <p className="text-xs leading-[1.8] text-mirai-text-muted">
                  ※ 数を押すと、議案の検索でその議案の一覧を見られます。
                </p>
              </div>
            }
            petitionsExtra={
              <TextLink href={routes.petitions()} className="w-fit text-sm">
                請願・陳情一覧へ
              </TextLink>
            }
            footnote={
              <p className="text-xs leading-[1.8] text-mirai-text-muted">
                ※ 会期は{sessions.length}回（うち定例会{regularSessionCount}
                回）。
                {coverage === "none" &&
                  "賛否が分かれた案件は数えていますが、議員ごとの賛否は議会だより第44号（平成28年12月の定例会の分）からしか記録が無いため、この任期は誰が賛成・反対したかの記録がありません（起立による採決）。"}
                {coverage === "partial" &&
                  "議員ごとの賛否の記録は、議会だより第44号（平成28年12月の定例会の分）からです。それより前の賛否が分かれた案件は、誰が賛成・反対したかの記録がありません。"}
              </p>
            }
          />

          <section className="flex flex-col gap-3">
            <SectionHeading>議員</SectionHeading>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Fact
                label="議員定数"
                value={roster.seats === null ? "記録なし" : `${roster.seats}人`}
              />
              <Fact label="任期の初めの人数" value={`${changes.initial}人`} />
              <Fact label="任期の途中で就任" value={`${changes.joined}人`} />
              <Fact label="任期の途中で退任" value={`${changes.left}人`} />
            </dl>
            {roster.seats === null && pastTerm && (
              <p className="text-xs leading-[1.8] text-mirai-text-muted">
                ※ {pastTerm.seatsNote}
              </p>
            )}
            <TextLink
              href={memberListHref("seat", roster.id) as Route}
              className="w-fit text-sm font-bold"
            >
              この任期の議員一覧を見る
            </TextLink>
          </section>

          <section className="flex flex-col gap-3">
            <SectionHeading>議員ごとの一般質問の回数</SectionHeading>
            <p className="text-xs leading-[1.8] text-mirai-text-secondary">
              この任期に一般質問があった定例会は{questions.sessions.length}
              回です。任期中ずっと在任し、議長でなかった議員を先に、それ以外の議員を後にして、それぞれ一般質問をした回数の多い順に並べています。「〇回中〇回」は、議員が在任していた定例会のうち、一般質問をした定例会の数です（任期の途中で就任・退任した議員は在任中の分だけ、議長だった定例会は除いて数えています）。議長の一般質問は会議規則で禁じられておらず、慣例で行われていないものです。
              {roster.id === "2010-12" &&
                "平成23年第1回定例会は東日本大震災のため一般質問が中止になったので、数に入れていません。"}
            </p>
            {questionGroups.full.length > 0 && (
              <QuestionCountList counts={questionGroups.full} />
            )}
            {questionGroups.partial.length > 0 && (
              <div className="mt-2 flex flex-col gap-2">
                {/* 小見出しの文は仮（12/20、運営者が画面を見て決める） */}
                <h3 className="text-sm font-bold text-mirai-text">
                  任期の途中で就任・退任した議員と、議長だった議員
                </h3>
                <QuestionCountList counts={questionGroups.partial} />
              </div>
            )}
            <TextLink href={routes.questions()} className="w-fit text-xs">
              一般質問の中身を検索する
            </TextLink>
          </section>

          <TermMayorBillVotesSection roster={roster} />

          <section className="flex flex-col gap-4">
            <SectionHeading>この任期の会期</SectionHeading>
            <SessionArchiveList items={sessions} />
          </section>
        </div>
      </Container>
    </div>
  );
}
