import { describe, expect, it } from "vitest";
import type { BillWithContentLite } from "../types";
import { BILL_CARD_SUMMARY_LENGTH, toBillCardItem } from "./bill-card-item";

function createBill(
  overrides: Partial<BillWithContentLite> = {}
): BillWithContentLite {
  return {
    id: "bill-1",
    name: "議案第1号 テスト条例",
    status: "enacted",
    status_note: "原案可決",
    submitted_date: "2026-09-18",
    thumbnail_url: null,
    is_featured: false,
    is_review_completed: false,
    member_votes: null,
    sponsors: { proposers: ["議員A"] },
    bill_content: {
      id: "content-1",
      bill_id: "bill-1",
      title: "やさしい見出し",
      summary: "概要",
      difficulty_level: "normal",
      created_at: "2026-09-18T00:00:00Z",
      updated_at: "2026-09-18T00:00:00Z",
    },
    tags: [{ id: "tag-1", label: "条例" }],
    hasPublicInterview: false,
    ...overrides,
  } as BillWithContentLite;
}

describe("toBillCardItem", () => {
  it("カードの表示に使う項目だけを取り出す", () => {
    expect(toBillCardItem(createBill())).toEqual({
      id: "bill-1",
      name: "議案第1号 テスト条例",
      status: "enacted",
      status_note: "原案可決",
      submitted_date: "2026-09-18",
      thumbnail_url: null,
      is_featured: false,
      is_review_completed: false,
      bill_content: { title: "やさしい見出し", summary: "概要" },
      tags: [{ id: "tag-1", label: "条例" }],
      hasPublicInterview: false,
      voteCounts: null,
    });
  });

  it("議員ごとの賛否は人数だけにする", () => {
    const item = toBillCardItem(
      createBill({
        member_votes: {
          imageUrl: "https://example.com/votes.png",
          sourceUrl: "https://example.com/votes",
          entries: [
            { name: "議員A", faction: "会派1", vote: "yes" },
            { name: "議員B", faction: "会派1", vote: "yes" },
            { name: "議員C", faction: "会派2", vote: "no" },
            { name: "議員D", faction: "会派2", vote: "absent" },
          ],
        },
      })
    );
    expect(item.voteCounts).toEqual({ yes: 2, no: 1 });
    expect(item).not.toHaveProperty("member_votes");
  });

  it("長い概要は、省略の判定ができるよう上限より1文字多く残して切る", () => {
    const bill = createBill();
    const withSummary = (summary: string) =>
      toBillCardItem({
        ...bill,
        bill_content: bill.bill_content && { ...bill.bill_content, summary },
      }).bill_content?.summary;

    const justFits = "あ".repeat(BILL_CARD_SUMMARY_LENGTH);
    expect(withSummary(justFits)).toBe(justFits);
    expect(withSummary("あ".repeat(500))).toHaveLength(
      BILL_CARD_SUMMARY_LENGTH + 1
    );
  });

  it("コンテンツが無い議案でも変換できる", () => {
    expect(
      toBillCardItem(createBill({ bill_content: undefined })).bill_content
    ).toBeUndefined();
  });
});
