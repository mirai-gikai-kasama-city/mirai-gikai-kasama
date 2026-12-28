/**
 * 笠間市議会の委員会の顔ぶれ（歴代）と、議員が就いている議会の外の役職。
 *
 * あとで「歴代の委員会メンバー」のページを作るときに使う（運営者の依頼。2026-11-24）。
 * 選任のたびに1件（RosterSnapshot）を足す。議長の交代などで一部だけ変わったときも、その時点の全体を書く。
 *
 * 名前の出どころ:
 * - 常任委員会・議会運営委員会・議会だより編集委員会: 会議録には「お手元の名簿のとおり」とだけあり名前が無いので、
 *   選任の後に出た議会だよりの名簿（常任委員会の紹介・各種委員会等の構成）を画像にして読んだ。
 *   画像では一部の字が欠ける（「石﨑」の「﨑」など）ので、会議録の出席議員の名前と照らし合わせて補っている
 * - 特別委員会（予算・決算など）: 会議録で議長が委員の名前を読み上げている。委員長は、本会議で委員長報告をした議員。
 *   副委員長は会議録に出てこないので null
 * - 議会の外の役職（outsideCouncilPosts）: 議会だよりの「各種委員会等の構成」の表
 */

/** 議会の委員会 */
export interface CommitteeRoster {
  /** 委員会の名前（「総務委員会」など） */
  committee: string;
  kind: "常任委員会" | "議会運営委員会" | "議会だより編集委員会" | "特別委員会" | "予算決算委員会";
  /** 委員長。資料で分からないときは null */
  chair: string | null;
  /** 副委員長。資料で分からないときは null */
  viceChair: string | null;
  /** 委員長・副委員長を除く委員（資料の並びのまま） */
  members: readonly string[];
  /** 補足（委員長が途中で変わったように見えるときなど） */
  note?: string;
}

/**
 * 議員が議会から出ている、議会の外の役職（一部事務組合の議会、監査委員、市の審議会など）。
 * 議会の委員会ではない。ページにするときは議会の委員会と分け、議会の外の役職であることが
 * 分かるように出す（運営者の指示。2026-11-24）
 */
export interface OutsideCouncilPost {
  /** 団体・会議の名前（議会だよりの表のまま） */
  body: string;
  /** その団体での役（「議員」「委員」「理事」など） */
  posts: readonly { role: string; name: string }[];
}

export type RosterSource =
  | { kind: "議会だより"; issue: number; pages: readonly number[]; url: string }
  | { kind: "会議録"; note: string }
  /** 市のサイトの「各種議員名簿」のページ。昔の姿はインターネットアーカイブの保存版 */
  | { kind: "市のサイト"; urls: readonly string[]; asOf: string; note?: string };

export interface RosterSnapshot {
  /** 委員を選任した日（YYYY-MM-DD） */
  selectedOn: string;
  /** 選任した会期（seed の会期キー。kasama- は付けない） */
  sessionKey: string;
  /** どういうときの選任か */
  occasion: string;
  source: RosterSource;
  committees: readonly CommitteeRoster[];
  /** 議会の外の役職（議会だよりの表があるときだけ） */
  outsideCouncilPosts?: readonly OutsideCouncilPost[];
}

const member = (name: string) => ({ role: "委員", name });
const unionMember = (name: string) => ({ role: "議員", name });

/** 特別委員会（予算・決算）の選任。委員の名前は会議録の読み上げのまま（平成26年までは8人、それ以降は9人） */
function specialCommittee(input: {
  selectedOn: string;
  sessionKey: string;
  committee: string;
  occasion: string;
  names: readonly string[];
  chair: string | null;
  /** 委員長報告をした日。委員会の会議録で互選が分かるときは chairElectedInCommittee を使う */
  chairReportedOn?: string;
  /** 平成18〜22年は特別委員会の会議録（第1日）に正副委員長の互選が載っている */
  chairElectedInCommittee?: boolean;
  viceChair?: string;
  /** 正副委員長の出どころが会議録の互選・委員長報告以外（議会だよりなど）のときに、その説明 */
  chairSourceNote?: string;
}): RosterSnapshot {
  const chairNote = input.chairSourceNote
    ? input.chairSourceNote
    : input.chairElectedInCommittee
    ? "正副委員長は、その日の特別委員会の会議録の互選"
    : input.chairReportedOn
      ? `委員長は ${input.chairReportedOn} の本会議で委員長報告をした議員`
      : "委員長は会議録で確かめていない";
  return {
    selectedOn: input.selectedOn,
    sessionKey: input.sessionKey,
    occasion: input.occasion,
    source: {
      kind: "会議録",
      note: `${input.selectedOn} の本会議で議長が委員を指名。${chairNote}`,
    },
    committees: [
      {
        committee: input.committee,
        kind: "特別委員会",
        chair: input.chair,
        viceChair: input.viceChair ?? null,
        members: input.names.filter((name) => name !== input.chair && name !== input.viceChair),
      },
    ],
  };
}

/** 平成18〜22年の予算・決算特別委員会（本会議の指名と、特別委員会第1日の正副委員長の互選） */
const earlySpecial = (
  selectedOn: string,
  sessionKey: string,
  committee: "予算特別委員会" | "決算特別委員会",
  occasion: string,
  names: readonly string[],
  chair: string,
  viceChair: string
) =>
  specialCommittee({ selectedOn, sessionKey, committee, occasion, names, chair, viceChair, chairElectedInCommittee: true });

