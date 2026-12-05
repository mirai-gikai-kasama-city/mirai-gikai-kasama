import { describe, expect, it } from "vitest";
import {
  buildBillContent,
  buildCsvRows,
  buildMemberVotes,
  categorizeBill,
  extraTagsOf,
  seedId,
  tagsOfBill,
} from "./csv-rows";
import { R8_2_BILLS } from "./r8-2-teirei";
import { KASAMA_SESSIONS } from "./sessions";

function findSession(slug: string) {
  const found = KASAMA_SESSIONS.find((item) => item.slug === slug);
  if (!found) throw new Error(`${slug}がありません`);
  return found;
}

const session = findSession("kasama-r8-2-teirei");
const allBills = KASAMA_SESSIONS.flatMap((item) => item.bills);

describe("categorizeBill", () => {
  it.each([
    ["令和８年度笠間市一般会計補正予算（第１号）", "予算"],
    [
      "専決処分の承認を求めることについて（令和７年度笠間市一般会計補正予算（第７号））",
      "予算",
    ],
    ["笠間市副市長の選任に同意を求めることについて", "人事"],
    ["笠間市教育委員会委員の任命に同意を求めることについて", "人事"],
    ["人権擁護委員候補者の推薦に意見を求めることについて", "人事"],
    ["笠間市選挙管理委員会委員及び同補充員の選挙について", "人事"],
    ["審査請求に関する諮問について", "その他"],
    ["笠間市国民健康保険税条例の一部を改正する条例について", "条例"],
    ["動産購入契約の締結について（高規格救急自動車購入）", "契約・工事"],
    ["市道路線の認定について", "市道"],
    ["市道路線の廃止及び認定について", "市道"],
    // 市道を含んでも、条例・請願は先に決まったタグのまま
    [
      "笠間市道に設置する道路標識の寸法等に関する条例について",
      "条例",
    ],
    ["市道整備改良に関する請願書", "請願・陳情"],
    ["令和６年度笠間市一般会計歳入歳出決算の認定について", "決算"],
    ["笠間市民体育館の指定管理者の指定について", "指定管理者"],
    ["子どもの医療費助成条例の拡充を求める陳情", "請願・陳情"],
    ["地方財政の充実・強化を求める意見書について", "意見書・決議"],
  ])("%s は %s", (title, expected) => {
    expect(categorizeBill(title)).toBe(expected);
  });
});

describe("tagsOfBill", () => {
  it.each([
    [
      "専決処分の承認を求めることについて（令和７年度笠間市一般会計補正予算（第７号））",
      ["予算", "専決処分"],
    ],
    [
      "専決処分の承認を求めることについて（笠間市税条例等の一部を改正する条例）",
      ["条例", "専決処分"],
    ],
    ["令和８年度笠間市一般会計補正予算（第１号）", ["予算"]],
    ["市道路線の認定について", ["市道"]],
    [
      "専決処分の承認を求めることについて（損害賠償の額を定めることについて）",
      ["損害賠償", "専決処分"],
    ],
    [
      "専決処分の報告について（損害賠償の額を定め、和解することについて）",
      ["損害賠償", "専決処分"],
    ],
    // 市長が専決処分してよい事柄を議会が決める議案で、専決処分そのものではない
    ["笠間市長の専決処分事項の指定について", ["その他"]],
  ])("%s は %j", (title, expected) => {
    expect(tagsOfBill(title)).toEqual(expected);
  });
});

describe("buildMemberVotes", () => {
  const bill37 = R8_2_BILLS.find((b) => b.billNumberLabel === "議案第37号");

  it("賛否を議員名と対応させる", () => {
    if (!bill37) throw new Error("議案第37号がありません");
    const votes = buildMemberVotes(session, bill37);
    const noVotes = votes?.entries
      .filter((e) => e.vote === "no")
      .map((e) => e.name);
    expect(noVotes).toEqual([
      "酒井正輝",
      "石井栄",
      "西山猛",
      "大貫千尋",
      "大関久義",
    ]);
    expect(votes?.entries.find((e) => e.name === "林田美代子")?.vote).toBe(
      "absent"
    );
    expect(votes?.entries.find((e) => e.name === "畑岡洋二")?.vote).toBe(
      "not_voting"
    );
  });

  it("全議員を同じ枠に入れ、評価につながる区分を作らない", () => {
    if (!bill37) throw new Error("議案第37号がありません");
    const factions = new Set(
      buildMemberVotes(session, bill37)?.entries.map((e) => e.faction)
    );
    expect([...factions]).toEqual(["議員"]);
  });

  it("賛否が分かれていない議案は null", () => {
    const bill = R8_2_BILLS.find((b) => b.billNumberLabel === "議案第35号");
    if (!bill) throw new Error("議案第35号がありません");
    expect(buildMemberVotes(session, bill)).toBeNull();
  });

  it("賛否の数が議員数と違えばエラーにする", () => {
    if (!bill37?.vote?.marks) throw new Error("議案第37号がありません");
    const broken = {
      ...bill37,
      vote: { ...bill37.vote, marks: bill37.vote.marks.slice(1) },
    };
    expect(() => buildMemberVotes(session, broken)).toThrow();
  });

  it("賛否一覧に載っていない採決は、議員別の表を空にして入れる", () => {
    if (!bill37) throw new Error("議案第37号がありません");
    const unlisted = {
      ...bill37,
      vote: { minutes: { total: 20, for: 17, against: 3 } },
    };
    expect(buildMemberVotes(session, unlisted)?.entries).toEqual([]);
  });
});

