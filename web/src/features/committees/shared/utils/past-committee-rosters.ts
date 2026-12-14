import {
  type CommitteeRoster,
  KASAMA_COMMITTEE_ROSTERS,
  type RosterSnapshot,
  type RosterSource,
} from "@mirai-gikai/shared/council/kasama-committee-rosters";
import {
  MUNICIPALITY,
  NEWSLETTER_NAME,
  OFFICIAL_SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import { getCouncilTermById } from "@/features/general-questions/shared/utils/council-terms";
import {
  ALL_MEMBER_KEYS,
  TERM_ROSTERS,
} from "@/features/members/shared/utils/term-rosters";
import { formatJapaneseEraDate } from "@/lib/utils/japanese-era";
import {
  formatSessionKey,
  resolveReferralCommittee,
} from "./kasama-committee-view";

/**
 * 歴代の委員会の名簿（packages/shared の KASAMA_COMMITTEE_ROSTERS）を、委員会のページに出す形にする。
 * - 委員会ごとのページの「これまでの委員」: listPastCommitteeRosters
 * - 委員会一覧の特別委員会: listSpecialCommittees
 * - 委員会一覧の、平成26年11月までの常任委員会: listFormerStandingCommittees
 * - 予算決算委員会のページの、予算特別委員会・決算特別委員会: listBudgetSpecialCommittees
 */

/** 予算決算委員会の前に、当初予算と決算をその都度審査していた特別委員会 */
const BUDGET_SPECIAL_COMMITTEES: ReadonlySet<string> = new Set([
  "予算特別委員会",
  "決算特別委員会",
]);

/** 名簿の1行（委員長・副委員長が先頭、あとは名簿の並び） */
export interface RosterRow {
  /** 名簿の名前（データの字体のまま） */
  name: string;
  /** 出す名前（議員ページがあればその姓名、無ければ名簿の名前） */
  displayName: string;
  /** 議員ページのキー。議員ページが無ければ null（リンクにしない） */
  memberKey: string | null;
  position: "委員長" | "副委員長" | null;
}

/** 名簿の出典（小さい字で出す） */
export interface RosterSourceView {
  label: string;
  url: string | null;
  /** 会議録の説明、市のサイトの補足など */
  note: string | null;
}

/** 1つの時点の、1つの委員会の名簿 */
export interface CommitteeRosterView {
  /** 名簿の委員会名（当時の名前） */
  committee: string;
  selectedOn: string;
  /** 例: 「令和6年12月13日の改選」 */
  heading: string;
  /** どういうときの選任か（日付は和暦にしたもの） */
  occasion: string;
  /** 例: 「令和6年第4回定例会」 */
  sessionLabel: string;
  /** 名簿の委員会名が今の名前と違うとき、その名前 */
  formerName: string | null;
  rows: RosterRow[];
  /** その委員会の名簿に付いた補足 */
  note: string | null;
  source: RosterSourceView;
}

/** 任期ごとのまとまり */
export interface CommitteeRosterTerm {
  termId: string;
  /** 例: 「平成30年12月〜令和4年12月」「今の任期（令和4年12月〜）」 */
  termLabel: string;
  /** 選任の日の新しい順 */
  snapshots: CommitteeRosterView[];
  /** その任期の名簿に出てくる当時の名前（重複を除いたもの） */
  formerNames: string[];
}

/** 任期の区切り（始まりの日だけで分ける） */
export interface RosterTermPeriod {
  id: string;
  label: string;
  startsOn: string;
}

/** 任期の区切りと名前（議員ページなどと同じもの。新しい順） */
export const ROSTER_TERM_PERIODS: readonly RosterTermPeriod[] =
  TERM_ROSTERS.map((term) => ({
    id: term.id,
    label: term.isCurrent
      ? (getCouncilTermById(term.id)?.label ?? term.label)
      : term.label,
    startsOn: term.startsOn,
  }));

/** 議員ページのキー → 姓名（新しい任期の書き方を優先） */
const MEMBER_FULL_NAMES: ReadonlyMap<string, string> = (() => {
  const names = new Map<string, string>();
  for (const term of TERM_ROSTERS) {
    for (const member of term.members) {
      if (!names.has(member.key)) names.set(member.key, member.fullName);
    }
  }
  return names;
})();

function era(isoDate: string): string {
  return formatJapaneseEraDate(isoDate) ?? isoDate;
}

/** 文の中の「2026-01-31」を「令和8年1月31日」にする（前後の空白も詰める） */
export function withJapaneseEraDates(text: string): string {
  return text.replace(
    / ?(\d{4}-\d{2}-\d{2}) ?/g,
    (whole, iso: string) => formatJapaneseEraDate(iso) ?? whole
  );
}

/** 名前の行。議員ページがある名前だけリンクのキーを持つ */
function toRow(name: string, position: RosterRow["position"]): RosterRow {
  const linked = ALL_MEMBER_KEYS.has(name);
  return {
    name,
    displayName: (linked && MEMBER_FULL_NAMES.get(name)) || name,
    memberKey: linked ? name : null,
    position,
  };
}

/** 委員長・副委員長を先頭に、あとは名簿の並び */
export function toRosterRows(roster: CommitteeRoster): RosterRow[] {
  return [
    ...(roster.chair ? [toRow(roster.chair, "委員長")] : []),
    ...(roster.viceChair ? [toRow(roster.viceChair, "副委員長")] : []),
    ...roster.members.map((name) => toRow(name, null)),
  ];
}

/** 議会だよりは号とページ、会議録は説明、市のサイトは何日現在か */
export function toSourceView(source: RosterSource): RosterSourceView {
  switch (source.kind) {
    case "議会だより":
      return {
        label: `${NEWSLETTER_NAME}第${source.issue}号（${source.pages.join("・")}ページ）`,
        url: source.url,
        note: null,
      };
    case "会議録":
      return {
        label: "会議録",
        url: null,
        note: withJapaneseEraDates(source.note),
      };
    case "市のサイト":
      return {
        label: `${OFFICIAL_SITE_NAME}の議員名簿（${era(source.asOf)}現在）`,
        url: source.urls[0] ?? null,
        note: source.note ? withJapaneseEraDates(source.note) : null,
      };
  }
}

/**
 * 名簿の見出し（「令和6年12月13日の改選」など）。occasion の書き方から選ぶ。
 * 市のサイトの名簿は選任の日ではなく名簿の日付なので「〇〇現在の市の名簿」
 */
export function rosterHeading(snapshot: RosterSnapshot): string {
  if (snapshot.source.kind === "市のサイト") {
    return `${era(snapshot.source.asOf)}現在の市の名簿`;
  }
  const date = era(snapshot.selectedOn);
  const occasion = snapshot.occasion;
  if (/選び直し|選任のやり直し|議長・副議長の交代/.test(occasion)) {
    return `${date}の改選`;
  }
  if (/補充|を.+委員会に/.test(occasion)) return `${date}の補充`;
  if (/補欠選挙で当選した.+が委員会に入った/.test(occasion)) {
    return `${date}の補欠選挙の後`;
  }
  return `${date}の選任`;
}

function toView(
  snapshot: RosterSnapshot,
  roster: CommitteeRoster,
  formerName: string | null
): CommitteeRosterView {
  return {
    committee: roster.committee,
    selectedOn: snapshot.selectedOn,
    heading: rosterHeading(snapshot),
    occasion: withJapaneseEraDates(snapshot.occasion),
    sessionLabel: formatSessionKey(
      `${MUNICIPALITY.sessionKeyPrefix}-${snapshot.sessionKey}`
    ),
    formerName,
    rows: toRosterRows(roster),
    note: roster.note ? withJapaneseEraDates(roster.note) : null,
    source: toSourceView(snapshot.source),
  };
}

/** 日付が入る任期（始まりの日がその日以前で、いちばん新しいもの） */
function termOf(
  periods: readonly RosterTermPeriod[],
  date: string
): RosterTermPeriod | null {
  return (
    [...periods]
      .sort((a, b) => b.startsOn.localeCompare(a.startsOn))
      .find((period) => period.startsOn <= date) ?? null
  );
}

/** 選任の日の新しい順（同じ日なら元の並び） */
function newestFirst<T extends { selectedOn: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.selectedOn.localeCompare(a.selectedOn));
}

