import {
  COUNCIL_NAME,
  OFFICIAL_SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import {
  MEMBER_PROFILES,
  ROSTER_AS_OF,
  ROSTER_LATER_UPDATES,
} from "@/features/members/shared/data/member-profiles";
import { routes } from "@/lib/routes";
import { formatJapaneseEraDate } from "@/lib/utils/japanese-era";
import {
  COMMITTEE_SOURCES,
  KASAMA_COMMITTEE_KIND_LABELS,
  KASAMA_COMMITTEES,
  type KasamaCommittee,
  type KasamaCommitteeKind,
  STANDING_COMMITTEE_REORG_BILL_ID,
} from "../../shared/data/kasama-committees";
import {
  findChair,
  listCommitteeMembers,
} from "../../shared/utils/kasama-committee-view";
import {
  listFormerStandingCommittees,
  listSpecialCommittees,
} from "../../shared/utils/past-committee-rosters";
import {
  RosterDetails,
  RosterNote,
  RosterRowList,
  RosterSnapshotBlock,
  RosterSourceLine,
} from "./committee-roster-blocks";
import { KasamaCommitteeSources } from "./kasama-committee-sources";

const PAGE_TITLE = "委員会一覧";

const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";

/** 種類ごとの見出しの下の説明 */
const KIND_NOTES: Record<KasamaCommitteeKind, string> = {
  standing: "分野ごとに議案や請願・陳情を審査します。委員の任期は2年です。",
  steering: "議会の進め方を決める委員会です。",
  forum:
    "会議規則で置かれている、協議や調整のための場です。本会議から議案を任される（付託される）委員会ではありません。",
};

const KIND_ORDER: readonly KasamaCommitteeKind[] = [
  "standing",
  "steering",
  "forum",
];

const LIST_SOURCES = [
  COMMITTEE_SOURCES.councilOperation,
  COMMITTEE_SOURCES.committeeOrdinance,
  COMMITTEE_SOURCES.councilRules,
  COMMITTEE_SOURCES.budgetGuideline,
  COMMITTEE_SOURCES.standingRoster,
  COMMITTEE_SOURCES.steeringRoster,
  COMMITTEE_SOURCES.publicityRoster,
  COMMITTEE_SOURCES.budgetSteeringRoster,
];

function CommitteeCard({ committee }: { committee: KasamaCommittee }) {
  const members = listCommitteeMembers(MEMBER_PROFILES, committee.name);
  const chair = findChair(members);
  return (
    <li>
      <Link
        href={routes.committeeDetail(committee.slug) as Route}
        className="flex items-start gap-3 rounded-lg border border-mirai-border bg-white px-4 py-3 transition-colors hover:bg-muted/50"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-base font-bold text-mirai-text">
            {committee.name}
          </span>
          <span className={SUB_TEXT}>{committee.role}</span>
          <span className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-mirai-text-secondary">
            {chair && <span>委員長：{chair.profile.fullName}</span>}
            {members.length > 0 && <span>委員：{members.length}人</span>}
          </span>
        </span>
        <ChevronRight
          aria-hidden
          className="mt-1 h-4 w-4 shrink-0 text-mirai-text-muted"
        />
      </Link>
    </li>
  );
}

/** これまでに置かれた特別委員会（予算・決算を除く）。置かれた日の新しい順。委員の名前は開くと出る */
function SpecialCommitteeList() {
  const committees = listSpecialCommittees();
  if (committees.length === 0) return null;
  return (
    <ul className="flex flex-col gap-3">
      {committees.map((view) => {
        const chair = view.rows.find((row) => row.position === "委員長");
        const viceChair = view.rows.find((row) => row.position === "副委員長");
        return (
          <li
            key={`${view.selectedOn}-${view.committee}`}
            className="flex flex-col gap-2 rounded-lg border border-mirai-border bg-white px-4 py-3"
          >
            <span className="text-base font-bold text-mirai-text">
              {view.committee}
            </span>
            <span className="text-xs text-mirai-text-secondary">
              {formatJapaneseEraDate(view.selectedOn) ?? view.selectedOn}
              の選任（{view.sessionLabel}）
            </span>
            <span className={SUB_TEXT}>{view.occasion}</span>
            <span className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-mirai-text-secondary">
              {chair && <span>委員長：{chair.displayName}</span>}
              {viceChair && <span>副委員長：{viceChair.displayName}</span>}
              <span>委員：{view.rows.length}人</span>
            </span>
            {view.note && <RosterNote>{view.note}</RosterNote>}
            <details className="group">
              <summary className="flex w-fit cursor-pointer list-none items-center gap-1 text-sm font-medium text-mirai-text [&::-webkit-details-marker]:hidden">
                <ChevronRight
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
                />
                委員の名前
              </summary>
              <div className="mt-2">
                <RosterRowList rows={view.rows} />
              </div>
            </details>
            <RosterSourceLine source={view.source} />
          </li>
        );
      })}
    </ul>
  );
}

/**
 * 平成26年11月までの常任委員会（総務・文教厚生・産業経済・土木建設）。
 * 4つから3つにまとまったので今の委員会とは1対1で対応せず、今の委員会のページにはつながない。
 * 委員会ごとのページは作らず、特別委員会と同じくこのページで開閉する（委員会・任期の2段。最初は全部閉じておく）
 */
function FormerStandingCommitteeSection() {
  const committees = listFormerStandingCommittees();
  if (committees.length === 0) return null;
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>平成26年11月までの常任委員会</SectionHeading>
      <p className={SUB_TEXT}>
        平成26年第3回定例会で委員会条例が改正され、平成26年12月の改選に合わせて常任委員会が4つから3つになりました。それまでの4つの常任委員会の委員を、任期ごとに、名簿の新しい順で載せています。委員会の名前を押すと任期が並び、任期を押すと名簿が開きます。
        <TextLink
          href={routes.billDetail(STANDING_COMMITTEE_REORG_BILL_ID) as Route}
          className="ml-1 text-sm"
        >
          委員会条例の改正の議案のページへ
        </TextLink>
      </p>
      <div className="flex flex-col gap-2">
        {committees.map((view) => (
          <RosterDetails
            key={view.committee}
            open={false}
            summary={
              <span className="text-sm font-bold text-mirai-text">
                {view.committee}
              </span>
            }
          >
            {/* 委員会の中を任期ごとにもう1段たたむ。最初は全部閉じておく（2026-12-14 運営者の判断） */}
            <div className="flex flex-col gap-2">
              {view.terms.map((term) => (
                <RosterDetails
                  key={term.termId}
                  open={false}
                  summary={
                    <span className="text-sm font-bold text-mirai-text">
                      {term.termLabel}
                    </span>
                  }
                >
                  {term.snapshots.map((snapshot) => (
                    <RosterSnapshotBlock
                      key={snapshot.selectedOn}
                      view={snapshot}
                      heading={snapshot.heading}
                    />
                  ))}
                </RosterDetails>
              ))}
            </div>
          </RosterDetails>
        ))}
      </div>
    </section>
  );
}