describe("buildCsvRows", () => {
  const rows = buildCsvRows(KASAMA_SESSIONS);

  it("議案ごとに本文とタグの行を作る（専決処分の議案はタグが2つ）", () => {
    expect(rows.billRows).toHaveLength(allBills.length);
    expect(rows.contentRows).toHaveLength(allBills.length);
    const extraCount = allBills.filter(
      (b) => extraTagsOf(b.title).length > 0
    ).length;
    expect(extraCount).toBeGreaterThan(0);
    expect(rows.billTagRows).toHaveLength(allBills.length + extraCount);
  });

  it("タグのIDはラベルから決まり、既存のタグのIDは変わらない", () => {
    const idOf = (label: string) =>
      rows.tagRows.find((row) => row.label === label)?.id;
    expect(idOf("予算")).toBe("5c2599f1-711b-5430-8ea0-b90c7cb9d222");
    expect(idOf("その他")).toBe("2fe181ef-593f-58ab-93ee-7c06c2e7d9df");
    expect(idOf("専決処分")).toBe(seedId("tag:専決処分"));
    expect(idOf("市道")).toBe(seedId("tag:市道"));
  });

  it("サムネイルは主のタグで決まる（専決処分の補正予算は予算の画像）", () => {
    const row = rows.billRows.find(
      (r) =>
        String(r.name).includes("専決処分") && String(r.name).includes("補正予算")
    );
    expect(row?.thumbnail_url).toBe("/img/bill-thumbnails/budget.webp");
  });

  it("IDが重複しない（会期が違えば同じ番号でも別の議案になる）", () => {
    const ids = rows.billRows.map((row) => row.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("提出者は議案に合わせて書き分ける", () => {
    const contentOf = (slug: string, label: string) => {
      const owner = findSession(slug);
      const bill = owner.bills.find((b) => b.billNumberLabel === label);
      if (!bill) throw new Error(`${label}がありません`);
      return buildBillContent(owner, bill);
    };
    expect(contentOf("kasama-r8-2-teirei", "議案第35号")).toContain(
      "**提出者**: 市長提出"
    );
    expect(contentOf("kasama-r8-1-teirei", "決議案第1号")).toContain(
      "**提出者**: 議員提出"
    );
    expect(contentOf("kasama-r8-2-teirei", "選挙第2号")).not.toContain(
      "**提出者**"
    );
  });

  it("否決・不採択は成立しなかった議案、趣旨採択は成立した議案にする", () => {
    const statusOf = (statusNote: string) =>
      new Set(
        rows.billRows
          .filter((row) => row.status_note === statusNote)
          .map((row) => row.status)
      );
    expect(statusOf("不採択")).toEqual(new Set(["rejected"]));
    expect(statusOf("趣旨採択")).toEqual(new Set(["enacted"]));
    expect(statusOf("原案可決")).toEqual(new Set(["enacted"]));
  });

  it("IDは実行のたびに同じになる", () => {
    expect(buildCsvRows(KASAMA_SESSIONS).billRows[0].id).toBe(
      rows.billRows[0].id
    );
  });

  it("会期の slug は田川市のデータと混ざらない形にする", () => {
    for (const row of rows.sessionRows) {
      expect(String(row.slug).startsWith("kasama-")).toBe(true);
    }
  });

  it("田川市の表記が混ざらない", () => {
    const text = JSON.stringify(rows);
    // 笠間市の川の名前「飯田川」と、平成18年の飲酒運転追放の決議の提案理由（福岡県で起きた事故）は除く
    expect(text).not.toMatch(/(?<!飯)田川|tagawa|福岡(?!県で起きた飲酒運転)/);
  });
});