/**
 * 今の委員会（slug）の、これまでの名簿を任期ごと・時点ごとに引く。
 * - 名簿の委員会名が今の名前と同じか、確かめられた昔の名前（COMMITTEE_NAME_HISTORY）のものだけ
 *   （resolveReferralCommittee と同じ結びつけ方。結びつかない名前は入れない）
 * - 特別委員会（予算・決算など）は入れない（予算決算委員会のページと委員会一覧に別に出す）
 * - いちばん新しい名簿は「今の委員」と重なるので入れない
 * - 任期は新しい順、任期の中は選任の日の新しい順。名簿が1つも無い任期は入れない
 */
export function listPastCommitteeRosters(
  slug: string,
  snapshots: readonly RosterSnapshot[] = KASAMA_COMMITTEE_ROSTERS,
  periods: readonly RosterTermPeriod[] = ROSTER_TERM_PERIODS
): CommitteeRosterTerm[] {
  const latest = snapshots.reduce(
    (max, s) => (s.selectedOn > max ? s.selectedOn : max),
    ""
  );
  const byTerm = new Map<RosterTermPeriod, CommitteeRosterView[]>();
  for (const snapshot of snapshots) {
    if (snapshot.selectedOn === latest) continue;
    const period = termOf(periods, snapshot.selectedOn);
    if (!period) continue;
    for (const roster of snapshot.committees) {
      if (roster.kind === "特別委員会") continue;
      const resolved = resolveReferralCommittee(roster.committee);
      if (!resolved || resolved.slug !== slug) continue;
      const list = byTerm.get(period) ?? [];
      list.push(toView(snapshot, roster, resolved.formerName));
      byTerm.set(period, list);
    }
  }
  return [...byTerm.entries()]
    .sort(([a], [b]) => b.startsOn.localeCompare(a.startsOn))
    .map(([period, views]) => {
      const ordered = newestFirst(views);
      return {
        termId: period.id,
        termLabel: period.label,
        snapshots: ordered,
        formerNames: [
          ...new Set(
            ordered.flatMap((v) => (v.formerName ? [v.formerName] : []))
          ),
        ],
      };
    });
}

