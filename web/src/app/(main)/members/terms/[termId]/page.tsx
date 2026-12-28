import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata, Route } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import { MemberListPage } from "@/features/members/server/components/member-list-page";
import { PastTermMemberListPage } from "@/features/members/server/components/past-term-member-pages";
import { getProfileRoster } from "@/features/members/shared/data/member-profiles";
import { getPastTerm } from "@/features/members/shared/data/member-terms";
import {
  availableViews,
  memberListHref,
} from "@/features/members/shared/utils/member-list-href";
import {
  CURRENT_TERM_ID,
  TERM_ROSTERS,
} from "@/features/members/shared/utils/term-rosters";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

type Props = {
  params: Promise<{ termId: string }>;
};

export const revalidate = 86400;

// 前の任期は6つだけなので、ビルド時に全部作る（今の任期は /members で出す）
export function generateStaticParams() {
  return TERM_ROSTERS.filter((term) => term.id !== CURRENT_TERM_ID).map(
    (term) => ({ termId: term.id })
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { termId } = await params;
  const term = getCouncilTermById(termId);
  const profileRoster = getProfileRoster(termId);
  if (!term || (!getPastTerm(termId) && !profileRoster)) return {};
  const title = `${COUNCIL_NAME} ${term.label}の議員一覧`;
  const description = profileRoster
    ? `${COUNCIL_NAME}の${term.label}の議員を議席番号の順に並べ、党派・会派・役職・所属委員会と期の途中の出入りを載せています。${profileRoster.rosterAsOf}現在の公式名簿と会議録から起こしています。`
    : `${COUNCIL_NAME}の${term.label}の議員を議席番号の順に並べ、党派・会派・役職と期の途中の出入りを載せています。会議録と議会だよりから起こしています。`;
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
  // 令和4年12月からの任期は、今の任期と同じ形（公式名簿から写した形）で出す
  const profileRoster = getProfileRoster(termId);
  if (profileRoster) return <MemberListPage roster={profileRoster} />;
  const term = getPastTerm(termId);
  if (!term || !availableViews(termId).includes("seat")) notFound();
  return <PastTermMemberListPage term={term} />;
}
