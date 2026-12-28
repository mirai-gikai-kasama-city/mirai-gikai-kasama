import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layouts/container";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card } from "@/components/ui/card";
import { Disclosure } from "@/components/ui/disclosure";
import {
  VOTE_ARIA_LABEL,
  VOTE_CHIP_CLASS,
  VOTE_LABEL,
} from "@/features/bills/shared/utils/member-vote-display";
import { getAllDietSessions } from "@/features/diet-sessions/server/loaders/get-all-diet-sessions";
import { MemberQuestionsSection } from "@/features/general-questions/server/components/member-questions-section";
import {
  groupByTerm,
  termForDate,
} from "@/features/general-questions/shared/utils/council-terms";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { env } from "@/lib/env";
import { routes } from "@/lib/routes";
import { formatDateWithDots } from "@/lib/utils/date";
import {
  affiliationOf,
  familyNameOf,
  formatPresidingOfficerTerm,
  getMemberProfile,
  presidingOfficerTermsOf,
  ROSTER_AS_OF,
  ROSTER_SOURCES,
} from "../../shared/data/member-profiles";
import { collectMemberVoteRecords } from "../../shared/utils/aggregate-members";
import { NO_FACTION_LABEL } from "../../shared/utils/group-members";
import { listMemberTerms } from "../../shared/utils/term-rosters";
import { getBillsWithMemberVotes } from "../loaders/get-member-vote-data";
import { MemberIntroducedPetitions } from "./member-introduced-petitions";
import { MemberMayorBillVotes } from "./member-mayor-bill-votes";
import { MemberTermHistory } from "./member-term-history";

interface MemberDetailPageProps {
  /** 議員ページのキー（空白なしのフルネーム、デコード済み） */
  memberKey: string;
}

/**
 * 議員個人ページ（今の任期と前の任期のどれかに出ていた議員）
 *
 * 現職は公式名簿の会派・役職・所属委員会を、前の任期だけの議員はその旨を載せ、
 * 出ていた任期ごとの議席・会派・役職・委員会、一般質問、賛否が分かれた議案での
 * この議員の賛否（賛成・反対・欠席・採決に加わらず）を議決日の新しい順に載せる
 */
