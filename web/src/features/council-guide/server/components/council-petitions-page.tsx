import { CITY_NAME, COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { COUNCIL_GUIDE_PAGES } from "../../shared/data/council-guide";
import { PetitionFlowDiagram } from "./council-guide-diagrams";
import {
  CouncilGuideLayout,
  GUIDE_TEXT,
  SUB_TEXT,
} from "./council-guide-layout";

/** 市の「請願・陳情について」のページ（出し方のくわしい案内と書式の例はこちらに任せる） */
const CITY_PETITION_PAGE = COUNCIL_GUIDE_PAGES.find(
  (page) => page.key === "petitions"
)?.source.url;

/** 請願書・陳情書に書く事項（市のページの記載のまま） */
const REQUIRED_ITEMS = [
  "件名",
  "要旨",
  "提出年月日",
  "提出者の住所・氏名（法人の場合は、名称と代表者の氏名）",
  "押印（個人の場合は、署名すれば押印を省けます）",
] as const;

/**
 * 「請願・陳情とは」ページ（/council/petitions。市の「請願・陳情について」に対応）。
 * 市のページに書いてあることだけを載せる。提出の締切、採択後の扱い（市長への送付・意見書など）、
 * 継続審査は市のページに無いので書かない。メールアドレスも載せず、出し方の詳細は市のページへ案内する
 */
export function CouncilPetitionsPage() {
  return (
    <CouncilGuideLayout
      pageKey="petitions"
      lead="市政についての要望を文書で市議会に出すものに、請願と陳情があります。請願と陳情の違い、出し方、出したあとの流れをまとめました。"
    >
      <section className="flex flex-col gap-4">
        <SectionHeading>請願と陳情</SectionHeading>
        <p className={GUIDE_TEXT}>
          市政について要望があるときは、誰でも市議会に請願・陳情を出すことができます。
          違いは、紹介議員が要るかどうかです。
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1 rounded-lg border-2 border-mirai-border bg-white px-3 py-3">
            <span className="text-base font-bold text-mirai-text">請願</span>
            <span className={SUB_TEXT}>
              紹介議員（1人以上）の署名または記名押印が必要です。
            </span>
          </div>
          <div className="flex flex-col gap-1 rounded-lg border-2 border-mirai-border bg-white px-3 py-3">
            <span className="text-base font-bold text-mirai-text">陳情</span>
            <span className={SUB_TEXT}>紹介議員は要りません。</span>
          </div>
        </div>
        <p className={GUIDE_TEXT}>
          {COUNCIL_NAME}では、陳情も請願と同じように扱います。
          ただし、審査するのは持参して出されたものだけです。
          郵送やEメールで出されたものは、議員に配付し、議員活動の参考にします。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>出し方</SectionHeading>
        <p className={GUIDE_TEXT}>
          {COUNCIL_NAME}
          議長あてに、文書で出します。決まった様式はありません（市が書式の例を公開しています）。
          出し方は、持参・郵送・Eメールのいずれかです。
        </p>
        <h3 className="text-base font-bold text-mirai-text">文書に書く事項</h3>
        <ul className="flex flex-col divide-y divide-mirai-border-muted border-y border-mirai-border-muted">
          {REQUIRED_ITEMS.map((item) => (
            <li key={item} className={`py-2.5 ${GUIDE_TEXT}`}>
              {item}
            </li>
          ))}
        </ul>
        <p className={SUB_TEXT}>
          提出者が複数のときは「ほか○人」と書き、署名簿を付けるか、連署します。署名簿は、自筆の署名か記名押印にします。
          請願書には、このほかに紹介議員の署名または記名押印が必要です。
        </p>
        {CITY_PETITION_PAGE && (
          <TextLink external href={CITY_PETITION_PAGE} className="text-sm">
            出し方の案内と書式の例（{CITY_NAME}）
          </TextLink>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>出したあとの流れ</SectionHeading>
        <p className={GUIDE_TEXT}>
          持参して出された請願・陳情は、文書表にして本会議に出し、所管の委員会に付託します。
          委員会で審査し、その結果をもとに、本会議で採択か不採択かを決めます。
          結論が出たものは、その旨を提出者と、市長・関係機関に知らせます。
        </p>
        <PetitionFlowDiagram />
        <p className={SUB_TEXT}>
          郵送やEメールで出されたものは、この流れでは審査せず、議員に配付します。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>これまでの請願・陳情を見る</SectionHeading>
        <p className={GUIDE_TEXT}>
          {COUNCIL_NAME}
          に出された請願・陳情と、その結果を、任期・会期ごとに並べています。
        </p>
        <TextLink href={routes.petitions() as Route} className="text-sm">
          請願・陳情の一覧を見る
        </TextLink>
      </section>
    </CouncilGuideLayout>
  );
}
