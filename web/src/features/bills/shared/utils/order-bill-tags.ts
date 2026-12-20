/**
 * 主のタグ（予算・条例など）に加えて付ける「追加のタグ」。
 * 判定は packages/seed/kasama/csv-rows.ts の extraTagsOf()・proposerTagOf() と揃える
 */
const EXTRA_TAG_LABELS: ReadonlySet<string> = new Set([
  "専決処分",
  "市長提出",
  "議員提出",
  "委員会提出",
]);

/**
 * 議案のタグを、主のタグが先頭に来るように並べる（追加のタグを後ろへ回す）。
 * 議案カードのカバー（色・アイコン）は先頭のタグで決まるが、DB から取り出した
 * タグの並びは決まっていないため、取得後にこの関数で並べ直す
 */
export function orderBillTags<T extends { label: string }>(tags: T[]): T[] {
  return [...tags].sort(
    (a, b) =>
      Number(EXTRA_TAG_LABELS.has(a.label)) -
      Number(EXTRA_TAG_LABELS.has(b.label))
  );
}