function listSpecial(
  snapshots: readonly RosterSnapshot[],
  budget: boolean
): CommitteeRosterView[] {
  const views: CommitteeRosterView[] = [];
  for (const snapshot of snapshots) {
    for (const roster of snapshot.committees) {
      if (roster.kind !== "特別委員会") continue;
      if (BUDGET_SPECIAL_COMMITTEES.has(roster.committee) !== budget) continue;
      views.push(toView(snapshot, roster, null));
    }
  }
  return newestFirst(views);
}

/** 特別委員会（予算特別委員会・決算特別委員会を除く）。置かれた日の新しい順 */
export function listSpecialCommittees(
  snapshots: readonly RosterSnapshot[] = KASAMA_COMMITTEE_ROSTERS
): CommitteeRosterView[] {
  return listSpecial(snapshots, false);
}

/**
 * 平成26年11月までの常任委員会（4つ）。平成26年第3回定例会の委員会条例の改正で、
 * 平成26年12月の改選から3つ（総務産業・教育福祉・建設土木）になった。
 * 4つから3つにまとまったので今の委員会とは1対1で対応せず、今の委員会のページにはつながない（2026-12-14 運営者の判断）。
 * 並びは平成18年4月の名簿と委員会条例の改正の議案の並び
 */
export const FORMER_STANDING_COMMITTEES: readonly string[] = [
  "総務委員会",
  "文教厚生委員会",
  "産業経済委員会",
  "土木建設委員会",
];

