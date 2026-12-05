import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { CouncilGuideLayout, GUIDE_TEXT } from "./council-guide-layout";

/** 「市議会の組織」ページ（/council/organization）。議員・議長と副議長・議会事務局 */
export function CouncilOrganizationPage() {
  return (
    <CouncilGuideLayout
      pageKey="organization"
      lead="市議会には、だれがいて、どんな役目をしているのか。議員・議長と副議長・議会事務局についてまとめました。"
    >
      <section className="flex flex-col gap-4">
        <SectionHeading>議員</SectionHeading>
        <p className={GUIDE_TEXT}>
          議員は、4年ごとの選挙で選ばれます。人数（定数）は条例で
          <strong>22人</strong>と決まっています。
          いまの議員の任期は、令和4年12月24日から令和8年12月23日までの4年間です。
        </p>
        <TextLink href={routes.memberArchive() as Route} className="text-sm">
          議員一覧を見る
        </TextLink>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>議長・副議長</SectionHeading>
        <p className={GUIDE_TEXT}>
          議長と副議長は、議員の中から選挙で選ばれます。
        </p>
        <p className={GUIDE_TEXT}>
          <strong>議長</strong>
          は議会を代表し、会議の秩序を保ち、議事を進め、議会の事務をまとめます。
          また、どの委員会にも出席して発言することができます。
        </p>
        <p className={GUIDE_TEXT}>
          <strong>副議長</strong>
          は、議長が病気や出張などでいないときや、議長がいなくなったときに、議長の代わりを務めます。
          議長の仕事を手伝う役（補助）ではなく、議長に代わってその仕事を行う役（代理）です。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>議会事務局</SectionHeading>
        <p className={GUIDE_TEXT}>
          議会の仕事を支える、市の職員の部署です。「笠間市議会事務局設置条例」という条例にもとづいて置かれています。
          職員の定数は条例で10人ですが、いまは7人です。
        </p>
        <p className={GUIDE_TEXT}>
          本会議・委員会の事務、議員の調べものや資料づくり、会議録や「市議会だより」の作成などをしています。
        </p>
      </section>
    </CouncilGuideLayout>
  );
}
