import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { routes } from "@/lib/routes";
import {
  affiliationOf,
  type ChangeSource,
  DEPARTED_MEMBERS,
  getMemberProfile,
  MID_TERM_JOINS,
  toMemberKey,
} from "../../shared/data/member-profiles";
import { NO_FACTION_LABEL } from "../../shared/utils/group-members";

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

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-2 text-xs leading-[1.7]">
      <dt className="font-medium text-mirai-text-muted">{label}</dt>
      <dd className="text-mirai-text-secondary">{children}</dd>
    </div>
  );
}

/**
 * 議員一覧の下に出す、今期の途中で就任した議員と退任した議員。
 * 就任した議員・退任した議員とも、議員ページへのリンクを付ける
 */
export function MemberMidTermChanges() {
  const joins = MID_TERM_JOINS.flatMap((join) => {
    const profile = getMemberProfile(join.memberKey);
    return profile ? [{ join, profile }] : [];
  });

  return (
    <>
      {joins.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-1 text-lg font-bold text-mirai-text">
            期の途中で就任した議員
          </h2>
          <p className="mb-3 text-xs text-mirai-text-muted">
            補欠選挙などで今期の途中から議員になった人です（上の一覧にも載っています）。
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {joins.map(({ join, profile }) => (
              <Card
                key={join.memberKey}
                className="flex flex-col gap-2 border-mirai-border p-4"
              >
                <Link
                  href={routes.memberDetail(join.memberKey) as Route}
                  className="flex items-start justify-between gap-2 hover:opacity-70"
                >
                  <span className="flex flex-col">
                    <span className="text-xs text-mirai-text-muted">
                      議席{profile.seat}番・{profile.reading}
                    </span>
                    <span className="font-bold text-mirai-text">
                      {profile.fullName}
                    </span>
                  </span>
                  <ChevronRight className="mt-4 h-4 w-4 shrink-0 text-mirai-text-muted" />
                </Link>
                <dl className="flex flex-col gap-1">
                  <Row label="補欠選挙の投票日">{join.byElectionDay}</Row>
                  <Row label="経緯">{join.how}</Row>
                </dl>
                <Sources sources={join.sources} />
              </Card>
            ))}
          </div>
        </section>
      )}

      {DEPARTED_MEMBERS.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-1 text-lg font-bold text-mirai-text">
            期の途中で退任した議員
          </h2>
          <p className="mb-3 text-xs text-mirai-text-muted">
            今期の途中で議員でなくなった人です。退任した順に並べています。
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DEPARTED_MEMBERS.map((member) => (
              <Card
                key={member.fullName}
                className="flex flex-col gap-2 border-mirai-border bg-muted/30 p-4"
              >
                <Link
                  href={
                    routes.memberDetail(toMemberKey(member.fullName)) as Route
                  }
                  className="flex items-start justify-between gap-2 hover:opacity-70"
                >
                  <span className="flex flex-col">
                    <span className="text-xs text-mirai-text-muted">
                      退任時の議席{member.seat}番・{member.reading}
                    </span>
                    <span className="font-bold text-mirai-text">
                      {member.fullName}
                    </span>
                  </span>
                  <ChevronRight className="mt-4 h-4 w-4 shrink-0 text-mirai-text-muted" />
                </Link>
                <dl className="flex flex-col gap-1">
                  <Row label="党派・会派">
                    {affiliationOf(member) ?? NO_FACTION_LABEL}
                  </Row>
                  {member.roles.length > 0 && (
                    <Row label="主な役職">{member.roles.join("、")}</Row>
                  )}
                  <Row label="退任した日">{member.leftOn}</Row>
                  <Row label="経緯">{member.how}</Row>
                  {member.afterward && (
                    <Row label="その後">{member.afterward}</Row>
                  )}
                </dl>
                <Sources sources={member.sources} />
              </Card>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
