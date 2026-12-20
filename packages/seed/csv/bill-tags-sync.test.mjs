import { describe, expect, it } from "vitest";
import { planBillsTags, planTags, planThumbnails } from "./bill-tags-sync.mjs";

const MAYOR = "t-mayor";
const PETITION = "t-petition";
const OPINION = "t-opinion";
const BUDGET = "t-budget";

/** CSV の今の状態: 議案 a は予算＋市長提出、議案 p は請願・陳情（前は意見書・決議） */
const base = {
  csvBillIds: ["a", "p"],
  csvBillsTags: [
    { bill_id: "a", tag_id: BUDGET, created_at: "2020-01-01" },
    { bill_id: "a", tag_id: MAYOR, created_at: "2020-01-01" },
    { bill_id: "p", tag_id: PETITION, created_at: "2021-01-01" },
  ],
  proposerTagIds: [MAYOR],
  retags: [{ billId: "p", oldTagId: OPINION, newTagId: PETITION }],
  dbBillIds: ["a", "p"],
};

describe("planBillsTags", () => {
  it("DB が前の状態なら、提出者のタグを足し、主のタグを付け替える", () => {
    const plan = planBillsTags({
      ...base,
      dbBillsTags: [
        { bill_id: "a", tag_id: BUDGET },
        { bill_id: "p", tag_id: OPINION },
      ],
    });
    expect(plan.conflicts).toEqual([]);
    expect(plan.missingBills).toEqual([]);
    expect(plan.inserts).toEqual([
      { bill_id: "a", tag_id: MAYOR, created_at: "2020-01-01" },
      { bill_id: "p", tag_id: PETITION, created_at: "2021-01-01" },
    ]);
    expect(plan.deletes).toEqual([{ bill_id: "p", tag_id: OPINION }]);
  });

  it("流し終わった DB では、足す・消すが0件（2回目）", () => {
    const plan = planBillsTags({
      ...base,
      dbBillsTags: base.csvBillsTags.map(({ bill_id, tag_id }) => ({ bill_id, tag_id })),
    });
    expect(plan).toEqual({ inserts: [], deletes: [], conflicts: [], missingBills: [] });
  });

  it("途中で止まった（新しい主のタグを足し、古いのを消す前）ときも続きから流せる", () => {
    const plan = planBillsTags({
      ...base,
      dbBillsTags: [
        { bill_id: "a", tag_id: BUDGET },
        { bill_id: "a", tag_id: MAYOR },
        { bill_id: "p", tag_id: OPINION },
        { bill_id: "p", tag_id: PETITION },
      ],
    });
    expect(plan.conflicts).toEqual([]);
    expect(plan.inserts).toEqual([]);
    expect(plan.deletes).toEqual([{ bill_id: "p", tag_id: OPINION }]);
  });

  it("admin でタグを手で直した議案があれば、食い違いに出す", () => {
    const plan = planBillsTags({
      ...base,
      dbBillsTags: [
        { bill_id: "a", tag_id: OPINION }, // 予算を外して別のタグにした
        { bill_id: "p", tag_id: OPINION },
      ],
    });
    expect(plan.conflicts.map((c) => c.billId)).toEqual(["a"]);
  });

  it("CSV に無い提出者のタグが DB にあれば食い違い", () => {
    const plan = planBillsTags({
      ...base,
      dbBillsTags: [
        { bill_id: "a", tag_id: BUDGET },
        { bill_id: "p", tag_id: OPINION },
        { bill_id: "p", tag_id: MAYOR },
      ],
    });
    expect(plan.conflicts.map((c) => c.billId)).toEqual(["p"]);
  });

  it("消す行がタグのページに固定（pinned）されていれば食い違い", () => {
    const plan = planBillsTags({
      ...base,
      dbBillsTags: [
        { bill_id: "a", tag_id: BUDGET },
        { bill_id: "p", tag_id: OPINION, pinned_priority: 1 },
      ],
    });
    expect(plan.conflicts).toHaveLength(1);
    expect(plan.conflicts[0].pinned).toBe(OPINION);
    expect(plan.deletes).toEqual([]);
  });

  it("DB に無い議案（会期をまだ入れていない）は missingBills に出す", () => {
    const plan = planBillsTags({
      ...base,
      dbBillIds: ["a"],
      dbBillsTags: [{ bill_id: "a", tag_id: BUDGET }],
    });
    expect(plan.missingBills).toEqual(["p"]);
  });
});

describe("planTags", () => {
  const mayor = { id: MAYOR, label: "市長提出" };
  const petition = { id: PETITION, label: "請願・陳情" };

  it("無いタグだけ足す", () => {
    expect(planTags([mayor], [petition], [petition])).toEqual({
      inserts: [mayor],
      conflicts: [],
    });
    expect(planTags([mayor], [petition], [petition, mayor]).inserts).toEqual([]);
  });

  it("同じ名前のタグが別の id で DB にあれば食い違い", () => {
    const plan = planTags([mayor], [petition], [petition, { id: "x", label: "市長提出" }]);
    expect(plan.inserts).toEqual([]);
    expect(plan.conflicts).toHaveLength(1);
  });

  it("付け替え先のタグが DB に無ければ食い違い", () => {
    expect(planTags([mayor], [petition], []).conflicts).toHaveLength(1);
  });
});

describe("planThumbnails", () => {
  const target = { billId: "p", oldThumbnail: "/old.webp", newThumbnail: "/new.webp" };

  it("今の値が古い値のときだけ直す", () => {
    expect(planThumbnails([target], new Map([["p", "/old.webp"]])).updates).toEqual([target]);
  });

  it("直し済みなら何もしない", () => {
    const plan = planThumbnails([target], new Map([["p", "/new.webp"]]));
    expect(plan.updates).toEqual([]);
    expect(plan.alreadyDone).toEqual(["p"]);
  });

  it("admin で手で変えた値は触らない", () => {
    const plan = planThumbnails([target], new Map([["p", "/custom.webp"]]));
    expect(plan.updates).toEqual([]);
    expect(plan.keptManual).toEqual([{ billId: "p", current: "/custom.webp" }]);
  });
});