/** 委員会の一覧（/committees）。委員会とは何かと、委員会ごとの役割・委員長・人数 */
export function KasamaCommitteeListPage() {
  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          <h1 className="text-2xl font-bold text-mirai-text">{PAGE_TITLE}</h1>
          <p className={SUB_TEXT}>
            {COUNCIL_NAME}
            にどんな委員会があり、何を受け持っているのか、所属の議員は誰なのか、をまとめました。
          </p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          {/* 「委員会とは」の節は、協議等の場などの説明と合わないので外した（12/5 運営者の判断） */}
          {KIND_ORDER.map((kind) => {
            const committees = KASAMA_COMMITTEES.filter((c) => c.kind === kind);
            return (
              <Fragment key={kind}>
                <section className="flex flex-col gap-4">
                  <SectionHeading>
                    {KASAMA_COMMITTEE_KIND_LABELS[kind]}
                  </SectionHeading>
                  <p className={SUB_TEXT}>{KIND_NOTES[kind]}</p>
                  <ul className="flex flex-col gap-3">
                    {committees.map((committee) => (
                      <CommitteeCard
                        key={committee.slug}
                        committee={committee}
                      />
                    ))}
                  </ul>
                </section>
                {/* 特別委員会は常に置かれているものではないので、委員会ごとのページは作らず、
                    歴代名簿のデータにある特別委員会をここに並べる（予算・決算は予算決算委員会のページ）。
                    常任委員会・議会運営委員会と並ぶ委員会の種類なので、その次に置く */}
                {kind === "steering" && (
                  <section className="flex flex-col gap-4">
                    <SectionHeading>特別委員会</SectionHeading>
                    <p className={SUB_TEXT}>
                      特に大事な事柄などを審査する必要があるときは、その都度、議会の議決で特別委員会が置かれ、審査が終わるとなくなります。
                    </p>
                    <SpecialCommitteeList />
                    <p className={SUB_TEXT}>
                      予算特別委員会・決算特別委員会は、予算決算委員会のページに載せています。
                      <TextLink
                        href={
                          `${routes.committeeDetail("yosan-kessan")}#budget-special-committees` as Route
                        }
                        className="ml-1 text-sm"
                      >
                        予算決算委員会のページへ
                      </TextLink>
                    </p>
                  </section>
                )}
              </Fragment>
            );
          })}

          <p className="text-xs leading-relaxed text-mirai-text-note">
            ※委員長・委員の人数は、{ROSTER_AS_OF}
            現在の公式名簿のとおりです
            {ROSTER_LATER_UPDATES && `（${ROSTER_LATER_UPDATES}）`}
            。議長は常任委員会には入りません。
            <TextLink
              href={routes.memberByCommittee() as Route}
              className="ml-1 text-xs"
            >
              所属委員会ごとの議員を見る
            </TextLink>
          </p>

          {/* 今の委員会の人数などの注記の後に置く（2026-12-14 運営者の判断で追加） */}
          <FormerStandingCommitteeSection />

          <KasamaCommitteeSources
            sources={LIST_SOURCES}
            lead={`${OFFICIAL_SITE_NAME}の「市議会の運営」、市の例規集（委員会条例・会議規則・予算決算委員会運営要綱）、公式の委員会名簿をもとにしました。正確な内容は、市のページで確かめてください。`}
          />
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[{ label: "TOP", href: routes.home() }, { label: PAGE_TITLE }]}
        />
      </Container>
    </div>
  );
}
