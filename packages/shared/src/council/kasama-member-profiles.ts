/**
 * 笠間市議会 現職議員の名簿（氏名・ふりがな・党派・会派・役職・所属委員会）
 *
 * 議員の名前の表記の手本（kasama-member-terms.ts と2つで1組）。会期データの議員名簿（packages/seed/kasama の
 * 各会期の *_MEMBERS）はここにある表記しか使えない（packages/seed/kasama/member-names.test.ts で確かめる）。
 * web からは web/src/features/members/shared/data/member-profiles.ts（export し直すだけ）で読む。
 *
 * キーは賛否データ（bills.member_votes）の氏名と同じ、空白なしのフルネーム。
 * 名字だけだと田村幸子議員と田村泰之議員を見分けられないため、フルネームで持つ。
 * MEMBER_PROFILES に載せるのは現職だけ。今期の途中の出入りは MID_TERM_JOINS / DEPARTED_MEMBERS に持つ
 * （前の任期の議員はまだ載せない）。
 *
 * ## 出典（令和8年10月1日現在の公式名簿を 2026-11-08 に転記）
 * - 議会議員名簿: https://www.city.kasama.lg.jp/page/page000011.html
 *   （議席番号・氏名・ふりがな・議長・副議長・所属常任委員会）
 * - 笠間市議会議員顔写真付き名簿: https://www.city.kasama.lg.jp/page/page003284.html
 *   （党派・所属会派、議会運営委員会・広報委員会・予算決算運営委員会を含む所属委員会と役職）
 * - 広報委員会と予算決算運営委員会は、市の委員会名簿の新しいほうに合わせた（2026-12-05、運営者の判断）:
 *   広報委員会の委員長 鈴木宏治・副委員長 川村和夫（令和8年10月28日現在）、
 *   予算決算運営委員会に安見貴志（令和8年9月19日現在）
 *
 * ## 注意
 * - 出典に無い項目は書かない（推測で埋めない）
 * - 党派・会派は顔写真付き名簿の「党派「所属会派」」の欄。政党名は party に、
 *   「会派「○○」」は faction に入れる（両方書かれている議員もいる）。
 *   どちらも空の議員は両方 null。空欄を「無所属」とは書かない（名簿にそう書かれていないため）
 * - 改選・辞職・委員の改選で変わるので、更新するときは ROSTER_AS_OF もあわせて直す
 */

/** 公式名簿の時点 */
export const ROSTER_AS_OF = "令和8年10月1日";

/** ROSTER_AS_OF より新しい市の名簿に合わせた委員会（表示の断り書き用） */
export const ROSTER_LATER_UPDATES =
  "広報委員会は令和8年10月28日現在、予算決算運営委員会は令和8年9月19日現在の市の委員会名簿によります";

/** 名簿の時点で欠員の議席 */
export const VACANT_SEATS: readonly number[] = [2, 7];

/** 議員定数 */
export const COUNCIL_SEATS = 22;

/** 公式名簿のページ */
export const ROSTER_SOURCES = [
  {
    label: "議会議員名簿",
    url: "https://www.city.kasama.lg.jp/page/page000011.html",
  },
  {
    label: "笠間市議会議員顔写真付き名簿",
    url: "https://www.city.kasama.lg.jp/page/page003284.html",
  },
] as const;

export interface MemberProfile {
  /** 議席番号 */
  seat: number;
  /** フルネーム（姓 名、半角スペース区切り） */
  fullName: string;
  /** ふりがな（姓 名、半角スペース区切り） */
  reading: string;
  /** 所属会派（名簿の「会派「○○」」）。書かれていなければ null */
  faction: string | null;
  /** 党派（名簿の同じ欄に書かれた政党名）。書かれていなければ null */
  party: string | null;
  /** いまの議長・副議長（名簿の表示用）。期間と出典は CURRENT_TERM_PRESIDING_OFFICERS */
  role: string | null;
  /** 所属委員会（委員長・副委員長はかっこ書き）。名簿の並び順 */
  committees: readonly string[];
  /** 補足（出典で確認できる事実のみ） */
  note?: string;
}

