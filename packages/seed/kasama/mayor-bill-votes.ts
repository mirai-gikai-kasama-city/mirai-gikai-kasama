/**
 * 市長提出議案への議員ごとの賛否（賛成率）の数え方（純粋関数）。
 * 書き出しは build-mayor-bill-votes.ts が行い、packages/shared/src/council/kasama-mayor-bill-votes.ts を作る。
 *
 * ## 数え方（運営者が決めたこと）
 * - 対象: 平成28年第4回定例会（議会だより第44号）から、市長提出（submitter が無い）で採決があった議案。
 *   審査請求に関する諮問（「棄却すべきと答申」）は数えない
 * - 賛成率 ＝ 賛成 ÷（賛成＋反対）。欠席・議長・不明は分母に入れない
 * - 議会だよりの賛否一覧（marks）と会議録が食い違うときは、会議録に合わせる
 *   （会議録で欠席・議長なら、賛否一覧が ○● でもそちらにする。会議録が「不明」で賛否一覧が 欠・－ なら賛否一覧のまま）
 * - 賛否が分かれたのに議員ごとの記録が無い議案は、出席者を全員「不明」にする
 * - 反対者がいなかった議案（vote が無い）は、欠席・議長・不明でない人を全員「賛成」にする
 */
import type {
  MayorBillRef,
  MayorBillVoteCounts,
  MemberMayorBillVotes,
} from "@mirai-gikai/shared/council/kasama-mayor-bill-votes-types";
import type { MayorBillAttendance } from "./mayor-bill-attendance";
import type {
  KasamaBill,
  KasamaResultLabel,
  KasamaSession,
  VoteMark,
} from "./types";

export type MayorBillVoteStatus = keyof MayorBillVoteCounts;

/** 議員ごとの賛否が分かるのは、この日に始まった会期（平成28年第4回定例会）から */
export const MAYOR_BILL_VOTES_FROM = "2016-12-01";

/** 採決があった議案の結果 */
const DECIDED_RESULTS: ReadonlySet<KasamaResultLabel> = new Set([
  "原案可決",
  "原案承認",
  "原案認定",
  "原案同意",
  "修正可決",
  "否決",
  "棄却すべきと答申",
]);

const MARK_STATUS: Record<VoteMark, MayorBillVoteStatus> = {
  "○": "yes",
  "●": "no",
  欠: "absent",
  "－": "chair",
};

/** 市長提出で、採決があった議案（審査請求に関する諮問を含む） */
export function isDecidedMayorBill(
  session: KasamaSession,
  bill: KasamaBill
): boolean {
  return (
    session.startDate >= MAYOR_BILL_VOTES_FROM &&
    bill.submitter === undefined &&
    bill.resultLabel !== null &&
    DECIDED_RESULTS.has(bill.resultLabel)
  );
}

/** 審査請求に関する諮問（「棄却すべきと答申」）。市長の議案への賛否とは言えないので数えない */
export function isAppealConsultation(bill: KasamaBill): boolean {
  return (
    bill.resultLabel === "棄却すべきと答申" || bill.title.includes("審査請求")
  );
}

/** 賛否一覧と会議録が食い違ったところ（会議録に合わせた） */
export interface MayorBillConflict {
  member: string;
  mark: VoteMark;
  minutes: MayorBillVoteStatus | "present";
  counted: MayorBillVoteStatus;
}

export interface MayorBillDecision {
  session: KasamaSession;
  bill: KasamaBill;
  /** 議員ごとの判定（その採決のときの名簿の順） */
  statuses: ReadonlyMap<string, MayorBillVoteStatus>;
  conflicts: readonly MayorBillConflict[];
}

/** 会議録での扱い。議長 → 欠席 → 不明 の順に見る */
function minutesStatus(
  attendance: MayorBillAttendance,
  member: string
): MayorBillVoteStatus | "present" {
  if (attendance.chair.includes(member)) return "chair";
  if (attendance.absent.includes(member)) return "absent";
  if (attendance.unknown.includes(member)) return "unknown";
  return "present";
}

/** 議会だよりの賛否一覧の記号と、会議録での扱いから、数える扱いを決める */
export function resolveMarkWithMinutes(
  mark: VoteMark,
  minutes: MayorBillVoteStatus | "present"
): MayorBillVoteStatus {
  const fromMark = MARK_STATUS[mark];
  // 会議録で欠席・議長と分かれば、会議録に合わせる
  if (minutes === "absent" || minutes === "chair") return minutes;
  if (minutes === "present") {
    // 会議録では出席なのに、賛否一覧が 欠・－ なら、どちらに投じたか分からない
    return fromMark === "yes" || fromMark === "no" ? fromMark : "unknown";
  }
  // 会議録で決められない（不明）ときは賛否一覧のまま
  return fromMark;
}

