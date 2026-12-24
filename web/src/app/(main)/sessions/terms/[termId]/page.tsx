import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TermDetailPage } from "@/features/council-terms/server/components/term-detail-page";
import { getTermOverview } from "@/features/council-terms/server/loaders/get-term-overviews";
import { getTermProposerCounts } from "@/features/council-terms/server/loaders/get-term-proposer-counts";
import {
  getCouncilTermById,
  NEW_TERM_ID,
} from "@/features/general-questions/shared/utils/council-terms";
import { TERM_ROSTERS } from "@/features/members/shared/utils/term-rosters";
import { routes } from "@/lib/routes";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

type Props = {
  params: Promise<{ termId: string }>;
};

export const revalidate = 3600;

// 任期は7つ（令和8年12月24日からの新しい任期を含む）だけなので、ビルド時に全部作る
export function generateStaticParams() {
  return [
    { termId: NEW_TERM_ID },
    ...TERM_ROSTERS.map((term) => ({ termId: term.id })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { termId } = await params;
  const term = getCouncilTermById(termId);
  if (!term) return {};
  const title = `${COUNCIL_NAME} ${term.label}のまとめ`;
  const description = `${COUNCIL_NAME}の${term.label}に開かれた会期・議案の数、議決の結果、議員ごとの一般質問の回数をまとめています。`;
  return {
    title,
    description,
    alternates: { canonical: routes.sessionTerm(termId) },
    ...buildPageShareMetadata({
      title,
      description,
      path: routes.sessionTerm(termId),
    }),
  };
}

export default async function SessionTermPage({ params }: Props) {
  const { termId } = await params;
  const [overview, proposerCounts] = await Promise.all([
    getTermOverview(termId),
    getTermProposerCounts(termId),
  ]);
  if (!overview) notFound();
  return <TermDetailPage overview={overview} proposerCounts={proposerCounts} />;
}
