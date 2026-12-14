import type {
  CommitteeRoster,
  RosterSnapshot,
} from "@mirai-gikai/shared/council/kasama-committee-rosters";
import { describe, expect, it } from "vitest";
import {
  FORMER_STANDING_COMMITTEES,
  listBudgetSpecialCommittees,
  listFormerStandingCommittees,
  listPastCommitteeRosters,
  listSpecialCommittees,
  type RosterTermPeriod,
  rosterHeading,
  withJapaneseEraDates,
} from "./past-committee-rosters";

const PERIODS: RosterTermPeriod[] = [
  { id: "new", label: "新しい任期", startsOn: "2014-12-24" },
  { id: "old", label: "古い任期", startsOn: "2010-12-24" },
];

function roster(
  committee: string,
  kind: CommitteeRoster["kind"],
  extra: Partial<CommitteeRoster> = {}
): CommitteeRoster {
  return {
    committee,
    kind,
    chair: "甲一",
    viceChair: "乙二",
    members: ["丙三"],
    ...extra,
  };
}

function snapshot(
  selectedOn: string,
  occasion: string,
  committees: CommitteeRoster[]
): RosterSnapshot {
  return {
    selectedOn,
    sessionKey: "h26-1-rinji",
    occasion,
    source: { kind: "会議録", note: `${selectedOn} の本会議` },
    committees,
  };
}

const DATA: RosterSnapshot[] = [
  snapshot("2011-01-05", "一般選挙の後、最初の議会", [
    roster("総務委員会", "常任委員会"),
    roster("議会運営委員会", "議会運営委員会"),
  ]),
  snapshot("2014-12-25", "一般選挙の後、最初の議会", [
    roster("総務産業委員会", "常任委員会", { note: "名前が変わった" }),
    roster("議会運営委員会", "議会運営委員会"),
  ]),
  snapshot("2016-12-15", "議長・副議長の交代", [
    roster("総務産業委員会", "常任委員会", { viceChair: null }),
  ]),
  snapshot("2015-03-05", "平成27年度の当初予算の審査のため（第1回定例会）", [
    roster("予算特別委員会", "特別委員会", { viceChair: null }),
  ]),
  snapshot("2013-03-18", "調べるため", [
    roster("議会改革活性化特別委員会", "特別委員会", { chair: null }),
  ]),
  // いちばん新しい名簿（今の委員と同じ顔ぶれ）
  snapshot("2026-10-01", "今の顔ぶれ", [
    roster("総務企画委員会", "常任委員会"),
    roster("議会運営委員会", "議会運営委員会"),
  ]),
];