export const KASAMA_COMMITTEE_ROSTERS: readonly RosterSnapshot[] = [
  // 合併直後（在任特例の53人）。議長が会議録で全員の名前を読み上げている。正副委員長は翌日の諸般の報告の資料（2026-11-27）
  {
    selectedOn: "2006-04-04",
    sessionKey: "h18-1-rinji",
    occasion: "平成18年3月19日の合併の後、最初の議会（第1回臨時会）。旧1市2町の議員がそのまま在任（在任特例）",
    source: {
      kind: "会議録",
      note: "2006-04-04 の本会議で議長が委員を指名（議席番号つきで読み上げ）。正副委員長は 2006-04-05 の諸般の報告で配られた「正副委員長名簿」",
    },
    committees: [
      {
        committee: "総務委員会",
        kind: "常任委員会",
        chair: "石﨑勝三",
        viceChair: "西山猛",
        members: [
          "蛯澤幸一", "佐宗裕子", "成田正", "村上武", "海老澤勝", "菅原毅", "村田定男",
          "町田征久", "野原義昭", "大貫千尋", "柴沼広", "山口滋雄",
        ],
      },
      {
        committee: "文教厚生委員会",
        kind: "常任委員会",
        chair: "斉藤清英",
        viceChair: "石田安夫",
        members: [
          "野口圓", "石松俊雄", "畑岡進", "飯田正憲", "上野龍一", "川澄清子", "大関久義",
          "杉山一秀", "小薗江一三", "須藤勝雄", "海老澤勝男",
        ],
      },
      {
        committee: "産業経済委員会",
        kind: "常任委員会",
        chair: "萩原瑞子",
        viceChair: "鹿志村清一",
        members: [
          "金澤克彦", "鈴木裕士", "鈴木貞夫", "上野登", "箱田信夫", "宮本曻", "小磯章一",
          "枝川永男", "市村博之", "石田好一", "竹江浩",
        ],
      },
      {
        committee: "土木建設委員会",
        kind: "常任委員会",
        chair: "常井茂男",
        viceChair: "鈴木努",
        members: [
          "藤枝浩", "中澤猛", "川﨑幸助", "阿内武臣", "髙安勝美", "横倉きん", "赤津榮之",
          "渡辺浩一", "常井好美", "藤枝一弘", "小池忠",
        ],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "須藤勝雄",
        viceChair: "石田好一",
        members: ["畑岡進", "上野龍一", "中澤猛", "菅原毅", "渡辺浩一", "柴沼広", "常井好美"],
      },
      {
        committee: "笠間市政治倫理調査特別委員会",
        kind: "特別委員会",
        chair: "小池忠",
        viceChair: "市村博之",
        members: ["野口圓", "石松俊雄", "鹿志村清一", "海老澤勝", "萩原瑞子", "斉藤清英", "山口滋雄"],
      },
      {
        committee: "議会だより編集委員会",
        kind: "議会だより編集委員会",
        chair: "杉山一秀",
        viceChair: "川澄清子",
        members: ["鹿志村清一", "佐宗裕子", "鈴木努", "鈴木裕士", "成田正", "野口圓", "村上武"],
        // 名前は ChatGPT の書き起こしを運営者が紙面で確認した（2026-11-27）。作業の記録は画面に出さないのでコメントに置く
        note:
          "選任の日は分からない（当時は議会の正式な場ではなく、会議録に記録が無い）。名前は議会だより創刊号〜第3号の裏表紙「編集後記」の欄",
      },
    ],
  },
  earlySpecial(
    "2006-06-12", "h18-1-teirei", "予算特別委員会", "平成18年度の当初予算の審査のため（第1回定例会。15人）",
    ["鈴木努", "金澤克彦", "成田正", "鈴木貞夫", "西山猛", "石松俊雄", "鹿志村清一", "海老澤勝",
      "萩原瑞子", "飯田正憲", "川澄清子", "横倉きん", "町田征久", "杉山一秀", "柴沼広"],
    "杉山一秀", "海老澤勝"
  ),
  earlySpecial(
    "2006-09-08", "h18-2-teirei", "決算特別委員会", "平成17年度の決算（旧1市2町と合併後の笠間市）の審査のため（第2回定例会。15人）",
    ["石田安夫", "蛯澤幸一", "佐宗裕子", "藤枝浩", "鈴木裕士", "枝川永男", "市村博之", "石田好一",
      "赤津榮之", "斉藤清英", "小薗江一三", "常井茂男", "常井好美", "山口滋雄", "小池忠"],
    "常井茂男", "斉藤清英"
  ),
  // 平成18年第2回定例会（9月8日、会議録第2号）。住民の直接請求で市長が出した議案第87号（議員定数条例）を
  // 審査するため、16人の特別委員会を設けて付託した。委員は議長の指名（会議録の読み上げのまま。
  // 「赤津榮之焏」は会議録の文字が崩れているので、ほかの名簿と同じ「赤津榮之」にした）。
  // 委員長は第3回定例会の初日（11月15日）に委員長報告をした海老澤勝男。副委員長は会議録にも
  // 議会だより第3・4号にも見当たらないので不明（運営者の判断で「不明」として載せる。2026-11-28）
  specialCommittee({
    selectedOn: "2006-09-08",
    sessionKey: "h18-2-teirei",
    committee: "議員定数等調査特別委員会",
    occasion: "住民の直接請求による議員定数条例（議案第87号）の審査のため（第2回定例会。16人）",
    names: [
      "市村博之", "阿内武臣", "箱田信夫", "常井茂男", "石田好一", "常井好美", "萩原瑞子", "赤津榮之",
      "斉藤清英", "野原義昭", "石田安夫", "村田定男", "海老澤勝男", "柴沼広", "畑岡進", "山口滋雄",
    ],
    chair: "海老澤勝男",
    chairSourceNote:
      "委員長は 2006-11-15 の本会議で委員長報告をした議員。副委員長は会議録・議会だよりに見当たらず不明",
  }),
  // 名前は議会だよりのPDFを ChatGPT に書き起こしてもらい、PDFから抜き出した文字と1人ずつ照らし合わせた（2026-11-26）
  // 議会だより編集委員会は、各号の裏表紙「編集後記」の欄にも委員の名前が載っている。第5〜9・11号はこの名簿のまま、
  // 第12〜19号は平成20年12月の名簿のまま、第20号は平成23年1月の名簿のままで、任期の途中の入れ替わりは無かった
  // （ChatGPT の書き起こしを PDF の文字と照合。2026-11-27。第10号は見ていない）
  {
    selectedOn: "2007-01-05",
    sessionKey: "h19-1-rinji",
    occasion: "平成18年12月の市議会議員一般選挙（合併後初めて）の後、最初の議会（第1回臨時会）",
    source: {
      kind: "議会だより",
      issue: 4,
      pages: [3, 4],
      url: "https://www.city.kasama.lg.jp/page/page000139.html",
    },
    committees: [
      {
        committee: "総務委員会",
        kind: "常任委員会",
        chair: "海老澤勝",
        viceChair: "石田安夫",
        members: ["蛯澤幸一", "西山猛", "横倉きん", "大関久義", "市村博之"],
      },
      {
        committee: "産業経済委員会",
        kind: "常任委員会",
        chair: "上野登",
        viceChair: "野口圓",
        members: ["小磯節子", "村上典男", "石松俊雄", "小薗江一三", "石﨑勝三"],
      },
      {
        committee: "文教厚生委員会",
        kind: "常任委員会",
        chair: "海老澤勝男",
        viceChair: "杉山一秀",
        members: ["畑岡進", "萩原瑞子", "町田征久", "須藤勝雄", "竹江浩"],
      },
      {
        committee: "土木建設委員会",
        kind: "常任委員会",
        chair: "常井好美",
        viceChair: "藤枝浩",
        members: ["鈴木裕士", "鈴木貞夫", "中澤猛", "野原義昭", "柴沼広"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "市村博之",
        viceChair: "柴沼広",
        members: ["畑岡進", "小薗江一三", "須藤勝雄", "竹江浩", "常井好美", "海老澤勝男"],
      },
      {
        committee: "議会だより編集委員会",
        kind: "議会だより編集委員会",
        chair: "町田征久",
        viceChair: "鈴木裕士",
        members: ["石田安夫", "野口圓", "鈴木貞夫", "西山猛", "横倉きん", "杉山一秀"],
      },
    ],
    outsideCouncilPosts: [
      { body: "水戸地方広域市町村圏事務組合議会", posts: ["小磯節子", "横倉きん"].map(unionMember) },
      {
        body: "茨城地方広域環境事務組合議会",
        posts: ["鈴木裕士", "町田征久", "大関久義", "柴沼広", "竹江浩", "海老澤勝男"].map(unionMember),
      },
      {
        body: "笠間・水戸環境組合議会",
        posts: ["海老澤勝", "上野登", "須藤勝雄", "常井好美"].map(unionMember),
      },
      {
        body: "筑北環境衛生組合議会",
        posts: ["石田安夫", "鈴木貞夫", "中澤猛", "杉山一秀"].map(unionMember),
      },
      {
        body: "笠間地方広域事務組合議会",
        posts: ["野口圓", "藤枝浩", "西山猛", "石松俊雄", "横倉きん", "野原義昭"].map(unionMember),
      },
      { body: "笠間市監査委員", posts: [member("大関久義")] },
      { body: "男女共同参画審議会", posts: [member("横倉きん")] },
      {
        body: "笠間市社会福祉協議会",
        posts: [
          { role: "理事", name: "石﨑勝三" },
          { role: "評議員", name: "畑岡進" },
        ],
      },
      { body: "保育料審議会", posts: [member("海老澤勝男")] },
      { body: "民生委員推薦会", posts: ["海老澤勝男", "石﨑勝三"].map(member) },
      { body: "ねんりんピック茨城実行委員会", posts: [{ role: "副会長", name: "石﨑勝三" }] },
      {
        body: "国民健康保険運営協議会",
        posts: ["石田安夫", "野口圓", "海老澤勝", "杉山一秀", "須藤勝雄", "竹江浩"].map(member),
      },
      { body: "交通安全対策協議会", posts: [member("中澤猛")] },
      { body: "次世代育成支援対策地域協議会", posts: [member("海老澤勝男")] },
      {
        body: "（財）笠間市開発公社",
        posts: [
          { role: "理事", name: "蛯澤幸一" },
          { role: "理事", name: "中澤猛" },
          { role: "監事", name: "野原義昭" },
          { role: "評議員", name: "野口圓" },
          { role: "評議員", name: "萩原瑞子" },
        ],
      },
      { body: "行政改革推進委員会", posts: [member("須藤勝雄")] },
      {
        body: "都市計画審議会",
        posts: ["西山猛", "村上典男", "畑岡進", "常井好美"].map(member),
      },
      {
        body: "総合計画審議会",
        posts: ["蛯澤幸一", "鈴木貞夫", "大関久義", "市村博之"].map(member),
      },
      {
        body: "下水道審議会",
        posts: ["藤枝浩", "鈴木裕士", "村上典男", "杉山一秀", "小薗江一三", "竹江浩"].map(member),
      },
      { body: "水道運営審議会", posts: ["鈴木貞夫", "海老澤勝男"].map(member) },
    ],
  },
  specialCommittee({
    selectedOn: "2007-03-09",
    sessionKey: "h19-1-teirei",
    committee: "議員定数等調査特別委員会",
    occasion: "議員の定数などを調べるため（第1回定例会。委員会提出議案第1号で設置、12人）",
    names: [
      "石田安夫", "蛯澤幸一", "西山猛", "畑岡進", "須藤勝雄", "竹江浩",
      "野口圓", "石松俊雄", "上野登", "藤枝浩", "鈴木裕士", "中澤猛",
    ],
    // 平成19年第4回定例会の初日（12月3日）、委員会提出議案第5号（議員定数条例の改正）を
    // 「議員定数等調査特別委員会委員長 竹江浩君」として説明している（会議録第1号）。
    // 正副委員長は かさま市議会だより第5号 P4「議員定数等調査特別委員会を設置」の記事に
    // 「委員長：竹江浩、副委員長：藤枝浩」とある（紙面の画像で確かめた。2026-11-28）
    chair: "竹江浩",
    viceChair: "藤枝浩",
    chairSourceNote:
      "正副委員長は かさま市議会だより第5号 P4 の記事による（委員長の竹江浩は 2007-12-03 の本会議でも委員長として議案を説明している）",
  }),
  earlySpecial(
    "2007-03-09", "h19-1-teirei", "予算特別委員会", "平成19年度の当初予算の審査のため（第1回定例会）",
    ["市村博之", "横倉きん", "竹江浩", "萩原瑞子", "上野登", "野口圓", "常井好美", "藤枝浩"],
    "常井好美", "藤枝浩"
  ),
  earlySpecial(
    "2007-09-06", "h19-3-teirei", "決算特別委員会", "平成18年度の決算の審査のため（第3回定例会）",
    ["西山猛", "蛯澤幸一", "杉山一秀", "畑岡進", "野口圓", "石松俊雄", "鈴木裕士", "藤枝浩"],
    "畑岡進", "藤枝浩"
  ),
  earlySpecial(
    "2008-03-06", "h20-1-teirei", "予算特別委員会", "平成20年度の当初予算の審査のため（第1回定例会）",
    ["西山猛", "横倉きん", "須藤勝雄", "町田征久", "村上典男", "小磯節子", "常井好美", "藤枝浩"],
    "須藤勝雄", "小磯節子"
  ),
  earlySpecial(
    "2008-09-04", "h20-3-teirei", "決算特別委員会", "平成19年度の決算の審査のため（第3回定例会）",
    ["石田安夫", "西山猛", "海老澤勝男", "竹江浩", "野口圓", "上野登", "鈴木裕士", "藤枝浩"],
    "海老澤勝男", "西山猛"
  ),
  // 委員長は平成22年9月17日の調査報告をした議員。設置のときからずっと委員長だったかは会議録で確かめていない
  specialCommittee({
    selectedOn: "2008-09-19",
    sessionKey: "h20-3-teirei",
    committee: "指定管理者制度に関する調査特別委員会",
    occasion: "指定管理者制度を調べるため（第3回定例会。議員提出議案第2号で設置、12人。平成22年9月の調査報告で終わり）",
    names: [
      "海老澤勝", "大関久義", "西山猛", "海老澤勝男", "竹江浩", "須藤勝雄",
      "石松俊雄", "村上典男", "野口圓", "常井好美", "藤枝浩", "中澤猛",
    ],
    chair: "大関久義",
    chairReportedOn: "2010-09-17",
  }),
  {
    selectedOn: "2008-12-16",
    sessionKey: "h20-4-teirei",
    occasion:
      "任期の途中の選び直し（第4回定例会。12月16日に正副議長の選挙と常任委員会・議会運営委員会委員の選任。会議録第6号で確認）",
    source: {
      kind: "議会だより",
      issue: 12,
      pages: [5, 6],
      url: "https://www.city.kasama.lg.jp/page/page000096.html",
    },
    committees: [
      {
        committee: "総務委員会",
        kind: "常任委員会",
        chair: "西山猛",
        viceChair: "蛯澤幸一",
        members: ["鈴木貞夫", "上野登", "常井好美", "海老澤勝男", "市村博之"],
      },
      {
        committee: "産業経済委員会",
        kind: "常任委員会",
        chair: "杉山一秀",
        viceChair: "野口圓",
        members: ["石松俊雄", "萩原瑞子", "中澤猛", "大関久義", "石﨑勝三"],
      },
      {
        committee: "文教厚生委員会",
        kind: "常任委員会",
        chair: "畑岡進",
        viceChair: "石田安夫",
        members: ["村上典男", "海老澤勝", "横倉きん", "須藤勝雄", "竹江浩"],
      },
      {
        committee: "土木建設委員会",
        kind: "常任委員会",
        chair: "藤枝浩",
        viceChair: "鈴木裕士",
        members: ["小磯節子", "町田征久", "野原義昭", "柴沼広", "小薗江一三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "海老澤勝男",
        viceChair: "柴沼広",
        members: ["西山猛", "村上典男", "萩原瑞子", "大関久義", "野原義昭", "須藤勝雄"],
      },
      {
        committee: "議会だより編集委員会",
        kind: "議会だより編集委員会",
        chair: "萩原瑞子",
        viceChair: "小磯節子",
        members: ["石松俊雄", "上野登", "横倉きん", "大関久義", "杉山一秀", "小薗江一三"],
      },
    ],
    outsideCouncilPosts: [
      { body: "水戸地方広域市町村圏事務組合議会", posts: ["鈴木貞夫", "大関久義"].map(unionMember) },
      {
        body: "笠間地方広域事務組合議会",
        posts: ["藤枝浩", "萩原瑞子", "中澤猛", "上野登", "杉山一秀", "常井好美"].map(unionMember),
      },
      {
        body: "笠間・水戸環境組合議会",
        posts: ["石田安夫", "西山猛", "石松俊雄", "海老澤勝"].map(unionMember),
      },
      {
        body: "茨城地方広域環境事務組合議会",
        posts: ["大関久義", "柴沼広", "竹江浩", "海老澤勝男"].map(unionMember),
      },
      {
        body: "筑北環境衛生組合議会",
        posts: ["石田安夫", "蛯澤幸一", "鈴木貞夫", "杉山一秀"].map(unionMember),
      },
      { body: "笠間市監査委員", posts: [member("石﨑勝三")] },
      {
        body: "（財）笠間市開発公社",
        posts: [
          { role: "理事", name: "蛯澤幸一" },
          { role: "理事", name: "野原義昭" },
          { role: "評議員", name: "石田安夫" },
          { role: "評議員", name: "鈴木貞夫" },
          { role: "監事", name: "畑岡進" },
        ],
      },
      {
        body: "笠間市社会福祉協議会",
        posts: [
          { role: "理事", name: "畑岡進" },
          { role: "評議員", name: "須藤勝雄" },
        ],
      },
      { body: "下水道審議会", posts: ["野口圓", "鈴木裕士", "横倉きん"].map(member) },
      { body: "水道運営審議会", posts: ["上野登", "常井好美"].map(member) },
      { body: "行政改革推進委員会", posts: [member("村上典男")] },
      { body: "交通安全対策協議会", posts: [member("中澤猛")] },
      { body: "高齢者福祉計画・介護保険事業計画策定委員会", posts: [member("畑岡進")] },
      { body: "民生委員推薦会", posts: ["市村博之", "畑岡進"].map(member) },
      { body: "男女共同参画審議会", posts: [member("小磯節子")] },
      {
        body: "国民健康保険運営協議会",
        posts: ["鈴木裕士", "海老澤勝", "横倉きん", "杉山一秀", "須藤勝雄", "海老澤勝男"].map(member),
      },
      { body: "公共事業再評価委員会", posts: [member("藤枝浩")] },
      {
        body: "都市計画審議会",
        posts: ["西山猛", "小薗江一三", "竹江浩", "常井好美"].map(member),
      },
      { body: "スポーツ振興審議会", posts: [member("畑岡進")] },
      { body: "地域公共交通会議", posts: [member("市村博之")] },
      { body: "次世代育成支援対策地域協議会", posts: [member("畑岡進")] },
    ],
  },
  earlySpecial(
    "2009-03-05", "h21-1-teirei", "予算特別委員会", "平成21年度の当初予算の審査のため（第1回定例会）",
    ["蛯澤幸一", "上野登", "横倉きん", "竹江浩", "大関久義", "萩原瑞子", "小磯節子", "藤枝浩"],
    "上野登", "藤枝浩"
  ),
  specialCommittee({
    selectedOn: "2009-06-19",
    sessionKey: "h21-2-teirei",
    committee: "指定管理者制度に関する調査特別委員会",
    occasion: "村上典男の議員辞職で1人欠けたので、鈴木貞夫を委員に（第2回定例会）",
    names: [
      "海老澤勝", "大関久義", "西山猛", "海老澤勝男", "竹江浩", "須藤勝雄",
      "石松俊雄", "鈴木貞夫", "野口圓", "常井好美", "藤枝浩", "中澤猛",
    ],
    chair: "大関久義",
    chairReportedOn: "2010-09-17",
  }),
  earlySpecial(
    "2009-09-03", "h21-3-teirei", "決算特別委員会", "平成20年度の決算の審査のため（第3回定例会）",
    ["野口圓", "鈴木裕士", "鈴木貞夫", "海老澤勝", "杉山一秀", "小薗江一三", "須藤勝雄", "常井好美"],
    "常井好美", "海老澤勝"
  ),
  earlySpecial(
    "2010-03-04", "h22-1-teirei", "予算特別委員会", "平成22年度の当初予算の審査のため（第1回定例会）",
    ["常井好美", "海老澤勝男", "石田安夫", "畑岡進", "石松俊雄", "大関久義", "小磯節子", "町田征久"],
    "石松俊雄", "常井好美"
  ),
  // 平成20年12月の名簿からの入れ替わり（会議録）:
  // - 村上典男が平成21年6月19日に辞職（文教厚生委員会と議会運営委員会が1人欠ける）。6月の第2回定例会で議会運営委員会に竹江浩
  // - 竹江浩が議会運営委員会委員を辞め、平成22年3月2日に海老澤勝（第1回定例会）
  // - 平成22年の補欠選挙で当選した飯田正憲を、6月1日に文教厚生委員会に（第2回定例会）
  // 正副委員長が代わったという記録は会議録に無いので、平成20年12月のまま。議会だより編集委員会と議会の外の役職は分からないので書かない
  {
    selectedOn: "2010-06-01",
    sessionKey: "h22-2-teirei",
    occasion: "補欠選挙で当選した飯田正憲を文教厚生委員会に（第2回定例会）。それまでの入れ替わりも反映した、この日の常任委員会と議会運営委員会",
    source: {
      kind: "会議録",
      note: "平成20年12月の名簿（議会だより第12号）に、2009-06-19（村上典男の辞職と議会運営委員会委員の選任）、2010-03-02（議会運営委員会委員の選任）、2010-06-01（常任委員会委員の選任）の会議録の入れ替わりを当てはめた",
    },
    committees: [
      {
        committee: "総務委員会",
        kind: "常任委員会",
        chair: "西山猛",
        viceChair: "蛯澤幸一",
        members: ["鈴木貞夫", "上野登", "常井好美", "海老澤勝男", "市村博之"],
      },
      {
        committee: "産業経済委員会",
        kind: "常任委員会",
        chair: "杉山一秀",
        viceChair: "野口圓",
        members: ["石松俊雄", "萩原瑞子", "中澤猛", "大関久義", "石﨑勝三"],
      },
      {
        committee: "文教厚生委員会",
        kind: "常任委員会",
        chair: "畑岡進",
        viceChair: "石田安夫",
        members: ["海老澤勝", "横倉きん", "須藤勝雄", "竹江浩", "飯田正憲"],
      },
      {
        committee: "土木建設委員会",
        kind: "常任委員会",
        chair: "藤枝浩",
        viceChair: "鈴木裕士",
        members: ["小磯節子", "町田征久", "野原義昭", "柴沼広", "小薗江一三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "海老澤勝男",
        viceChair: "柴沼広",
        members: ["西山猛", "萩原瑞子", "大関久義", "野原義昭", "須藤勝雄", "海老澤勝"],
      },
    ],
  },
  earlySpecial(
    "2010-09-03", "h22-3-teirei", "決算特別委員会", "平成21年度の決算の審査のため（第3回定例会）",
    ["野口圓", "鈴木裕士", "海老澤勝", "町田征久", "杉山一秀", "須藤勝雄", "常井好美", "海老澤勝男"],
    "海老澤勝", "鈴木裕士"
  ),
  {
    selectedOn: "2011-01-05",
    sessionKey: "h23-1-rinji",
    occasion: "平成22年12月の市議会議員一般選挙の後、最初の議会（第1回臨時会）",
    source: {
      kind: "議会だより",
      issue: 20,
      pages: [4, 5, 6, 7],
      url: "https://www.city.kasama.lg.jp/page/page000048.html",
    },
    committees: [
      {
        committee: "総務委員会",
        kind: "常任委員会",
        chair: "蛯澤幸一",
        viceChair: "上野登",
        members: ["畑岡洋二", "藤枝浩", "横倉きん", "柴沼広"],
      },
      {
        committee: "文教厚生委員会",
        kind: "常任委員会",
        chair: "石松俊雄",
        viceChair: "小磯節子",
        members: ["石田安夫", "鈴木貞夫", "萩原瑞子", "中澤猛"],
      },
      {
        committee: "産業経済委員会",
        kind: "常任委員会",
        chair: "野口圓",
        viceChair: "飯田正憲",
        members: ["橋本良一", "鹿志村清一", "海老澤勝", "町田征久"],
      },
      {
        committee: "土木建設委員会",
        kind: "常任委員会",
        chair: "西山猛",
        viceChair: "鈴木裕士",
        members: ["大関久義", "市村博之", "小薗江一三", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "藤枝浩",
        viceChair: "石松俊雄",
        members: ["飯田正憲", "野口圓", "鈴木貞夫", "西山猛", "上野登", "大関久義"],
      },
      {
        committee: "議会だより編集委員会",
        kind: "議会だより編集委員会",
        chair: "鈴木貞夫",
        viceChair: "橋本良一",
        members: ["畑岡洋二", "鹿志村清一", "野口圓", "大関久義"],
      },
    ],
    outsideCouncilPosts: [
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("萩原瑞子")] },
      {
        body: "水戸地方広域市町村圏事務組合議会（ひぬま荘）",
        posts: ["鹿志村清一", "鈴木裕士"].map(unionMember),
      },
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["橋本良一", "小磯節子", "飯田正憲", "蛯澤幸一", "野口圓", "横倉きん"].map(unionMember),
      },
      {
        body: "筑北環境衛生組合議会（し尿処理）",
        posts: ["石田安夫", "蛯澤幸一", "鈴木貞夫", "小薗江一三"].map(unionMember),
      },
      {
        body: "笠間・水戸環境組合議会（ごみ処理）",
        posts: ["西山猛", "石松俊雄", "上野登", "町田征久"].map(unionMember),
      },
      {
        body: "茨城地方広域環境事務組合議会（し尿処理）",
        posts: ["鈴木裕士", "萩原瑞子", "大関久義", "石﨑勝三"].map(unionMember),
      },
      { body: "笠間市監査委員", posts: [member("中澤猛")] },
      {
        body: "（財）笠間市開発公社",
        posts: [
          { role: "理事", name: "石田安夫" },
          { role: "理事", name: "蛯澤幸一" },
          { role: "監事", name: "畑岡洋二" },
          { role: "評議員", name: "鈴木貞夫" },
          { role: "評議員", name: "萩原瑞子" },
        ],
      },
      { body: "水道運営審議会", posts: ["飯田正憲", "蛯澤幸一"].map(member) },
      {
        body: "国民健康保険運営協議会",
        posts: ["小磯節子", "鹿志村清一", "鈴木裕士", "横倉きん"].map(member),
      },
      { body: "防災会議", posts: [member("柴沼広")] },
      { body: "環境審議会", posts: ["小磯節子", "萩原瑞子"].map(member) },
      { body: "次世代育成支援対策地域協議会", posts: [member("石松俊雄")] },
      { body: "高齢者福祉計画・介護保険事業計画策定委員会", posts: [member("鈴木貞夫")] },
      { body: "市立小中学校学区審議会", posts: ["柴沼広", "中澤猛"].map(member) },
      { body: "農政推進協議会", posts: [member("町田征久")] },
      { body: "農産品ブランド化推進協議会", posts: [member("鹿志村清一")] },
      { body: "下水道審議会", posts: ["野口圓", "鈴木裕士", "鈴木貞夫"].map(member) },
      { body: "行政改革推進委員会", posts: [member("西山猛")] },
      { body: "男女共同参画審議会", posts: [member("萩原瑞子")] },
      {
        body: "都市計画審議会",
        posts: ["飯田正憲", "蛯澤幸一", "鈴木貞夫", "市村博之"].map(member),
      },
      { body: "地域公共交通会議", posts: [member("柴沼広")] },
      { body: "民生委員推薦会", posts: ["柴沼広", "石松俊雄"].map(member) },
      {
        body: "笠間市社会福祉協議会",
        posts: [
          { role: "理事", name: "石松俊雄" },
          { role: "評議員", name: "萩原瑞子" },
        ],
      },
      { body: "スポーツ振興審議会", posts: [member("石田安夫")] },
      { body: "資料館運営委員会", posts: [member("石田安夫")] },
      { body: "農業振興地域整備促進協議会", posts: [member("橋本良一")] },
      { body: "水田農業推進協議会", posts: [{ role: "会員", name: "海老澤勝" }] },
    ],
  },
  specialCommittee({
    selectedOn: "2011-03-03",
    sessionKey: "h23-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成23年度の当初予算の審査のため（第1回定例会）",
    names: ["蛯澤幸一", "畑岡洋二", "小磯節子", "萩原瑞子", "鹿志村清一", "橋本良一", "西山猛", "大関久義"],
    chair: "大関久義",
    chairReportedOn: "2011-03-18",
  }),
  specialCommittee({
    selectedOn: "2011-09-05",
    sessionKey: "h23-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成22年度の決算の審査のため（第3回定例会）",
    names: ["飯田正憲", "蛯澤幸一", "野口圓", "藤枝浩", "鈴木裕士", "石松俊雄", "萩原瑞子", "市村博之"],
    chair: "石松俊雄",
    chairReportedOn: "2011-09-16",
  }),
  specialCommittee({
    selectedOn: "2012-03-02",
    sessionKey: "h24-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成24年度の当初予算の審査のため（第1回定例会）",
    names: ["畑岡洋二", "橋本良一", "小磯節子", "石田安夫", "蛯澤幸一", "野口圓", "鈴木裕士", "大関久義"],
    chair: "野口圓",
    chairReportedOn: "2012-03-16",
  }),
  specialCommittee({
    selectedOn: "2012-09-06",
    sessionKey: "h24-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成23年度の決算の審査のため（第3回定例会）",
    names: ["畑岡洋二", "橋本良一", "鹿志村清一", "蛯澤幸一", "鈴木裕士", "鈴木貞夫", "萩原瑞子", "市村博之"],
    chair: "萩原瑞子",
    chairReportedOn: "2012-09-21",
  }),
  {
    selectedOn: "2012-12-18",
    sessionKey: "h24-4-teirei",
    occasion: "議長・副議長の交代（第4回定例会の最終日）",
    source: {
      kind: "議会だより",
      issue: 28,
      pages: [5, 6],
      url: "https://www.city.kasama.lg.jp/page/page003025.html",
    },
    committees: [
      {
        committee: "総務委員会",
        kind: "常任委員会",
        chair: "海老澤勝",
        viceChair: "飯田正憲",
        members: ["野口圓", "藤枝浩", "町田征久", "柴沼広"],
      },
      {
        committee: "文教厚生委員会",
        kind: "常任委員会",
        chair: "萩原瑞子",
        viceChair: "横倉きん",
        members: ["石田安夫", "石松俊雄", "市村博之", "小薗江一三"],
      },
      {
        committee: "産業経済委員会",
        kind: "常任委員会",
        chair: "小磯節子",
        viceChair: "橋本良一",
        members: ["畑岡洋二", "蛯澤幸一", "鈴木裕士", "鈴木貞夫"],
      },
      {
        committee: "土木建設委員会",
        kind: "常任委員会",
        chair: "西山猛",
        viceChair: "上野登",
        members: ["鹿志村清一", "大関久義", "中澤猛", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "蛯澤幸一",
        viceChair: "横倉きん",
        members: ["橋本良一", "野口圓", "西山猛", "石松俊雄", "大関久義", "柴沼広"],
      },
      {
        committee: "議会だより編集委員会",
        kind: "議会だより編集委員会",
        chair: "鹿志村清一",
        viceChair: "畑岡洋二",
        members: ["橋本良一", "鈴木貞夫", "西山猛", "町田征久"],
      },
    ],
    outsideCouncilPosts: [
      { body: "笠間市監査委員", posts: [member("柴沼広")] },
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("町田征久")] },
      { body: "農業委員会", posts: [member("町田征久")] },
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["畑岡洋二", "橋本良一", "飯田正憲", "鹿志村清一", "蛯澤幸一", "横倉きん"].map(unionMember),
      },
      {
        body: "筑北環境衛生組合議会（し尿処理）",
        posts: ["畑岡洋二", "石田安夫", "蛯澤幸一", "鈴木貞夫"].map(unionMember),
      },
      {
        body: "笠間・水戸環境組合議会（ごみ処理）",
        posts: ["野口圓", "石松俊雄", "海老澤勝", "上野登"].map(unionMember),
      },
      {
        body: "茨城地方広域環境事務組合議会（し尿処理）",
        posts: ["西山猛", "大関久義", "柴沼広", "石﨑勝三"].map(unionMember),
      },
      {
        body: "笠間市社会福祉協議会",
        posts: [
          { role: "理事", name: "萩原瑞子" },
          { role: "評議員", name: "横倉きん" },
        ],
      },
      { body: "国民健康保険運営協議会", posts: ["鈴木裕士", "萩原瑞子"].map(member) },
      { body: "笠間市地域公共交通会議", posts: [member("小薗江一三")] },
      { body: "資料館運営委員会", posts: [member("市村博之")] },
      { body: "笠間市防災会議", posts: [member("小薗江一三")] },
      { body: "高齢者福祉計画・介護保険事業計画策定委員会", posts: [member("横倉きん")] },
      { body: "笠間市民生委員推薦会", posts: ["萩原瑞子", "小薗江一三"].map(member) },
      { body: "茨城中央地域農業振興協議会", posts: [member("小磯節子")] },
      { body: "農政推進協議会", posts: [member("畑岡洋二")] },
      { body: "農業再生協議会", posts: [{ role: "会員", name: "蛯澤幸一" }] },
      { body: "農産品ブランド化推進協議会", posts: [member("橋本良一")] },
      {
        body: "（財）笠間市開発公社",
        posts: [
          { role: "理事", name: "石田安夫" },
          { role: "理事", name: "蛯澤幸一" },
          { role: "監事", name: "萩原瑞子" },
          { role: "評議員", name: "畑岡洋二" },
          { role: "評議員", name: "鈴木貞夫" },
        ],
      },
      {
        body: "都市計画審議会",
        posts: ["鈴木貞夫", "町田征久", "大関久義", "市村博之"].map(member),
      },
      { body: "下水道審議会", posts: ["野口圓", "鈴木裕士", "鈴木貞夫"].map(member) },
      { body: "水道運営審議会", posts: ["飯田正憲", "鹿志村清一"].map(member) },
      { body: "環境審議会", posts: ["石松俊雄", "横倉きん"].map(member) },
      { body: "笠間市交通安全対策協議会", posts: ["小磯節子", "中澤猛"].map(member) },
      { body: "行政改革推進委員会", posts: [member("飯田正憲")] },
      { body: "男女共同参画審議会", posts: [member("横倉きん")] },
      { body: "農業振興地域整備促進協議会", posts: [member("鈴木裕士")] },
      { body: "都市計画道路再検討委員会", posts: [member("西山猛")] },
      { body: "スポーツ推進審議会", posts: [member("石田安夫")] },
    ],
  },
  specialCommittee({
    selectedOn: "2013-03-04",
    sessionKey: "h25-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成25年度の当初予算の審査のため（第1回定例会）",
    names: ["畑岡洋二", "飯田正憲", "鹿志村清一", "鈴木裕士", "海老澤勝", "萩原瑞子", "横倉きん", "大関久義"],
    chair: "大関久義",
    chairReportedOn: "2013-03-18",
  }),
  {
    selectedOn: "2013-03-18",
    sessionKey: "h25-1-teirei",
    occasion: "議員提出議案第1号で議会改革活性化特別委員会を設置（第1回定例会の最終日）",
    source: {
      kind: "会議録",
      note: "2013-03-18 の本会議で議長が12人を指名",
    },
    committees: [
      {
        committee: "議会改革活性化特別委員会",
        kind: "特別委員会",
        chair: null,
        viceChair: null,
        members: [
          "小磯節子", "飯田正憲", "蛯澤幸一", "野口圓", "西山猛", "石松俊雄",
          "海老澤勝", "萩原瑞子", "横倉きん", "町田征久", "大関久義", "市村博之",
        ],
        note: "本会議で委員長として報告したのは、2013-09-20 は西山猛、2014-06-03 は野口圓。委員長が代わった経緯はまだ確かめていない",
      },
    ],
  },
  specialCommittee({
    selectedOn: "2013-09-05",
    sessionKey: "h25-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成24年度の決算の審査のため（第3回定例会）",
    names: ["小磯節子", "野口圓", "鈴木貞夫", "西山猛", "海老澤勝", "萩原瑞子", "横倉きん", "大関久義"],
    chair: "海老澤勝",
    chairReportedOn: "2013-09-20",
  }),
  specialCommittee({
    selectedOn: "2014-02-27",
    sessionKey: "h26-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成26年度の当初予算の審査のため（第1回定例会）",
    names: ["畑岡洋二", "鹿志村清一", "蛯澤幸一", "野口圓", "海老澤勝", "萩原瑞子", "横倉きん", "大関久義"],
    chair: "野口圓",
    chairReportedOn: "2014-03-14",
  }),
  {
    // 選任した日は資料に無い。補欠選挙（2014-04-13）の後、議会だより第33号（2014年5月ごろ発行）までに決まっている。
    // 臨時会は無く、会議録に選任の記録は無い
    selectedOn: "2014-04-13",
    sessionKey: "h26-2-teirei",
    occasion:
      "上野登（2013-11-30 辞職）・西山猛（2014-03-17 辞職）の後、補欠選挙で当選した大貫千尋・菅井信が委員会に入った",
    source: {
      kind: "議会だより",
      issue: 33,
      pages: [8, 20],
      url: "https://www.city.kasama.lg.jp/page/page005176.html",
    },
    committees: [
      {
        committee: "総務委員会",
        kind: "常任委員会",
        chair: "海老澤勝",
        viceChair: "飯田正憲",
        members: ["野口圓", "藤枝浩", "町田征久", "柴沼広"],
        note: "議会だより第33号に変更の記載が無いので、平成24年12月の名簿のまま",
      },
      {
        committee: "文教厚生委員会",
        kind: "常任委員会",
        chair: "萩原瑞子",
        viceChair: "横倉きん",
        members: ["石田安夫", "石松俊雄", "市村博之", "小薗江一三"],
        note: "議会だより第33号に変更の記載が無いので、平成24年12月の名簿のまま",
      },
      {
        committee: "産業経済委員会",
        kind: "常任委員会",
        chair: "小磯節子",
        viceChair: "橋本良一",
        members: ["畑岡洋二", "蛯澤幸一", "鈴木裕士", "鈴木貞夫"],
        note: "議会だより第33号に変更の記載が無いので、平成24年12月の名簿のまま",
      },
      {
        committee: "土木建設委員会",
        kind: "常任委員会",
        chair: "大関久義",
        viceChair: null,
        members: ["鹿志村清一", "中澤猛", "石﨑勝三", "菅井信", "大貫千尋"],
        note:
          "委員長だった西山猛と副委員長だった上野登が辞職し、大貫千尋・菅井信が入った（議会だより第33号8ページ「所属常任委員会」）。委員長は 2014-06-16・09-19 の本会議で土木建設委員長として報告した大関久義。副委員長は資料に無い",
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "蛯澤幸一",
        viceChair: "横倉きん",
        members: ["橋本良一", "野口圓", "石松俊雄", "大関久義", "柴沼広"],
        note: "委員だった西山猛が辞職した。後任が入ったかは資料で確かめられていない。委員長は会議録の委員長報告（2014-06-03）で蛯澤幸一",
      },
      {
        committee: "議会だより編集委員会",
        kind: "議会だより編集委員会",
        chair: "鹿志村清一",
        viceChair: "畑岡洋二",
        members: ["菅井信", "橋本良一", "鈴木貞夫", "町田征久"],
        note: "辞職した西山猛に代わって菅井信が入った（議会だより第33号・第34号の編集後記の欄）",
      },
    ],
  },
  specialCommittee({
    selectedOn: "2014-09-04",
    sessionKey: "h26-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成25年度の決算の審査のため（第3回定例会）",
    names: ["菅井信", "小磯節子", "野口圓", "鈴木裕士", "石松俊雄", "海老澤勝", "横倉きん", "大関久義"],
    chair: "鈴木裕士",
    chairReportedOn: "2014-09-19",
  }),

  // ── 平成26年12月14日の選挙からの任期（定数22人。特別委員会は9人） ──
  {
    selectedOn: "2014-12-25",
    sessionKey: "h26-1-rinji",
    occasion: "平成26年12月の市議会議員一般選挙の後、最初の議会（第1回臨時会）",
    source: {
      kind: "議会だより",
      issue: 36,
      pages: [4, 5],
      url: "https://www.city.kasama.lg.jp/page/page006030.html",
    },
    committees: [
      {
        committee: "総務産業委員会",
        kind: "常任委員会",
        chair: "飯田正憲",
        viceChair: "小松﨑均",
        members: ["田村泰之", "蛯澤幸一", "野口圓", "萩原瑞子", "横倉きん"],
        note: "定数が22人になったことから、常任委員会を4つから3つにした（議会だより第36号4ページ）。議長は委員にならない",
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "畑岡洋二",
        viceChair: "石井栄",
        members: ["菅井信", "石田安夫", "石松俊雄", "海老澤勝", "市村博之"],
      },
      {
        committee: "建設土木委員会",
        kind: "常任委員会",
        chair: "西山猛",
        viceChair: "橋本良一",
        members: ["村上寿之", "大貫千尋", "大関久義", "小薗江一三", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "石松俊雄",
        viceChair: "橋本良一",
        members: ["畑岡洋二", "海老澤勝", "萩原瑞子", "横倉きん", "大貫千尋", "市村博之"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "大関久義",
        viceChair: "村上寿之",
        members: ["石井栄", "菅井信", "畑岡洋二", "橋本良一", "石田安夫", "西山猛"],
        note: "議会だより編集委員会から名前が変わった（議会だより第36号5ページ「広報委員会（旧議会だより編集委員会）」）",
      },
    ],
    outsideCouncilPosts: [
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["村上寿之", "小松﨑均", "橋本良一", "蛯澤幸一", "飯田正憲", "横倉きん"].map(unionMember),
      },
      {
        body: "茨城地方広域環境事務組合議会（し尿処理）",
        posts: ["西山猛", "海老澤勝", "大貫千尋", "石﨑勝三"].map(unionMember),
      },
      { body: "笠間市農業委員会", posts: [member("西山猛")] },
      {
        body: "笠間・水戸環境組合議会（ごみ処理）",
        posts: ["橋本良一", "大貫千尋", "小薗江一三", "石﨑勝三"].map(unionMember),
      },
      {
        body: "筑北環境衛生組合議会（し尿処理）",
        posts: ["田村泰之", "菅井信", "石田安夫", "蛯澤幸一"].map(unionMember),
      },
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("石田安夫")] },
      { body: "笠間市監査委員", posts: [member("蛯澤幸一")] },
    ],
  },
  specialCommittee({
    selectedOn: "2015-03-05",
    sessionKey: "h27-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成27年度の当初予算の審査のため（第1回定例会）",
    names: ["村上寿之", "石井栄", "小松﨑均", "菅井信", "畑岡洋二", "野口圓", "横倉きん", "大貫千尋", "大関久義"],
    chair: "大関久義",
    chairReportedOn: "2015-03-20",
  }),
  specialCommittee({
    selectedOn: "2015-09-03",
    sessionKey: "h27-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成26年度の決算の審査のため（第3回定例会）",
    names: ["村上寿之", "石井栄", "小松﨑均", "菅井信", "畑岡洋二", "橋本良一", "飯田正憲", "横倉きん", "大貫千尋"],
    chair: "飯田正憲",
    chairReportedOn: "2015-09-17",
  }),
  specialCommittee({
    selectedOn: "2016-03-03",
    sessionKey: "h28-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成28年度の当初予算の審査のため（第1回定例会）",
    names: ["田村泰之", "橋本良一", "石田安夫", "飯田正憲", "西山猛", "石松俊雄", "萩原瑞子", "大関久義", "市村博之"],
    chair: "石田安夫",
    chairReportedOn: "2016-03-17",
  }),
  specialCommittee({
    selectedOn: "2016-09-05",
    sessionKey: "h28-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成27年度の決算の審査のため（第3回定例会）",
    names: ["村上寿之", "菅井信", "橋本良一", "野口圓", "西山猛", "石松俊雄", "海老澤勝", "萩原瑞子", "横倉きん"],
    chair: "菅井信",
    chairReportedOn: "2016-09-16",
  }),
  {
    selectedOn: "2016-12-15",
    sessionKey: "h28-4-teirei",
    occasion: "議長・副議長の交代（第4回定例会の最終日。議長は海老澤勝に代わった）",
    source: {
      kind: "議会だより",
      issue: 44,
      pages: [3, 4, 5],
      url: "https://www.city.kasama.lg.jp/page/page008269.html",
    },
    committees: [
      {
        committee: "総務産業委員会",
        kind: "常任委員会",
        chair: "小松﨑均",
        viceChair: "田村泰之",
        members: ["蛯澤幸一", "野口圓", "藤枝浩", "横倉きん", "市村博之"],
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "石田安夫",
        viceChair: "村上寿之",
        members: ["石井栄", "菅井信", "石松俊雄", "大関久義", "小薗江一三"],
      },
      {
        committee: "建設土木委員会",
        kind: "常任委員会",
        chair: "橋本良一",
        viceChair: "畑岡洋二",
        members: ["飯田正憲", "西山猛", "萩原瑞子", "大貫千尋", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "飯田正憲",
        viceChair: "石井栄",
        members: ["菅井信", "蛯澤幸一", "藤枝浩", "萩原瑞子", "大貫千尋", "大関久義"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "大関久義",
        viceChair: "野口圓",
        members: ["田村泰之", "石井栄", "小松﨑均", "菅井信", "畑岡洋二", "大貫千尋"],
      },
    ],
    outsideCouncilPosts: [
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("菅井信")] },
      {
        body: "笠間・水戸環境組合議会（ごみ処理）",
        posts: ["大貫千尋", "大関久義", "小薗江一三", "石﨑勝三"].map(unionMember),
      },
      {
        body: "筑北環境衛生組合議会（し尿処理）",
        posts: ["田村泰之", "菅井信", "石田安夫", "蛯澤幸一"].map(unionMember),
      },
      {
        body: "（財）笠間市開発公社",
        posts: [
          { role: "理事", name: "蛯澤幸一" },
          { role: "監事", name: "萩原瑞子" },
          { role: "評議員", name: "石田安夫" },
        ],
      },
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["村上寿之", "小松﨑均", "畑岡洋二", "橋本良一", "蛯澤幸一", "萩原瑞子"].map(unionMember),
      },
      {
        body: "茨城地方広域環境事務組合議会（し尿処理）",
        posts: ["橋本良一", "大貫千尋", "大関久義", "石﨑勝三"].map(unionMember),
      },
      { body: "男女共同参画審議会", posts: [member("畑岡洋二")] },
      { body: "交通安全対策協議会", posts: [member("大関久義")] },
      { body: "水道運営審議会", posts: ["田村泰之", "横倉きん"].map(member) },
      { body: "下水道審議会", posts: [member("市村博之")] },
      { body: "防災会議", posts: [member("海老澤勝")] },
      { body: "地域公共交通会議", posts: [member("海老澤勝")] },
      { body: "笠間市創生有識者会議", posts: [member("海老澤勝")] },
      { body: "CCRC推進協議会", posts: [member("海老澤勝")] },
      { body: "総合計画審議会", posts: ["小松﨑均", "石田安夫", "橋本良一"].map(member) },
      { body: "都市計画審議会", posts: ["野口圓", "村上寿之", "畑岡洋二"].map(member) },
      { body: "民生委員推薦会", posts: ["海老澤勝", "石田安夫"].map(member) },
      { body: "環境審議会", posts: ["田村泰之", "市村博之"].map(member) },
      { body: "農政推進協議会", posts: [member("横倉きん")] },
      { body: "農業振興地域整備促進協議会", posts: [member("小松﨑均")] },
      { body: "農産品ブランド化推進協議会", posts: [member("小松﨑均")] },
      { body: "農業再生協議会", posts: [member("小松﨑均")] },
      { body: "JA常陸笠間地区農業振興協議会", posts: [member("小松﨑均")] },
      { body: "高齢者福祉計画・介護保険事業計画策定委員会", posts: [member("村上寿之")] },
      {
        body: "笠間市社会福祉協議会",
        posts: [
          { role: "理事", name: "石田安夫" },
          { role: "評議員", name: "石松俊雄" },
        ],
      },
      { body: "国民健康保険運営協議会", posts: ["石井栄", "菅井信"].map(member) },
      { body: "スポーツ推進審議会", posts: [member("大関久義")] },
      { body: "資料館運営委員会", posts: [member("小薗江一三")] },
    ],
  },
  specialCommittee({
    selectedOn: "2017-03-02",
    sessionKey: "h29-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成29年度の当初予算の審査のため（第1回定例会）",
    names: ["田村泰之", "村上寿之", "石井栄", "小松﨑均", "畑岡洋二", "橋本良一", "石田安夫", "萩原瑞子", "市村博之"],
    chair: "萩原瑞子",
    chairReportedOn: "2017-03-16",
  }),
  specialCommittee({
    selectedOn: "2017-09-04",
    sessionKey: "h29-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成28年度の決算の審査のため（第3回定例会）",
    names: ["田村泰之", "村上寿之", "畑岡洋二", "橋本良一", "石田安夫", "野口圓", "萩原瑞子", "横倉きん", "小薗江一三"],
    chair: "萩原瑞子",
    chairReportedOn: "2017-09-15",
  }),
  specialCommittee({
    selectedOn: "2018-02-28",
    sessionKey: "h30-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成30年度の当初予算の審査のため（第1回定例会）",
    names: ["田村泰之", "小松﨑均", "菅井信", "畑岡洋二", "野口圓", "西山猛", "石松俊雄", "萩原瑞子", "大関久義"],
    chair: "西山猛",
    chairReportedOn: "2018-03-14",
  }),
  specialCommittee({
    selectedOn: "2018-09-06",
    sessionKey: "h30-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成29年度の決算の審査のため（第3回定例会）",
    names: ["田村泰之", "村上寿之", "石井栄", "小松﨑均", "畑岡洋二", "石田安夫", "野口圓", "西山猛", "萩原瑞子"],
    chair: "野口圓",
    chairReportedOn: "2018-09-21",
  }),

  // ── 平成30年12月9日の選挙からの任期（定数22人。特別委員会は9人） ──
  {
    selectedOn: "2018-12-27",
    sessionKey: "h30-1-rinji",
    occasion: "平成30年12月の市議会議員一般選挙の後、最初の議会（第1回臨時会）",
    source: {
      kind: "議会だより",
      issue: 52,
      pages: [4, 5],
      url: "https://www.city.kasama.lg.jp/page/page009956.html",
    },
    committees: [
      {
        committee: "総務産業委員会",
        kind: "常任委員会",
        chair: "田村泰之",
        viceChair: "内桶克之",
        members: ["坂本奈央子", "田村幸子", "林田美代子", "藤枝浩", "市村博之"],
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "村上寿之",
        viceChair: "益子康子",
        members: ["安見貴志", "石井栄", "小松﨑均", "石松俊雄", "大関久義"],
      },
      {
        committee: "建設土木委員会",
        kind: "常任委員会",
        chair: "西山猛",
        viceChair: "中野英一",
        members: ["畑岡洋二", "石田安夫", "大貫千尋", "小薗江一三", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "畑岡洋二",
        viceChair: "石井栄",
        members: ["石田安夫", "藤枝浩", "西山猛", "石松俊雄", "大関久義", "市村博之"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "西山猛",
        viceChair: "益子康子",
        members: ["安見貴志", "内桶克之", "田村幸子", "中野英一", "村上寿之", "石井栄"],
      },
    ],
    outsideCouncilPosts: [
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("大関久義")] },
      {
        body: "筑北環境衛生組合議会（し尿処理）",
        posts: ["中野英一", "田村泰之", "畑岡洋二", "石田安夫"].map(unionMember),
      },
      {
        body: "茨城地方広域環境事務組合議会（し尿処理）",
        posts: ["西山猛", "大貫千尋", "大関久義", "石﨑勝三"].map(unionMember),
      },
      { body: "監査委員", posts: [member("市村博之")] },
      {
        body: "笠間・水戸環境組合議会（ごみ処理）",
        posts: ["小松﨑均", "西山猛", "大貫千尋", "小薗江一三"].map(unionMember),
      },
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["中野英一", "田村泰之", "村上寿之", "西山猛", "大関久義", "石﨑勝三"].map(unionMember),
      },
      {
        body: "（財）笠間市開発公社（平成31年度から）",
        posts: [
          { role: "理事", name: "石田安夫" },
          { role: "監事", name: "中野英一" },
          { role: "評議員", name: "田村泰之" },
        ],
      },
      { body: "水道運営審議会", posts: ["田村泰之", "市村博之"].map(member) },
      { body: "下水道審議会", posts: [member("小薗江一三")] },
      { body: "男女共同参画審議会", posts: [member("林田美代子")] },
      { body: "行政改革推進委員会", posts: [member("内桶克之")] },
      { body: "交通安全対策協議会", posts: [member("安見貴志")] },
      { body: "地域公共交通会議", posts: [member("飯田正憲")] },
      { body: "笠間市創生有識者会議", posts: [member("飯田正憲")] },
      { body: "ＣＣＲＣ推進協議会", posts: [member("飯田正憲")] },
      { body: "防災会議", posts: [member("飯田正憲")] },
      { body: "環境審議会", posts: ["内桶克之", "林田美代子"].map(member) },
      { body: "農業振興地域整備促進協議会", posts: [member("市村博之")] },
      { body: "農政推進協議会", posts: [member("内桶克之")] },
      { body: "農産品ブランド推進協議会", posts: [member("田村幸子")] },
      { body: "農業再生協議会", posts: [member("坂本奈央子")] },
      { body: "JA常陸笠間地区農業振興協議会", posts: [member("田村幸子")] },
      {
        body: "笠間市社会福祉協議会",
        posts: [
          { role: "理事", name: "村上寿之" },
          { role: "評議員", name: "益子康子" },
        ],
      },
      { body: "民生委員推薦会", posts: ["飯田正憲", "村上寿之"].map(member) },
      { body: "高齢者福祉計画・介護保険事業計画策定委員会", posts: [member("益子康子")] },
      { body: "国民健康保険運営協議会", posts: ["石井栄", "安見貴志"].map(member) },
      { body: "スポーツ推進審議会", posts: [member("大関久義")] },
      { body: "健康づくり推進協議会", posts: [member("村上寿之")] },
      { body: "資料館運営委員会", posts: [member("石松俊雄")] },
      { body: "都市計画審議会", posts: ["坂本奈央子", "小松﨑均", "小薗江一三"].map(member) },
      { body: "景観計画検討委員会", posts: [member("畑岡洋二")] },
      { body: "まちづくり交付金評価委員会", posts: [member("大貫千尋")] },
      { body: "立地適正化計画策定委員会", posts: [member("西山猛")] },
    ],
  },
  specialCommittee({
    selectedOn: "2019-03-01",
    sessionKey: "h31-1-teirei",
    committee: "予算特別委員会",
    occasion: "平成31年度の当初予算の審査のため（第1回定例会）",
    names: ["坂本奈央子", "安見貴志", "田村幸子", "益子康子", "田村泰之", "村上寿之", "大貫千尋", "小薗江一三", "石﨑勝三"],
    chair: "村上寿之",
    chairReportedOn: "2019-03-18",
  }),
  specialCommittee({
    selectedOn: "2019-09-05",
    sessionKey: "r1-3-teirei",
    committee: "決算特別委員会",
    occasion: "平成30年度の決算の審査のため（第3回定例会）",
    names: ["安見貴志", "内桶克之", "益子康子", "中野英一", "林田美代子", "田村泰之", "村上寿之", "畑岡洋二", "西山猛"],
    chair: "田村泰之",
    chairReportedOn: "2019-09-20",
  }),
  specialCommittee({
    selectedOn: "2020-03-02",
    sessionKey: "r2-1-teirei",
    committee: "予算特別委員会",
    occasion: "令和2年度の当初予算の審査のため（第1回定例会）",
    names: ["内桶克之", "田村幸子", "益子康子", "中野英一", "田村泰之", "石井栄", "畑岡洋二", "石田安夫", "石松俊雄"],
    chair: "石松俊雄",
    chairReportedOn: "2020-03-18",
  }),
  specialCommittee({
    selectedOn: "2020-09-03",
    sessionKey: "r2-3-teirei",
    committee: "決算特別委員会",
    occasion: "令和元年度の決算の審査のため（第3回定例会）",
    names: ["坂本奈央子", "安見貴志", "田村幸子", "益子康子", "中野英一", "林田美代子", "村上寿之", "畑岡洋二", "石田安夫"],
    chair: "村上寿之",
    chairReportedOn: "2020-09-18",
  }),
  {
    selectedOn: "2020-12-16",
    sessionKey: "r2-4-teirei",
    occasion: "議長・副議長の交代と委員の選任のやり直し（第4回定例会の最終日。議長は石松俊雄に代わった）",
    source: {
      kind: "議会だより",
      issue: 60,
      pages: [3, 4, 5],
      url: "https://www.city.kasama.lg.jp/page/page012137.html",
    },
    committees: [
      {
        committee: "総務産業委員会",
        kind: "常任委員会",
        chair: "田村幸子",
        viceChair: "林田美代子",
        members: ["田村泰之", "小松﨑均", "藤枝浩", "飯田正憲", "小薗江一三"],
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "大関久義",
        viceChair: "安見貴志",
        members: ["村上寿之", "石井栄", "石田安夫", "西山猛", "市村博之"],
        note:
          "石田安夫は令和3年5月31日に辞職した（筑北環境衛生組合議会の議員は 2021-06-16 に田村幸子が後を継いだ）。令和4年4月の補欠選挙で当選した髙野聖也は教育福祉委員会に入った（2022-06-02 の名簿）",
      },
      {
        committee: "建設土木委員会",
        kind: "常任委員会",
        chair: "内桶克之",
        viceChair: "益子康子",
        members: ["坂本奈央子", "中野英一", "畑岡洋二", "大貫千尋", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "市村博之",
        viceChair: "内桶克之",
        members: ["畑岡洋二", "藤枝浩", "飯田正憲", "西山猛", "大貫千尋", "大関久義"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "西山猛",
        viceChair: "坂本奈央子",
        members: ["安見貴志", "内桶克之", "田村幸子", "石井栄", "大関久義", "小薗江一三"],
      },
    ],
    outsideCouncilPosts: [
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("安見貴志")] },
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["中野英一", "田村泰之", "村上寿之", "小松﨑均", "大関久義", "石﨑勝三"].map(unionMember),
      },
      { body: "監査委員", posts: [member("小薗江一三")] },
      {
        body: "筑北環境衛生組合議会（笠間地区し尿処理）",
        posts: [
          unionMember("益子康子"),
          // 紙面は「中野栄一」。議員の名前から「中野英一」の誤植とみた
          unionMember("中野英一"),
          unionMember("田村泰之"),
          unionMember("石田安夫"),
        ],
      },
      {
        body: "茨城地方広域環境事務組合議会（友部・岩間地区し尿処理）",
        posts: ["西山猛", "大貫千尋", "大関久義", "石﨑勝三"].map(unionMember),
      },
      {
        body: "（財）笠間市開発公社",
        posts: [
          { role: "理事", name: "内桶克之" },
          { role: "監事", name: "田村泰之" },
          { role: "評議員", name: "市村博之" },
        ],
      },
      { body: "都市計画審議会", posts: ["田村幸子", "西山猛", "益子康子"].map(member) },
      { body: "水道運営審議会", posts: ["坂本奈央子", "田村泰之"].map(member) },
      { body: "下水道審議会", posts: [member("田村泰之")] },
      { body: "行政改革推進委員会", posts: [member("内桶克之")] },
      { body: "交通安全対策協議会", posts: [member("田村泰之")] },
      { body: "地域公共交通会議", posts: [member("石松俊雄")] },
      { body: "笠間市創生有識者会議", posts: [member("石松俊雄")] },
      { body: "ＣＣＲＣ推進協議会", posts: [member("石松俊雄")] },
      { body: "防災会議", posts: [member("石松俊雄")] },
      { body: "環境審議会", posts: ["林田美代子", "小松﨑均"].map(member) },
      { body: "農政推進協議会", posts: [member("田村泰之")] },
      { body: "農業振興地域整備促進協議会", posts: [member("田村泰之")] },
      { body: "農産品ブランド推進協議会", posts: [member("田村泰之")] },
      { body: "農業再生協議会", posts: [member("小薗江一三")] },
      { body: "ＪＡ常陸笠間地区農業振興協議会", posts: [member("小松﨑均")] },
      { body: "民生委員推薦会", posts: ["石松俊雄", "大関久義"].map(member) },
      { body: "笠間市社会福祉協議会", posts: ["大関久義", "安見貴志"].map(member) },
      { body: "国民健康保険運営協議会", posts: [member("安見貴志")] },
      { body: "スポーツ推進審議会", posts: [member("石井栄")] },
      { body: "資料館運営委員会", posts: [member("村上寿之")] },
      { body: "景観計画検討委員会", posts: [member("大貫千尋")] },
    ],
  },
  specialCommittee({
    selectedOn: "2021-03-03",
    sessionKey: "r3-1-teirei",
    committee: "予算特別委員会",
    occasion: "令和3年度の当初予算の審査のため（第1回定例会）",
    names: ["坂本奈央子", "安見貴志", "内桶克之", "田村幸子", "益子康子", "田村泰之", "村上寿之", "石井栄", "小松﨑均"],
    chair: "田村泰之",
    chairReportedOn: "2021-03-18",
  }),
  specialCommittee({
    selectedOn: "2021-09-02",
    sessionKey: "r3-3-teirei",
    committee: "決算特別委員会",
    occasion: "令和2年度の決算の審査のため（第3回定例会）",
    names: ["坂本奈央子", "安見貴志", "内桶克之", "田村幸子", "中野英一", "林田美代子", "田村泰之", "村上寿之", "大関久義"],
    chair: "村上寿之",
    chairReportedOn: "2021-09-15",
  }),
  specialCommittee({
    selectedOn: "2022-03-02",
    sessionKey: "r4-1-teirei",
    committee: "予算特別委員会",
    occasion: "令和4年度の当初予算の審査のため（第1回定例会）",
    names: ["坂本奈央子", "田村幸子", "益子康子", "中野英一", "田村泰之", "村上寿之", "石井栄", "飯田正憲", "大関久義"],
    chair: "田村泰之",
    chairReportedOn: "2022-03-18",
  }),
  {
    // 補欠選挙の後に委員会に入った日は資料に無い。議席の指定（2022-06-02）の日付で入れる
    selectedOn: "2022-06-02",
    sessionKey: "r4-2-teirei",
    occasion: "石田安夫（2021-05-31 辞職）の後、令和4年4月の補欠選挙で当選した髙野聖也が委員会に入った",
    source: {
      kind: "市のサイト",
      urls: [
        "http://web.archive.org/web/20220809161743/https://www.city.kasama.lg.jp/page/page000011.html",
      ],
      asOf: "2022-06-02",
      note: "「議会議員名簿（令和4年6月2日現在）」の所属常任委員会の欄（インターネットアーカイブの 2022-08-09 の保存版）。議会運営委員会・広報委員会はこのページに無いので入れていない",
    },
    committees: [
      {
        committee: "総務産業委員会",
        kind: "常任委員会",
        chair: "田村幸子",
        viceChair: "林田美代子",
        members: ["田村泰之", "小松﨑均", "藤枝浩", "飯田正憲", "小薗江一三"],
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "大関久義",
        viceChair: "安見貴志",
        members: ["髙野聖也", "村上寿之", "石井栄", "西山猛", "市村博之"],
        note: "辞職した石田安夫に代わって髙野聖也が入った",
      },
      {
        committee: "建設土木委員会",
        kind: "常任委員会",
        chair: "内桶克之",
        viceChair: "益子康子",
        members: ["坂本奈央子", "中野英一", "畑岡洋二", "大貫千尋", "石﨑勝三"],
      },
    ],
  },
  specialCommittee({
    selectedOn: "2022-09-01",
    sessionKey: "r4-3-teirei",
    committee: "決算特別委員会",
    occasion: "令和3年度の決算の審査のため（第3回定例会）",
    names: ["髙野聖也", "坂本奈央子", "安見貴志", "田村幸子", "益子康子", "中野英一", "林田美代子", "田村泰之", "村上寿之"],
    chair: "中野英一",
    chairReportedOn: "2022-09-16",
  }),

  // ── 令和4年12月の選挙からの任期（定数22人。特別委員会は9人） ──
  // 令和8年からは予算・決算の特別委員会を作らず、予算決算委員会で審査している
  {
    selectedOn: "2022-12-27",
    sessionKey: "r4-1-rinji",
    occasion: "令和4年12月の市議会議員一般選挙の後、最初の議会（第1回臨時会）",
    source: {
      kind: "議会だより",
      issue: 68,
      pages: [4, 5],
      url: "https://www.city.kasama.lg.jp/page/page014169.html",
    },
    committees: [
      {
        committee: "総務産業委員会",
        kind: "常任委員会",
        chair: "安見貴志",
        viceChair: "川村和夫",
        members: ["長谷川愛子", "河原井信之", "田村泰之", "石井栄", "西山猛"],
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "坂本奈央子",
        viceChair: "田村幸子",
        members: ["酒井正輝", "鈴木宏治", "林田美代子", "村上寿之", "大貫千尋"],
      },
      {
        committee: "建設土木委員会",
        kind: "常任委員会",
        chair: "益子康子",
        viceChair: "畑岡洋二",
        members: ["内桶克之", "飯田正憲", "石松俊雄", "小薗江一三", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "西山猛",
        viceChair: "益子康子",
        members: ["内桶克之", "田村幸子", "石井栄", "畑岡洋二", "石松俊雄", "大貫千尋"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "坂本奈央子",
        viceChair: "鈴木宏治",
        members: ["酒井正輝", "河原井信之", "川村和夫", "安見貴志", "林田美代子", "西山猛"],
      },
    ],
    outsideCouncilPosts: [
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("田村泰之")] },
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["長谷川愛子", "鈴木宏治", "益子康子", "田村泰之", "西山猛", "石﨑勝三"].map(unionMember),
      },
      { body: "笠間市監査委員", posts: [member("飯田正憲")] },
      {
        body: "筑北環境衛生組合議会（笠間地区し尿処理）",
        posts: [
          { role: "議員", name: "河原井信之" },
          { role: "副議長", name: "田村幸子" },
          { role: "監査委員", name: "田村泰之" },
          { role: "議員", name: "石井栄" },
        ],
      },
      {
        body: "茨城地方広域環境事務組合議会（友部・岩間地区し尿処理）",
        posts: ["内桶克之", "西山猛", "大貫千尋", "石﨑勝三"].map(unionMember),
      },
    ],
  },
  specialCommittee({
    selectedOn: "2023-03-02",
    sessionKey: "r5-1-teirei",
    committee: "予算特別委員会",
    occasion: "令和5年度の当初予算の審査のため（第1回定例会）",
    names: ["酒井正輝", "河原井信之", "鈴木宏治", "川村和夫", "坂本奈央子", "内桶克之", "益子康子", "石井栄", "石松俊雄"],
    chair: "益子康子",
    chairReportedOn: "2023-03-17",
  }),
  specialCommittee({
    selectedOn: "2023-08-31",
    sessionKey: "r5-3-teirei",
    committee: "決算特別委員会",
    occasion: "令和4年度の決算の審査のため（第3回定例会）",
    names: ["長谷川愛子", "酒井正輝", "河原井信之", "鈴木宏治", "川村和夫", "内桶克之", "益子康子", "林田美代子", "畑岡洋二"],
    chair: "畑岡洋二",
    chairReportedOn: "2023-09-15",
  }),
  specialCommittee({
    selectedOn: "2024-02-29",
    sessionKey: "r6-1-teirei",
    committee: "予算特別委員会",
    occasion: "令和6年度の当初予算の審査のため（第1回定例会）",
    names: ["長谷川愛子", "鈴木宏治", "坂本奈央子", "内桶克之", "田村幸子", "田村泰之", "石井栄", "畑岡洋二", "石松俊雄"],
    chair: "田村泰之",
    chairReportedOn: "2024-03-15",
  }),
  specialCommittee({
    selectedOn: "2024-09-03",
    sessionKey: "r6-3-teirei",
    committee: "決算特別委員会",
    occasion: "令和5年度の決算の審査のため（第3回定例会）",
    names: ["鈴木宏治", "川村和夫", "安見貴志", "内桶克之", "益子康子", "林田美代子", "田村泰之", "村上寿之", "畑岡洋二"],
    chair: "安見貴志",
    chairReportedOn: "2024-09-20",
  }),
  {
    selectedOn: "2024-12-13",
    sessionKey: "r6-4-teirei",
    occasion: "議長・副議長の交代と委員の選任のやり直し（第4回定例会の最終日。議長は畑岡洋二に代わった）",
    source: {
      kind: "議会だより",
      issue: 76,
      pages: [3, 4, 5],
      url: "https://www.city.kasama.lg.jp/page/page016013.html",
    },
    committees: [
      {
        committee: "総務企画委員会",
        kind: "常任委員会",
        chair: "川村和夫",
        viceChair: "河原井信之",
        members: ["坂本奈央子", "内桶克之", "田村幸子", "西山猛", "大関久義"],
        note: "常任委員会の名前と受け持ちが変わった（総務産業・教育福祉・建設土木 → 総務企画・教育福祉・建設産業）",
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "鈴木宏治",
        viceChair: "酒井正輝",
        members: ["益子康子", "林田美代子", "田村泰之", "石松俊雄", "大貫千尋"],
      },
      {
        committee: "建設産業委員会",
        kind: "常任委員会",
        chair: "長谷川愛子",
        viceChair: "安見貴志",
        members: ["村上寿之", "石井栄", "飯田正憲", "小薗江一三", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "村上寿之",
        viceChair: "安見貴志",
        members: ["河原井信之", "内桶克之", "益子康子", "田村泰之", "西山猛", "大貫千尋"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "坂本奈央子",
        viceChair: "鈴木宏治",
        members: ["酒井正輝", "川村和夫", "内桶克之", "益子康子", "林田美代子", "大関久義"],
      },
    ],
    outsideCouncilPosts: [
      { body: "茨城県後期高齢者医療広域連合議会", posts: [unionMember("田村幸子")] },
      {
        body: "笠間地方広域事務組合議会（斎場）",
        posts: ["長谷川愛子", "鈴木宏治", "川村和夫", "田村泰之", "石井栄", "小薗江一三"].map(unionMember),
      },
      { body: "笠間市監査委員", posts: [member("大関久義")] },
      {
        body: "筑北環境衛生組合議会（笠間地区し尿処理）",
        posts: [
          { role: "副議長", name: "安見貴志" },
          { role: "監査委員", name: "田村泰之" },
          { role: "議員", name: "河原井信之" },
          { role: "議員", name: "益子康子" },
        ],
      },
      {
        body: "茨城地方広域環境事務組合議会（友部・岩間地区し尿処理）",
        posts: ["西山猛", "大貫千尋", "大関久義", "石﨑勝三"].map(unionMember),
      },
      {
        body: "茨城県央環境衛生組合議会",
        posts: ["西山猛", "大貫千尋", "大関久義", "石﨑勝三"].map(unionMember),
      },
      {
        body: "（財）笠間市開発公社",
        posts: [
          { role: "理事", name: "川村和夫" },
          { role: "監事", name: "河原井信之" },
          { role: "評議員", name: "鈴木宏治" },
        ],
      },
      { body: "水道運営審議会", posts: ["川村和夫", "石井栄"].map(member) },
      { body: "下水道審議会", posts: [member("石松俊雄")] },
      { body: "行政改革推進委員会", posts: [member("坂本奈央子")] },
      { body: "小中学校学区審議会", posts: [member("安見貴志")] },
      { body: "地域公共交通会議", posts: [member("畑岡洋二")] },
      { body: "防災会議", posts: [member("畑岡洋二")] },
      { body: "都市計画審議会", posts: ["酒井正輝", "河原井信之", "安見貴志"].map(member) },
      { body: "霞ヶ浦農業用水推進協議会笠間支部", posts: ["畑岡洋二", "長谷川愛子", "安見貴志"].map(member) },
      {
        body: "笠間市社会福祉協議会",
        posts: [
          { role: "理事（委員長）", name: "鈴木宏治" },
          { role: "評議員（委員）", name: "林田美代子" },
        ],
      },
      { body: "スポーツ推進審議会", posts: [member("田村泰之")] },
      { body: "農業振興地域整備促進協議会", posts: [member("石井栄")] },
      { body: "農産品ブランド推進協議会", posts: [member("長谷川愛子")] },
      { body: "交通安全対策協議会", posts: [member("益子康子")] },
      { body: "笠間市創生有識者会議", posts: [member("畑岡洋二")] },
      { body: "消防団審議会", posts: [member("畑岡洋二")] },
      { body: "民生委員推薦会", posts: ["畑岡洋二", "鈴木宏治"].map(member) },
      { body: "国民健康保険運営協議会", posts: [member("鈴木宏治")] },
      { body: "環境審議会", posts: ["田村幸子", "内桶克之"].map(member) },
      { body: "農政推進協議会", posts: [member("安見貴志")] },
      { body: "農業再生協議会", posts: [member("村上寿之")] },
    ],
  },
  specialCommittee({
    selectedOn: "2025-02-28",
    sessionKey: "r7-1-teirei",
    committee: "予算特別委員会",
    occasion: "令和7年度の当初予算の審査のため（第1回定例会）",
    names: ["長谷川愛子", "酒井正輝", "鈴木宏治", "川村和夫", "坂本奈央子", "田村幸子", "益子康子", "村上寿之", "石井栄"],
    chair: "坂本奈央子",
    chairReportedOn: "2025-03-18",
  }),
  specialCommittee({
    selectedOn: "2025-09-02",
    sessionKey: "r7-3-teirei",
    committee: "決算特別委員会",
    occasion: "令和6年度の決算の審査のため（第3回定例会）",
    names: ["長谷川愛子", "酒井正輝", "河原井信之", "川村和夫", "安見貴志", "内桶克之", "益子康子", "林田美代子", "村上寿之"],
    chair: "内桶克之",
    chairReportedOn: "2025-09-19",
  }),
  {
    selectedOn: "2026-02-25",
    sessionKey: "r8-1-teirei",
    occasion: "内桶克之の辞職（2026-01-31）で欠員となった議会運営委員会の委員を補充した（第1回定例会の初日）",
    source: {
      kind: "会議録",
      note:
        "2026-02-25 の本会議の諸般の報告（内桶克之の辞職）と、議会運営委員会委員の補充選任（議長が川村和夫を指名）。ほかの委員会は令和6年12月の名簿から内桶克之を除いたもの",
    },
    committees: [
      {
        committee: "総務企画委員会",
        kind: "常任委員会",
        chair: "川村和夫",
        viceChair: "河原井信之",
        members: ["坂本奈央子", "田村幸子", "西山猛", "大関久義"],
        note:
          "委員だった内桶克之が辞職した。その後の補欠選挙で当選し、2026-06-02 の本会議で議席が決まった長沼恵は、この委員会に入った（2026-10-01 の名簿）",
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "鈴木宏治",
        viceChair: "酒井正輝",
        members: ["益子康子", "林田美代子", "田村泰之", "石松俊雄", "大貫千尋"],
      },
      {
        committee: "建設産業委員会",
        kind: "常任委員会",
        chair: "長谷川愛子",
        viceChair: "安見貴志",
        members: ["村上寿之", "石井栄", "飯田正憲", "小薗江一三", "石﨑勝三"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "村上寿之",
        viceChair: "安見貴志",
        members: ["河原井信之", "益子康子", "田村泰之", "西山猛", "大貫千尋", "川村和夫"],
        note: "辞職した内桶克之に代わり、2026-02-25 に川村和夫を補充選任した",
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "坂本奈央子",
        viceChair: "鈴木宏治",
        members: ["酒井正輝", "川村和夫", "益子康子", "林田美代子", "大関久義"],
        note: "委員だった内桶克之が辞職した。補充があったかは資料で確かめられていない",
      },
    ],
  },
  {
    // 市のサイトの名簿の日付（議員名簿・常任委員会は 2026-10-01 現在）で入れる
    selectedOn: "2026-10-01",
    sessionKey: "r8-3-teirei",
    occasion:
      "長沼恵（補欠当選、2026-06-02 議席の指定）が委員会に入り、長谷川愛子（2026-09-18 辞職許可）・坂本奈央子が議会を離れた後の顔ぶれ",
    source: {
      kind: "市のサイト",
      urls: [
        "https://www.city.kasama.lg.jp/page/page000011.html",
        "https://www.city.kasama.lg.jp/page/page000012.html",
        "https://www.city.kasama.lg.jp/page/page000013.html",
        "https://www.city.kasama.lg.jp/page/page017007.html",
        "https://www.city.kasama.lg.jp/page/page000014.html",
      ],
      asOf: "2026-10-01",
      note:
        "議員名簿・常任委員会のページは 2026-10-01、議会運営委員会は 2026-03-01、予算決算運営委員会は 2026-09-19、広報委員会は 2026-10-28 の更新。議席2番（長谷川愛子）・7番（坂本奈央子）は欠員。坂本奈央子が離れた日はまだ確かめていない（2026-09-18 の本会議には出席）",
    },
    committees: [
      {
        committee: "総務企画委員会",
        kind: "常任委員会",
        chair: "川村和夫",
        viceChair: "河原井信之",
        members: ["長沼恵", "田村幸子", "西山猛", "大関久義"],
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "鈴木宏治",
        viceChair: "酒井正輝",
        members: ["益子康子", "林田美代子", "田村泰之", "石松俊雄", "大貫千尋"],
      },
      {
        committee: "建設産業委員会",
        kind: "常任委員会",
        chair: "安見貴志",
        viceChair: "村上寿之",
        members: ["石井栄", "飯田正憲", "小薗江一三", "石﨑勝三"],
        note: "委員長だった長谷川愛子が辞職し、委員長は安見貴志、副委員長は村上寿之になった",
      },
      {
        committee: "予算決算委員会",
        kind: "予算決算委員会",
        chair: "田村幸子",
        viceChair: "村上寿之",
        members: [
          "長沼恵", "酒井正輝", "河原井信之", "鈴木宏治", "川村和夫", "安見貴志", "益子康子", "林田美代子",
          "田村泰之", "石井栄", "飯田正憲", "西山猛", "石松俊雄", "大貫千尋", "大関久義", "小薗江一三", "石﨑勝三",
        ],
        note: "令和8年から、予算・決算の特別委員会に代わって置かれている。議長を除く議員全員",
      },
      {
        committee: "予算決算運営委員会",
        kind: "予算決算委員会",
        chair: "田村幸子",
        viceChair: "村上寿之",
        members: ["鈴木宏治", "川村和夫", "安見貴志", "益子康子", "田村泰之", "大関久義"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "村上寿之",
        viceChair: "安見貴志",
        members: ["河原井信之", "川村和夫", "益子康子", "田村泰之", "西山猛", "大貫千尋"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "鈴木宏治",
        viceChair: "川村和夫",
        members: ["長沼恵", "酒井正輝", "益子康子", "林田美代子", "大関久義"],
      },
    ],
  },
  {
    // 令和8年12月13日の一般選挙の後、最初の議会（令和8年第2回臨時会、12月25日）。会期日程（案）に議長選挙・副議長選挙・
    // 常任委員会委員・議会運営委員会委員・広報委員会委員・予算決算運営委員会委員の選任がある。会議録はまだ出ていないので、
    // 名前は市のサイトの名簿（2026-12-25 現在）による
    selectedOn: "2026-12-25",
    sessionKey: "r8-2-rinji",
    occasion: "令和8年12月の一般選挙の後、最初の議会（第2回臨時会）",
    source: {
      kind: "市のサイト",
      urls: [
        "https://www.city.kasama.lg.jp/page/page003284.html",
        "https://www.city.kasama.lg.jp/page/page000011.html",
        "https://www.city.kasama.lg.jp/page/page000013.html",
        "https://www.city.kasama.lg.jp/page/page017007.html",
        "https://www.city.kasama.lg.jp/page/page000014.html",
      ],
      asOf: "2026-12-25",
      note:
        "顔写真付き名簿・議員名簿（2026-12-25 現在）と、議会運営委員会・予算決算運営委員会・広報委員会のページ（どれも 2026-12-25 更新）。委員の並びは議席番号の順",
    },
    committees: [
      {
        committee: "総務企画委員会",
        kind: "常任委員会",
        chair: "河原井信之",
        viceChair: "石井栄",
        members: ["長谷川厚生", "飯村晃嗣朗", "内桶克之", "益子康子", "田村泰之"],
      },
      {
        committee: "教育福祉委員会",
        kind: "常任委員会",
        chair: "川村和夫",
        viceChair: "長沼恵",
        members: ["岡井篤子", "森久紀", "村上寿之", "石松俊雄"],
      },
      {
        committee: "建設産業委員会",
        kind: "常任委員会",
        chair: "安見貴志",
        viceChair: "田村幸子",
        members: ["髙野聖也", "畑岡洋二", "大貫千尋", "大関久義"],
      },
      {
        committee: "予算決算委員会",
        kind: "予算決算委員会",
        chair: "田村泰之",
        viceChair: "大関久義",
        members: [
          "岡井篤子", "長谷川厚生", "森久紀", "飯村晃嗣朗", "長沼恵", "髙野聖也", "河原井信之", "川村和夫", "内桶克之",
          "安見貴志", "田村幸子", "益子康子", "村上寿之", "石井栄", "畑岡洋二", "石松俊雄", "大貫千尋",
        ],
        note: "議長を除く議員全員",
      },
      {
        committee: "予算決算運営委員会",
        kind: "予算決算委員会",
        chair: "田村泰之",
        viceChair: "大関久義",
        members: ["河原井信之", "川村和夫", "内桶克之", "安見貴志", "村上寿之", "畑岡洋二"],
      },
      {
        committee: "議会運営委員会",
        kind: "議会運営委員会",
        chair: "大関久義",
        viceChair: "益子康子",
        members: ["河原井信之", "川村和夫", "内桶克之", "安見貴志", "村上寿之", "畑岡洋二"],
      },
      {
        committee: "広報委員会",
        kind: "議会だより編集委員会",
        chair: "内桶克之",
        viceChair: "田村幸子",
        members: ["岡井篤子", "森久紀", "飯村晃嗣朗", "長沼恵", "川村和夫", "大関久義"],
      },
    ],
  },
];
