/**
 * 「そもそもを知るページ」（/council 以下の5ページ）の中身。
 * 笠間市公式サイトの「議会の役割としくみ」の4ページ（市政と市議会・市議会の組織・市議会の運営・市議会の権限）と、
 * 「請願・陳情について」のページに1ページずつ対応させ、運営者がまとめ直したもの。
 * 数字（定数・任期・委員会の数など）は市のページの記載のまま。市のページが変わったら合わせる。
 * ただし常任委員会は、市の新しい委員会名簿に合わせて予算決算委員会を含めた4つにしている（運営者の判断、2026-12-05）
 */

/**
 * シリーズの5ページ。並びは市のページの並び（「議会の役割としくみ」の4ページのあとに「請願・陳情について」）。
 * source.updated は、出典の一文に添える市のページの最終更新日（書いてあるページだけ）
 */
export const COUNCIL_GUIDE_PAGES = [
  {
    key: "overview",
    // ページ名は運営者の判断で「市議会とは」（2026-12-05）。出典の市のページ名は「市政と市議会」のまま
    title: "市議会とは",
    summary: "市議会と市長の関係、二元代表制",
    source: {
      label: "市政と市議会",
      url: "https://www.city.kasama.lg.jp/page/page000018.html",
    },
  },
  {
    key: "organization",
    title: "市議会の組織",
    summary: "議員・議長と副議長・議会事務局",
    source: {
      label: "市議会の組織",
      url: "https://www.city.kasama.lg.jp/page/page000019.html",
    },
  },
  {
    key: "operation",
    title: "市議会の運営",
    summary: "定例会と臨時会・本会議・委員会",
    source: {
      label: "市議会の運営",
      url: "https://www.city.kasama.lg.jp/page/page000020.html",
    },
  },
  {
    key: "powers",
    title: "市議会の権限",
    summary: "議決権・調査権・検査と監査の請求など",
    source: {
      label: "市議会の権限",
      url: "https://www.city.kasama.lg.jp/page/page000021.html",
    },
  },
  {
    key: "petitions",
    title: "請願・陳情とは",
    summary: "請願と陳情の違い・出し方・出したあとの流れ",
    source: {
      label: "請願・陳情について",
      url: "https://www.city.kasama.lg.jp/page/page000023.html",
      updated: "令和6年4月1日更新",
    },
  },
] as const;

export type CouncilGuidePageKey = (typeof COUNCIL_GUIDE_PAGES)[number]["key"];

/** シリーズの名前（ナビの大分類と同じ） */
export const COUNCIL_GUIDE_SERIES_LABEL = "そもそもを知るページ";

/**
 * 議員の定数の移り変わり（合併後）。termId は任期ごとのまとめの id（次の選挙からの分は null）。
 * 数字は member-terms.ts の seats・seatsNote と、令和7年第4回定例会の会議録（12月12日、議員提出議案第2号）による
 */
export const SEAT_HISTORY = [
  {
    termId: "2006-03",
    period: "平成18年3月〜11月（合併後の在任特例）",
    // 在任特例の期は定数が資料に無いので、在任した人数をかっこ書きで出す
    seats: "（53人）",
  },
  { termId: "2006-12", period: "平成18年12月〜平成22年12月", seats: "28人" },
  { termId: "2010-12", period: "平成22年12月〜平成26年12月", seats: "24人" },
  { termId: "2014-12", period: "平成26年12月〜平成30年12月", seats: "22人" },
  { termId: "2018-12", period: "平成30年12月〜令和4年12月", seats: "22人" },
  { termId: "2022-12", period: "令和4年12月〜令和8年12月", seats: "22人" },
  { termId: "2026-12", period: "令和8年12月〜令和12年12月", seats: "20人" },
] as const;

/** 常任委員会（笠間市議会委員会条例） */
export const STANDING_COMMITTEES = [
  "総務企画委員会",
  "教育福祉委員会",
  "建設産業委員会",
  "予算決算委員会",
] as const;

/** 議会の主な権限（地方自治法）。市の「市議会の権限」の見出しの順 */
export const COUNCIL_POWERS = [
  {
    name: "議決権",
    body: "議会の一番中心の権限です。議決とは、議案に対する議員の賛否の結果として出される、議会としての結論です。条例を作る・変える・なくす、予算を決める、決算を認める、条例で決めた種類・金額に当たる請負契約を結ぶ、財産を買う・売る、などを決めます。条例で、議会が議決する事柄を増やすこともできます。",
  },
  {
    name: "調査権",
    body: "市の仕事について調べ、必要なら関係者に出てきて証言してもらったり、記録を出してもらったりできます。地方自治法の第100条に書かれているので「100条調査権」とも呼ばれます。委員会がこの権限を使うには、議会から任される必要があります。",
  },
  {
    name: "検閲検査及び監査請求権",
    body: "市の仕事の書類や計算書を調べたり、市長などに報告を求めたり、仕事の進め方やお金の出し入れを検査したりできます（検査には議会の議決が必要）。監査委員に監査を求め、その結果の報告を求めることもできます。",
  },
] as const;

/** その他の権限（市のページの「その他の権限」） */
export const OTHER_COUNCIL_POWERS = [
  {
    name: "選挙",
    body: "議長・副議長・仮議長や、選挙管理委員・補充員などを選びます。",
  },
  {
    name: "同意",
    body: "市長が副市長・監査委員・教育委員などを選ぶとき、議会が賛成か反対かを決めます。",
  },
  {
    name: "意見書の提出",
    body: "市の公益に関わることについて、国会や国・県などの役所に意見書を出せます。",
  },
  {
    name: "請願・陳情の受理",
    body: "市民などから出された請願・陳情を受け付けて、審査します。",
  },
] as const;