describe("listPastCommitteeRosters", () => {
  it("確かめられた昔の名前（総務産業委員会）の名簿を今の総務企画委員会につなぐ", () => {
    const result = listPastCommitteeRosters("somu-kikaku", DATA, PERIODS);
    expect(result.map((t) => t.termId)).toEqual(["new"]);
    expect(result[0].formerNames).toEqual(["総務産業委員会"]);
    expect(result[0].snapshots[1]).toMatchObject({
      heading: "平成26年12月25日の選任",
      formerName: "総務産業委員会",
      note: "名前が変わった",
      source: { label: "会議録", note: "平成26年12月25日の本会議" },
    });
    expect(
      result[0].snapshots[1].rows.map((r) => [r.name, r.position])
    ).toEqual([
      ["甲一", "委員長"],
      ["乙二", "副委員長"],
      ["丙三", null],
    ]);
  });

  it("副委員長が null なら印の行を作らない", () => {
    const [term] = listPastCommitteeRosters("somu-kikaku", DATA, PERIODS);
    expect(term.snapshots[0].rows.map((r) => r.position)).toEqual([
      "委員長",
      null,
    ]);
  });

  it("対応を確かめられていない名前（総務委員会）はつながない", () => {
    const result = listPastCommitteeRosters("somu-kikaku", DATA, PERIODS);
    const committees = result.flatMap((t) =>
      t.snapshots.map((s) => s.committee)
    );
    expect(committees).not.toContain("総務委員会");
  });

  it("いちばん新しい名簿（今の委員と同じ顔ぶれ）は入れない", () => {
    const result = listPastCommitteeRosters("gikai-unei", DATA, PERIODS);
    const dates = result.flatMap((t) => t.snapshots.map((s) => s.selectedOn));
    expect(dates).not.toContain("2026-10-01");
    expect(dates).toEqual(["2014-12-25", "2011-01-05"]);
  });

  it("任期は新しい順、任期の中は選任の日の新しい順", () => {
    const result = listPastCommitteeRosters("somu-kikaku", DATA, PERIODS);
    expect(result[0].snapshots.map((s) => s.heading)).toEqual([
      "平成28年12月15日の改選",
      "平成26年12月25日の選任",
    ]);
    const steering = listPastCommitteeRosters("gikai-unei", DATA, PERIODS);
    expect(steering.map((t) => t.termLabel)).toEqual([
      "新しい任期",
      "古い任期",
    ]);
    expect(steering[0].formerNames).toEqual([]);
  });

  it("予算特別委員会は予算決算委員会の「これまでの委員」に入れない", () => {
    expect(listPastCommitteeRosters("yosan-kessan", DATA, PERIODS)).toEqual([]);
  });

  it("実データ：平成18〜26年の4委員会はつながらず、議会だより編集委員会は広報委員会につながる", () => {
    for (const slug of ["somu-kikaku", "kyoiku-fukushi", "kensetsu-sangyo"]) {
      const ids = listPastCommitteeRosters(slug).map((t) => t.termId);
      expect(ids).toEqual(["2022-12", "2018-12", "2014-12"]);
    }
    const koho = listPastCommitteeRosters("koho");
    expect(koho.flatMap((t) => t.formerNames)).toContain(
      "議会だより編集委員会"
    );
    expect(koho[0].termLabel).toBe("令和4年12月〜令和8年12月の任期");
  });

  it("実データ：髙野聖也議員の注記（令和4年6月2日の市の名簿）は教育福祉委員会にだけ付く", () => {
    const noteOf = (slug: string) =>
      listPastCommitteeRosters(slug)
        .flatMap((t) => t.snapshots)
        .find((s) => s.heading === "令和4年6月2日現在の市の名簿")?.note;
    expect(noteOf("kyoiku-fukushi")).toContain("髙野聖也");
    expect(noteOf("somu-kikaku")).toBeNull();
    expect(noteOf("kensetsu-sangyo")).toBeNull();
  });
});

describe("listSpecialCommittees / listBudgetSpecialCommittees", () => {
  it("予算・決算を除いた特別委員会と、予算・決算の特別委員会に分ける", () => {
    expect(listSpecialCommittees(DATA).map((v) => v.committee)).toEqual([
      "議会改革活性化特別委員会",
    ]);
    const budget = listBudgetSpecialCommittees(DATA);
    expect(budget.map((v) => v.subject)).toEqual(["平成27年度の当初予算"]);
  });

  it("実データ：同じ名前の特別委員会は日付で区別でき、新しい順に並ぶ", () => {
    const list = listSpecialCommittees();
    const dates = list.map((v) => v.selectedOn);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(
      list
        .filter((v) => v.committee === "議員定数等調査特別委員会")
        .map((v) => v.selectedOn)
    ).toEqual(["2007-03-09", "2006-09-08"]);
    expect(list.map((v) => v.committee)).not.toContain("予算特別委員会");
  });
});

