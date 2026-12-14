/**
 * 市長提出議案への議員ごとの賛否を数え、packages/shared/src/council/kasama-mayor-bill-votes.ts に書き出す。
 * 使い方: packages/seed で  pnpm kasama:build-mayor-bill-votes（= npx tsx kasama/build-mayor-bill-votes.ts）
 *
 * 材料は会期データ（KASAMA_SESSIONS）と、会議録の出欠（mayor-bill-attendance.ts。
 * kasama-work/mayor-votes の analyze.mjs → export-attendance.mjs で作る）。数え方は mayor-bill-votes.ts
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { MayorBillVotesScope } from "@mirai-gikai/shared/council/kasama-mayor-bill-votes-types";
import { seedId } from "./csv-rows";
import { MAYOR_BILL_ATTENDANCE } from "./mayor-bill-attendance";
import {
  aggregateMayorBillVotes,
  decideAllMayorBills,
} from "./mayor-bill-votes";
import { KASAMA_SESSIONS } from "./sessions";

const OUT = fileURLToPath(
  new URL(
    "../../shared/src/council/kasama-mayor-bill-votes.ts",
    import.meta.url
  )
);

const { decisions, excluded } = decideAllMayorBills(
  KASAMA_SESSIONS,
  MAYOR_BILL_ATTENDANCE
);
const members = aggregateMayorBillVotes(decisions, (session, bill) =>
  seedId(`bill:${session.slug}:${bill.billNumberLabel}`)
);

const first = decisions[0];
const last = decisions.at(-1);
if (!first || !last) throw new Error("対象の議案がありません");
const scope: MayorBillVotesScope = {
  firstSessionName: first.session.name,
  lastSessionName: last.session.name,
  firstDecidedOn: first.bill.decidedOn,
  lastDecidedOn: decisions
    .map((d) => d.bill.decidedOn)
    .sort()
    .at(-1) as string,
  billCount: decisions.length,
  excludedBillCount: excluded.length,
};

const body = `/**
 * 自動生成。手で直さない。
 * 作り直し: packages/seed で  pnpm kasama:build-mayor-bill-votes
 *   （会議録の出欠を読み直すときは、先に kasama-work/mayor-votes で node analyze.mjs → node export-attendance.mjs）
 *
 * 市長提出議案（平成28年第4回定例会から）への議員ごとの賛否の件数と、反対した議案。
 * 材料: packages/seed/kasama の会期データ（議会だよりの賛否一覧）と mayor-bill-attendance.ts（会議録の出欠）。
 * 数え方: packages/seed/kasama/mayor-bill-votes.ts
 */
import type {
  MayorBillVotesScope,
  MemberMayorBillVotes,
} from "./kasama-mayor-bill-votes-types";

export type {
  MayorBillRef,
  MayorBillVoteCounts,
  MayorBillVotesScope,
  MemberMayorBillTermVotes,
  MemberMayorBillVotes,
} from "./kasama-mayor-bill-votes-types";

export const MAYOR_BILL_VOTES_SCOPE: MayorBillVotesScope = ${JSON.stringify(scope, null, 2)};

/** キーは議員のキー（空白なしのフルネーム） */
export const KASAMA_MAYOR_BILL_VOTES: Readonly<Record<string, MemberMayorBillVotes>> = {
${members.map((m) => `  ${JSON.stringify(m.key)}: ${JSON.stringify(m)},`).join("\n")}
};
`;
writeFileSync(OUT, body);

console.log(
  `議案 ${scope.billCount}件（${scope.firstSessionName}〜${scope.lastSessionName}）、数えなかった諮問 ${scope.excludedBillCount}件、議員 ${members.length}人`
);
for (const d of excluded) {
  console.log(`  数えない: ${d.session.name} ${d.bill.billNumberLabel} ${d.bill.title}`);
}
const conflicts = decisions.flatMap((d) =>
  d.conflicts.map((c) => ({ d, c }))
);
console.log(`賛否一覧と会議録の食い違い ${conflicts.length}件`);
for (const { d, c } of conflicts) {
  console.log(
    `  ${d.session.name} ${d.bill.billNumberLabel} ${c.member}: 賛否一覧 ${c.mark}、会議録 ${c.minutes} → ${c.counted}`
  );
}
console.log(`-> ${OUT}`);
