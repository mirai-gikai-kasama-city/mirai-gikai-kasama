import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import {
  BILL_FLOW_STEPS,
  STANDING_COMMITTEES,
} from "../../shared/data/council-guide";
import {
  CouncilGuideLayout,
  GUIDE_TEXT,
  SUB_TEXT,
} from "./council-guide-layout";

const REGULAR_SESSION_MONTHS = ["3月", "6月", "9月", "12月"] as const;

/**
 * 「市議会の運営」ページ（/council/operation）。
 * 見出しは市のページの順（定例会と臨時会 → 会議の流れ → 本会議 → 常任委員会 → 議会運営委員会 → 特別委員会）
 */
export function CouncilOperationPage() {
  return (
    <CouncilGuideLayout
      pageKey="operation"
      lead="市議会はいつ開かれ、どんな種類の会議があるのか。定例会と臨時会、本会議と委員会についてまとめました。"
    >
      <section className="flex flex-col gap-4">
        <SectionHeading>定例会と臨時会</SectionHeading>
        <p className={GUIDE_TEXT}>
          議会には、決まった時期に開く<strong>定例会</strong>
          と、必要なときに開く
          <strong>臨時会</strong>があります。どちらも市長が招集します。
        </p>
        <div className="grid grid-cols-4 gap-2 text-center">
          {REGULAR_SESSION_MONTHS.map((month) => (
            <div
              key={month}
              className="rounded-lg bg-mirai-surface-key px-2 py-3"
            >
              <span className="block text-lg font-bold text-mirai-text">
                {month}
              </span>
              <span className="text-xs text-mirai-text-secondary">定例会</span>
            </div>
          ))}
          {/* 臨時会は定例会の4つの下に横いっぱいで置き、塗りの色を変えて区別する */}
          <div className="col-span-4 rounded-lg bg-mirai-surface px-2 py-3">
            <span className="block text-lg font-bold text-mirai-text">
              必要なとき
            </span>
            <span className="text-xs text-mirai-text-secondary">臨時会</span>
          </div>
        </div>
        <p className={SUB_TEXT}>
          定例会は条例で年4回と決まっていて、特別な場合をのぞき、3月・6月・9月・12月に開かれます。
          定例会や臨時会の期間を「会期」といいます。
        </p>
        <p className={SUB_TEXT}>
          会議の一般的な進め方は「会議規則」に、委員会の置き方や運営は「委員会条例」に、それぞれ決められています。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>会議の流れ（議案の審議の一般的な例）</SectionHeading>
        <p className={GUIDE_TEXT}>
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
        <SectionHeading>本会議</SectionHeading>
        <p className={GUIDE_TEXT}>
          議員全員がそろう会議です。議員一人ひとりの賛否によって、議会としての最終的な結論（議決）を出します。
        </p>
        <h3 className="text-sm font-bold text-mirai-text-secondary">
          一般質問
        </h3>
        <p className={GUIDE_TEXT}>
          議員が、市長や市の担当部署に、市の仕事全般について考えを聞いたり、疑問をただしたりするのが
          <strong>一般質問</strong>
          です。本会議で行い、定例会のときだけ認められています（臨時会ではできません）。
        </p>
        <TextLink href={routes.questions() as Route} className="text-sm">
          一般質問を検索する
        </TextLink>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>常任委員会</SectionHeading>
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
        <p className={GUIDE_TEXT}>
          本会議の前に、条例・予算などの議案や請願・陳情をくわしく審査します。
          総務企画・教育福祉・建設産業の3つには、議長をのぞく議員が1人1つずつ入ります。1つの委員会は7人で、委員の任期は2年です。
          予算決算委員会は、議長をのぞく全議員でつくり、予算と決算を審査します。
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <TextLink href={routes.committees() as Route} className="text-sm">
            委員会ごとの役割を見る
          </TextLink>
          <TextLink
            href={routes.memberByCommittee() as Route}
            className="text-sm"
          >
            委員会ごとの議員を見る
          </TextLink>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>議会運営委員会</SectionHeading>
        <p className={GUIDE_TEXT}>
          会期の案や、議案・発言の取り扱いなどを決めて、議会の運営をスムーズにします。委員の任期は2年です。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>特別委員会</SectionHeading>
        <p className={GUIDE_TEXT}>
          一時的な事がらや、特に大事な事がらを審査する必要があるときに、そのつど作られます。
          審査が終わると、なくなります。委員の人数は議会の議決で決めます。
        </p>
      </section>
    </CouncilGuideLayout>
  );
}
