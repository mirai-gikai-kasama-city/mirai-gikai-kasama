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
import {
  COMMITTEE_SOURCES,
  KASAMA_COMMITTEE_KIND_LABELS,
  KASAMA_COMMITTEES,
  type KasamaCommittee,
  type KasamaCommitteeKind,
} from "../../shared/data/kasama-committees";
import {
  findChair,
  listCommitteeMembers,
} from "../../shared/utils/kasama-committee-view";
import { KasamaCommitteeSources } from "./kasama-committee-sources";

const PAGE_TITLE = "笠間市議会の委員会";

const TEXT = "text-sm leading-relaxed text-mirai-text";
const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";

/** 種類ごとの見出しの下の説明 */
const KIND_NOTES: Record<KasamaCommitteeKind, string> = {
  standing:
    "分野ごとに議案や請願・陳情を審査します。委員の任期は2年です。予算決算委員会は、議長をのぞく全議員で予算と決算を審査します。",
  steering: "議会の進め方を決める委員会です。",
  forum:
    "会議規則で置かれている、協議や調整のための場です。本会議から議案をまかされる（付託される）委員会ではありません。",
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

/** 委員会の一覧（/committees）。委員会とは何かと、委員会ごとの役割・委員長・人数 */
export function KasamaCommitteeListPage() {
  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          <h1 className="text-2xl font-bold text-mirai-text">{PAGE_TITLE}</h1>
          <p className={SUB_TEXT}>
            議案は、本会議で決める前に、委員会で審査されます。
            笠間市議会にどんな委員会があり、それぞれ何を受け持っているのかをまとめました。
          </p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          <section className="flex flex-col gap-4">
            <SectionHeading>委員会とは</SectionHeading>
            <p className={TEXT}>
              議案などは、最終的には全議員がそろう<strong>本会議</strong>
              で決めます。でも、市の仕事ははば広く、内容も複雑なので、本会議だけでくわしく話し合うのは難しくなっています。
              そこで、本会議の前に、分野ごとに少人数で議案をくわしく審査する場として
              <strong>委員会</strong>が置かれています。
            </p>
            <TextLink
              href={routes.councilOperation() as Route}
              className="text-sm"
            >
              市議会の運営（本会議と委員会）を見る
            </TextLink>
          </section>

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
                {/* 特別委員会は常に置かれているものではないので、カードは無く説明だけ。
                    常任委員会・議会運営委員会と並ぶ委員会の種類なので、その次に置く */}
                {kind === "steering" && (
                  <section className="flex flex-col gap-4">
                    <SectionHeading>特別委員会</SectionHeading>
                    <p className={SUB_TEXT}>
                      特に大事な事がらなどを審査する必要があるときは、そのつど議会の議決で特別委員会が置かれ、審査が終わるとなくなります。
                    </p>
                  </section>
                )}
              </Fragment>
            );
          })}

          <p className="text-xs leading-relaxed text-mirai-text-note">
            ※委員長・委員の人数は、{ROSTER_AS_OF}
            現在の公式名簿のとおりです（{ROSTER_LATER_UPDATES}
            ）。議長は常任委員会には入りません。
            <TextLink
              href={routes.memberByCommittee() as Route}
              className="ml-1 text-xs"
            >
              所属委員会ごとの議員を見る
            </TextLink>
          </p>

          <KasamaCommitteeSources
            sources={LIST_SOURCES}
            lead="笠間市公式サイトの「市議会の運営」、市の例規集（委員会条例・会議規則・予算決算委員会運営要綱）、公式の委員会名簿をもとにしました。正確な内容は、市のページで確かめてください。"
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
