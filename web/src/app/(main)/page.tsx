import type { Metadata } from "next";
import { loadSessionLinks } from "@/components/header";
import { Container } from "@/components/layouts/container";
import { JsonLd } from "@/components/seo/json-ld";
import { About } from "@/components/top/about";
import { Hero } from "@/components/top/hero";
import { TermTransitionNotice } from "@/components/top/term-transition-notice";
import { getDifficultyLevel } from "@/features/bill-difficulty/server/loaders/get-difficulty-level";
import { BillDisclaimer } from "@/features/bills/client/components/bill-detail/bill-disclaimer";
import { FeaturedBillSection } from "@/features/bills/server/components/featured-bill-section";
import { loadHomeData } from "@/features/bills/server/loaders/load-home-data";
import type { BillWithContent } from "@/features/bills/shared/types";
import { HomeChatClient } from "@/features/chat/client/components/home-chat-client";
import { CurrentDietSession } from "@/features/diet-sessions/client/components/current-diet-session";
import { getCurrentDietSession } from "@/features/diet-sessions/server/loaders/get-current-diet-session";
import { countQuestionsForSession } from "@/features/general-questions/server/loaders/get-general-questions";
import { env } from "@/lib/env";
import { routes } from "@/lib/routes";
import { buildOperatorJsonLd } from "@/lib/seo/operator-json-ld";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import {
  buildPageShareMetadata,
  SITE_NAME,
  SITE_TITLE,
} from "@/lib/seo/share-metadata";
import { getJapanTime } from "@/lib/utils/date";

// ISR: データ更新時は /api/revalidate（revalidateTag）で即時反映され、
// 会期バナー等の日付起因の表示は最長1時間で追従する（ページ数が少ないので短めにする）
export const revalidate = 3600;

export const metadata: Metadata = {
  // 検索意図「笠間市議会」に合わせ、トップだけはサイト名先行の
  // defaultタイトルを使わず絶対指定にする
  title: {
    absolute: `${PAGE_COPY.home.title}｜${SITE_NAME}`,
  },
  description: PAGE_COPY.home.description,
  alternates: {
    canonical: routes.home(),
  },
  // 共有（SNS）の題名は、ブランド名を先頭にしたサイト共通のものを使う
  ...buildPageShareMetadata({
    title: SITE_TITLE,
    description: PAGE_COPY.home.description,
    path: routes.home(),
  }),
};

export default async function Home() {
  const { billsByTag, featuredBills, previousSessionData } =
    await loadHomeData();

  // ゆくゆくタグ機能がマージされたらBFFに統合する
  const now = getJapanTime();
  const [currentSession, currentDifficulty, sessionLinks] = await Promise.all([
    getCurrentDietSession(now),
    getDifficultyLevel(),
    loadSessionLinks(),
  ]);

  // 閉会中は、終わったばかりの会期のまとめ・一般質問へ会期バナーからたどれるようにする
  const latestSession = previousSessionData
    ? {
        session: previousSessionData.session,
        questionCount: countQuestionsForSession(
          previousSessionData.session.slug
        ),
      }
    : null;

  const toBillChatContext = (bill: BillWithContent) => {
    return {
      id: bill.id,
      name: `${bill.bill_content?.title}（${bill.name}）`,
      summary: bill.bill_content?.summary,
      tags: bill.tags?.map((tag) => tag.label) || [],
      isFeatured: featuredBills.some((b) => b.id === bill.id),
    };
  };

  return (
    <>
      {/* 運営者の構造化データ（WebSite は全ページ共通のレイアウトから出している） */}
      <JsonLd data={buildOperatorJsonLd(env.webUrl)} />
      <Hero sessions={sessionLinks} />

      {/* 任期の切れ目のお知らせ（12/24 運営者。外すときはこの部品と呼び出しを消す） */}
      <TermTransitionNotice />

      <CurrentDietSession
        session={currentSession}
        latestSession={latestSession}
      />

      {/* 議案一覧セクション */}
      {/* 注目の議案が無いときは、空白が残らないように欄ごと出さない */}
      {featuredBills.length > 0 && (
        <Container className="">
          <div className="py-10">
            {/* タグ別（予算・条例など）の議案の欄・過去の会期の欄と、そこへ飛ぶジャンプナビは
              運営者の判断で外した（2026-12-06）。billsByTag はチャットに渡す議案の一覧としてだけ使う */}
            <main className="flex flex-col gap-16">
              {/* 注目の議案セクション */}
              <FeaturedBillSection bills={featuredBills} />
            </main>
          </div>
        </Container>
      )}

      <Container>
        {/* かさま議会ノートとは セクション */}
        <About />

        {/* 免責事項 */}
        <BillDisclaimer />
      </Container>

      {/* チャット機能 */}
      <HomeChatClient
        currentDifficulty={currentDifficulty}
        bills={billsByTag
          .flatMap((x) => x.bills)
          .concat(featuredBills)
          .map(toBillChatContext)}
      />
    </>
  );
}
