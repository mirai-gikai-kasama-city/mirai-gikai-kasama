import type { LucideIcon } from "lucide-react";
import { Landmark, UserRound, UsersRound } from "lucide-react";
import type { Route } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes, SESSION_ARCHIVE_LABEL } from "@/lib/routes";
import {
  BILL_FLOW_STEPS,
  COUNCIL_GUIDE_SOURCES,
  COUNCIL_POWERS,
  STANDING_COMMITTEES,
} from "../../shared/data/council-guide";

const PAGE_TITLE = "笠間市議会とは";

const TEXT = "text-sm leading-relaxed text-mirai-text";
const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";
const CARD =
  "flex flex-col gap-1 rounded-lg border border-mirai-border bg-white px-4 py-3";

/** 下向きの太い矢印（選挙で選ぶ）。線と三角は SVG で描く */
function DownArrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 py-1">
      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-primary-accent">
        {label}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 40"
        className="h-10 w-6 text-primary-accent"
      >
        <path d="M12 0v28" stroke="currentColor" strokeWidth="4" />
        <path d="M2 24l10 14 10-14z" fill="currentColor" />
      </svg>
    </div>
  );
}

/** 市議会と市長のあいだの横向きの矢印。左端が市議会、右端が市長 */
function SideArrow({
  label,
  toward,
}: {
  label: string;
  toward: "council" | "mayor";
}) {
  const head = toward === "mayor" ? "M28 0l12 8-12 8z" : "M12 0L0 8l12 8z";
  return (
    <div className="flex flex-col gap-1">
      <span className="text-center text-xs font-bold text-mirai-text">
        {label}
      </span>
      <div className="flex items-center gap-2 text-[11px] text-mirai-text-secondary">
        <span className="shrink-0">市議会</span>
        <div className="relative flex flex-1 items-center">
          <div
            className={`h-1 flex-1 bg-mirai-text-secondary ${toward === "mayor" ? "mr-2" : "ml-2"}`}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 40 16"
            className={`absolute h-4 w-10 text-mirai-text-secondary ${toward === "mayor" ? "right-0" : "left-0"}`}
          >
            <path d={head} fill="currentColor" />
          </svg>
        </div>
        <span className="shrink-0">市長</span>
      </div>
    </div>
  );
}

/** 図の中の、市議会・市長の箱 */
function RoleCard({
  icon: Icon,
  name,
  members,
  kind,
  duty,
  highlight,
}: {
  icon: LucideIcon;
  name: string;
  members: string;
  kind: string;
  duty: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-1.5 rounded-xl border-2 bg-white px-2 py-4 text-center ${highlight ? "border-primary-accent" : "border-mirai-border"}`}
    >
      <Icon
        aria-hidden="true"
        className={`h-8 w-8 ${highlight ? "text-primary-accent" : "text-mirai-text-secondary"}`}
      />
      <span className="text-lg font-bold leading-tight text-mirai-text">
        {name}
      </span>
      <span className="text-xs text-mirai-text-secondary">{members}</span>
      <span
        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${highlight ? "bg-mirai-surface-key text-mirai-text" : "bg-mirai-surface text-mirai-text"}`}
      >
        {kind}
      </span>
      <span className="text-sm font-bold text-mirai-text">{duty}</span>
    </div>
  );
}

/**
 * 市民が議員と市長をそれぞれ選挙で選び（二元代表制）、議会が決めて市長が実行する、という関係の図。
 * スマホ幅（約340px）でも2列のまま読めるよう、文字は短くしている
 */
