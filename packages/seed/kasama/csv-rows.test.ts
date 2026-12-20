import { describe, expect, it } from "vitest";
import {
  buildBillContent,
  buildCsvRows,
  buildMemberVotes,
  categorizeBill,
  extraTagsOf,
  proposerTagOf,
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

  it.each([
    [
      "請願第20-4号",
      "森林・林業・木材関連産業政策と国有林野事業の健全化を求める意見書の提出について",
    ],
    [
      "請願第22-1号",
      "改正貸金業法の早期完全施行等を求める意見書を政府等に提出することを求める件",
    ],
    ["陳情第25-5号", "地方税財源の充実確保を求める意見書の提出について"],
    ["陳情第28-5号", "地方議会議員の厚生年金への加入を求める意見書の提出について"],
    [
      "陳情第30-2号",
      "地方創生及び国土強靭化に向けた首都圏外周環状線の連結強化の為の整備促進を求める意見書の提出について",
    ],
    [
      "陳情第2-2号",
      "新型コロナウイルス感染症の影響に伴う地方財政の急激な悪化に対し地方税財源の確保を求める意見書の提出について",
    ],
    [
      "陳情第3-7号",
      "コロナ禍による厳しい財政状況に対処し地方税財源の充実を求める意見書の提出について",
    ],
    [
      "請願第6-3号",
      "笠間市民球場・ニーズ（客席増設・安全対策屋根設置）対応への整備について",
    ],
  ])("番号が請願・陳情の %s は、件名にかかわらず請願・陳情", (label, title) => {
    expect(categorizeBill(title, label)).toBe("請願・陳情");
  });

  it("請願・陳情でない番号は、件名の言葉で決める", () => {
    expect(
      categorizeBill("地方財政の充実・強化を求める意見書について", "委員会提出議案第1号")
    ).toBe("意見書・決議");
  });

  it("番号の頭だけを見る（件名や番号の途中の「請願」では決めない）", () => {
    expect(categorizeBill("市道路線の認定について", "付託-1")).toBe("市道");
  });
});

describe("proposerTagOf", () => {
  it.each([
    [{ billNumberLabel: "議案第35号" }, "市長提出"],
    [{ billNumberLabel: "報告第1号" }, "市長提出"],
    [{ billNumberLabel: "議員提出議案第1号", submitter: "議員提出" }, "議員提出"],
    [{ billNumberLabel: "決議案第1号", submitter: "議員提出" }, "議員提出"],
    [
      { billNumberLabel: "委員会提出議案第3号", submitter: "委員会提出" },
      "委員会提出",
    ],
    // 本文の提出者の行に当たる値が無くても、番号の頭で決める（web の getProposerType と同じ）
    [{ billNumberLabel: "委員会提出議案第1号", submitter: null }, "委員会提出"],
    [{ billNumberLabel: "議員提出議案第2号", submitter: null }, "議員提出"],
    [{ billNumberLabel: "請願第26-2号", submitter: "請願者" }, null],
    [{ billNumberLabel: "陳情第25-1号", submitter: "請願者" }, null],
    [{ billNumberLabel: "選挙第1号", submitter: null }, null],
    [{ billNumberLabel: "手続-1", submitter: null }, null],
  ] as const)("%j は %s", (bill, expected) => {
    expect(proposerTagOf(bill)).toBe(expected);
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
  ])("市長提出の %s は %j＋市長提出", (title, expected) => {
    expect(tagsOfBill({ title, billNumberLabel: "議案第1号" })).toEqual([
      ...expected,
      "市長提出",
    ]);
  });

  it("請願・陳情には提出者のタグを付けず、主のタグは請願・陳情", () => {
    expect(
      tagsOfBill({
        title: "地方税財源の充実確保を求める意見書の提出について",
        billNumberLabel: "陳情第25-5号",
        submitter: "請願者",
      })
    ).toEqual(["請願・陳情"]);
  });

  it("委員会提出の意見書は 意見書・決議＋委員会提出", () => {
    expect(
      tagsOfBill({
        title: "新型コロナワクチン接種の安全性確保を求める意見書について",
        billNumberLabel: "委員会提出議案第3号",
        submitter: "委員会提出",
      })
    ).toEqual(["意見書・決議", "委員会提出"]);
  });

  it("選挙・番号の無い議事には提出者のタグを付けない", () => {
    expect(
      tagsOfBill({
        title: "茨城県央環境衛生組合議会議員の選挙について",
        billNumberLabel: "選挙第1号",
        submitter: null,
      })
    ).toEqual(["人事"]);
  });
});

