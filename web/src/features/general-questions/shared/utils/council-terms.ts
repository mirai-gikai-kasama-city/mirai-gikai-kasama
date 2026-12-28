import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { escapeRegExp, MUNICIPALITY } from "@mirai-gikai/shared/municipality";

/**
 * 笠間市議会議員の任期。一般選挙で12月24日から4年。
 * 定例会は12月23日より前に終わるので、会期の年だけで任期が決まる
 * （例: 令和4年第4回定例会は令和4年11月で、令和4年12月23日までの任期に入る）
 */
export interface CouncilTerm {
  /** 任期の id（member-terms.ts の期の id と同じ。例: "2018-12"、在任特例は "2006-03"） */
  id: string;
  /** 任期が終わる年（西暦）。この年の12月23日まで */
  endYear: number;
  /** 見出しに使う名前 */
  label: string;
  /** 一覧のカードなど、狭いところに使う短い名前 */
  shortLabel: string;
  /** 任期が始まった年（4年より短い任期だけ書く。省略時は endYear の3年前） */
  firstYear?: number;
}

/**
 * 令和8年12月24日から始まった新しい任期（今の任期）の id（12/24 運営者）。
 * 議員の名簿は member-profiles.ts（令和8年12月25日現在の名簿）にある。会期がまだ無いので、任期ごとのまとめは
 * 「会期はまだありません」、検索の「任期・会期で探す」は見出しだけを出す
 */
export const NEW_TERM_ID = "2026-12";

/** 新しい任期の始まりと終わり（ISO 形式） */
export const NEW_TERM_PERIOD = {
  startsOn: "2026-12-24",
  endsOn: "2030-12-23",
} as const;

/** 新しい順 */
export const COUNCIL_TERMS: readonly CouncilTerm[] = [
  // 名前は仮（label は 12/24、shortLabel は 12/28）。shortLabel は議員一覧の任期の切り替えのボタンにだけ使う
  {
    id: NEW_TERM_ID,
    endYear: 2030,
    label: "今の任期（令和8年12月〜）",
    shortLabel: "今の任期",
  },
  {
    id: "2022-12",
    endYear: 2026,
    label: "令和4年12月〜令和8年12月の任期",
    shortLabel: "令和4〜8年",
  },
  {
    id: "2018-12",
    endYear: 2022,
    label: "平成30年12月〜令和4年12月の任期",
    shortLabel: "平成30〜令和4年",
  },
  {
    id: "2014-12",
    endYear: 2018,
    label: "平成26年12月〜平成30年12月の任期",
    shortLabel: "平成26〜30年",
  },
  {
    id: "2010-12",
    endYear: 2014,
    label: "平成22年12月〜平成26年12月の任期",
    shortLabel: "平成22〜26年",
  },
  {
    id: "2006-12",
    endYear: 2010,
    label: "平成18年12月〜平成22年12月の任期",
    shortLabel: "平成18〜22年",
  },
  // 平成18年3月19日の合併から、旧1市2町の議員がそのまま在任（在任特例）。11月17日に自主解散し、12月24日に一般選挙
  {
    id: "2006-03",
    endYear: 2006,
    label: "合併〜平成18年11月（在任特例）",
    shortLabel: "平成18年（合併直後）",
    firstYear: 2006,
  },
];

/** 任期の id から任期を引く。無ければ null */
export function getCouncilTermById(id: string): CouncilTerm | null {
  return COUNCIL_TERMS.find((term) => term.id === id) ?? null;
}

/** 会期キーの頭（kasama- など）は有っても無くてもよい */
const SESSION_KEY_YEAR_PATTERN = new RegExp(
  `^(?:${escapeRegExp(MUNICIPALITY.sessionKeyPrefix)}-)?([hr])(\\d+)-`
);

/**
 * 会期のキー（"kasama-r8-3-teirei"、"h26-3" など）の元号の年を西暦にする。
 * 読めなければ null
 */
export function sessionKeyYear(sessionKey: string): number | null {
  const m = sessionKey.match(SESSION_KEY_YEAR_PATTERN);
  if (!m) return null;
  const year = Number(m[2]);
  return m[1] === "r" ? 2018 + year : 1988 + year;
}

/** その年の1月1日〜12月23日が入る任期。表に無ければ null */
function termForYear(year: number): CouncilTerm | null {
  return (
    COUNCIL_TERMS.find(
      (term) =>
        term.endYear >= year && year >= (term.firstYear ?? term.endYear - 3)
    ) ?? null
  );
}

/** 会期のキーが入る任期。表に無い年なら null */
export function termForSessionKey(sessionKey: string): CouncilTerm | null {
  const year = sessionKeyYear(sessionKey);
  return year === null ? null : termForYear(year);
}

/**
 * 日付（YYYY-MM-DD）が入る任期。12月24日以降は次の任期になる。表に無ければ null
 */
export function termForDate(date: string): CouncilTerm | null {
  const year = Number(date.slice(0, 4));
  if (!Number.isFinite(year)) return null;
  return termForYear(date.slice(5) >= "12-24" ? year + 1 : year);
}

export interface TermGroup<T> {
  term: CouncilTerm;
  records: T[];
}

/**
 * 記録を任期ごとに分ける（新しい任期が先頭）。記録の無い任期は返さない。
 * 任期の分からない記録は入らない。任期の中の並び順は入力のまま
 */
export function groupByTerm<T>(
  records: readonly T[],
  termOf: (record: T) => CouncilTerm | null
): TermGroup<T>[] {
  const byTerm = new Map<CouncilTerm, T[]>();
  for (const record of records) {
    const term = termOf(record);
    if (!term) continue;
    const list = byTerm.get(term);
    if (list) {
      list.push(record);
    } else {
      byTerm.set(term, [record]);
    }
  }
  return COUNCIL_TERMS.flatMap((term) => {
    const list = byTerm.get(term);
    return list ? [{ term, records: list }] : [];
  });
}

/** 検索の「任期・会期で探す」で、会期がまだ無い任期を開いたときの文（仮） */
export const NO_SESSIONS_IN_TERM = "まだ会期がありません";

/**
 * 任期ごとに分けた記録に、記録がまだ無い新しい任期を先頭に足す
 * （検索の「任期・会期で探す」で、会期の無い新しい任期の見出しも出すため）。
 * 新しい任期に記録があれば、そのまま返す
 */
export function withNewTermGroup<T>(groups: TermGroup<T>[]): TermGroup<T>[] {
  if (groups.some((group) => group.term.id === NEW_TERM_ID)) return groups;
  const term = getCouncilTermById(NEW_TERM_ID);
  return term ? [{ term, records: [] }, ...groups] : groups;
}

/** 一般質問の記録を任期ごとに分ける（会期のキーで決める） */
export function groupQuestionsByTerm(
  records: readonly GeneralQuestionRecord[]
): TermGroup<GeneralQuestionRecord>[] {
  return groupByTerm(records, (record) => termForSessionKey(record.sessionKey));
}
