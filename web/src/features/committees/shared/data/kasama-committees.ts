/**
 * 笠間市議会の委員会（委員会のページ /committees と /committees/[slug] の中身）
 *
 * 役割・受け持つ分野・人数は、次の出典に書かれていることだけを書く（推測で埋めない）。
 * - 笠間市議会委員会条例（常任委員会の名前・人数・所管、議会運営委員会）
 * - 笠間市議会会議規則 第166条と別表（全員協議会・会派代表者会議・広報委員会・予算決算運営委員会＝協議等の場）
 * - 笠間市議会予算決算委員会運営要綱（予算決算委員会の分科会・構成）
 * - 市の「市議会の運営」のページ（委員会の仕組み・任期）
 * - 会議録（委員会の名前の移り変わり）
 * 今の委員の名簿は member-profiles.ts の MEMBER_PROFILES（公式名簿）から作るので、ここには持たない。
 * これまでの委員の名簿は packages/shared の歴代名簿（kasama-committee-rosters.ts）から utils/past-committee-rosters.ts で引く（ここでは import しない）。
 */

/** 出典 */
export interface CommitteeSource {
  label: string;
  /** 会議録などURLの無いものは省く */
  url?: string;
}

export const COMMITTEE_SOURCES = {
  councilOperation: {
    label: "市議会の運営（笠間市公式サイト）",
    url: "https://www.city.kasama.lg.jp/page/page000020.html",
  },
  committeeOrdinance: {
    label: "笠間市議会委員会条例（笠間市例規集）",
    url: "https://www.city.kasama.lg.jp/reiki/reiki_honbun/r358RG00000008.html",
  },
  councilRules: {
    label: "笠間市議会会議規則 第166条・別表（笠間市例規集）",
    url: "https://www.city.kasama.lg.jp/reiki/reiki_honbun/r358RG00000009.html",
  },
  budgetGuideline: {
    label: "笠間市議会予算決算委員会運営要綱（笠間市例規集）",
    url: "https://www.city.kasama.lg.jp/reiki/reiki_honbun/r358RG00001703.html",
  },
  standingRoster: {
    label: "常任委員会の名簿（笠間市公式サイト）",
    url: "https://www.city.kasama.lg.jp/page/page000012.html",
  },
  steeringRoster: {
    label: "議会運営委員会の名簿（笠間市公式サイト）",
    url: "https://www.city.kasama.lg.jp/page/page000013.html",
  },
  publicityRoster: {
    label: "広報委員会の名簿（笠間市公式サイト）",
    url: "https://www.city.kasama.lg.jp/page/page000014.html",
  },
  budgetSteeringRoster: {
    label: "予算決算運営委員会の名簿（笠間市公式サイト）",
    url: "https://www.city.kasama.lg.jp/page/page017007.html",
  },
  minutesH26_3: {
    label: "平成26年第3回定例会 会議録（委員会提出議案第4号・第5号の提案理由）",
  },
  minutesR6_1: {
    label: "令和6年第1回定例会 会議録（委員会提出議案第1号の提案理由）",
  },
  minutesR7_2: {
    label: "令和7年第2回定例会 会議録（議員提出議案第1号の提案理由）",
  },
  minutesR7_4: {
    label:
      "令和7年第4回定例会 会議録（予算決算委員会の委員の選任の報告、委員会提出議案第2号）",
  },
} as const satisfies Record<string, CommitteeSource>;

/**
 * 委員会の種類
 * - standing: 常任委員会（委員会条例）
 * - steering: 議会運営委員会（委員会条例）
 * - forum: 会議規則で置く「協議等の場」（地方自治法の委員会ではない）
 */
export type KasamaCommitteeKind = "standing" | "steering" | "forum";

export const KASAMA_COMMITTEE_KIND_LABELS: Record<KasamaCommitteeKind, string> =
  {
    standing: "常任委員会",
    steering: "議会運営委員会",
    // 会議規則 第166条の略し方（「協議又は調整を行うための場（以下「協議等の場」という。）」）。12/5 運営者の判断
    forum: "協議等の場",
  };

