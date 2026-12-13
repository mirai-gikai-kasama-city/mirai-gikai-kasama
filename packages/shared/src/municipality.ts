/**
 * 自治体ごとに変わる情報を、ここ1か所に集めたもの。
 *
 * 別の市町村の版を作るときは、まずこのファイルを書き換える。
 * 画面の文言・ページの題名と説明・AIへの指示・管理画面の名前は、ここから組み立てている。
 * このファイルで足りないもの（ロゴ・色・画像・市ごとの説明ページ・データの取り込み）は
 * docs/20261213_2000_別の市町村の版を作る手順.md にまとめている。
 *
 * web・admin・seed のどこからでも読めるよう、ブラウザでもサーバーでも動く値だけを置く
 * （秘密の値は置かない。それは .env に入れる）。
 */

/** 自治体と議会 */
export const MUNICIPALITY = {
  /** 都道府県 */
  prefecture: "茨城県",
  /** 市町村名（例: 笠間市） */
  cityName: "笠間市",
  /** 議会の名前（例: 笠間市議会） */
  councilName: "笠間市議会",
  /** 公式サイトの呼び方（出典の表示に使う） */
  officialSiteName: "笠間市公式サイト",
  /** 公式サイトのトップページ */
  officialSiteUrl: "https://www.city.kasama.lg.jp/",
  /** 議会だよりの名前 */
  newsletterName: "かさま市議会だより",
  /** 会議録 */
  minutes: {
    /** 会議録の呼び方 */
    systemName: "笠間市議会 会議録",
    /** 会議録（検索システム）のトップページ */
    topUrl: "https://www.city.kasama.lg.jp/page/dir000042.html",
  },
  /** 本会議中継 */
  broadcast: {
    /** 中継の呼び方 */
    name: "笠間市議会の本会議中継",
    url: "http://kasama.gijiroku.com/",
  },
  /**
   * 会期キーの頭に付ける文字（例: kasama-r8-3-teirei の kasama）。
   * seed のデータ取り込みで付けている値と揃える
   */
  sessionKeyPrefix: "kasama",
} as const;

/** サイト */
export const SITE = {
  /** サイト名（ページの題名の後ろ、共有時の siteName、管理画面の名前） */
  name: "かさま議会ノート",
  /** トップページの題名の後半（「サイト名｜ここ」の形で使う） */
  tagline: `${MUNICIPALITY.councilName}のことを説明`,
  /** サイト共通の説明（共有・検索結果・manifest） */
  description: `${MUNICIPALITY.councilName}に提出された議案・予算・条例などを、AIが解説します。`,
  /** 本サイトの改変後ソースコード（AGPL-3.0 に基づく公開先） */
  sourceCodeUrl: "https://github.com/mirai-gikai-kasama-city/mirai-gikai-kasama",
} as const;

/** 運営者（フッター・連絡先の枠・利用規約・プライバシーポリシー・構造化データ） */
export const OPERATOR = {
  /** 運営者名（表示用） */
  name: "菅野裕一",
  /** 氏名（漢字と読み）。画面右下の連絡先の枠、フッター、トップの説明で使う */
  fullName: "菅野裕一（すがのゆういち）",
  /** 連絡先 */
  email: "yuichi.sugano.ksm@gmail.com",
} as const;

/* 文言に埋め込みやすいよう、よく使うものを短い名前でも出す */
export const SITE_NAME = SITE.name;
export const CITY_NAME = MUNICIPALITY.cityName;
export const COUNCIL_NAME = MUNICIPALITY.councilName;
export const OFFICIAL_SITE_NAME = MUNICIPALITY.officialSiteName;
export const NEWSLETTER_NAME = MUNICIPALITY.newsletterName;

/** 正規表現に埋め込むための書き換え（「.」などをそのままの文字として扱う） */
export function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
