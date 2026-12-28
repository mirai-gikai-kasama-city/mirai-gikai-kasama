import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  affiliationOf,
  type ChangeSource,
  getMemberProfile,
  type ProfileTermRoster,
  toMemberKey,
} from "../../shared/data/member-profiles";
import type { CouncilTerm, TermMember } from "../../shared/data/member-terms";
import { NO_FACTION_LABEL } from "../../shared/utils/group-members";
import {
  midTermDepartures,
  midTermJoins,
  NO_RECORD,
  seatWhenLeft,
} from "../../shared/utils/past-term-display";

/** 就任・退任のカード1枚分 */
interface MidTermChangeItem {
  /** 議員ページのキー */
  memberKey: string;
  /** 名前の上の小さい行（議席・ふりがな） */
  caption: string;
  fullName: string;
  rows: readonly { label: string; value: string }[];
  sources: readonly ChangeSource[];
}

function Sources({ sources }: { sources: readonly ChangeSource[] }) {
  return (
    <p className="text-[11px] leading-[1.7] text-mirai-text-muted">
      出典：
      {sources.map((source, index) => (
        <span key={source.label}>
          {index > 0 && "／"}
          {source.url ? (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-70"
            >
              {source.label}
            </a>
          ) : (
            source.label
          )}
        </span>
      ))}
    </p>
  );
}

/**
 * 「任期の途中で就任した議員」「任期の途中で退任した議員」の欄。
 * 名簿から写した任期の一覧と前の期の一覧で同じ見た目にする。カードは議員ページへのリンクを付ける
 */
function MidTermChangeSection({
  title,
  description,
  items,
  departed = false,
}: {
  title: string;
  description: string;
  items: readonly MidTermChangeItem[];
  /** 退任した議員の欄（カードの地の色を変える） */
  departed?: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="mb-1 text-lg font-bold text-mirai-text">{title}</h2>
      <p className="mb-3 text-xs text-mirai-text-muted">{description}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <Card
            key={item.memberKey}
            className={cn(
              "flex flex-col gap-2 border-mirai-border p-4",
              departed && "bg-muted/30"
            )}
          >
            <Link
              href={routes.memberDetail(item.memberKey) as Route}
              className="flex items-start justify-between gap-2 hover:opacity-70"
            >
              <span className="flex flex-col">
                <span className="text-xs text-mirai-text-muted">
                  {item.caption}
                </span>
                <span className="font-bold text-mirai-text">
                  {item.fullName}
                </span>
              </span>
              <ChevronRight className="mt-4 h-4 w-4 shrink-0 text-mirai-text-muted" />
            </Link>
            <dl className="flex flex-col gap-1">
              {item.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6.5rem_1fr] gap-2 text-xs leading-[1.7]"
                >
                  <dt className="font-medium text-mirai-text-muted">
                    {row.label}
                  </dt>
                  <dd className="text-mirai-text-secondary">{row.value}</dd>
                </div>
              ))}
            </dl>
            <Sources sources={item.sources} />
          </Card>
        ))}
      </div>
    </section>
  );
}

/**
 * 議員一覧の下に出す、その任期（名簿から写した任期）の途中で就任した議員と退任した議員。
 * 途中の出入りが無い欄は出さない（今の任期は、まだ出入りが無いので何も出ない）
 */
export function MemberMidTermChanges({
  roster,
}: {
  roster: ProfileTermRoster;
}) {
  const joins: MidTermChangeItem[] = roster.midTermJoins.flatMap((join) => {
    const profile = getMemberProfile(join.memberKey, roster);
    return profile
      ? [
          {
            memberKey: join.memberKey,
            caption: `議席${profile.seat}番・${profile.reading}`,
            fullName: profile.fullName,
            rows: [
              { label: "補欠選挙の投票日", value: join.byElectionDay },
              { label: "経緯", value: join.how },
            ],
            sources: join.sources,
          },
        ]
      : [];
  });

  const departures: MidTermChangeItem[] = roster.departedMembers.map(
    (member) => ({
      memberKey: toMemberKey(member.fullName),
      caption: `退任時の議席${member.seat}番・${member.reading}`,
      fullName: member.fullName,
      rows: [
        {
          label: "党派・会派",
          value: affiliationOf(member) ?? NO_FACTION_LABEL,
        },
        ...(member.roles.length > 0
          ? [{ label: "主な役職", value: member.roles.join("、") }]
          : []),
        { label: "退任した日", value: member.leftOn },
        { label: "経緯", value: member.how },
        ...(member.afterward
          ? [{ label: "その後", value: member.afterward }]
          : []),
      ],
      sources: member.sources,
    })
  );

  return (
    <>
      <MidTermChangeSection
        title="任期の途中で就任した議員"
        description="補欠選挙でこの任期の途中から議員になった人です（上の一覧にも載っています）。"
        items={joins}
      />
      <MidTermChangeSection
        title="任期の途中で退任した議員"
        description="この任期の途中で議員ではなくなった人です。退任した順に並べています。"
        items={departures}
        departed
      />
    </>
  );
}

/** 「議席3番・ふりがな」の形（ふりがなの資料が無い人は議席だけ） */
function seatCaption(
  prefix: string,
  seat: number | null,
  member: TermMember
): string {
  const seatText = seat === null ? NO_RECORD : `${seat}番`;
  return `${prefix}${seatText}${member.reading ? `・${member.reading}` : ""}`;
}

/** 出典の名前（前の期のデータは名前だけ持つ） */
const toSources = (labels: readonly string[]): ChangeSource[] =>
  labels.map((label) => ({ label }));

/**
 * 前の期の議員一覧の下に出す、その期の途中で就任した議員と退任した議員。
 * 途中の出入りが無い欄は出さない
 */
export function PastTermMidTermChanges({ term }: { term: CouncilTerm }) {
  const joins: MidTermChangeItem[] = midTermJoins(term).flatMap((member) =>
    member.joined
      ? [
          {
            memberKey: member.key,
            caption: seatCaption("議席", member.joined.seat, member),
            fullName: member.fullName,
            rows: [
              {
                label: "補欠選挙の投票日",
                value: member.joined.byElectionDay,
              },
              { label: "経緯", value: member.joined.how },
            ],
            sources: toSources(member.joined.sources),
          },
        ]
      : []
  );

  const departures: MidTermChangeItem[] = midTermDepartures(term).flatMap(
    (member) =>
      member.left
        ? [
            {
              memberKey: member.key,
              caption: seatCaption(
                "退任時の議席",
                seatWhenLeft(member),
                member
              ),
              fullName: member.fullName,
              rows: [
                // 退任の日が資料に無い人も、表示用の文（辞職願の日など）をそのまま出す
                { label: "退任した日", value: member.left.on },
                { label: "経緯", value: member.left.how },
              ],
              sources: toSources(member.left.sources),
            },
          ]
        : []
  );

  return (
    <>
      <MidTermChangeSection
        title="任期の途中で就任した議員"
        description="補欠選挙でこの任期の途中から議員になった人です（上の一覧にも載っています）。"
        items={joins}
      />
      <MidTermChangeSection
        title="任期の途中で退任した議員"
        description="この任期の途中で議員ではなくなった人です。退任した順に並べています。"
        items={departures}
        departed
      />
    </>
  );
}
