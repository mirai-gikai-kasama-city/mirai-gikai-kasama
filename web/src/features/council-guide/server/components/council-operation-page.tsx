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

/** 図の中の下向きの矢印（箱と箱のあいだ） */
function FlowArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 20"
      className="mx-auto my-1 h-4 w-4 text-primary-accent"
    >
      <path d="M8 0v12" stroke="currentColor" strokeWidth="3" />
      <path d="M2 10l6 9 6-9z" fill="currentColor" />
    </svg>
  );
}

/**
 * 定例会・臨時会のどちらの中にも、本会議と委員会がある、という図。
 * 塗りの色は上の月の枠とそろえる（定例会は薄い緑、臨時会は薄いベージュ）
 */
function SessionMeetingsDiagram() {
  // 臨時会は委員会の付託を省略して本会議だけで決めることがある（会議録で確かめた: 令和4年第1回・令和5年第1回など）。
  // そのため臨時会の委員会だけ点線にして「開かないこともある」と添える（運営者の判断 2026-12-05）
  // 本会議で行うことは、笠間市の会期日程の順（令和6年第4回なら 初日・付託の日 → 委員会 → 一般質問の3日間 → 最終日に委員長報告と採決）。
  // 臨時会は一般質問ができないので入れない（運営者と確かめた 2026-12-05）
  const sessions = [
    {
      name: "定例会",
      fill: "bg-mirai-surface-key",
      committeeOptional: false,
      first: ["議案の説明・質疑"],
      second: ["一般質問", "委員会からの報告", "議案の採決"],
    },
    {
      name: "臨時会",
      fill: "bg-mirai-surface",
      committeeOptional: true,
      first: ["議案の説明・質疑"],
      second: ["委員会からの報告（開いたとき）", "議案の採決"],
    },
  ] as const;
  const box =
    "rounded-lg border-2 bg-white px-2 py-1.5 text-center text-sm font-bold text-mirai-text";
  const plenary = (items: readonly string[]) => (
    <span className={`${box} flex flex-col gap-0.5 border-mirai-border`}>
      本会議
      {items.map((item) => (
        <span
          key={item}
          className="text-[11px] font-normal leading-snug text-mirai-text-secondary"
        >
          {item}
        </span>
      ))}
    </span>
  );
  return (
    <figure className="grid grid-cols-2 gap-3">
      <figcaption className="sr-only">
        定例会にも臨時会にも本会議と委員会があります。臨時会では委員会を開かないこともあります
      </figcaption>
      {sessions.map((session) => (
        <div
          key={session.name}
          className={`flex flex-col gap-2 rounded-xl px-3 py-3 ${session.fill}`}
        >
          <span className="text-center text-base font-bold text-mirai-text">
            {session.name}
          </span>
          {/* 本会議 → 委員会 → 本会議の順（議案を出す → 委員会で審査 → 本会議で採決） */}
          <div className="flex flex-col items-stretch">
            {plenary(session.first)}
            <FlowArrow />
            {session.committeeOptional ? (
              <span
                className={`${box} flex flex-col border-dashed border-mirai-text-muted`}
              >
                委員会
                <span className="text-[11px] font-normal text-mirai-text-secondary">
                  開かないこともある
                </span>
              </span>
            ) : (
              <span className={`${box} border-mirai-border`}>委員会</span>
            )}
            <FlowArrow />
            {plenary(session.second)}
          </div>
        </div>
      ))}
    </figure>
  );
}

/**
 * 「市議会の運営」ページ（/council/operation）。
 * 見出しの順は運営者の判断（2026-12-05）: 定例会と臨時会 → 本会議 → 委員会（常任・特別・議会運営）→ 会議の流れ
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
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>会期の中身「本会議」と「委員会」</SectionHeading>
        <SessionMeetingsDiagram />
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
        <SectionHeading>委員会</SectionHeading>
        <h3 className="text-base font-bold text-mirai-text">常任委員会</h3>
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
          総務企画・教育福祉・建設産業の3つには、議長をのぞく議員が1人1つずつ入ります。委員の任期は2年です。
          予算決算委員会は、議長をのぞく全議員でつくり、予算と決算を審査します。
        </p>
        <h3 className="text-base font-bold text-mirai-text">特別委員会</h3>
        <p className={GUIDE_TEXT}>
          一時的な事がらや、特に大事な事がらを審査する必要があるときに、そのつど作られます。
          審査が終わると、なくなります。委員の人数は議会の議決で決めます。
        </p>
        <h3 className="text-base font-bold text-mirai-text">議会運営委員会</h3>
        <p className={GUIDE_TEXT}>
          会期の案や、議案・発言の取り扱いなどを決めて、議会の運営をスムーズにします。委員の任期は2年です。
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
        {/* 本会議と委員会の説明のあとに置く（運営者の判断 2026-12-05） */}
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
    </CouncilGuideLayout>
  );
}
