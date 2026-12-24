import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata, Route } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  getCouncilTermById,
  NEW_TERM_ID,
} from "@/features/general-questions/shared/utils/council-terms";
import { NewTermMemberPage } from "@/features/members/server/components/new-term-member-page";
import { PastTermMemberListPage } from "@/features/members/server/components/past-term-member-pages";
import {
  getPastTerm,
  PAST_TERMS,
} from "@/features/members/shared/data/member-terms";
import { isNewTermId } from "@/features/members/shared/data/new-term";
import {
  availableViews,
  memberListHref,
} from "@/features/members/shared/utils/member-list-href";
import { CURRENT_TERM_ID } from "@/features/members/shared/utils/term-rosters";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

type Props = {
  params: Promise<{ termId: string }>;
};

export const revalidate = 86400;

// 前の任期は5つだけなので、ビルド時に全部作る（新しい任期の準備中のページも）
export function generateStaticParams() {
  return [
    { termId: NEW_TERM_ID },
    ...PAST_TERMS.map((term) => ({ termId: term.id })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { termId } = await params;
  // 新しい任期は名簿の準備中なので、検索エンジンに載せない（サイトマップにも入れていない）
  if (isNewTermId(termId)) {
    return {
      title: `${COUNCIL_NAME} 議員一覧（今の任期・準備中）`,
      robots: { index: false, follow: true },
    };
  }
  const term = getCouncilTermById(termId);
  if (!term || !getPastTerm(termId)) return {};
  const title = `${COUNCIL_NAME} ${term.label}の議員一覧`;
  const description = `${COUNCIL_NAME}の${term.label}の議員を議席番号の順に並べ、党派・会派・役職と期の途中の出入りを載せています。会議録と議会だよりから起こしています。`;
  const path = memberListHref("seat", termId);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...buildPageShareMetadata({ title, description, path }),
  };
}

export default async function Page({ params }: Props) {
  const { termId } = await params;
  // 今の任期は /members（と by-faction・by-committee）で出す
  if (termId === CURRENT_TERM_ID)
    permanentRedirect(memberListHref("seat", termId) as Route);
  if (isNewTermId(termId)) return <NewTermMemberPage />;
  const term = getPastTerm(termId);
  if (!term || !availableViews(termId).includes("seat")) notFound();
  return <PastTermMemberListPage term={term} />;
}