/** 空白なしのフルネーム → 名簿の情報。議席番号の順 */
export const MEMBER_PROFILES: Readonly<Record<string, MemberProfile>> = {
  長沼恵: {
    seat: 1,
    fullName: "長沼 恵",
    reading: "ながぬま めぐみ",
    faction: "かさま未来",
    party: null,
    role: null,
    committees: ["総務企画委員会", "広報委員会", "予算決算委員会"],
    note: "令和8年4月12日投票の補欠選挙で当選",
  },
  酒井正輝: {
    seat: 3,
    fullName: "酒井 正輝",
    reading: "さかい まさき",
    faction: null,
    party: "参政党",
    role: null,
    committees: ["教育福祉委員会（副委員長）", "広報委員会", "予算決算委員会"],
  },
  河原井信之: {
    seat: 4,
    fullName: "河原井 信之",
    reading: "かわらい のぶゆき",
    faction: "政研会",
    party: null,
    role: null,
    committees: [
      "総務企画委員会（副委員長）",
      "議会運営委員会",
      "予算決算委員会",
    ],
  },
  鈴木宏治: {
    seat: 5,
    fullName: "鈴木 宏治",
    reading: "すずき こうじ",
    faction: "政研会",
    party: null,
    role: null,
    committees: [
      "教育福祉委員会（委員長）",
      "広報委員会（委員長）",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  川村和夫: {
    seat: 6,
    fullName: "川村 和夫",
    reading: "かわむら かずお",
    faction: null,
    party: "公明党",
    role: null,
    committees: [
      "総務企画委員会（委員長）",
      "議会運営委員会",
      "広報委員会（副委員長）",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  安見貴志: {
    seat: 8,
    fullName: "安見 貴志",
    reading: "あみ たかし",
    faction: "かさま未来",
    party: null,
    role: null,
    committees: [
      "建設産業委員会（委員長）",
      "議会運営委員会（副委員長）",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  田村幸子: {
    seat: 9,
    fullName: "田村 幸子",
    reading: "たむら さちこ",
    faction: null,
    party: "公明党",
    role: "副議長",
    committees: [
      "総務企画委員会",
      "予算決算委員会（委員長）",
      "予算決算運営委員会（委員長）",
    ],
  },
  益子康子: {
    seat: 10,
    fullName: "益子 康子",
    reading: "ましこ やすこ",
    faction: "政研会",
    party: null,
    role: null,
    committees: [
      "教育福祉委員会",
      "議会運営委員会",
      "広報委員会",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  林田美代子: {
    seat: 11,
    fullName: "林田 美代子",
    reading: "はやしだ みよこ",
    faction: null,
    party: "日本共産党",
    role: null,
    committees: ["教育福祉委員会", "広報委員会", "予算決算委員会"],
  },
  田村泰之: {
    seat: 12,
    fullName: "田村 泰之",
    reading: "たむら やすゆき",
    faction: "市政会",
    party: null,
    role: null,
    committees: [
      "教育福祉委員会",
      "議会運営委員会",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  村上寿之: {
    seat: 13,
    fullName: "村上 寿之",
    reading: "むらかみ ひさし",
    faction: "市政会",
    party: null,
    role: null,
    committees: [
      "建設産業委員会（副委員長）",
      "議会運営委員会（委員長）",
      "予算決算委員会（副委員長）",
      "予算決算運営委員会（副委員長）",
    ],
  },
  石井栄: {
    seat: 14,
    fullName: "石井 栄",
    reading: "いしい さかえ",
    faction: null,
    party: "日本共産党",
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  飯田正憲: {
    seat: 15,
    fullName: "飯田 正憲",
    reading: "いいだ まさのり",
    faction: "市政会",
    party: null,
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  西山猛: {
    seat: 16,
    fullName: "西山 猛",
    reading: "にしやま たけし",
    faction: null,
    party: null,
    role: null,
    committees: ["総務企画委員会", "議会運営委員会", "予算決算委員会"],
  },
  石松俊雄: {
    seat: 17,
    fullName: "石松 俊雄",
    reading: "いしまつ としお",
    faction: "市政会",
    party: null,
    role: null,
    committees: ["教育福祉委員会", "予算決算委員会"],
  },
  大貫千尋: {
    seat: 18,
    fullName: "大貫 千尋",
    reading: "おおぬき ちひろ",
    faction: "自民クラブ",
    party: null,
    role: null,
    committees: ["教育福祉委員会", "議会運営委員会", "予算決算委員会"],
  },
  大関久義: {
    seat: 19,
    fullName: "大関 久義",
    reading: "おおぜき ひさよし",
    faction: "自民クラブ",
    party: "自由民主党",
    role: null,
    committees: [
      "総務企画委員会",
      "広報委員会",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  小薗江一三: {
    seat: 20,
    fullName: "小薗江 一三",
    reading: "おそのえ かずみ",
    faction: "政研会",
    party: null,
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  石﨑勝三: {
    seat: 21,
    fullName: "石﨑 勝三",
    reading: "いしざき しょうぞう",
    faction: "自民クラブ",
    party: null,
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  畑岡洋二: {
    seat: 22,
    fullName: "畑岡 洋二",
    reading: "はたおか ようじ",
    faction: "政研会",
    party: null,
    role: "議長",
    committees: [],
  },
};

/** 出入りの経緯の出典 */
export interface ChangeSource {
  label: string;
  url?: string;
}

/** 今期の議長・副議長の期間（会議録で確かめたもの） */
export interface PresidingOfficerTerm {
  /** 議員ページのキー（空白なしのフルネーム） */
  memberKey: string;
  role: "議長" | "副議長";
  /** 当選した日（表示用） */
  from: string;
  /** 辞職が許可された日（表示用）。今も務めていれば null */
  to: string | null;
  sources: readonly ChangeSource[];
}

const R4_1_RINJI: ChangeSource = {
  // 書き方は前の期（member-terms.ts）の出典とそろえる: 「〇〇 会議録（年月日）」
  label: "令和4年第1回臨時会 会議録（令和4年12月27日）",
};
const R6_4_TEIREI_LAST_DAY: ChangeSource = {
  label: "令和6年第4回定例会 会議録（令和6年12月13日）",
};

/** 今期の議長・副議長。就任の順 */
export const CURRENT_TERM_PRESIDING_OFFICERS: readonly PresidingOfficerTerm[] =
  [
    {
      memberKey: "大関久義",
      role: "議長",
      from: "令和4年12月27日",
      to: "令和6年12月13日",
      sources: [R4_1_RINJI, R6_4_TEIREI_LAST_DAY],
    },
    {
      memberKey: "内桶克之",
      role: "副議長",
      from: "令和4年12月27日",
      to: "令和6年12月13日",
      sources: [R4_1_RINJI, R6_4_TEIREI_LAST_DAY],
    },
    {
      memberKey: "畑岡洋二",
      role: "議長",
      from: "令和6年12月13日",
      to: null,
      sources: [R6_4_TEIREI_LAST_DAY],
    },
    {
      memberKey: "田村幸子",
      role: "副議長",
      from: "令和6年12月13日",
      to: null,
      sources: [R6_4_TEIREI_LAST_DAY],
    },
  ];

/** 「議長（令和4年12月27日〜令和6年12月13日）」「議長（令和6年12月13日〜）」の形 */
export function formatPresidingOfficerTerm(term: PresidingOfficerTerm): string {
  return `${term.role}（${term.from}〜${term.to ?? ""}）`;
}

/** ある議員の、今期の議長・副議長の期間（無ければ空） */
export function presidingOfficerTermsOf(
  memberKey: string
): PresidingOfficerTerm[] {
  return CURRENT_TERM_PRESIDING_OFFICERS.filter(
    (term) => term.memberKey === memberKey
  );
}

/**
 * 今期の途中で就任した議員（補欠選挙など）。名簿の情報は MEMBER_PROFILES にあり、ここには経緯だけを持つ。
 * 会議録・本人の発信・選挙の結果で確かめた事実だけを書く
 */
export interface MidTermJoin {
  /** MEMBER_PROFILES のキー */
  memberKey: string;
  /** 補欠選挙の投票日（表示用）。就任の日は出典でそろわないため、追える投票日で統一する */
  byElectionDay: string;
  /** 就任の経緯 */
  how: string;
  sources: readonly ChangeSource[];
}

export const MID_TERM_JOINS: readonly MidTermJoin[] = [
  {
    memberKey: "長沼恵",
    byElectionDay: "令和8年4月12日",
    how: "内桶克之議員の辞職に伴う補欠選挙（令和8年4月12日投票、定数1・候補者4人）で当選。令和8年6月2日に議席1番に指定された。",
    sources: [
      {
        label: "笠間市議会議員補欠選挙の結果（選挙ドットコム）",
        url: "https://go2senkyo.com/local/senkyo/29188",
      },
      { label: "令和8年第2回定例会 会議録（6月2日、議席の指定）" },
    ],
  },
];

/**
 * 今期の途中で退任した議員。現職ではないので MEMBER_PROFILES には載せない。
 * 議席・会派・役職は在任中の会議録と議会だよりで確かめたもの
 */
export interface DepartedMember {
  fullName: string;
  reading: string;
  /** 退任したときの議席 */
  seat: number;
  faction: string | null;
  party: string | null;
  /** 在任中の主な役職 */
  roles: readonly string[];
  /** 退任した日（表示用）。日付がわからなければその旨を書く */
  leftOn: string;
  /** 退任の経緯（出典の言葉どおり） */
  how: string;
  /** その後（公表資料で確かめられること） */
  afterward?: string;
  sources: readonly ChangeSource[];
}

const PREF_ELECTION_2026: ChangeSource = {
  label: "茨城県議会議員一般選挙 候補者情報（茨城県選挙管理委員会）",
  url: "https://www.pref.ibaraki.jp/somu/shichoson/senkyo/senkan/r8kengisen/kohosya_jyoho.html",
};

/** 退任した順 */
export const DEPARTED_MEMBERS: readonly DepartedMember[] = [
  {
    fullName: "内桶 克之",
    reading: "うちおけ かつゆき",
    seat: 8,
    faction: "かさま未来",
    party: null,
    // 副議長の期間は CURRENT_TERM_PRESIDING_OFFICERS と同じ（テストで確かめる）
    roles: [
      "副議長（令和4年12月27日〜令和6年12月13日）",
      "決算特別委員長（令和7年）",
    ],
    leftOn: "令和8年1月31日",
    how: "辞職。閉会中のため議長が許可した。",
    afterward:
      "令和8年4月12日の笠間市長選挙に立候補。後任は補欠選挙で当選した長沼恵議員。",
    sources: [
      { label: "令和8年第1回定例会 会議録（2月25日、諸般の報告）" },
      {
        label: "笠間市長選挙の記事（選挙ドットコム）",
        url: "https://go2senkyo.com/articles/2026/04/10/132831.html/amp",
      },
    ],
  },
  {
    fullName: "長谷川 愛子",
    reading: "はせがわ あいこ",
    seat: 2,
    faction: "政研会",
    party: null,
    roles: ["建設産業委員長（令和7年1月〜）"],
    leftOn: "令和8年9月18日",
    how: "「一身上の都合」による辞職。本会議（令和8年第3回定例会の最終日）で許可された。",
    afterward:
      "令和8年12月13日の茨城県議会議員選挙（笠間市選挙区）に立候補。後任は無く、議席2番は欠員。",
    sources: [
      { label: "令和8年第3回定例会 会議録（9月18日）" },
      PREF_ELECTION_2026,
    ],
  },
  {
    fullName: "坂本 奈央子",
    reading: "さかもと なおこ",
    seat: 7,
    faction: "かさま未来",
    party: null,
    roles: [
      "教育福祉委員長（令和5年〜令和6年）",
      "予算特別委員長（令和7年）",
      "広報委員長",
    ],
    leftOn: "令和8年9月18日〜10月1日の間（日付は公表資料で未確認）",
    how: "辞職。9月18日の本会議には出席しており、10月1日現在の市の名簿で議席7番が欠員になっている。",
    afterward:
      "令和8年12月13日の茨城県議会議員選挙（笠間市選挙区）に立候補。後任は無く、議席7番は欠員。",
    sources: [
      { label: "令和8年第3回定例会 会議録（9月18日、出席議員）" },
      {
        label: "笠間市議会 議会議員名簿（令和8年10月1日現在）",
        url: "https://www.city.kasama.lg.jp/page/page000011.html",
      },
      PREF_ELECTION_2026,
    ],
  },
];

/** 空白を除いた氏名（議員ページのキー） */
export function toMemberKey(name: string): string {
  return name.replace(/\s+/g, "");
}

/** 議員ページのキー（空白なしのフルネーム）から名簿の情報を引く。現職でなければ null */
export function getMemberProfile(key: string): MemberProfile | null {
  return Object.hasOwn(MEMBER_PROFILES, key) ? MEMBER_PROFILES[key] : null;
}

/** 名字（フルネームの空白の前） */
export function familyNameOf(profile: MemberProfile): string {
  return profile.fullName.split(" ")[0];
}

/**
 * 名簿の「党派「所属会派」」の欄を名簿のとおりの書き方で返す
 * （例: 「自由民主党 会派「自民クラブ」」「公明党」「会派「政研会」」）。空なら null
 */
export function affiliationOf(
  profile: Pick<MemberProfile, "party" | "faction">
): string | null {
  const parts = [
    profile.party,
    profile.faction && `会派「${profile.faction}」`,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" ") : null;
}
