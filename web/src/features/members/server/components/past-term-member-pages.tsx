import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import { routes } from "@/lib/routes";
import type { CouncilTerm, TermMember } from "../../shared/data/member-terms";
import {
  affiliationNote,
  affiliationText,
  chairRoles,
  firstSeat,
  groupPastMembersByFaction,
  NO_RECORD,
  pastTermListLead,
  sortBySeat,
} from "../../shared/utils/past-term-display";
import { MemberListShell } from "./member-list-shell";
import { PastTermMidTermChanges } from "./member-mid-term-changes";

/** 前の期の議員のカード1枚。議員ページへのリンク */
function PastMemberCard({ member }: { member: TermMember }) {
  const seat = firstSeat(member);
  const roles = chairRoles(member);
  return (
    <Link href={routes.memberDetail(member.key) as Route}>
      <Card className="flex h-full flex-col gap-2 border-mirai-border p-4 transition-colors hover:bg-muted/50">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-xs text-mirai-text-muted">
              議席{seat === null ? NO_RECORD : `${seat}番`}
              {/* ふりがなの資料が無い人は、空のふりがなを出さない */}
              {member.reading && `・${member.reading}`}
            </span>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-bold text-mirai-text">
              {member.fullName}
              {roles.map((role) => (
                <span
                  key={role}
                  className="rounded bg-mirai-surface-key px-1.5 py-0.5 text-xs font-medium"
                >
                  {role}
                </span>
              ))}
            </span>
          </div>
          <ChevronRight className="mt-4 h-4 w-4 shrink-0 text-mirai-text-muted" />
        </div>
        <p className="text-xs leading-[1.7] text-mirai-text-secondary">
          党派・会派：{affiliationText(member)}
        </p>
        {member.joined && (
          <p className="text-xs leading-[1.7] text-mirai-text-secondary">
            任期の途中で就任（補欠選挙の投票日 {member.joined.byElectionDay}）
          </p>
        )}
        {member.left && (
          <p className="text-xs leading-[1.7] text-mirai-text-secondary">
            任期の途中で退任（{member.left.on}）
          </p>
        )}
      </Card>
    </Link>
  );
}

function termTitle(term: CouncilTerm): string {
  return getCouncilTermById(term.id)?.label ?? term.label;
}

/** 会派の欠けの断り（1か所だけ） */
function AffiliationNote({ term }: { term: CouncilTerm }) {
  const note = affiliationNote(term);
  return note ? (
    <p className="mb-4 text-xs leading-[1.7] text-mirai-text-muted">※{note}</p>
  ) : null;
}

/** 前の期の議員一覧（議席番号順） */
export function PastTermMemberListPage({ term }: { term: CouncilTerm }) {
  const members = sortBySeat(term.members);
  const joined = members.filter((m) => m.joined).length;
  const left = members.filter((m) => m.left).length;
  return (
    <MemberListShell
      view="seat"
      termId={term.id}
      title={`${termTitle(term)}の議員`}
      lead={pastTermListLead(joined, left)}
    >
      <p className="mb-1 text-sm text-mirai-text-secondary">
        {members.length}人
        <span className="ml-1 inline-block text-xs text-mirai-text-muted">
          （定数{term.seats === null ? NO_RECORD : term.seats}・任期の途中で就任
          {joined}人・退任{left}人）
        </span>
      </p>
      {term.seats === null && (
        <p className="mb-1 text-xs leading-[1.7] text-mirai-text-muted">
          ※定数：{term.seatsNote}
        </p>
      )}
      <AffiliationNote term={term} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {members.map((member) => (
          <PastMemberCard key={member.key} member={member} />
        ))}
      </div>
      <PastTermMidTermChanges term={term} />
      <TextLink
        href={routes.sessionTerm(term.id) as Route}
        className="mt-6 text-sm"
      >
        この任期のまとめ（会期・議案・一般質問の回数）を見る
      </TextLink>
    </MemberListShell>
  );
}

/** 前の期の党派・会派ごとの議員一覧 */
export function PastTermByFactionPage({ term }: { term: CouncilTerm }) {
  const groups = groupPastMembersByFaction(term);
  return (
    <MemberListShell
      view="faction"
      termId={term.id}
      title={`${termTitle(term)}の党派・会派ごとの議員`}
      lead="前の任期の議員を、会派別名簿や会議録の名乗りで確かめた党派・会派ごとにまとめています。会派はそれぞれの資料の時点のもので、期の途中で会派が変わった議員もいます。"
    >
      <AffiliationNote term={term} />
      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <section key={group.label} className="flex flex-col gap-3">
            <h2 className="text-lg font-bold text-mirai-text">
              {group.label}
              <span className="ml-2 text-sm font-medium text-mirai-text-muted">
                {group.members.length}人
              </span>
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.members.map((member) => (
                <PastMemberCard key={member.key} member={member} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </MemberListShell>
  );
}

/** 前の期の所属委員会ごとの議員一覧（選任・改選・補充の名簿ごと） */
export function PastTermByCommitteePage({ term }: { term: CouncilTerm }) {
  const nameOf = new Map(term.members.map((m) => [m.key, m.fullName]));
  return (
    <MemberListShell
      view="committee"
      termId={term.id}
      title={`${termTitle(term)}の所属委員会ごとの議員`}
      lead="前の任期の委員会の名簿を、選任・改選・補充のたびに、資料の並びのまま載せています。委員会の顔ぶれは期の途中の改選で変わります。"
    >
      <div className="flex flex-col gap-10">
        {term.committeeSelections.map((selection) => (
          <section key={selection.label} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-bold text-mirai-text">
                {selection.label}
              </h2>
              {selection.note && (
                <p className="text-xs leading-[1.7] text-mirai-text-muted">
                  ※{selection.note}
                </p>
              )}
            </div>
            {selection.committees.map((committee) => {
              const rows = [
                ...(committee.chair
                  ? [{ key: committee.chair, position: "委員長" }]
                  : []),
                ...(committee.viceChair
                  ? [{ key: committee.viceChair, position: "副委員長" }]
                  : []),
                ...committee.members.map((key) => ({ key, position: null })),
              ];
              return (
                <div
                  key={`${selection.label}-${committee.name}`}
                  className="flex flex-col gap-2"
                >
                  <h3 className="text-sm font-bold text-mirai-text">
                    {committee.name}
                    <span className="ml-2 text-xs font-medium text-mirai-text-muted">
                      {rows.length}人
                    </span>
                  </h3>
                  <ul className="grid grid-cols-1 overflow-hidden rounded-md border border-mirai-border bg-white sm:grid-cols-2">
                    {rows.map(({ key, position }) => (
                      <li key={key} className="border-b border-mirai-border">
                        <Link
                          href={routes.memberDetail(key) as Route}
                          className="flex items-center gap-2 px-4 py-2.5 transition-colors hover:bg-muted/50"
                        >
                          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-mirai-text">
                            {nameOf.get(key) ?? key}
                            {position && (
                              <span className="rounded bg-mirai-surface-key px-1.5 py-0.5 text-xs font-medium">
                                {position}
                              </span>
                            )}
                          </span>
                          <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </MemberListShell>
  );
}
