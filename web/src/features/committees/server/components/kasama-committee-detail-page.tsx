import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import {
  affiliationOf,
  MEMBER_PROFILES,
  ROSTER_AS_OF,
  ROSTER_LATER_UPDATES,
} from "@/features/members/shared/data/member-profiles";
import { PAST_TERMS } from "@/features/members/shared/data/member-terms";
import { NO_FACTION_LABEL } from "@/features/members/shared/utils/group-members";
import { routes } from "@/lib/routes";
import { COMMITTEE_REFERRALS } from "../../shared/data/kasama-committee-referrals";
import {
  COMMITTEE_NAME_HISTORY,
  KASAMA_COMMITTEE_KIND_LABELS,
  KASAMA_COMMITTEES,
  type KasamaCommittee,
} from "../../shared/data/kasama-committees";
import {
  groupReferralsForCommittee,
  listCommitteeMembers,
} from "../../shared/utils/kasama-committee-view";
import { listPastCommitteeRosters } from "../../shared/utils/past-committee-rosters";
import { KasamaCommitteeSources } from "./kasama-committee-sources";

const TEXT = "text-sm leading-relaxed text-mirai-text";
const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";
const NOTE_BOX =
  "rounded-lg border border-dashed border-mirai-border bg-white px-4 py-4 text-sm leading-relaxed text-mirai-text-secondary";

