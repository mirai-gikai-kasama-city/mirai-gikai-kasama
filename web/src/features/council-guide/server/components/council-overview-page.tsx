import { SectionHeading } from "@/components/ui/section-heading";
import {
  SystemComparison,
  TwoRepresentativesDiagram,
} from "./council-guide-diagrams";
import { CouncilGuideLayout, GUIDE_TEXT } from "./council-guide-layout";

/** 「市議会とは」ページ（/council。市の「市政と市議会」に対応）。市議会と市長の関係、二元代表制 */
export function CouncilOverviewPage() {
  return (
    <CouncilGuideLayout
      pageKey="overview"
      lead="市議会は何をするところで、市長とはどんな関係なのか。そもそもの部分をまとめました。"
    >
      <section className="flex flex-col gap-4">
        <SectionHeading>市議会は何をするところ？</SectionHeading>
        <p className={GUIDE_TEXT}>
          市のことは、市民みんなで話し合って決めるというのが理想だと思います。
          でも、全員が集まって話し合うことはできません。そこで、選挙で代表を選びます。
          その代表が、市長と市議会議員です。
          市長と議員を、市民がそれぞれ別の選挙で選ぶこのしくみを
          <strong>二元代表制</strong>
          といいます（代表が2種類いる、という意味です）。
        </p>
        <TwoRepresentativesDiagram />
        <p className={GUIDE_TEXT}>
          市議会は、選挙で選ばれた議員が集まり、市民の考えを代表して話し合い、
          多数決（議決）で市としての考えを決めるところです。そのため「議決機関」と呼ばれます。
          市長や教育委員会などは、議会で決まったことをもとに、実際に市の仕事を進めます。
          こちらは「執行機関」と呼ばれます。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>国のしくみ（議院内閣制）とのちがい</SectionHeading>
        <p className={GUIDE_TEXT}>
          国の政治は<strong>議院内閣制</strong>です。
          国民が選挙で選ぶのは国会議員だけで、内閣総理大臣は国会が国会議員の中から選びます（指名）。
          そのため、国会で多数をとった政党が内閣をつくり、国会と内閣は一体になって動きます。
        </p>
        <p className={GUIDE_TEXT}>
          地方は<strong>二元代表制</strong>です。
          市長も議員も市民が直接選ぶので、市長と議会はどちらも市民に対して責任を負い、
          おたがいに独立した立場で、ほどよい緊張感をもってチェックし合うことが期待されています。
        </p>
        <SystemComparison />
      </section>
    </CouncilGuideLayout>
  );
}
