import type { Metadata } from "next";
import { CouncilOperationPage } from "@/features/council-guide/server/components/council-operation-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.councilOperation.title,
  description: PAGE_COPY.councilOperation.description,
  alternates: {
    canonical: routes.councilOperation(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.councilOperation,
    path: routes.councilOperation(),
  }),
};

export default function CouncilOperationRoute() {
  return <CouncilOperationPage />;
}
