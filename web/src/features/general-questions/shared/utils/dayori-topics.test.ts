import type { QuestionDayoriSummary } from "@mirai-gikai/shared/council/types";
import { describe, expect, it } from "vitest";
import { GENERAL_QUESTIONS } from "../data/general-questions-data";
import { DAYORI_QUESTION_SUMMARIES } from "../data/general-questions-dayori";
import { withDayoriItems } from "../data/general-questions-dayori-items";
import { DAYORI_ENTRY_TOPICS } from "../data/general-questions-dayori-topics";
import { withItemFixes } from "../data/general-questions-item-fixes";
import { MINUTES_GENERAL_QUESTIONS } from "../data/general-questions-minutes";
import { PENDING_GENERAL_QUESTIONS } from "../data/general-questions-pending";
import { groupDayoriEntriesByItem } from "./dayori-topics";

const summary: QuestionDayoriSummary = {
  issue: 44,
  page: 16,
  url: "https://example.com",
  entries: [
    { kind: "問", text: "問1" },
    { kind: "答", text: "答1" },
    { kind: "問", text: "問2" },
    { kind: "答", text: "答2" },
    { kind: "問", text: "問3" },
    { kind: "答", text: "答3" },
  ],
};

describe("groupDayoriEntriesByItem", () => {
  it("題ごとに分け、題の中は紙面の順のまま。問答の無い題は空", () => {
    const groups = groupDayoriEntriesByItem(
      ["題A", "題B", "題C"],
      summary,
      [1, 1, 2, 2, 1, 1]
    );
    expect(groups?.map((g) => g.item)).toEqual(["題A", "題B", "題C"]);
    expect(groups?.[0].entries.map((e) => e.text)).toEqual([
      "問1",
      "答1",
      "問3",
      "答3",
    ]);
    expect(groups?.[1].entries.map((e) => e.text)).toEqual(["問2", "答2"]);
    expect(groups?.[2].entries).toEqual([]);
  });

  it("題が1つなら全部その題", () => {
    const groups = groupDayoriEntriesByItem(["題A"], summary, undefined);
    expect(groups).toHaveLength(1);
    expect(groups?.[0].entries).toHaveLength(6);
  });

  it("題が2つ以上で振り分けが無い・数が合わない・範囲外なら null", () => {
    expect(
      groupDayoriEntriesByItem(["題A", "題B"], summary, undefined)
    ).toBeNull();
    expect(
      groupDayoriEntriesByItem(["題A", "題B"], summary, [1, 1, 2])
    ).toBeNull();
    expect(
      groupDayoriEntriesByItem(["題A", "題B"], summary, [1, 1, 2, 2, 3, 3])
    ).toBeNull();
  });
});

describe("DAYORI_ENTRY_TOPICS", () => {
  const records = new Map(
    [
      ...GENERAL_QUESTIONS,
      ...PENDING_GENERAL_QUESTIONS,
      ...MINUTES_GENERAL_QUESTIONS,
    ].map((r) => [r.id, withDayoriItems(withItemFixes(r))])
  );

  it.each(
    Object.entries(DAYORI_ENTRY_TOPICS)
  )("%s: 議会だよりの問答と同じ数で、番号は題の範囲", (id, topics) => {
    const record = records.get(id);
    const dayori = DAYORI_QUESTION_SUMMARIES[id];
    expect(record).toBeDefined();
    expect(dayori).toBeDefined();
    if (!record || !dayori) return;
    expect(record.items.length).toBeGreaterThan(1);
    expect(
      groupDayoriEntriesByItem(record.items, dayori, topics)
    ).not.toBeNull();
  });
});
