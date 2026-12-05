import type { Metadata } from "next";
import { CouncilOrganizationPage } from "@/features/council-guide/server/components/council-organization-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.councilOrganization.title,
  description: PAGE_COPY.councilOrganization.description,
  alternates: {
    canonical: routes.councilOrganization(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.councilOrganization,
    path: routes.councilOrganization(),
  }),
};

export default function CouncilOrganizationRoute() {
  return <CouncilOrganizationPage />;
}
