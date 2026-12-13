import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KasamaCommitteeDetailPage } from "@/features/committees/server/components/kasama-committee-detail-page";
import {
  getKasamaCommittee,
  KASAMA_COMMITTEES,
} from "@/features/committees/shared/data/kasama-committees";
import { routes } from "@/lib/routes";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

interface CommitteeDetailRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 86400;

// 委員会は決まった数だけなので、すべてビルド時に作る
export function generateStaticParams() {
  return KASAMA_COMMITTEES.map((committee) => ({ slug: committee.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: CommitteeDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const committee = getKasamaCommittee(slug);
  if (!committee) {
    return { title: "委員会が見つかりません" };
  }

  const path = routes.committeeDetail(committee.slug);
  const title = `${committee.name}（${COUNCIL_NAME}）の役割と委員`;
  const description = `${committee.role}受け持つ分野、今の委員長・副委員長と委員の名簿をまとめています。`;

  return {
    title,
    description,
    alternates: { canonical: path },
    ...buildPageShareMetadata({ title, description, path }),
  };
}

export default async function CommitteeDetailRoute({
  params,
}: CommitteeDetailRouteProps) {
  const { slug } = await params;
  const committee = getKasamaCommittee(slug);
  if (!committee) {
    notFound();
  }

  return <KasamaCommitteeDetailPage committee={committee} />;
}
