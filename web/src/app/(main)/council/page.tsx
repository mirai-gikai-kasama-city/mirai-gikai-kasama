import type { Metadata } from "next";
import { CouncilOverviewPage } from "@/features/council-guide/server/components/council-overview-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.council.title,
  description: PAGE_COPY.council.description,
  alternates: {
    canonical: routes.council(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.council,
    path: routes.council(),
  }),
};

export default function CouncilRoute() {
  return <CouncilOverviewPage />;
}
