import type { Route } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { MayorBillVotesNote } from "@/features/members/server/components/mayor-bill-votes-note";
import {
  excludedCount,
  formatApprovalRate,
  getMemberTermMayorBillVotes,
  mayorBillVotesCoverage,
} from "@/features/members/shared/utils/mayor-bill-votes";
import type { TermRoster } from "@/features/members/shared/utils/term-rosters";
import { routes } from "@/lib/routes";

interface TermMayorBillVotesSectionProps {
  roster: TermRoster;
}

/**
 * 任期ごとのまとめの「市長が出した議案への賛否」。その任期の全議員の賛成率と件数の表。
 * 並びは議員一覧と同じ議席の順（賛成率の順には並べない）
 */
export function TermMayorBillVotesSection({
  roster,
}: TermMayorBillVotesSectionProps) {
  const coverage = mayorBillVotesCoverage(roster.id);
  const rows = roster.members.flatMap((member) => {
    const counts = getMemberTermMayorBillVotes(member.key, roster.id);
    return counts ? [{ member, counts }] : [];
  });

  return (
    <section className="flex flex-col gap-3">
      <SectionHeading>市長が出した議案への賛否</SectionHeading>
      {coverage === "none" || rows.length === 0 ? (
        <p className="text-xs leading-[1.8] text-mirai-text-secondary">
          この任期は、議員ごとの賛否の記録が無いため載せていません（議会だより第44号＝平成28年12月の定例会の分からの記録です）。
        </p>
      ) : (
        <>
          <p className="text-xs leading-[1.8] text-mirai-text-secondary">
            {coverage === "partial" &&
              "この任期は、平成28年12月（議会だより第44号）からの分だけです。"}
            {rows.length < roster.members.length &&
              "数えた議案の採決のときに在任していなかった議員は載せていません。"}
            議員一覧と同じ議席の順に並べています。名前を選ぶと議員ごとのページを開き、反対した議案を見られます。
          </p>
          <div className="overflow-x-auto rounded-md border border-mirai-border bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-mirai-border bg-mirai-surface-muted text-xs text-mirai-text-muted">
                  <th scope="col" className="px-3 py-2 text-left font-bold">
                    議員
                  </th>
                  <th scope="col" className="px-2 py-2 text-right font-bold">
                    賛成率
                  </th>
                  <th scope="col" className="px-2 py-2 text-right font-bold">
                    賛成
                  </th>
                  <th scope="col" className="px-2 py-2 text-right font-bold">
                    反対
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-2 text-right font-bold leading-snug"
                  >
                    分母に入れ
                    <br className="sm:hidden" />
                    なかった件数
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ member, counts }) => (
                  <tr
                    key={member.key}
                    className="border-b border-mirai-border last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap px-3 py-2 text-left font-bold"
                    >
                      <Link
                        href={routes.memberDetail(member.key) as Route}
                        className="text-primary-accent underline underline-offset-[3px] hover:opacity-70"
                      >
                        {member.fullName}
                      </Link>
                    </th>
                    <td className="whitespace-nowrap px-2 py-2 text-right font-bold tabular-nums text-mirai-text">
                      {formatApprovalRate(counts)}
                    </td>
                    <td className="px-2 py-2 text-right tabular-nums text-mirai-text">
                      {counts.yes}
                    </td>
                    <td className="px-2 py-2 text-right tabular-nums text-mirai-text">
                      {counts.no}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums text-mirai-text">
                      {excludedCount(counts)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-[1.8] text-mirai-text-muted">
            ※件数の単位は「件」です。「分母に入れなかった件数」は、欠席・議長・不明の合計です。
          </p>
          <MayorBillVotesNote />
        </>
      )}
    </section>
  );
}