function TwoRepresentativesDiagram() {
  return (
    <figure className="flex flex-col gap-1 rounded-xl bg-mirai-surface px-3 py-5 md:px-6">
      <span className="pb-3 text-center text-sm font-bold text-mirai-text-secondary">
        地方のしくみ：二元代表制
      </span>
      <div className="mx-auto flex items-center gap-2 rounded-full border-2 border-mirai-border bg-white px-6 py-2">
        <UsersRound aria-hidden="true" className="h-6 w-6 text-mirai-text" />
        <span className="text-lg font-bold text-mirai-text">市民</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <DownArrow label="選挙で選ぶ" />
        <DownArrow label="選挙で選ぶ" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <RoleCard
          icon={Landmark}
          name="市議会"
          members="議員22人"
          kind="議決機関"
          duty="決める"
          highlight
        />
        <RoleCard
          icon={UserRound}
          name="市長"
          members="1人"
          kind="執行機関"
          duty="実行する"
        />
      </div>

      <div className="mt-3 flex flex-col gap-3 rounded-xl bg-white px-3 py-3">
        <SideArrow label="議案（予算・条例など）を出す" toward="council" />
        <SideArrow label="議決する・一般質問でただす" toward="mayor" />
      </div>

      <figcaption className="pt-3 text-center text-xs leading-relaxed text-mirai-text-secondary">
        市長と議員は、どちらも市民が選挙で選ぶ代表です。
        <br />
        教育委員会なども、市長と同じく「実行する側」（執行機関）です。
      </figcaption>
    </figure>
  );
}

/** 小さな図の中の箱 */
function MiniBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border-2 border-mirai-border bg-white px-2 py-1.5 text-center text-sm font-bold leading-tight text-mirai-text">
      {children}
    </div>
  );
}

/** 小さな図の中の下向き矢印と、その横の言葉 */
function MiniArrow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-1 py-1 text-xs font-bold text-primary-accent">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 24"
        className="h-5 w-3.5 text-primary-accent"
      >
        <path d="M8 0v15" stroke="currentColor" strokeWidth="3" />
        <path d="M1 13l7 10 7-10z" fill="currentColor" />
      </svg>
      {label}
    </div>
  );
}

