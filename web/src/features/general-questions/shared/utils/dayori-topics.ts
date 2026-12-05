import type {
  QuestionDayoriEntry,
  QuestionDayoriSummary,
} from "@mirai-gikai/shared/council/types";

/** 題1つ分の、議会だよりの問と答（紙面の順のまま） */
export interface DayoriTopicGroup {
  item: string;
  entries: QuestionDayoriEntry[];
}

/**
 * 議会だよりの問と答を、題（items）ごとに分ける。題の中は紙面の順のまま。
 * - 題が1つだけなら、全部その題にする
 * - 題が2つ以上で振り分け（entryTopics）が無い、または数が合わないときは null（分けずに1つで出す）
 * @param entryTopics 問と答の1つずつが何番目の題か（1始まり。entries と同じ数）
 */
export function groupDayoriEntriesByItem(
  items: readonly string[],
  summary: QuestionDayoriSummary,
  entryTopics: readonly number[] | undefined
): DayoriTopicGroup[] | null {
  if (items.length === 0) return null;
  if (items.length === 1) {
    return [{ item: items[0], entries: [...summary.entries] }];
  }
  if (!entryTopics || entryTopics.length !== summary.entries.length) {
    return null;
  }
  if (
    entryTopics.some((n) => !Number.isInteger(n) || n < 1 || n > items.length)
  ) {
    return null;
  }
  const groups: DayoriTopicGroup[] = items.map((item) => ({
    item,
    entries: [],
  }));
  summary.entries.forEach((entry, index) => {
    groups[entryTopics[index] - 1].entries.push(entry);
  });
  return groups;
}