/** 1つの議案の、議員ごとの扱い */
export function decideMayorBill(
  session: KasamaSession,
  bill: KasamaBill,
  attendance: MayorBillAttendance
): MayorBillDecision {
  const statuses = new Map<string, MayorBillVoteStatus>();
  const conflicts: MayorBillConflict[] = [];
  const vote = bill.vote;
  if (vote?.marks) {
    if (vote.marks.length !== session.members.length) {
      throw new Error(
        `${session.slug} ${bill.billNumberLabel}: 賛否一覧の数 ${vote.marks.length} と名簿 ${session.members.length} が合わない`
      );
    }
    session.members.forEach((member, index) => {
      const mark = vote.marks[index];
      const minutes = minutesStatus(attendance, member);
      const counted = resolveMarkWithMinutes(mark, minutes);
      const markGroup = MARK_STATUS[mark];
      const markAsMinutes =
        markGroup === "yes" || markGroup === "no" ? "present" : markGroup;
      if (minutes !== markAsMinutes) {
        conflicts.push({ member, mark, minutes, counted });
      }
      statuses.set(member, counted);
    });
    return { session, bill, statuses, conflicts };
  }
  const roster = attendance.roster ?? session.members;
  if (roster.length === 0) {
    throw new Error(
      `${session.slug} ${bill.billNumberLabel}: 名簿が無い（会議録の出欠欄の名簿も無い）`
    );
  }
  for (const member of roster) {
    const minutes = minutesStatus(attendance, member);
    if (minutes !== "present") {
      statuses.set(member, minutes);
    } else if (vote) {
      // 賛否は分かれたが、議員ごとの記録が無い（起立採決・票数だけの議案）
      statuses.set(member, "unknown");
    } else {
      // 反対者のいなかった議案
      statuses.set(member, "yes");
    }
  }
  return { session, bill, statuses, conflicts };
}

/** 対象の議案をすべて判定する（古い会期から）。会議録の出欠が無い議案があれば止める */
export function decideAllMayorBills(
  sessions: readonly KasamaSession[],
  attendanceBySession: Readonly<Record<string, readonly MayorBillAttendance[]>>
): { decisions: MayorBillDecision[]; excluded: MayorBillDecision[] } {
  const decisions: MayorBillDecision[] = [];
  const excluded: MayorBillDecision[] = [];
  const ordered = [...sessions].sort((a, b) =>
    a.startDate.localeCompare(b.startDate)
  );
  for (const session of ordered) {
    for (const bill of session.bills) {
      if (!isDecidedMayorBill(session, bill)) continue;
      const attendance = attendanceBySession[session.slug]?.find(
        (a) => a.label === bill.billNumberLabel
      );
      if (!attendance) {
        throw new Error(
          `${session.slug} ${bill.billNumberLabel}: 会議録の出欠（mayor-bill-attendance.ts）が無い。kasama-work/mayor-votes で analyze.mjs → export-attendance.mjs を回す`
        );
      }
      if (attendance.decidedOn !== bill.decidedOn) {
        throw new Error(
          `${session.slug} ${bill.billNumberLabel}: 議決日が会議録の出欠（${attendance.decidedOn}）と合わない（${bill.decidedOn}）`
        );
      }
      const decision = decideMayorBill(session, bill, attendance);
      (isAppealConsultation(bill) ? excluded : decisions).push(decision);
    }
  }
  return { decisions, excluded };
}

/**
 * 日付（YYYY-MM-DD）が入る任期の id。任期は一般選挙の12月24日から4年
 * （web の council-terms.ts の termForDate と同じ区切り。平成22年12月以降の任期だけを扱う）
 */
export function termIdForDate(date: string): string {
  const year = Number(date.slice(0, 4));
  const effective = date.slice(5) >= "12-24" ? year + 1 : year;
  // 任期の終わる年は 2014, 2018, 2022, 2026 …（4で割って2余る年）
  const endYear = effective + ((((2 - effective) % 4) + 4) % 4);
  return `${endYear - 4}-12`;
}

export function emptyCounts(): MayorBillVoteCounts {
  return { yes: 0, no: 0, absent: 0, chair: 0, unknown: 0 };
}

/**
 * 議員ごと・任期ごとに数える。billIdOf は議案ページの id を返す関数。
 * 並びは、判定に初めて出てきた順（古い会期の名簿の順）
 */
export function aggregateMayorBillVotes(
  decisions: readonly MayorBillDecision[],
  billIdOf: (session: KasamaSession, bill: KasamaBill) => string
): MemberMayorBillVotes[] {
  const byMember = new Map<
    string,
    {
      total: MayorBillVoteCounts;
      terms: Map<string, MayorBillVoteCounts>;
      opposed: MayorBillRef[];
    }
  >();
  for (const { session, bill, statuses } of decisions) {
    const termId = termIdForDate(bill.decidedOn);
    for (const [member, status] of statuses) {
      let entry = byMember.get(member);
      if (!entry) {
        entry = { total: emptyCounts(), terms: new Map(), opposed: [] };
        byMember.set(member, entry);
      }
      let termCounts = entry.terms.get(termId);
      if (!termCounts) {
        termCounts = emptyCounts();
        entry.terms.set(termId, termCounts);
      }
      entry.total[status]++;
      termCounts[status]++;
      if (status === "no") {
        entry.opposed.push({
          termId,
          sessionSlug: session.slug,
          sessionName: session.name,
          billNumberLabel: bill.billNumberLabel,
          title: bill.title,
          billId: billIdOf(session, bill),
          decidedOn: bill.decidedOn,
        });
      }
    }
  }
  return [...byMember].map(([key, entry]) => ({
    key,
    total: entry.total,
    terms: [...entry.terms]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([termId, counts]) => ({ termId, counts })),
    // 議決日の新しい順（同じ日は会期のデータの並び）
    opposed: entry.opposed
      .map((ref, index) => ({ ref, index }))
      .sort(
        (a, b) =>
          b.ref.decidedOn.localeCompare(a.ref.decidedOn) || a.index - b.index
      )
      .map(({ ref }) => ref),
  }));
}
