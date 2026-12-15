import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata, Route } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import { PastTermByFactionPage } from "@/features/members/server/components/past-term-member-pages";
import {
  getPastTerm,
  PAST_TERMS,
} from "@/features/members/shared/data/member-terms";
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

// 前の任期は5つだけなので、ビルド時に全部作る
export function generateStaticParams() {
  return PAST_TERMS.map((term) => ({ termId: term.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { termId } = await params;
  const term = getCouncilTermById(termId);
  if (!term || !getPastTerm(termId)) return {};
  const title = `${COUNCIL_NAME} ${term.label}の党派・会派ごとの議員`;
  const description = `${COUNCIL_NAME}の${term.label}の議員を党派・会派ごとにまとめています。会議録と議会だよりから起こしています。`;
  const path = memberListHref("faction", termId);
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
    permanentRedirect(memberListHref("faction", termId) as Route);
  const term = getPastTerm(termId);
  if (!term || !availableViews(termId).includes("faction")) notFound();
  return <PastTermByFactionPage term={term} />;
}
