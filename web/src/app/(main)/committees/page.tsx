import type { Metadata } from "next";
import { KasamaCommitteeListPage } from "@/features/committees/server/components/kasama-committee-list-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// 中身は静的なデータ（条例・名簿）だけなので、/council と同じく1日ごとに作り直す
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.committees.title,
  description: PAGE_COPY.committees.description,
  alternates: {
    canonical: routes.committees(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.committees,
    path: routes.committees(),
  }),
};

export default function CommitteesPage() {
  return <KasamaCommitteeListPage />;
}