describe("listFormerStandingCommittees", () => {
  it("平成26年12月より前の4委員会だけを、決まった並び・名簿の新しい順で返す", () => {
    const data: RosterSnapshot[] = [
      snapshot("2007-01-05", "一般選挙の後", [
        roster("産業経済委員会", "常任委員会"),
        roster("総務委員会", "常任委員会"),
        roster("議会運営委員会", "議会運営委員会"),
      ]),
      snapshot("2011-01-05", "一般選挙の後", [
        roster("総務委員会", "常任委員会", { note: "補足" }),
      ]),
      // 3つになった後の名簿と、同じ名前の特別委員会は入れない
      snapshot("2014-12-25", "一般選挙の後", [
        roster("総務産業委員会", "常任委員会"),
        roster("総務委員会", "常任委員会"),
      ]),
      snapshot("2010-03-01", "調べるため", [
        roster("土木建設委員会", "特別委員会"),
      ]),
    ];
    const result = listFormerStandingCommittees(data);
    expect(result.map((v) => v.committee)).toEqual([
      "総務委員会",
      "産業経済委員会",
    ]);
    expect(result[0].snapshots.map((s) => s.selectedOn)).toEqual([
      "2011-01-05",
      "2007-01-05",
    ]);
    expect(result[0].snapshots[0]).toMatchObject({
      formerName: null,
      note: "補足",
    });
  });

  it("名簿を任期ごとに分け、任期も名簿も新しい順にする", () => {
    const data: RosterSnapshot[] = [
      snapshot("2007-01-05", "一般選挙の後", [
        roster("総務委員会", "常任委員会"),
      ]),
      snapshot("2012-12-18", "議長・副議長の交代", [
        roster("総務委員会", "常任委員会"),
      ]),
      snapshot("2011-01-05", "一般選挙の後", [
        roster("総務委員会", "常任委員会"),
      ]),
    ];
    const [view] = listFormerStandingCommittees(data, PERIODS);
    expect(
      view.terms.map((t) => [t.termLabel, t.snapshots.map((s) => s.selectedOn)])
    ).toEqual([["古い任期", ["2012-12-18", "2011-01-05"]]]);
    // 区切りより前の名簿は任期に入れない（名簿の並びには残る）
    expect(view.snapshots.map((s) => s.selectedOn)).toEqual([
      "2012-12-18",
      "2011-01-05",
      "2007-01-05",
    ]);
  });

  it("実データ：4委員会とも任期は3段で、委員会のページと同じ区切り・名前になる", () => {
    for (const view of listFormerStandingCommittees()) {
      expect(
        view.terms.map((t) => [
          t.termLabel,
          t.snapshots.map((s) => s.selectedOn),
        ])
      ).toEqual([
        [
          "平成22年12月〜平成26年12月",
          ["2014-04-13", "2012-12-18", "2011-01-05"],
        ],
        [
          "平成18年12月〜平成22年12月",
          ["2010-06-01", "2008-12-16", "2007-01-05"],
        ],
        ["平成18年3月〜平成18年11月（合併後の在任特例）", ["2006-04-04"]],
      ]);
    }
  });

  it("実データ：4委員会とも平成18年4月4日〜平成26年4月13日の名簿があり、今の委員会のページの名簿とは重ならない", () => {
    const result = listFormerStandingCommittees();
    expect(result.map((v) => v.committee)).toEqual([
      ...FORMER_STANDING_COMMITTEES,
    ]);
    for (const view of result) {
      const dates = view.snapshots.map((s) => s.selectedOn);
      expect(dates).toEqual([...dates].sort().reverse());
      expect(dates[0]).toBe("2014-04-13");
      expect(dates.at(-1)).toBe("2006-04-04");
      for (const s of view.snapshots) {
        expect(s.rows.length).toBeGreaterThan(0);
        expect(s.rows[0].position).toBe("委員長");
      }
    }
    const current = ["somu-kikaku", "kyoiku-fukushi", "kensetsu-sangyo"]
      .flatMap((slug) => listPastCommitteeRosters(slug))
      .flatMap((t) => t.snapshots.map((s) => s.committee));
    for (const name of FORMER_STANDING_COMMITTEES) {
      expect(current).not.toContain(name);
    }
  });
});

describe("rosterHeading / withJapaneseEraDates", () => {
  it("occasion の書き方から見出しを選ぶ", () => {
    expect(rosterHeading(snapshot("2026-02-25", "委員を補充した", []))).toBe(
      "令和8年2月25日の補充"
    );
    expect(
      rosterHeading(
        snapshot("2014-04-13", "補欠選挙で当選した甲・乙が委員会に入った", [])
      )
    ).toBe("平成26年4月13日の補欠選挙の後");
  });

  it("文の中の日付を和暦にする", () => {
    expect(withJapaneseEraDates("委員長は 2011-03-18 の本会議")).toBe(
      "委員長は平成23年3月18日の本会議"
    );
  });
});