export async function MemberDetailPage({ memberKey }: MemberDetailPageProps) {
  const profile = getMemberProfile(memberKey);
  const terms = listMemberTerms(memberKey);
  // 議長・副議長は期間つきで（例: 議長（令和6年12月13日〜））。期間の記録が無ければ名簿の役職
  const presidingTerms = presidingOfficerTermsOf(memberKey);
  const roleLines =
    presidingTerms.length > 0
      ? presidingTerms.map(formatPresidingOfficerTerm)
      : profile?.role
        ? [profile.role]
        : [];
  if (!profile && terms.length === 0) {
    notFound();
  }
  const fullName = profile?.fullName ?? terms[0].member.fullName;
  // ふりがなの資料が無い人は、空のふりがなを出さない
  const reading =
    profile?.reading ?? terms.find((e) => e.member.reading)?.member.reading;

  const [items, dietSessions] = await Promise.all([
    getBillsWithMemberVotes(),
    getAllDietSessions(),
  ]);
  const records = collectMemberVoteRecords(items, memberKey);
  const sessionNameById = new Map(
    dietSessions.map((session) => [session.id, session.name])
  );
  /** 任期の中の記録を、会期ごとにまとめる（並びは入力のまま＝議決日の新しい順） */
  const groupBySession = (termRecords: typeof records) => {
    const bySession = new Map<
      string,
      { key: string; name: string; records: typeof records }
    >();
    for (const record of termRecords) {
      const key = record.bill.diet_session_id ?? "unknown";
      const session = bySession.get(key) ?? {
        key,
        name: sessionNameById.get(key) ?? "会期を確認中",
        records: [],
      };
      session.records.push(record);
      bySession.set(key, session);
    }
    return [...bySession.values()];
  };
  const termOf = (record: (typeof records)[number]) =>
    record.bill.submitted_date ? termForDate(record.bill.submitted_date) : null;
  // 議決日が分からず任期を決められない記録（通常は無い）は末尾にまとめる
  const undated = records.filter((record) => termOf(record) === null);
  const voteGroups = [
    ...groupByTerm(records, termOf).map(({ term, records }) => ({
      key: String(term.endYear),
      label: term.label,
      records,
    })),
    ...(undated.length > 0
      ? [{ key: "unknown", label: "任期を確認中", records: undated }]
      : []),
  ];

  // 議員個人の構造化データ（Person）。検索エンジンが人物ページとして理解できるようにする。
  // 名簿の「無所属」は団体の名前ではないので入れない
  const affiliationNames = [
    ...new Set([profile?.party, profile?.faction]),
  ].filter((name): name is string => !!name && name !== "無所属");
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: fullName,
    url: new URL(routes.memberDetail(memberKey), env.webUrl).toString(),
    ...(profile && { jobTitle: `${COUNCIL_NAME}議員` }),
    ...(profile &&
      affiliationNames.length > 0 && {
        affiliation: affiliationNames.map((name) => ({
          "@type": "Organization",
          name,
        })),
      }),
    memberOf: {
      "@type": "GovernmentOrganization",
      name: `${COUNCIL_NAME}`,
    },
  };

  return (
    <div className="bg-mirai-surface-muted">
      <JsonLd data={personJsonLd} />
      <Container className="py-8">
        <div className="flex flex-col gap-1.5 pb-6">
          {reading && (
            <p className="text-xs text-mirai-text-muted">{reading}</p>
          )}
          <h1 className="text-[22px] font-bold text-black leading-[1.48]">
            {fullName} 議員
          </h1>
        </div>

        {/* 名簿の情報（現職だけ） */}
        {!profile ? (
          <section className="mb-8 rounded-md bg-white px-4 py-5">
            <h2 className="text-sm font-bold text-mirai-text">
              この議員について
            </h2>
            <p className="mt-2 text-sm leading-[1.8] text-mirai-text">
              前の任期の議員です（今の名簿には載っていません）。出ていた任期ごとの議席・会派・役職・委員会を下にまとめています。
            </p>
          </section>
        ) : (
          <section className="mb-8 rounded-md bg-white px-4 py-5">
            <h2 className="text-sm font-bold text-mirai-text">
              この議員について
            </h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-mirai-text-muted">党派・会派</dt>
              <dd className="text-mirai-text">
                {affiliationOf(profile) ?? NO_FACTION_LABEL}
              </dd>
              {roleLines.length > 0 && (
                <>
                  <dt className="text-mirai-text-muted">役職</dt>
                  <dd className="text-mirai-text">
                    <ul className="flex flex-col gap-0.5">
                      {roleLines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </dd>
                </>
              )}
              <dt className="text-mirai-text-muted">所属委員会</dt>
              <dd className="text-mirai-text">
                {profile.committees.length > 0 ? (
                  <ul className="flex flex-col gap-0.5">
                    {profile.committees.map((committee) => (
                      <li key={committee}>{committee}</li>
                    ))}
                  </ul>
                ) : (
                  "名簿に記載なし"
                )}
              </dd>
              <dt className="text-mirai-text-muted">議席番号</dt>
              <dd className="text-mirai-text">{profile.seat}番</dd>
            </dl>
            {profile.note && (
              <p className="mt-3 text-xs text-mirai-text-muted">
                ※{profile.note}
              </p>
            )}
            <p className="mt-3 text-xs text-mirai-text-note">
              ※{ROSTER_AS_OF}現在の公式名簿より。
              {ROSTER_SOURCES.map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-primary-accent underline underline-offset-[3px] hover:opacity-70"
                >
                  {source.label}
                </a>
              ))}
            </p>
            {presidingTerms.length > 0 && (
              <p className="mt-1 text-xs text-mirai-text-note">
                ※議長・副議長の期間は
                {[
                  ...new Set(
                    presidingTerms.flatMap((term) =>
                      term.sources.map((source) => source.label)
                    )
                  ),
                ].join("・")}
                より。
              </p>
            )}
          </section>
        )}

        <MemberTermHistory memberKey={memberKey} />

        {/* 一般質問で取り上げたこと（公式サイトの一般質問一覧より。無ければ非表示） */}
        <MemberQuestionsSection
          familyName={profile ? familyNameOf(profile) : fullName.split(" ")[0]}
          fullName={fullName}
        />

        {/* 市長が出した議案への賛否（平成28年12月から。在籍していない議員には出さない） */}
        <MemberMayorBillVotes memberKey={memberKey} />

        {/* 紹介議員になった請願（請願陳情文書表から。1件も無い議員には出さない） */}
        <MemberIntroducedPetitions memberKey={memberKey} />

        {/* 議案ごとの投票記録 */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold text-mirai-text">
              賛否が分かれた議案での賛否（新しい順）
            </h2>
            {records.length === 0 && (
              <p className="text-xs text-mirai-text-secondary">
                賛否が分かれた議案の記録はまだありません。
              </p>
            )}
          </div>
          {/* 任期 → 定例会の2段の折りたたみ（新しい順。最初は全部閉じておく） */}
          {voteGroups.map((group) => (
            <Disclosure
              key={group.key}
              variant="outer"
              summary={
                <h3 className="text-sm font-bold text-mirai-text">
                  {group.label}
                  <span className="ml-2 font-medium text-mirai-text-muted">
                    {group.records.length}議案
                  </span>
                </h3>
              }
            >
              {groupBySession(group.records).map((session) => (
                <Disclosure
                  key={session.key}
                  variant="inner"
                  summary={
                    <h4 className="text-sm font-bold text-mirai-text">
                      {session.name}
                      <span className="ml-2 text-xs font-medium text-mirai-text-muted">
                        {session.records.length}議案
                      </span>
                    </h4>
                  }
                >
                  {session.records.map(({ bill, vote }) => (
                    <Link
                      key={bill.id}
                      href={routes.billDetail(bill.id) as Route}
                    >
                      <Card className="flex flex-col gap-2 border-mirai-border p-3.5 transition-colors hover:bg-muted/50">
                        <div className="flex items-start justify-between gap-3">
                          <h5 className="line-clamp-2 text-sm font-bold leading-[1.6]">
                            {bill.bill_content?.title || bill.name}
                          </h5>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium ${VOTE_CHIP_CLASS[vote]}`}
                          >
                            {VOTE_ARIA_LABEL[vote]}
                            <span aria-hidden="true">{VOTE_LABEL[vote]}</span>
                          </span>
                        </div>
                        {bill.submitted_date && (
                          <p className="text-xs text-mirai-text-muted">
                            {formatDateWithDots(bill.submitted_date)} 議決
                          </p>
                        )}
                      </Card>
                    </Link>
                  ))}
                </Disclosure>
              ))}
            </Disclosure>
          ))}
        </section>

        <div className="mt-10 flex flex-col gap-1 rounded-md bg-white px-4 py-4 text-xs leading-[1.8] text-mirai-text-note">
          <SourceBadge
            kind="official"
            detail="議員名簿・議会だより・会議録"
            className="mb-1"
          />
          <p>
            ※賛否は、議会だよりの賛否一覧などに載る「賛否が分かれた議案」だけを載せています（議会だよりに賛否一覧が載り始めた平成28年12月からの記録）。それより前の採決は、議会だより・会議録に議員ごとの記録がありません。全会一致で議決された議案は含みません。
          </p>
          <p>
            ※「採決に加わらず」は、議長として採決に加わらないことなどを表します。賛成・反対の数は議員の評価を示すものではありません。個々の議案の内容と併せてご覧ください。
          </p>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "議員一覧", href: routes.memberArchive() },
            { label: `${fullName} 議員` },
          ]}
        />
      </Container>
    </div>
  );
}
