import { describe, expect, it } from "vitest";
import {
  type BillBreakdownInput,
  billStatCards,
  classifyBillKind,
  classifyPetitionResult,
  formatOtherResultsNote,
  formatRestNote,
  mergeBillBreakdowns,
  petitionStatCards,
  summarizeBillBreakdown,
} from "./bill-breakdown";

function row(overrides: Partial<BillBreakdownInput>): BillBreakdownInput {
  return {
    name: "議案第1号　笠間市税条例の一部改正について",
    tags: ["市長提出"],
    status: "enacted",
    status_note: "原案可決",
    hasMemberVotes: false,
    ...overrides,
  };
}

describe("classifyBillKind", () => {
  it("提出者のタグが付いた行は議案", () => {
    expect(classifyBillKind({ name: "議案第1号　…", tags: ["市長提出"] })).toBe(
      "bill"
    );
    expect(
      classifyBillKind({
        name: "諮問第1号　審査請求に関する諮問について",
        tags: ["市長提出", "人事"],
      })
    ).toBe("bill");
    expect(classifyBillKind({ name: "議発第1号　…", tags: ["議員提出"] })).toBe(
      "bill"
    );
    expect(
      classifyBillKind({ name: "委発第1号　…", tags: ["委員会提出"] })
    ).toBe("bill");
  });

  it("「請願第」「陳情第」で始まる行は請願・陳情", () => {
    expect(
      classifyBillKind({
        name: "請願第5-1号　〜を求める請願",
        tags: ["請願・陳情"],
      })
    ).toBe("petition");
    expect(classifyBillKind({ name: "陳情第6号　〜", tags: [] })).toBe(
      "petition"
    );
  });

  it("「選挙第」で始まる行は選挙、残りは番号の無い議事", () => {
    expect(
      classifyBillKind({ name: "選挙第1号　議長の選挙について", tags: [] })
    ).toBe("election");
    expect(
      classifyBillKind({
        name: "選挙-1　茨城県後期高齢者医療広域連合議会議員の選挙について",
        tags: [],
      })
    ).toBe("unnumbered");
    expect(
      classifyBillKind({ name: "付託-1　請願・陳情について", tags: [] })
    ).toBe("unnumbered");
    expect(
      classifyBillKind({ name: "会期-1　会期の決定について", tags: [] })
    ).toBe("unnumbered");
  });

  it("提出者のタグが付いた請願・陳情は止める", () => {
    expect(() =>
      classifyBillKind({ name: "請願第1号　〜", tags: ["議員提出"] })
    ).toThrow(/請願・陳情/);
  });
});

describe("classifyPetitionResult", () => {
  it("趣旨採択・不採択を採択と分ける", () => {
    expect(
      classifyPetitionResult({ status: "enacted", status_note: "採択" })
    ).toBe("adopted");
    expect(
      classifyPetitionResult({ status: "enacted", status_note: "趣旨採択" })
    ).toBe("inPrinciple");
    expect(
      classifyPetitionResult({ status: "rejected", status_note: "不採択" })
    ).toBe("rejected");
  });

  it("取り下げ・結論なし・会期中はどれにも入らない", () => {
    expect(
      classifyPetitionResult({ status: "rejected", status_note: "取り下げ" })
    ).toBe("other");
    expect(
      classifyPetitionResult({ status: "rejected", status_note: "結論なし" })
    ).toBe("other");
    expect(
      classifyPetitionResult({
        status: "introduced",
        status_note: "委員会で採択と決定",
      })
    ).toBe("other");
  });
});

