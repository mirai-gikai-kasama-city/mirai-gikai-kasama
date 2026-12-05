import type { Metadata } from "next";
import { MemberChairsPage } from "@/features/members/server/components/member-chairs-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// 会議録から起こした静的な名簿なので1日ごとに作り直せば足りる
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.memberChairs.title,
  description: PAGE_COPY.memberChairs.description,
  alternates: {
    canonical: routes.memberChairs(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.memberChairs,
    path: routes.memberChairs(),
  }),
};

export default function MemberChairsRoute() {
  return <MemberChairsPage />;
}
