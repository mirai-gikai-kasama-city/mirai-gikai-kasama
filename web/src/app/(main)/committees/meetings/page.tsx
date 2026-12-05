import type { Metadata } from "next";
import { CommitteeMeetingListPage } from "@/features/committees/server/components/committee-meeting-list-page";
import { getCommitteeMeetingListItems } from "@/features/committees/server/loaders/get-committee-meeting-list-items";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// ISR: データ更新時は /api/revalidate（revalidateTag）で即時反映される
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.committeeMeetings.title,
  description: PAGE_COPY.committeeMeetings.description,
  alternates: {
    canonical: routes.committeeMeetings(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.committeeMeetings,
    path: routes.committeeMeetings(),
  }),
};

export default async function CommitteesPage() {
  const meetings = await getCommitteeMeetingListItems();

  return <CommitteeMeetingListPage meetings={meetings} />;
}
