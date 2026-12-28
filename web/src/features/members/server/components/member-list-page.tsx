import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import {
  CURRENT_PROFILE_ROSTER,
  type ProfileTermRoster,
} from "../../shared/data/member-profiles";
import { listMembersBySeat } from "../../shared/utils/group-members";
import { CURRENT_TERM_ID } from "../../shared/utils/term-rosters";
import { MemberCard } from "./member-card";
import { MemberListShell } from "./member-list-shell";
import { MemberMidTermChanges } from "./member-mid-term-changes";

/** パンくずに出す任期の名前（「令和4年12月〜令和8年12月の任期」） */
export function profileTermTitle(roster: ProfileTermRoster): string {
  return getCouncilTermById(roster.id)?.label ?? roster.label;
}

/**
 * 議員一覧ページ
 *
 * 公式名簿から写した任期（既定は今の任期。/members/terms/2022-12 は令和4年12月からの任期）の議員を
 * 議席番号の順に並べる。党派・会派ごと、所属委員会ごとの見せ方は別ページ（MemberListShell の切り替えから開く）
 */
export function MemberListPage({
  roster = CURRENT_PROFILE_ROSTER,
}: {
  roster?: ProfileTermRoster;
}) {
  const members = listMembersBySeat(roster.profiles);
  const isCurrent = roster.id === CURRENT_TERM_ID;
  const hasChanges =
    roster.midTermJoins.length > 0 || roster.departedMembers.length > 0;

  return (
    <MemberListShell
      view="seat"
      title={isCurrent ? "議員一覧" : `${profileTermTitle(roster)}の議員`}
      termId={roster.id}
      lead={
        hasChanges
          ? "任期の途中で就任・退任した議員は、ページの下にまとめています。"
          : undefined
      }
    >
      <p className="mb-3 text-sm text-mirai-text-secondary">
        {isCurrent ? "現職" : `${roster.rosterAsOf}現在の名簿`} {members.length}
        人
        <span className="ml-1 inline-block text-xs text-mirai-text-muted">
          （定数{roster.councilSeats}
          {roster.vacantSeats.length > 0 &&
            `・欠員${roster.vacantSeats.length}`}
          ）
        </span>
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {members.map(({ key, profile }) => (
          <MemberCard key={key} memberKey={key} profile={profile} />
        ))}
      </div>
      <MemberMidTermChanges roster={roster} />
    </MemberListShell>
  );
}
