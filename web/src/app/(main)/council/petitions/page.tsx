import type { Metadata } from "next";
import { CouncilPetitionsPage } from "@/features/council-guide/server/components/council-petitions-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.councilPetitions.title,
  description: PAGE_COPY.councilPetitions.description,
  alternates: {
    canonical: routes.councilPetitions(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.councilPetitions,
    path: routes.councilPetitions(),
  }),
};

export default function CouncilPetitionsRoute() {
  return <CouncilPetitionsPage />;
}