export interface KasamaCommittee {
  /** URL（/committees/[slug]）に使う名前。変えるとURLが変わるので変えない */
  slug: string;
  /** 名簿・会議録と同じ正式な名前 */
  name: string;
  kind: KasamaCommitteeKind;
  /** 何をする場か（1〜2文。一覧とページの冒頭に出す） */
  role: string;
  /** 受け持つ部署・事がら（条例・規則の書き方のまま） */
  duties: readonly string[];
  /** 受け持つ分野の見出し（「受け持つ部署」「受け持つこと」など） */
  dutiesHeading: string;
  /** 仕組みの補足（人数・任期・構成など。出典に書かれたことだけ） */
  facts: readonly string[];
  /** 本会議から議案が付託される委員会か（協議等の場は付託されない） */
  receivesReferrals: boolean;
  /**
   * 委員ごとの名簿を持たない場（全員協議会・会派代表者会議）の構成員の説明（会議規則 別表のとおり）。
   * あれば「いまの委員」の名簿の代わりに「構成員」としてこれを出す
   */
  membersNote?: string;
  sources: readonly CommitteeSource[];
}

const S = COMMITTEE_SOURCES;

/** 表示の順（常任委員会 → 議会運営委員会 → 協議等の場） */
export const KASAMA_COMMITTEES: readonly KasamaCommittee[] = [
  {
    slug: "somu-kikaku",
    name: "総務企画委員会",
    kind: "standing",
    role: "市長公室・政策企画部・総務部・環境推進部・消防本部などが受け持つ仕事について、議案や請願・陳情を審査する常任委員会です。ほかの委員会が受け持たない事柄も、この委員会が受け持ちます。",
    dutiesHeading: "受け持つ部署・事柄",
    duties: [
      "市長公室",
      "政策企画部",
      "総務部",
      "環境推進部",
      "会計課",
      "消防本部",
      "議会事務局",
      "選挙管理委員会",
      "監査委員",
      "公平委員会",
      "固定資産評価審査委員会",
      "ほかの委員会の所管に属さない事柄",
    ],
    facts: ["委員の定数は7人、任期は2年です。"],
    receivesReferrals: true,
    sources: [
      S.committeeOrdinance,
      S.councilOperation,
      S.standingRoster,
      S.minutesR6_1,
    ],
  },
  {
    slug: "kyoiku-fukushi",
    name: "教育福祉委員会",
    kind: "standing",
    role: "保健福祉部・こども部・市立病院・教育委員会が受け持つ仕事について、議案や請願・陳情を審査する常任委員会です。",
    dutiesHeading: "受け持つ部署",
    duties: ["保健福祉部", "こども部", "市立病院", "教育委員会"],
    facts: ["委員の定数は7人、任期は2年です。"],
    receivesReferrals: true,
    sources: [S.committeeOrdinance, S.councilOperation, S.standingRoster],
  },
  {
    slug: "kensetsu-sangyo",
    name: "建設産業委員会",
    kind: "standing",
    role: "産業経済部・都市建設部・上下水道部・農業委員会が受け持つ仕事について、議案や請願・陳情を審査する常任委員会です。",
    dutiesHeading: "受け持つ部署",
    duties: ["産業経済部", "都市建設部", "上下水道部", "農業委員会"],
    facts: ["委員の定数は7人、任期は2年です。"],
    receivesReferrals: true,
    sources: [
      S.committeeOrdinance,
      S.councilOperation,
      S.standingRoster,
      S.minutesR6_1,
    ],
  },
  {
    slug: "yosan-kessan",
    name: "予算決算委員会",
    kind: "standing",
    role: "市の予算と決算を審査する常任委員会です。議長を除く全議員で構成し、3つの分科会に分かれて、それぞれの常任委員会が受け持つ部署の予算・決算を調べます。",
    dutiesHeading: "受け持つこと",
    duties: ["予算に関する事柄", "決算に関する事柄"],
    facts: [
      "令和7年11月1日から置かれています。それまでは、当初予算と決算は、その都度置く特別委員会（予算特別委員会・決算特別委員会）が審査し、補正予算などは各常任委員会が審査していました。",
      "議長を除く全議員が委員です（条例の定数は21人）。委員長は副議長が、副委員長は議会運営委員会の委員長が務めます。",
      "分科会は、総務企画分科会・教育福祉分科会・建設産業分科会の3つです。分科会の委員は、同じ名前の常任委員会の委員と同じで、分科会の委員長・副委員長もその常任委員会の委員長・副委員長が務めます。",
      "分科会では質疑と自由討議だけを行い、討論と採決は行いません。",
    ],
    receivesReferrals: true,
    sources: [
      S.committeeOrdinance,
      S.budgetGuideline,
      S.standingRoster,
      S.minutesR7_2,
      S.minutesR7_4,
    ],
  },
  {
    slug: "gikai-unei",
    name: "議会運営委員会",
    kind: "steering",
    role: "議会の運営を効率よく進めるために、会期の案や、議案・発言の取り扱いなどを決める委員会です。",
    dutiesHeading: "受け持つこと",
    duties: ["会期（案）", "議案などの取り扱い", "発言の取り扱い"],
    facts: ["委員の定数は8人、任期は2年です。"],
    receivesReferrals: true,
    sources: [S.councilOperation, S.committeeOrdinance, S.steeringRoster],
  },
  // 協議等の場は、会議規則の別表の順（全員協議会 → 会派代表者会議 → 広報委員会 → 予算決算運営委員会）
  {
    slug: "zenin-kyogikai",
    name: "全員協議会",
    kind: "forum",
    role: "議会と市政の様々な問題について、議員全員で協議する場です。",
    dutiesHeading: "受け持つこと",
    duties: ["議会及び市政上の諸問題についての協議"],
    facts: [
      "会議規則で置かれている「協議又は調整を行うための場」の1つです。招集するのは議長です。",
    ],
    membersNote: "議長、副議長と議員全員です。",
    receivesReferrals: false,
    sources: [S.councilRules],
  },
  {
    slug: "kaiha-daihyosha",
    name: "会派代表者会議",
    kind: "forum",
    role: "会派同士の意見の調整や連絡、協議などをする場です。",
    dutiesHeading: "受け持つこと",
    duties: ["各会派間の意見の調整、連絡及び協議等"],
    facts: [
      "会議規則で置かれている「協議又は調整を行うための場」の1つです。招集するのは議長です。",
    ],
    membersNote:
      "議長、副議長、議会運営委員会の委員長・副委員長と、会派の代表者です。",
    receivesReferrals: false,
    sources: [S.councilRules],
  },
  {
    slug: "koho",
    name: "広報委員会",
    kind: "forum",
    role: "市議会だよりの編集や、議会のインターネット配信、議会ホームページなど、議会の広報について協議・調整する場です。",
    dutiesHeading: "受け持つこと",
    duties: [
      "議会だよりの編集",
      "議会のインターネット配信",
      "議会ホームページなど、議会の広報",
    ],
    facts: [
      "会議規則で置かれている「協議又は調整を行うための場」の1つです。構成員は議長と広報委員です。",
      "平成26年に「議会だより編集委員会」から名前を変え、議会だよりの編集に加えて、インターネット配信や議会ホームページの運用も受け持つようになりました。",
    ],
    receivesReferrals: false,
    sources: [S.councilRules, S.publicityRoster, S.minutesH26_3],
  },
  {
    slug: "yosan-kessan-unei",
    name: "予算決算運営委員会",
    kind: "forum",
    role: "予算決算委員会の運営について協議・調整する場です。予算決算委員会の委員長・副委員長、各分科会の委員長、会派の代表者で構成します。",
    dutiesHeading: "受け持つこと",
    duties: ["予算決算委員会の運営に関し必要な事柄"],
    facts: [
      "会議規則で置かれている「協議又は調整を行うための場」の1つです。予算決算委員会が置かれたことに伴い、令和7年第4回定例会で会議規則を改正して置かれました。",
      "委員長・副委員長は、予算決算委員会の委員長・副委員長が務めます。",
    ],
    receivesReferrals: false,
    sources: [
      S.councilRules,
      S.budgetGuideline,
      S.budgetSteeringRoster,
      S.minutesR7_4,
    ],
  },
];