/** 常任委員会が3つになった改選（平成26年12月の一般選挙の後、最初の議会）より前の名簿だけを使う */
const FORMER_STANDING_UNTIL = "2014-12-01";

/** 平成26年11月までの常任委員会の任期ごとのまとまり */
export interface FormerStandingCommitteeTerm {
  termId: string;
  termLabel: string;
  /** 選任の日の新しい順 */
  snapshots: CommitteeRosterView[];
}

/** 平成26年11月までの常任委員会の1つと、その名簿（選任の日の新しい順） */
export interface FormerStandingCommitteeView {
  committee: string;
  snapshots: CommitteeRosterView[];
  /** 名簿を任期（委員会のページの「これまでの委員」と同じ区切り）で分けたもの。新しい順 */
  terms: FormerStandingCommitteeTerm[];
}

/** 新しい順の名簿を、任期ごとに分ける（任期も新しい順のまま。区切りに入らない名簿は入れない） */
function groupSnapshotsByTerm(
  ordered: readonly CommitteeRosterView[],
  periods: readonly RosterTermPeriod[]
): FormerStandingCommitteeTerm[] {
  const terms: FormerStandingCommitteeTerm[] = [];
  for (const view of ordered) {
    const period = termOf(periods, view.selectedOn);
    if (!period) continue;
    const last = terms.at(-1);
    if (last?.termId === period.id) {
      last.snapshots.push(view);
    } else {
      terms.push({
        termId: period.id,
        termLabel: period.label,
        snapshots: [view],
      });
    }
  }
  return terms;
}

/**
 * 平成26年11月までの常任委員会4つの名簿。委員会は FORMER_STANDING_COMMITTEES の並び、
 * 名簿は選任の日の新しい順。名簿が1つも無い委員会は入れない。
 * 一覧では委員会の中を任期ごとにもう1段たたむので、任期ごとにも分けて返す（2026-12-14 運営者の判断）
 */
export function listFormerStandingCommittees(
  snapshots: readonly RosterSnapshot[] = KASAMA_COMMITTEE_ROSTERS,
  periods: readonly RosterTermPeriod[] = ROSTER_TERM_PERIODS
): FormerStandingCommitteeView[] {
  return FORMER_STANDING_COMMITTEES.map((committee) => {
    const views: CommitteeRosterView[] = [];
    for (const snapshot of snapshots) {
      if (snapshot.selectedOn >= FORMER_STANDING_UNTIL) continue;
      for (const roster of snapshot.committees) {
        if (roster.kind !== "常任委員会" || roster.committee !== committee) {
          continue;
        }
        views.push(toView(snapshot, roster, null));
      }
    }
    const ordered = newestFirst(views);
    return {
      committee,
      snapshots: ordered,
      terms: groupSnapshotsByTerm(ordered, periods),
    };
  }).filter((view) => view.snapshots.length > 0);
}

/** 予算特別委員会・決算特別委員会の1回分 */
export interface BudgetSpecialCommitteeView extends CommitteeRosterView {
  /** 何の審査か（「令和7年度の当初予算」など。occasion から） */
  subject: string;
}

/** 予算特別委員会・決算特別委員会。置かれた日の新しい順 */
export function listBudgetSpecialCommittees(
  snapshots: readonly RosterSnapshot[] = KASAMA_COMMITTEE_ROSTERS
): BudgetSpecialCommitteeView[] {
  return listSpecial(snapshots, true).map((view) => ({
    ...view,
    subject: view.occasion.match(/^(.+?)の審査のため/)?.[1] ?? view.committee,
  }));
}
