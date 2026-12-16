import { CalendarDays, ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TextLink } from "@/components/ui/text-link";
import { BillStatusBadge } from "@/features/bills/client/components/bill-list/bill-status-badge";
import { resolveReferralCommittee } from "@/features/committees/shared/utils/kasama-committee-view";
import { formatQuestionPeriod } from "@/features/general-questions/shared/utils/group-questions";
import { routes } from "@/lib/routes";
import {
  countPetitionKinds,
  type PetitionItem,
  type PetitionKind,
  type PetitionSessionGroup,
  type PetitionTermGroup,
} from "../../shared/utils/kasama-petitions";
import {
  getPetitionIntroducers,
  NO_INTRODUCER_RECORD,
  PETITION_INTRODUCERS_NOTE,
} from "../../shared/utils/petition-introducers";
import type { PetitionBill } from "../loaders/get-kasama-petitions";
import { IntroducerNames } from "./introducer-names";

interface PetitionListPageProps {
  /** 任期ごと・会期ごとの請願・陳情（新しい順） */
  terms: readonly PetitionTermGroup<PetitionBill>[];
}

/** 「請願 3件・陳情 2件」の形（0件の種類は書かない） */
function formatKindCounts(items: readonly { kind: PetitionKind }[]): string {
  const counts = countPetitionKinds(items);
  return (["請願", "陳情"] as const)
    .filter((kind) => counts[kind] > 0)
    .map((kind) => `${kind} ${counts[kind]}件`)
    .join("・");
}

/**
 * 請願・陳情の一覧ページ（/petitions）。
 * 議案を検索（/search）・一般質問を検索（/questions）の「任期・会期で探す」にそろえ、
 * 任期ごとに見出しを立て（最初は全部閉じておく）、その中を会期ごとに分けて並べる
 */
export function PetitionListPage({ terms }: PetitionListPageProps) {
  return (
    <div data-wide-column>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="py-8">
          <h1 className="text-2xl font-bold text-mirai-text">請願・陳情一覧</h1>
          <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
            市民などから市議会に出された要望です。請願は議員の紹介により提出するもので、陳情には紹介議員が要りません。委員会で審査したうえで、本会議で採択するかどうかを決めます。
            議会だより・会議録をもとにまとめました。
          </p>
          <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
            紹介議員は、{PETITION_INTRODUCERS_NOTE}
          </p>
          <TextLink
            href={routes.councilPetitions() as Route}
            className="mt-2 flex text-sm"
          >
            請願・陳情の仕組みは「請願・陳情とは」へ
          </TextLink>
        </Container>
      </div>

      <Container className="py-8">
        {terms.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">
            請願・陳情の記録はまだありません
          </p>
        ) : (
          <section className="flex flex-col gap-3">
            <h2 className="text-base font-bold text-mirai-text">
              任期・会期ごとの請願・陳情
            </h2>
            <div className="flex flex-col gap-3">
              {terms.map(({ term, sessions }) => (
                <details
                  key={term.id}
                  className="group rounded-md border border-mirai-border bg-white"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
                    <ChevronRight
                      aria-hidden
                      className="size-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
                    />
                    <span className="text-[15px] font-bold text-mirai-text">
                      {term.label}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-xs text-mirai-text-muted">
                      {formatKindCounts(sessions.flatMap((s) => s.items))}
                    </span>
                  </summary>
                  <div className="flex flex-col gap-5 border-t border-mirai-border px-3 py-4">
                    {sessions.map((group) => (
                      <SessionPetitions key={group.session.id} group={group} />
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "請願・陳情一覧" },
          ]}
        />
      </Container>
    </div>
  );
}

function SessionPetitions({
  group,
}: {
  group: PetitionSessionGroup<PetitionBill>;
}) {
  const { session, items } = group;
  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
        <span className="text-[15px] font-bold text-mirai-text">
          {session.name}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-normal text-mirai-text-muted">
          <CalendarDays aria-hidden className="size-3.5" />
          {formatQuestionPeriod({
            firstDate: session.start_date,
            lastDate: session.end_date,
          })}
          ・{formatKindCounts(items)}
        </span>
      </h3>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <PetitionRow key={item.bill.id} item={item} />
        ))}
      </ul>
    </section>
  );
}

/** 1件ごとの枠の左端の帯の色（請願は青・陳情は茶。12/14 運営者の判断） */
const KIND_BAND_CLASS: Record<PetitionKind, string> = {
  請願: "border-l-[#3f72a8]",
  陳情: "border-l-[#c2702e]",
};

function PetitionRow({ item }: { item: PetitionItem<PetitionBill> }) {
  const { bill } = item;
  return (
    <li
      className={`flex flex-col gap-1.5 rounded-lg border border-l-[5px] border-mirai-border bg-white px-4 py-3 ${KIND_BAND_CLASS[item.kind]}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-mirai-text-secondary">
          {item.numberLabel}
        </span>
        <BillStatusBadge status={bill.status} statusNote={bill.status_note} />
      </div>
      <Link
        href={routes.billDetail(bill.id) as Route}
        className="text-[15px] font-bold leading-snug text-mirai-text underline-offset-4 hover:underline"
      >
        {item.title}
      </Link>
      {item.kind === "請願" && <IntroducersLine billId={bill.id} />}
      {item.committees.length > 0 && (
        <p className="text-xs text-mirai-text-muted">
          付託先:{" "}
          {item.committees.map((name, index) => (
            <span key={name}>
              {index > 0 && "・"}
              <CommitteeName name={name} />
            </span>
          ))}
        </p>
      )}
    </li>
  );
}

/** 請願の紹介議員（1行）。一覧に無い請願では出さない。記録が無い請願は「記録なし」 */
function IntroducersLine({ billId }: { billId: string }) {
  const record = getPetitionIntroducers(billId);
  if (!record) return null;
  return (
    <p className="text-xs text-mirai-text-muted">
      紹介議員:{" "}
      {record.introducers.length > 0 ? (
        <IntroducerNames names={record.introducers} />
      ) : (
        NO_INTRODUCER_RECORD
      )}
    </p>
  );
}

/** 会議録の表記のまま出し、今の委員会に結びつくものは委員会のページへリンクする */
function CommitteeName({ name }: { name: string }) {
  const resolved = resolveReferralCommittee(name);
  if (!resolved) return <>{name}</>;
  return (
    <TextLink
      href={routes.committeeDetail(resolved.slug) as Route}
      className="font-medium"
    >
      {name}
    </TextLink>
  );
}