/** 国（議院内閣制）と地方（二元代表制）の、選ばれ方の図と、ちがいの表 */
function SystemComparison() {
  const rows = [
    {
      point: "選挙で選ぶ人",
      national: "国会議員だけ",
      local: "議員と市長の両方",
    },
    {
      point: "トップの選ばれ方",
      national: "国会が総理大臣を指名する",
      local: "市民が市長を直接選ぶ",
    },
    {
      point: "議会とトップの関係",
      national: "国会の多数派が内閣をつくり、一体で動く",
      local: "それぞれ市民に選ばれ、独立してチェックし合う",
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <figure className="flex flex-col rounded-xl bg-mirai-surface px-3 py-4">
          <figcaption className="pb-3 text-center text-sm font-bold text-mirai-text-secondary">
            国：議院内閣制
          </figcaption>
          <MiniBox>国民</MiniBox>
          <MiniArrow label="選挙" />
          <MiniBox>国会議員</MiniBox>
          <MiniArrow label="国会が指名" />
          <MiniBox>総理大臣</MiniBox>
        </figure>
        <figure className="flex flex-col rounded-xl border-2 border-primary-accent bg-mirai-surface px-3 py-4">
          <figcaption className="pb-3 text-center text-sm font-bold text-primary-accent">
            地方：二元代表制
          </figcaption>
          <MiniBox>市民</MiniBox>
          <div className="grid grid-cols-2 gap-1.5">
            <MiniArrow label="選挙" />
            <MiniArrow label="選挙" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <MiniBox>議員</MiniBox>
            <MiniBox>市長</MiniBox>
          </div>
          <p className="pt-3 text-center text-xs leading-relaxed text-mirai-text-secondary">
            どちらも直接選ぶ
          </p>
        </figure>
      </div>

      <table className="w-full table-fixed border-collapse text-sm leading-relaxed">
        <thead>
          <tr className="text-xs text-mirai-text-secondary">
            <th scope="col" className="w-[28%] pb-2 text-left font-normal">
              <span className="sr-only">くらべること</span>
            </th>
            <th scope="col" className="pb-2 text-left font-bold">
              国
            </th>
            <th
              scope="col"
              className="pb-2 text-left font-bold text-primary-accent"
            >
              地方（笠間市）
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.point} className="border-t border-mirai-border-muted">
              <th
                scope="row"
                className="py-2.5 pr-2 text-left align-top text-xs font-bold text-mirai-text-secondary"
              >
                {row.point}
              </th>
              <td className="py-2.5 pr-2 align-top text-mirai-text">
                {row.national}
              </td>
              <td className="py-2.5 align-top text-mirai-text">{row.local}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 「笠間市議会とは」ページ（/council）。市議会のそもそもの役割・しくみ・権限の説明 */
export function CouncilGuidePage() {
  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          <h1 className="text-2xl font-bold text-mirai-text">{PAGE_TITLE}</h1>
          <p className={SUB_TEXT}>
            市議会は何をするところで、どんなしくみで動いているのか。
            笠間市の公式サイトの説明をもとに、そもそもの部分をまとめました。
          </p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          <section className="flex flex-col gap-4">
            <SectionHeading>市議会は何をするところ？</SectionHeading>
            <p className={TEXT}>
              市のことは、本来は市民みんなで話し合って決めるのが基本です。
              でも、全員が集まって話し合うことはできません。そこで、選挙で代表を選びます。
              その代表が、市長と市議会議員です。
              市長と議員を、市民がそれぞれ別の選挙で選ぶこのしくみを
              <strong>二元代表制</strong>
              といいます（代表が2種類いる、という意味です）。
            </p>
            <TwoRepresentativesDiagram />
            <p className={TEXT}>
              市議会は、選挙で選ばれた議員が集まり、市民の考えを代表して話し合い、
              多数決（議決）で市としての考えを決めるところです。そのため「議決機関」と呼ばれます。
              市長や教育委員会などは、議会で決まったことをもとに、実際に市の仕事を進めます。
              こちらは「執行機関」と呼ばれます。
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading>国のしくみ（議院内閣制）とのちがい</SectionHeading>
            <p className={TEXT}>
              国の政治は<strong>議院内閣制</strong>です。
              国民が選挙で選ぶのは国会議員だけで、内閣総理大臣は国会が国会議員の中から選びます（指名）。
              そのため、国会で多数をとった政党が内閣をつくり、国会と内閣は一体になって動きます。
            </p>
            <p className={TEXT}>
              地方は<strong>二元代表制</strong>です。
              市長も議員も市民が直接選ぶので、市長と議会はどちらも市民に対して責任を負い、
              おたがいに独立した立場で、ほどよい緊張感をもってチェックし合うことが期待されています。
            </p>
            <SystemComparison />
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading>だれがいるの？</SectionHeading>
            <ul className="flex flex-col gap-3">
              <li className={CARD}>
                <span className="text-sm font-bold text-mirai-text">
                  議員（定数22人）
                </span>
                <span className={SUB_TEXT}>
                  4年ごとの選挙で選ばれます。人数は条例で22人と決まっています。
                  いまの議員の任期は、令和4年12月24日から令和8年12月23日までの4年間です。
                </span>
                <TextLink
                  href={routes.memberArchive() as Route}
                  className="text-xs"
                >
                  議員一覧を見る
                </TextLink>
              </li>
              <li className={CARD}>
                <span className="text-sm font-bold text-mirai-text">
                  議長・副議長
                </span>
                <span className={SUB_TEXT}>
                  議員の中から選挙で選ばれます。議長は議会を代表し、会議の秩序を保ち、議事を進め、議会の事務をまとめます。
                  副議長は、議長が病気や出張などでいないときに、議長の代わりを務めます。
                </span>
              </li>
              <li className={CARD}>
                <span className="text-sm font-bold text-mirai-text">
                  議会事務局
                </span>
                <span className={SUB_TEXT}>
                  議会を支える市の職員の部署です（定数10人、いまは7人）。
                  本会議・委員会の事務、議員の調べものや資料づくり、会議録や「市議会だより」の作成などをしています。
                </span>
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading>いつ開かれるの？</SectionHeading>
            <p className={TEXT}>
              議会には、決まった時期に開く<strong>定例会</strong>
              と、必要なときに開く
              <strong>臨時会</strong>があります。どちらも市長が招集します。
            </p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {["3月", "6月", "9月", "12月"].map((month) => (
                <div
                  key={month}
                  className="rounded-lg bg-mirai-surface-key px-2 py-3"
                >
                  <span className="block text-lg font-bold text-mirai-text">
                    {month}
                  </span>
                  <span className="text-xs text-mirai-text-secondary">
                    定例会
                  </span>
                </div>
              ))}
            </div>
            <p className={SUB_TEXT}>
              定例会は条例で年4回と決まっていて、特別な場合をのぞき、3月・6月・9月・12月に開かれます。
              定例会や臨時会の期間を「会期」といいます。
            </p>
            <TextLink
              href={routes.sessionArchive() as Route}
              className="text-sm"
            >
              {SESSION_ARCHIVE_LABEL}を見る
            </TextLink>
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading>議案が決まるまで</SectionHeading>
            <p className={TEXT}>
              会期の中で、全議員がそろう<strong>本会議</strong>と、少人数の
              <strong>委員会</strong>を開いて、議案を話し合います。
            </p>
            <ol className="flex flex-col gap-3">
              {BILL_FLOW_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-accent text-sm font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-mirai-text">
                      {step.title}
                    </span>
                    <span className={SUB_TEXT}>{step.body}</span>
                  </div>
                </li>
              ))}
            </ol>
            <TextLink href={routes.search() as Route} className="text-sm">
              議案を検索する
            </TextLink>
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading>一般質問</SectionHeading>
            <p className={TEXT}>
              議員が、市長や市の担当部署に、市の仕事全般について考えを聞いたり、疑問をただしたりするのが
              <strong>一般質問</strong>
              です。本会議で行い、定例会のときだけ認められています（臨時会ではできません）。
            </p>
            <TextLink href={routes.questions() as Route} className="text-sm">
              一般質問を検索する
            </TextLink>
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading>委員会</SectionHeading>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-bold text-mirai-text-secondary">
                常任委員会（{STANDING_COMMITTEES.length}つ）
              </h3>
              <ul className="flex flex-wrap gap-2">
                {STANDING_COMMITTEES.map((name) => (
                  <li
                    key={name}
                    className="rounded-lg border border-mirai-border bg-white px-3 py-1.5 text-sm font-medium text-mirai-text"
                  >
                    {name}
                  </li>
                ))}
              </ul>
              <p className={SUB_TEXT}>
                本会議の前に、条例・予算などの議案や請願・陳情をくわしく審査します。
                総務企画・教育福祉・建設産業の3つには、議長をのぞく議員が1人1つずつ入ります。1つの委員会は7人で、委員の任期は2年です。
                予算決算委員会は、議長をのぞく全議員でつくり、予算と決算を審査します。
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <TextLink
                  href={routes.committees() as Route}
                  className="text-xs"
                >
                  委員会ごとの役割を見る
                </TextLink>
                <TextLink
                  href={routes.memberByCommittee() as Route}
                  className="text-xs"
                >
                  委員会ごとの議員を見る
                </TextLink>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-bold text-mirai-text-secondary">
                議会運営委員会
              </h3>
              <p className={SUB_TEXT}>
                会期の案や、議案・発言の取り扱いなどを決めて、議会の運営をスムーズにします。委員の任期は2年です。
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-bold text-mirai-text-secondary">
                特別委員会
              </h3>
              <p className={SUB_TEXT}>
                一時的な事がらや、特に大事な事がらを審査する必要があるときに、そのつど作られます。
                審査が終わると、なくなります。委員の人数は議会の議決で決めます。
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading>議会ができること（権限）</SectionHeading>
            <p className={TEXT}>
              議会が市の考えを決める場としてしっかり働けるよう、地方自治法でいくつかの権限が与えられています。
            </p>
            <ul className="flex flex-col divide-y divide-mirai-border-muted border-y border-mirai-border-muted">
              {COUNCIL_POWERS.map((power) => (
                <li
                  key={power.name}
                  className="flex flex-col gap-1 py-3 text-sm leading-relaxed"
                >
                  <span className="font-bold text-mirai-text">
                    {power.name}
                  </span>
                  <span className="text-mirai-text-secondary">
                    {power.body}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <SectionHeading>このページのもと</SectionHeading>
            <p className={SUB_TEXT}>
              笠間市公式サイトの「議会の役割としくみ」をもとにしました。
              正確な内容は、市のページで確かめてください。
            </p>
            <ul className="flex flex-col gap-1.5">
              {COUNCIL_GUIDE_SOURCES.map((source) => (
                <li key={source.url}>
                  <TextLink external href={source.url} className="text-sm">
                    {source.label}（笠間市）
                  </TextLink>
                </li>
              ))}
            </ul>
          </section>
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
