import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { SEAT_HISTORY } from "../../shared/data/council-guide";
import { CouncilGuideLayout, GUIDE_TEXT } from "./council-guide-layout";

const GUIDE_SUB_TEXT = "text-xs leading-relaxed text-mirai-text-secondary";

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
          議員は、4年ごとの選挙で選ばれます。人数（定数）は条例で決まっていて、
          合併してから次のように変わってきました。
        </p>
        <table className="w-full border-collapse text-sm leading-relaxed">
          <thead>
            <tr className="text-xs text-mirai-text-secondary">
              <th scope="col" className="pb-2 text-left font-bold">
                任期
              </th>
              <th scope="col" className="pb-2 text-right font-bold">
                定数
              </th>
            </tr>
          </thead>
          <tbody>
            {SEAT_HISTORY.map((row) => (
              <tr
                key={row.period}
                className="border-t border-mirai-border-muted"
              >
                <td className="py-2 pr-2 align-top">
                  {row.termId ? (
                    <TextLink
                      href={routes.sessionTerm(row.termId) as Route}
                      className="text-sm"
                    >
                      {row.period}
                    </TextLink>
                  ) : (
                    <span className="text-mirai-text">{row.period}</span>
                  )}
                </td>
                <td className="py-2 text-right align-top font-bold text-mirai-text">
                  {row.seats}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={GUIDE_SUB_TEXT}>
          合併したあとの最初の8か月は、旧笠間市・友部町・岩間町の議員がそのまま議員を続けました（在任特例。かっこ内は定数ではなく、在任した人数です）。
          20人にする条例の改正は、令和7年12月12日の本会議で可決されました（賛成13人・反対8人）。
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
        <TextLink href={routes.memberChairs() as Route} className="text-sm">
          議長・副議長一覧を見る
        </TextLink>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>議会事務局</SectionHeading>
        <p className={GUIDE_TEXT}>
          議会の仕事を支える、市の職員の部署です。「笠間市議会事務局設置条例」という条例にもとづいて置かれています。
        </p>
        <p className={GUIDE_TEXT}>
          本会議・委員会の事務、議員の調べものや資料づくり、会議録や「市議会だより」の作成などをしています。
        </p>
      </section>
    </CouncilGuideLayout>
  );
}
