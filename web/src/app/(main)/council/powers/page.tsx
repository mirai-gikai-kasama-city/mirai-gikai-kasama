import type { Metadata } from "next";
import { CouncilPowersPage } from "@/features/council-guide/server/components/council-powers-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.councilPowers.title,
  description: PAGE_COPY.councilPowers.description,
  alternates: {
    canonical: routes.councilPowers(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.councilPowers,
    path: routes.councilPowers(),
  }),
};

export default function CouncilPowersRoute() {
  return <CouncilPowersPage />;
}
