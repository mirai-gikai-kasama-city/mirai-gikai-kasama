import type {
  CommitteeSelection,
  CouncilTerm,
} from "@/features/members/shared/data/member-terms";
import { resolveReferralCommittee } from "./kasama-committee-view";

/** 前の期の委員会の名簿の1行（委員長・副委員長が先頭、あとは名簿の並び） */
export interface PastCommitteeRosterRow {
  /** 議員ページのキー */
  key: string;
  fullName: string;
  /** 名簿に書かれていなければ null */
  position: "委員長" | "副委員長" | null;
}

/** 選任・改選・補充・名簿の時点ごとの名簿 */
export interface PastCommitteeSnapshot {
  date: string;
  /** 例: 「平成30年12月27日の選任」 */
  label: string;
  kind: CommitteeSelection["kind"];
  /** 名簿の委員会名が今の名前と違うとき、その名前 */
  formerName: string | null;
  rows: PastCommitteeRosterRow[];
  note: string | null;
}

/** 期ごとのまとまり */
export interface PastCommitteeTerm {
  termId: string;
  /** 例: 「平成30年12月〜令和4年12月」 */
  termLabel: string;
  /** 時点の新しい順 */
  snapshots: PastCommitteeSnapshot[];
  /** その期の名簿に出てくる当時の名前（重複を除いたもの） */
  formerNames: string[];
  /** その期の名簿の出典（重複を除いたもの） */
  sources: string[];
}

/**
 * 前の期の委員会の名簿から、今の委員会（slug）の名簿を期ごと・時点ごとに引く。
 * - 名簿の委員会名が今の名前と同じか、確かめられた昔の名前（COMMITTEE_NAME_HISTORY）のものだけ
 *   （resolveReferralCommittee と同じ結びつけ方。結びつかない名前は入れない）
 * - 期は新しい順、期の中の時点も新しい順（同じ日なら元の並び）
 * - 名簿が1つも無い期は入れない
 */
export function listPastCommitteeRosters(
  terms: readonly CouncilTerm[],
  slug: string
): PastCommitteeTerm[] {
  const result: PastCommitteeTerm[] = [];
  // 新しい期を先に（Array.prototype.sort は安定なので、同じ日なら元の並び）
  const newestFirst = [...terms].sort((a, b) =>
    b.startsOn.localeCompare(a.startsOn)
  );
  for (const term of newestFirst) {
    const nameOf = new Map(term.members.map((m) => [m.key, m.fullName]));
    const snapshots: PastCommitteeSnapshot[] = [];
    const sources: string[] = [];
    for (const selection of term.committeeSelections) {
      for (const roster of selection.committees) {
        const resolved = resolveReferralCommittee(roster.name);
        if (!resolved || resolved.slug !== slug) continue;
        const rows: PastCommitteeRosterRow[] = [
          ...(roster.chair
            ? [{ key: roster.chair, position: "委員長" as const }]
            : []),
          ...(roster.viceChair
            ? [{ key: roster.viceChair, position: "副委員長" as const }]
            : []),
          ...roster.members.map((key) => ({ key, position: null })),
        ].map((row) => ({ ...row, fullName: nameOf.get(row.key) ?? row.key }));
        snapshots.push({
          date: selection.date,
          label: selection.label,
          kind: selection.kind,
          formerName: resolved.formerName,
          rows,
          note:
            selection.noteOnlyFor &&
            !selection.noteOnlyFor.includes(roster.name)
              ? null
              : (selection.note ?? null),
        });
        for (const source of selection.sources) {
          if (!sources.includes(source)) sources.push(source);
        }
      }
    }
    if (snapshots.length === 0) continue;
    const ordered = [...snapshots].sort((a, b) => b.date.localeCompare(a.date));
    result.push({
      termId: term.id,
      termLabel: term.label,
      snapshots: ordered,
      formerNames: [
        ...new Set(
          ordered.flatMap((s) => (s.formerName ? [s.formerName] : []))
        ),
      ],
      sources,
    });
  }
  return result;
}