describe("summarizeBillBreakdown", () => {
  const rows: BillBreakdownInput[] = [
    row({ hasMemberVotes: true }),
    row({ status_note: "修正可決" }),
    row({ tags: ["議員提出"], status: "rejected", status_note: "否決" }),
    row({ tags: ["委員会提出"], status: "introduced", status_note: null }),
    row({
      name: "諮問第1号　審査請求に関する諮問について",
      status_note: "棄却すべきと答申",
    }),
    row({ name: "報告第3号　専決処分の報告について", status_note: "報告" }),
    row({
      name: "請願第1号　〜",
      tags: [],
      status_note: "採択",
      hasMemberVotes: true,
    }),
    row({ name: "請願第2号　〜", tags: [], status_note: "趣旨採択" }),
    row({
      name: "陳情第1号　〜",
      tags: [],
      status: "rejected",
      status_note: "不採択",
    }),
    row({
      name: "陳情第2号　〜",
      tags: [],
      status: "rejected",
      status_note: "取り下げ",
    }),
    row({ name: "選挙第1号　議長の選挙について", tags: [], status_note: null }),
    row({
      name: "会期-1　会期の決定について",
      tags: [],
      status_note: "決定",
      hasMemberVotes: true,
    }),
  ];
  const result = summarizeBillBreakdown(rows);

  it("議案・請願・陳情・選挙・番号の無い議事に分ける", () => {
    expect(result.bills.total).toBe(6);
    expect(result.petitions.total).toBe(4);
    expect(result.electionCount).toBe(1);
    expect(result.unnumberedCount).toBe(1);
  });

  it("議案の結果: 修正可決は可決側、可決などに入らないものは結果ごとに数える", () => {
    expect(result.bills.passed).toBe(2);
    expect(result.bills.rejected).toBe(1);
    expect(result.bills.others).toEqual([
      { label: "結果がまだ公表されていない議案", count: 1 },
      { label: "「棄却すべきと答申」の諮問", count: 1 },
      { label: "「報告」の議案", count: 1 },
    ]);
    expect(result.bills.proposerCounts).toEqual({
      mayor: 4,
      member: 1,
      committee: 1,
    });
  });

  it("請願・陳情の結果と、賛否が分かれた数を分けて数える", () => {
    expect(result.petitions).toEqual({
      total: 4,
      adopted: 1,
      adoptedInPrinciple: 1,
      rejected: 1,
      splitCount: 1,
      others: [{ label: "「取り下げ」の請願・陳情", count: 1 }],
    });
    // 番号の無い議事の賛否はどちらにも入れない
    expect(result.bills.splitCount).toBe(1);
  });

  it("会期ごとの数を足し合わせる", () => {
    const merged = mergeBillBreakdowns([result, result]);
    expect(merged.bills.total).toBe(12);
    expect(merged.bills.others[0]).toEqual({
      label: "結果がまだ公表されていない議案",
      count: 2,
    });
    expect(merged.petitions.adoptedInPrinciple).toBe(2);
    expect(merged.unnumberedCount).toBe(2);
  });
});

describe("billStatCards / petitionStatCards", () => {
  it("0件の枠も「0」として出す", () => {
    const empty = summarizeBillBreakdown([]);
    const billCards = billStatCards(empty.bills);
    expect([billCards.total.label, billCards.total.value]).toEqual([
      "提出数",
      0,
    ]);
    expect(billCards.results.map((c) => [c.label, c.value])).toEqual([
      ["可決・同意・承認・認定", 0],
      ["否決・不認定", 0],
      ["賛否が分かれた", 0],
    ]);
    const petitionCards = petitionStatCards(empty.petitions);
    expect([petitionCards.total.label, petitionCards.total.value]).toEqual([
      "件数",
      0,
    ]);
    expect(petitionCards.results.map((c) => [c.label, c.value])).toEqual([
      ["採択", 0],
      ["趣旨採択", 0],
      ["不採択", 0],
      ["賛否が分かれた", 0],
    ]);
  });
});

describe("formatOtherResultsNote", () => {
  it("件数のあるものだけを「〜がN件」でつなぐ", () => {
    expect(
      formatOtherResultsNote([
        { label: "結果がまだ公表されていない議案", count: 10 },
        { label: "「棄却すべきと答申」の諮問", count: 3 },
        { label: "「報告」の議案", count: 0 },
      ])
    ).toBe(
      "※ 結果がまだ公表されていない議案が10件、「棄却すべきと答申」の諮問が3件あります"
    );
  });

  it("無ければ null", () => {
    expect(formatOtherResultsNote([])).toBeNull();
  });
});

describe("formatRestNote", () => {
  it("選挙と番号の無い議事の件数を書く。0件のものは書かない", () => {
    expect(formatRestNote({ electionCount: 18, unnumberedCount: 106 })).toBe(
      "※ ほかに、選挙が18件、会期の決定や委員の選任など番号の無い議事が106件あります。"
    );
    expect(formatRestNote({ electionCount: 0, unnumberedCount: 3 })).toBe(
      "※ ほかに、会期の決定や委員の選任など番号の無い議事が3件あります。"
    );
    expect(formatRestNote({ electionCount: 0, unnumberedCount: 0 })).toBeNull();
  });
});
