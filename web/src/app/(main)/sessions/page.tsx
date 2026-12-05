import type { Metadata } from "next";
import { TermListPage } from "@/features/council-terms/server/components/term-list-page";
import { getTermOverviews } from "@/features/council-terms/server/loaders/get-term-overviews";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// ISR: データ更新時は /api/revalidate（revalidateTag）で即時反映され、
// 会期バナー等の日付起因の表示は最長1時間で追従する（ページ数が少ないので短めにする）
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: PAGE_COPY.sessions.title,
    description: PAGE_COPY.sessions.description,
    alternates: {
      canonical: routes.sessionArchive(),
    },
    ...buildPageShareMetadata({
      ...PAGE_COPY.sessions,
      path: routes.sessionArchive(),
    }),
  };
}

export default async function SessionArchivePage() {
  const overviews = await getTermOverviews();

  return <TermListPage overviews={overviews} />;
}