/**
 * 会議録に出てくる昔の委員会の名前と、今の委員会の対応（会議録で確かめられたものだけ）。
 * - renamed: 同じ委員会が名前を変えた
 * - succeeded: 別の委員会だが、今の委員会が審査を引き継いだ
 *
 * 平成18年〜26年の総務委員会・文教厚生委員会・産業経済委員会・土木建設委員会は、
 * 平成26年に4つから3つに再編したときの会議録に新しい名前しか書かれておらず、
 * どれがどれを引き継いだか確かめられないので載せない（今の委員会に結びつけない）。
 */
export interface CommitteeNameHistory {
  /** 会議録の表記 */
  recordedName: string;
  /** 今の委員会の slug */
  slug: string;
  relation: "renamed" | "succeeded";
  /** その名前だった時期 */
  period: string;
  /** 何が変わったか */
  note: string;
  sources: readonly CommitteeSource[];
}

export const COMMITTEE_NAME_HISTORY: readonly CommitteeNameHistory[] = [
  {
    recordedName: "総務産業委員会",
    slug: "somu-kikaku",
    relation: "renamed",
    period: "平成26年の改選後〜令和6年3月",
    note: "令和6年4月1日に「総務企画委員会」に名前を変えました。このとき、産業経済部と農業委員会の受け持ちは建設土木委員会（今の建設産業委員会）に移りました。",
    sources: [S.minutesH26_3, S.minutesR6_1],
  },
  {
    recordedName: "建設土木委員会",
    slug: "kensetsu-sangyo",
    relation: "renamed",
    period: "平成26年の改選後〜令和6年3月",
    note: "令和6年4月1日に「建設産業委員会」に名前を変え、総務産業委員会から産業経済部と農業委員会の受け持ちを引き継ぎました。",
    sources: [S.minutesH26_3, S.minutesR6_1],
  },
  {
    recordedName: "予算特別委員会",
    slug: "yosan-kessan",
    relation: "succeeded",
    period: "令和7年11月まで（会期ごとに設置）",
    note: "当初予算は、その都度置く予算特別委員会が審査していました。令和7年11月1日からは予算決算委員会が審査します。",
    sources: [S.minutesR7_2, S.minutesR7_4],
  },
  {
    recordedName: "決算特別委員会",
    slug: "yosan-kessan",
    relation: "succeeded",
    period: "令和7年11月まで（会期ごとに設置）",
    note: "決算は、その都度置く決算特別委員会が審査していました。令和7年11月1日からは予算決算委員会が審査します。",
    sources: [S.minutesR7_2, S.minutesR7_4],
  },
  {
    recordedName: "議会だより編集委員会",
    slug: "koho",
    relation: "renamed",
    period: "平成26年の改選前まで",
    note: "平成26年の会議規則の改正で「広報委員会」に名前を変え、受け持ちを広げました。",
    sources: [S.minutesH26_3],
  },
];

/**
 * 平成26年第3回定例会の「笠間市議会委員会条例の一部を改正する条例について」（委員会提出議案第4号）の議案ページのID。
 * 常任委員会を4つから3つにした条例改正。seed の決まった採番（seedId("bill:kasama-h26-3-teirei:委員会提出議案第4号")）
 */
export const STANDING_COMMITTEE_REORG_BILL_ID =
  "b5aa9671-6482-5de7-8532-2d7fc5e4f4ca";

/** slug から委員会を引く。無ければ null */
export function getKasamaCommittee(slug: string): KasamaCommittee | null {
  return KASAMA_COMMITTEES.find((committee) => committee.slug === slug) ?? null;
}

/** 今の正式な名前から委員会を引く。無ければ null */
export function findKasamaCommitteeByName(
  name: string
): KasamaCommittee | null {
  return KASAMA_COMMITTEES.find((committee) => committee.name === name) ?? null;
}