describe("会期ファイル全体のタグ", () => {
  it("番号が請願・陳情のものは、主のタグがすべて請願・陳情", () => {
    const petitions = allBills.filter((b) =>
      /^(請願|陳情)第/.test(b.billNumberLabel)
    );
    expect(petitions.length).toBeGreaterThan(0);
    for (const bill of petitions) {
      expect(categorizeBill(bill.title, bill.billNumberLabel)).toBe(
        "請願・陳情"
      );
    }
  });

  it("提出者のタグは、本文の提出者の行と食い違わない", () => {
    for (const owner of KASAMA_SESSIONS) {
      for (const bill of owner.bills) {
        const proposer = proposerTagOf(bill);
        const line = buildBillContent(owner, bill).match(
          /\*\*提出者\*\*: (市長提出|議員提出|委員会提出)/
        )?.[1];
        if (line) expect(proposer).toBe(line);
      }
    }
  });
});

describe("任期満了で結論の出なかった請願・陳情（結論なし）", () => {
  const h26 = findSession("kasama-h26-4-teirei");
  const rows = buildCsvRows([h26]);

  it.each([
    "陳情第25-1号",
    "請願第26-2号",
  ])("%s は結果「結論なし」で、成立しなかった議案にする", (label) => {
    const row = rows.billRows.find((r) => String(r.name).startsWith(label));
    expect(row?.status_note).toBe("結論なし");
    expect(row?.status).toBe("rejected");
  });

  it("本文に運営者の決めた文がそのまま入り、「審議未了」とは書かない", () => {
    for (const label of ["陳情第25-1号", "請願第26-2号"]) {
      const bill = h26.bills.find((b) => b.billNumberLabel === label);
      if (!bill) throw new Error(`${label}がありません`);
      const content = buildBillContent(h26, bill);
      expect(content).toContain(
        "平成26年第4回定例会で閉会中の継続審査となった後、同年12月23日に議員の任期が満了しました。その後の会議録には出てきません。"
      );
      expect(content).toContain("**議決結果**: 結論なし");
      expect(content).not.toContain("審議未了");
      expect(content).not.toContain("**提出者**: 市長提出");
    }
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

  it("議案ごとに本文とタグの行を作る（専決処分・提出者のタグはその分だけ増える）", () => {
    expect(rows.billRows).toHaveLength(allBills.length);
    expect(rows.contentRows).toHaveLength(allBills.length);
    const extraCount = allBills.filter(
      (b) => extraTagsOf(b.title).length > 0
    ).length;
    const proposerCount = allBills.filter(
      (b) => proposerTagOf(b) !== null
    ).length;
    expect(extraCount).toBeGreaterThan(0);
    expect(proposerCount).toBeGreaterThan(0);
    expect(rows.billTagRows).toHaveLength(
      allBills.length + extraCount + proposerCount
    );
  });

  it("提出者のタグは3つで、説明やトップページの枠は付けない（専決処分と同じ扱い）", () => {
    for (const label of ["市長提出", "議員提出", "委員会提出", "専決処分"]) {
      const row = rows.tagRows.find((r) => r.label === label);
      expect(row?.id).toBe(seedId(`tag:${label}`));
      expect(row?.featured_priority).toBeNull();
      expect(row?.description).toBeNull();
    }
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
