import {
  COUNCIL_SEATS,
  MEMBER_PROFILES,
  VACANT_SEATS,
} from "../../shared/data/member-profiles";
import { listMembersBySeat } from "../../shared/utils/group-members";
import { MemberCard } from "./member-card";
import { MemberListShell } from "./member-list-shell";
import { MemberMidTermChanges } from "./member-mid-term-changes";

/**
 * 議員一覧ページ
 *
 * 笠間市議会の現職議員を議席番号の順に並べる。
 * 党派・会派ごと、所属委員会ごとの見せ方は別ページ（MemberListShell の切り替えから開く）
 */
export function MemberListPage() {
  const members = listMembersBySeat(MEMBER_PROFILES);

  return (
    <MemberListShell
      view="seat"
      title="議員一覧"
      lead="笠間市議会の今の任期の議員を、議席番号の順に並べています。任期の途中で就任・退任した議員は、ページの下にまとめています。"
    >
      <p className="mb-3 text-sm text-mirai-text-secondary">
        現職 {members.length}人
        <span className="ml-1 inline-block text-xs text-mirai-text-muted">
          （定数{COUNCIL_SEATS}・欠員{VACANT_SEATS.length}）
        </span>
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {members.map(({ key, profile }) => (
          <MemberCard key={key} memberKey={key} profile={profile} />
        ))}
      </div>
      <MemberMidTermChanges />
    </MemberListShell>
  );
}
