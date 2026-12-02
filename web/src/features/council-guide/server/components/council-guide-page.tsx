import type { Route } from "next";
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

/** 市民が市長と議員をそれぞれ選ぶ、という関係の図（文字の箱だけで組む） */
function TwoRepresentativesDiagram() {
  return (
    <figure className="flex flex-col items-center gap-2 rounded-lg bg-mirai-surface px-4 py-5">
      <div className="rounded-lg bg-mirai-surface-key px-6 py-2 text-sm font-bold text-mirai-text">
        市民
      </div>
      <div className="grid w-full grid-cols-2 gap-3 text-center text-xs text-mirai-text-secondary">
        <span>↓ 選挙で選ぶ</span>
        <span>↓ 選挙で選ぶ</span>
      </div>
      <div className="grid w-full grid-cols-2 gap-3">
        <div className={`${CARD} items-center text-center`}>
          <span className="text-sm font-bold text-mirai-text">市議会</span>
          <span className="text-xs text-mirai-text-secondary">
            議決機関
            <br />
            市の考えを決める
          </span>
        </div>
        <div className={`${CARD} items-center text-center`}>
          <span className="text-sm font-bold text-mirai-text">
            市長・教育委員会など
          </span>
          <span className="text-xs text-mirai-text-secondary">
            執行機関
            <br />
            決まったことを実行する
          </span>
        </div>
      </div>
      <figcaption className="pt-1 text-center text-xs text-mirai-text-secondary">
        市長と議員は、どちらも市民が選挙で選ぶ代表です
      </figcaption>
    </figure>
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
                常任委員会（3つ）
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
                笠間市議会では、議長をのぞく議員が1人1つの委員会に入ります。1つの委員会は7人で、委員の任期は2年です。
              </p>
              <TextLink
                href={routes.memberByCommittee() as Route}
                className="text-xs"
              >
                委員会ごとの議員を見る
              </TextLink>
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
              笠間市公式サイトの「議会の役割としくみ」をもとに、運営者がわかりやすく書き直しました。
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
