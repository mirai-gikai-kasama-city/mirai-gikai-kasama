import { describe, expect, it } from "vitest";
import {
  type CommitteeSelection,
  type CouncilTerm,
  PAST_TERMS,
  type TermMember,
} from "@/features/members/shared/data/member-terms";
import { listPastCommitteeRosters } from "./past-committee-rosters";

function termMember(key: string, fullName: string): TermMember {
  return {
    key,
    fullName,
    reading: null,
    readingSource: null,
    initialSeat: 1,
    seatChanges: [],
    affiliations: [],
    roles: [],
    joined: null,
    left: null,
  };
}

function term(
  id: string,
  startsOn: string,
  committeeSelections: CommitteeSelection[]
): CouncilTerm {
  return {
    id,
    label: `${id}の期`,
    startsOn,
    endsOn: "2099-12-31",
    periodNote: "",
    electionOn: null,
    electionNote: "",
    seats: null,
    seatsNote: "",
    firstSittingOn: startsOn,
    sources: [],
    members: [termMember("甲一", "甲 一"), termMember("乙二", "乙 二")],
    committeeSelections,
  };
}

const OLD = term("old", "2010-12-01", [
  {
    date: "2011-01-05",
    label: "古い期の選任",
    kind: "選任",
    committees: [
      { name: "総務委員会", chair: "甲一", viceChair: null, members: [] },
      {
        name: "議会運営委員会",
        chair: "乙二",
        viceChair: null,
        members: ["甲一"],
      },
    ],
    sources: ["出典A"],
  },
]);

const NEW = term("new", "2014-12-01", [
  {
    date: "2014-12-25",
    label: "新しい期の選任",
    kind: "選任",
    committees: [
      {
        name: "総務産業委員会",
        chair: "甲一",
        viceChair: "乙二",
        members: ["丙三"],
      },
    ],
    sources: ["出典B", "出典C"],
    note: "名簿は第36号。",
  },
  {
    date: "2016-12-15",
    label: "新しい期の改選",
    kind: "改選",
    committees: [
      {
        name: "総務産業委員会",
        chair: "乙二",
        viceChair: null,
        members: ["甲一"],
      },
    ],
    sources: ["出典C", "出典D"],
  },
]);

describe("listPastCommitteeRosters", () => {
  it("確かめられた昔の名前（総務産業委員会）の名簿を今の総務企画委員会につなぐ", () => {
    const result = listPastCommitteeRosters([OLD, NEW], "somu-kikaku");
    expect(result.map((t) => t.termId)).toEqual(["new"]);
    expect(result[0].formerNames).toEqual(["総務産業委員会"]);
    expect(result[0].snapshots[1]).toMatchObject({
      label: "新しい期の選任",
      formerName: "総務産業委員会",
      note: "名簿は第36号。",
      rows: [
        { key: "甲一", fullName: "甲 一", position: "委員長" },
        { key: "乙二", fullName: "乙 二", position: "副委員長" },
        // 期の議員に無いキーはキーのまま
        { key: "丙三", fullName: "丙三", position: null },
      ],
    });
  });

  it("対応を確かめられていない名前（総務委員会）はつながない", () => {
    const result = listPastCommitteeRosters([OLD, NEW], "somu-kikaku");
    const labels = result.flatMap((t) => t.snapshots.map((s) => s.label));
    expect(labels).not.toContain("古い期の選任");
  });

  it("今と同じ名前はそのままつなぎ、当時の名前は出さない", () => {
    const result = listPastCommitteeRosters([OLD, NEW], "gikai-unei");
    expect(result).toHaveLength(1);
    expect(result[0].formerNames).toEqual([]);
    expect(result[0].snapshots[0].formerName).toBeNull();
    expect(result[0].sources).toEqual(["出典A"]);
  });

  it("期は新しい順、期の中の時点も新しい順。出典は重複を除く", () => {
    const result = listPastCommitteeRosters([OLD, NEW], "somu-kikaku");
    expect(result[0].snapshots.map((s) => s.label)).toEqual([
      "新しい期の改選",
      "新しい期の選任",
    ]);
    expect(result[0].sources).toEqual(["出典B", "出典C", "出典D"]);

    const steering = listPastCommitteeRosters(
      [
        OLD,
        term("newer", "2018-12-01", [
          {
            date: "2018-12-27",
            label: "もっと新しい期の選任",
            kind: "選任",
            committees: [
              {
                name: "議会運営委員会",
                chair: null,
                viceChair: null,
                members: ["甲一"],
              },
            ],
            sources: [],
          },
        ]),
      ],
      "gikai-unei"
    );
    expect(steering.map((t) => t.termId)).toEqual(["newer", "old"]);
  });

  it("名簿が1つも無い委員会は空", () => {
    expect(listPastCommitteeRosters([OLD, NEW], "yosan-kessan")).toEqual([]);
  });

  it("実データ：平成18〜26年の4委員会はどこにもつながらない", () => {
    // 3つの常任委員会は、平成26年12月〜の2期の名簿だけがつながる
    for (const slug of ["somu-kikaku", "kyoiku-fukushi", "kensetsu-sangyo"]) {
      expect(
        listPastCommitteeRosters(PAST_TERMS, slug).map((t) => t.termId)
      ).toEqual(["2018-12", "2014-12"]);
    }
    // 議会だより編集委員会は広報委員会の昔の名前としてつながる
    const koho = listPastCommitteeRosters(PAST_TERMS, "koho");
    expect(koho.flatMap((t) => t.formerNames)).toContain(
      "議会だより編集委員会"
    );
  });

  it("髙野聖也議員の注記（令和4年6月2日の市の名簿）は教育福祉委員会のページにだけ出す", () => {
    const noteOf = (slug: string) =>
      listPastCommitteeRosters(PAST_TERMS, slug)
        .flatMap((t) => t.snapshots)
        .find((s) => s.label === "令和4年6月2日現在の市の名簿")?.note;
    expect(noteOf("kyoiku-fukushi")).toContain("髙野聖也");
    expect(noteOf("somu-kikaku")).toBeNull();
    expect(noteOf("kensetsu-sangyo")).toBeNull();
  });
});
