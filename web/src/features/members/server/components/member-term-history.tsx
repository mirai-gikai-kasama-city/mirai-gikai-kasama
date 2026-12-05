import type { Route } from "next";
import type { ReactNode } from "react";
import { TextLink } from "@/components/ui/text-link";
import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import { routes } from "@/lib/routes";
import {
  affiliationOf,
  DEPARTED_MEMBERS,
  toMemberKey,
} from "../../shared/data/member-profiles";
import {
  committeesOf,
  findTermMember,
  getPastTerm,
} from "../../shared/data/member-terms";
import { NO_FACTION_LABEL } from "../../shared/utils/group-members";
import { memberListHref } from "../../shared/utils/member-list-href";
import {
  affiliationNote,
  affiliationText,
  NO_RECORD,
  roleLines,
  seatText,
} from "../../shared/utils/past-term-display";
import { listMemberTerms } from "../../shared/utils/term-rosters";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-2 text-xs leading-[1.7]">
      <dt className="font-medium text-mirai-text-muted">{label}</dt>
      <dd className="min-w-0 text-mirai-text-secondary">{children}</dd>
    </div>
  );
}

function Lines({ lines }: { lines: string[] }) {
  if (lines.length === 0) return <>{NO_RECORD}</>;
  return (
    <ul className="flex flex-col gap-0.5">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

/** 今の任期の途中で退任した議員の記録（現職の議員は上の「この議員について」に出す） */
function CurrentTermRows({ memberKey }: { memberKey: string }) {
  const departed = DEPARTED_MEMBERS.find(
    (m) => toMemberKey(m.fullName) === memberKey
  );
  if (!departed) {
    return <Row label="議席など">上の「この議員について」のとおり（現職）</Row>;
  }
  return (
    <>
      <Row label="議席">退任時{departed.seat}番</Row>
      <Row label="党派・会派">
        {affiliationOf(departed) ?? NO_FACTION_LABEL}
      </Row>
      {departed.roles.length > 0 && (
        <Row label="役職">
          <Lines lines={[...departed.roles]} />
        </Row>
      )}
      <Row label="退任">
        {departed.leftOn}。{departed.how}
      </Row>
      {departed.afterward && <Row label="その後">{departed.afterward}</Row>}
    </>
  );
}

/**
 * 議員ページの「出ていた任期」。何期も出ている議員は1つのページにまとめ、任期ごとに
 * 議席・会派・役職・委員会・期の途中の出入りを載せる。資料に無い項目は「記録なし」と出す
 * （役職だけは、無ければ行そのものを出さない）
 */
export function MemberTermHistory({ memberKey }: { memberKey: string }) {
  const entries = listMemberTerms(memberKey);
  if (entries.length === 0) return null;

  // 会派の欠けの断りは1か所だけ（いちばん古い、欠けのある期のもの）
  const missingTerm = [...entries]
    .reverse()
    .map(({ roster }) => getPastTerm(roster.id))
    .find((term) => {
      const m = term && findTermMember(term, memberKey);
      return m ? m.affiliations.length === 0 : false;
    });
  const note = missingTerm ? affiliationNote(missingTerm) : null;

  return (
    <section className="mb-8 flex flex-col gap-3">
      <h2 className="text-lg font-bold text-mirai-text">
        出ていた任期
        <span className="ml-2 text-sm font-medium text-mirai-text-muted">
          {entries.length}期
        </span>
      </h2>
      <div className="flex flex-col gap-3">
        {entries.map(({ roster }) => {
          const label = getCouncilTermById(roster.id)?.label ?? roster.label;
          const past = getPastTerm(roster.id);
          const member = past && findTermMember(past, memberKey);
          return (
            <article
              key={roster.id}
              className="flex flex-col gap-2 rounded-md bg-white px-4 py-4"
            >
              <h3 className="text-sm font-bold text-mirai-text">{label}</h3>
              <dl className="flex flex-col gap-1">
                {past && member ? (
                  <>
                    <Row label="議席">{seatText(member)}</Row>
                    <Row label="党派・会派">
                      {affiliationText(member)}
                      {member.affiliations.at(-1) && (
                        <span className="ml-1 text-mirai-text-muted">
                          （{member.affiliations.at(-1)?.observed}の資料）
                        </span>
                      )}
                    </Row>
                    {/* 役職が無い人は行ごと出さない（「記録なし」にしない） */}
                    {member.roles.length > 0 && (
                      <Row label="役職">
                        <Lines lines={roleLines(member)} />
                      </Row>
                    )}
                    <Row label="委員会">
                      <Lines
                        lines={committeesOf(past, memberKey).map(
                          (a) =>
                            `${a.asOf}：${a.committee}${a.position === "委員" ? "" : `（${a.position}）`}`
                        )}
                      />
                    </Row>
                    {member.joined && (
                      <Row label="就任">
                        補欠選挙の投票日 {member.joined.byElectionDay}
                      </Row>
                    )}
                    {member.left && <Row label="退任">{member.left.on}</Row>}
                    {member.note && <Row label="補足">{member.note}</Row>}
                  </>
                ) : (
                  <CurrentTermRows memberKey={memberKey} />
                )}
              </dl>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <TextLink
                  href={routes.sessionTerm(roster.id) as Route}
                  className="text-xs"
                >
                  この任期のまとめ
                </TextLink>
                <TextLink
                  href={memberListHref("seat", roster.id) as Route}
                  className="text-xs"
                >
                  この任期の議員一覧
                </TextLink>
              </div>
            </article>
          );
        })}
      </div>
      {note && (
        <p className="text-xs leading-[1.7] text-mirai-text-muted">※{note}</p>
      )}
    </section>
  );
}
