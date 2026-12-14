import { describe, expect, it } from "vitest";
import {
  buildCommitteesByBillId,
  comparePetitions,
  groupPetitionsByTerm,
  parsePetitionName,
} from "./kasama-petitions";

describe("parsePetitionName", () => {
  it("請願・陳情の本体を種類・番号・件名に分ける", () => {
    expect(
      parsePetitionName(
        "請願第8-1号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願"
      )
    ).toEqual({
      kind: "請願",
      numberLabel: "請願第8-1号",
      title:
        "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    });
    expect(
      parsePetitionName(
        "陳情第25-5号　地方税財源の充実確保を求める意見書の提出について"
      )
    ).toMatchObject({ kind: "陳情", numberLabel: "陳情第25-5号" });
  });

  it("当サイトの番号を付けた手続の行（付託）や、ほかの議案は本体としない", () => {
    expect(parsePetitionName("付託-1　請願・陳情について")).toBeNull();
    expect(
      parsePetitionName("議員提出議案第1号　〇〇を求める意見書")
    ).toBeNull();
    expect(
      parsePetitionName("議案第53号　笠間市税条例の一部を改正する条例")
    ).toBeNull();
  });
});

describe("comparePetitions", () => {
  it("請願を先、陳情を後に、番号を数として並べる", () => {
    const names = ["陳情第5-10号　c", "陳情第5-2号　b", "請願第5-1号　a"].map(
      (name) => {
        const parsed = parsePetitionName(name);
        if (!parsed) throw new Error(name);
        return parsed;
      }
    );
    expect(names.sort(comparePetitions).map((p) => p.numberLabel)).toEqual([
      "請願第5-1号",
      "陳情第5-2号",
      "陳情第5-10号",
    ]);
  });
});

describe("buildCommitteesByBillId", () => {
  it("議案ごとに付託先を集め、同じ委員会は1つにする", () => {
    const map = buildCommitteesByBillId([
      { billId: "a", committee: "総務委員会" },
      { billId: "a", committee: "総務委員会" },
      { billId: "b", committee: "文教厚生委員会" },
    ]);
    expect(map.get("a")).toEqual(["総務委員会"]);
    expect(map.get("b")).toEqual(["文教厚生委員会"]);
    expect(map.get("c")).toBeUndefined();
  });
});

describe("groupPetitionsByTerm", () => {
  const sessions = [
    {
      id: "s-r4",
      name: "令和4年第3回定例会",
      start_date: "2022-09-01",
      end_date: "2022-09-20",
    },
    {
      id: "s-r8",
      name: "令和8年第3回定例会",
      start_date: "2026-09-01",
      end_date: "2026-09-25",
    },
    {
      id: "s-r7",
      name: "令和7年第3回定例会",
      start_date: "2025-09-01",
      end_date: "2025-09-22",
    },
    {
      id: "s-r7-rinji",
      name: "令和7年第1回臨時会",
      start_date: "2025-05-01",
      end_date: "2025-05-01",
    },
  ];
  const bill = (id: string, name: string, sessionId: string | null) => ({
    id,
    name,
    status: "enacted",
    status_note: "採択",
    diet_session_id: sessionId,
  });

  const terms = groupPetitionsByTerm(
    [
      bill("p1", "陳情第7-2号　b", "s-r7"),
      bill("p2", "請願第7-1号　a", "s-r7"),
      bill("x1", "付託-1　請願・陳情について", "s-r7"),
      bill("p3", "請願第8-1号　c", "s-r8"),
      bill("x2", "議案第1号　d", "s-r8"),
      bill("p4", "陳情第4-6号　e", "s-r4"),
      bill("p5", "請願第9-9号　f", null),
    ],
    sessions,
    new Map([["p2", ["総務企画委員会"]]])
  );

  it("任期ごと・会期ごとに新しい順で分け、本体だけを入れる", () => {
    expect(terms.map((t) => t.term.id)).toEqual(["2022-12", "2018-12"]);
    expect(terms[0].sessions.map((s) => s.session.id)).toEqual([
      "s-r8",
      "s-r7",
    ]);
    expect(terms[0].sessions[1].items.map((item) => item.numberLabel)).toEqual([
      "請願第7-1号",
      "陳情第7-2号",
    ]);
    expect(terms[1].sessions[0].items.map((item) => item.bill.id)).toEqual([
      "p4",
    ]);
  });

  it("請願・陳情の無い会期と、会期の分からない議案は入れない", () => {
    const sessionIds = terms.flatMap((t) =>
      t.sessions.map((s) => s.session.id)
    );
    expect(sessionIds).not.toContain("s-r7-rinji");
    const billIds = terms.flatMap((t) =>
      t.sessions.flatMap((s) => s.items.map((item) => item.bill.id))
    );
    expect(billIds).not.toContain("p5");
    expect(billIds).not.toContain("x1");
  });

  it("付託先が分かるものだけに委員会を添える", () => {
    const items = terms[0].sessions[1].items;
    expect(items[0].committees).toEqual(["総務企画委員会"]);
    expect(items[1].committees).toEqual([]);
  });
});
