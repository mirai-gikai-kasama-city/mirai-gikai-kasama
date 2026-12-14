import type { Metadata } from "next";
import { PetitionListPage } from "@/features/petitions/server/components/petition-list-page";
import { getKasamaPetitionTermGroups } from "@/features/petitions/server/loaders/get-kasama-petitions";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// ISR: 議案と会期はキャッシュ済みのデータを使う（更新は /api/revalidate のタグで反映する）
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.petitions.title,
  description: PAGE_COPY.petitions.description,
  alternates: {
    canonical: routes.petitions(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.petitions,
    path: routes.petitions(),
  }),
};

export default async function PetitionsPage() {
  const terms = await getKasamaPetitionTermGroups();
  return <PetitionListPage terms={terms} />;
}