/** 今の委員の名簿（委員長・副委員長が先頭） */
function RosterSection({ committee }: { committee: KasamaCommittee }) {
  // 委員ごとの名簿を持たない場（全員協議会など）は、会議規則の構成員の書き方だけを出す
  if (committee.membersNote) {
    return (
      <section className="flex flex-col gap-4">
        <SectionHeading>構成員</SectionHeading>
        <p className="text-sm leading-relaxed text-mirai-text">
          {committee.membersNote}
        </p>
      </section>
    );
  }
  const members = listCommitteeMembers(MEMBER_PROFILES, committee.name);
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>
        いまの委員
        {members.length > 0 && (
          <span className="ml-2 text-sm font-medium text-mirai-text-muted">
            {members.length}人
          </span>
        )}
      </SectionHeading>
      {members.length === 0 ? (
        <p className={NOTE_BOX}>
          公式名簿に、この委員会の委員の記載がありません。
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-x-3 overflow-hidden rounded-md border border-mirai-border bg-white sm:grid-cols-2">
          {members.map(({ key, profile, position }) => (
            <li key={key} className="border-b border-mirai-border">
              <Link
                href={routes.memberDetail(key) as Route}
                className="flex items-center gap-2 px-4 py-2.5 transition-colors hover:bg-muted/50"
              >
                <span className="w-14 shrink-0 text-xs text-mirai-text-muted">
                  議席{profile.seat}番
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-mirai-text">
                    {profile.fullName}
                    {position && (
                      <span className="rounded bg-mirai-surface-key px-1.5 py-0.5 text-xs font-medium">
                        {position}
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-mirai-text-secondary">
                    {affiliationOf(profile) ?? NO_FACTION_LABEL}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs leading-relaxed text-mirai-text-note">
        ※{ROSTER_AS_OF}
        現在の公式名簿のとおりです（{ROSTER_LATER_UPDATES}
        ）。名簿は改選や委員の選び直しで変わります。
      </p>
    </section>
  );
}

/** 前の期の委員の名簿（期ごと・選任や改選の時点ごと）。名簿が1つも無ければ出さない */
function PastRosterSection({ committee }: { committee: KasamaCommittee }) {
  const terms = listPastCommitteeRosters(PAST_TERMS, committee.slug);
  if (terms.length === 0) return null;
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>前の期の委員</SectionHeading>
      <p className={SUB_TEXT}>
        前の任期の委員会の名簿を、選任・改選などの時点ごとに、資料の並びのまま載せています。期を押すと開きます。
      </p>
      {/* 期が多く、全部開くと長くなりすぎるので、期ごとに畳む（いちばん新しい期だけ開く） */}
      <div className="flex flex-col gap-2">
        {terms.map((term, index) => (
          <details
            key={term.termId}
            open={index === 0}
            className="group rounded-md border border-mirai-border bg-white"
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
              <ChevronRight
                aria-hidden
                className="h-4 w-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
              />
              <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-sm font-bold text-mirai-text">
                  {term.termLabel}
                </span>
                {term.formerNames.length > 0 && (
                  <span className="text-xs text-mirai-text-secondary">
                    当時の名前：{term.formerNames.join("・")}
                  </span>
                )}
              </span>
            </summary>
            <div className="flex flex-col gap-4 border-t border-mirai-border px-4 py-4">
              {term.snapshots.map((snapshot) => (
                <div
                  key={`${snapshot.date}-${snapshot.label}`}
                  className="flex flex-col gap-2"
                >
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-sm font-bold text-mirai-text">
                      {snapshot.label}
                    </h3>
                    {snapshot.note && (
                      <p className="text-xs leading-[1.7] text-mirai-text-muted">
                        ※{snapshot.note}
                      </p>
                    )}
                  </div>
                  <ul className="grid grid-cols-1 overflow-hidden rounded-md border border-mirai-border bg-white sm:grid-cols-2">
                    {snapshot.rows.map(({ key, fullName, position }) => (
                      <li key={key} className="border-b border-mirai-border">
                        <Link
                          href={routes.memberDetail(key) as Route}
                          className="flex items-center gap-2 px-4 py-2.5 transition-colors hover:bg-muted/50"
                        >
                          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-mirai-text">
                            {fullName}
                            {position && (
                              <span className="rounded bg-mirai-surface-key px-1.5 py-0.5 text-xs font-medium">
                                {position}
                              </span>
                            )}
                          </span>
                          <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="border-t border-mirai-border-muted px-4 py-2 text-xs text-mirai-text-note">
              出典：{term.sources.join("、")}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** 本会議からこの委員会に付託された議案（会期ごと） */
function ReferralSection({ committee }: { committee: KasamaCommittee }) {
  const sessions = groupReferralsForCommittee(
    COMMITTEE_REFERRALS,
    committee.slug
  );
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>まかされた議案など</SectionHeading>
      <p className={SUB_TEXT}>
        本会議でこの委員会に審査をまかされた（付託された）議案や請願・陳情です。会議録の「委員会付託」などをもとにしています。会期を押すと開きます。
      </p>
      {COMMITTEE_REFERRALS.length === 0 ? (
        <p className={NOTE_BOX}>
          準備中です。会議録をもとに、どの議案をどの委員会が審査したかを順に載せていきます。
        </p>
      ) : sessions.length === 0 ? (
        <p className={NOTE_BOX}>
          いま載せている範囲には、この委員会に付託された議案はありません。
        </p>
      ) : (
        // 会期が多く、全部開くと長くなりすぎるので、会期ごとに畳む（いちばん新しい会期だけ開く）
        <div className="flex flex-col gap-2">
          {sessions.map((session, index) => {
            const formerNames = [
              ...new Set(
                session.items.flatMap((item) =>
                  item.formerName ? [item.formerName] : []
                )
              ),
            ];
            return (
              <details
                key={session.sessionKey}
                open={index === 0}
                className="group rounded-md border border-mirai-border bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <ChevronRight
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
                  />
                  <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-sm font-bold text-mirai-text">
                      {session.sessionLabel}
                    </span>
                    <span className="text-xs text-mirai-text-muted">
                      {session.items.length}件
                    </span>
                    {formerNames.length > 0 && (
                      <span className="text-xs text-mirai-text-secondary">
                        当時の名前：{formerNames.join("・")}
                      </span>
                    )}
                  </span>
                </summary>
                <ul className="flex flex-col divide-y divide-mirai-border-muted border-t border-mirai-border">
                  {session.items.map((item) => (
                    <li key={item.billId}>
                      <Link
                        href={routes.billDetail(item.billId) as Route}
                        className="flex items-center gap-2 px-4 py-2.5 transition-colors hover:bg-muted/50"
                      >
                        <span className="min-w-0 flex-1 text-sm text-mirai-text">
                          {item.billLabel}
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-mirai-border-muted px-4 py-2 text-xs text-mirai-text-note">
                  出典：{session.sources.join("、")}
                </p>
              </details>
            );
          })}
        </div>
      )}
    </section>
  );
}

/** 委員会ごとのページ（/committees/[slug]） */
export function KasamaCommitteeDetailPage({
  committee,
}: {
  committee: KasamaCommittee;
}) {
  const history = COMMITTEE_NAME_HISTORY.filter(
    (entry) => entry.slug === committee.slug
  );
  const historySources = history.flatMap((entry) => entry.sources);
  const sources = [...committee.sources, ...historySources].filter(
    (source, index, all) =>
      all.findIndex((s) => s.label === source.label) === index
  );
  const others = KASAMA_COMMITTEES.filter((c) => c.slug !== committee.slug);

  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          {KASAMA_COMMITTEE_KIND_LABELS[committee.kind] !== committee.name && (
            <span className="w-fit rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-mirai-text">
              {KASAMA_COMMITTEE_KIND_LABELS[committee.kind]}
            </span>
          )}
          <h1 className="text-2xl font-bold text-mirai-text">
            {committee.name}
          </h1>
          <p className={SUB_TEXT}>{committee.role}</p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          <section className="flex flex-col gap-4">
            <SectionHeading>{committee.dutiesHeading}</SectionHeading>
            <ul className="flex flex-wrap gap-2">
              {committee.duties.map((duty) => (
                <li
                  key={duty}
                  className="rounded-lg border border-mirai-border bg-white px-3 py-1.5 text-sm font-medium text-mirai-text"
                >
                  {duty}
                </li>
              ))}
            </ul>
            {committee.facts.length > 0 && (
              <ul className="flex flex-col gap-2">
                {committee.facts.map((fact) => (
                  <li key={fact} className={TEXT}>
                    {fact}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <RosterSection committee={committee} />

          <PastRosterSection committee={committee} />

          {committee.receivesReferrals && (
            <ReferralSection committee={committee} />
          )}

          {history.length > 0 && (
            <section className="flex flex-col gap-4">
              <SectionHeading>名前の移り変わり</SectionHeading>
              <ul className="flex flex-col divide-y divide-mirai-border-muted border-y border-mirai-border-muted">
                {history.map((entry) => (
                  <li
                    key={entry.recordedName}
                    className="flex flex-col gap-1 py-3 text-sm leading-relaxed"
                  >
                    <span className="font-bold text-mirai-text">
                      {entry.recordedName}
                      <span className="ml-2 text-xs font-normal text-mirai-text-secondary">
                        {entry.period}
                      </span>
                    </span>
                    <span className="text-mirai-text-secondary">
                      {entry.note}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="flex flex-col gap-3">
            <SectionHeading>ほかの委員会</SectionHeading>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <TextLink
                    href={routes.committeeDetail(other.slug) as Route}
                    className="text-sm"
                  >
                    {other.name}
                  </TextLink>
                </li>
              ))}
            </ul>
            <TextLink href={routes.committees() as Route} className="text-sm">
              委員会の一覧へ
            </TextLink>
          </section>

          <KasamaCommitteeSources
            sources={sources}
            lead="市の例規集（条例・規則・要綱）、公式の委員会名簿、会議録をもとにしました。正確な内容は、市のページで確かめてください。"
          />
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "委員会", href: routes.committees() },
            { label: committee.name },
          ]}
        />
      </Container>
    </div>
  );
}
