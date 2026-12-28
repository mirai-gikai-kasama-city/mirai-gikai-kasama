/**
 * 笠間市議会 前の期（任期）の議員名簿（合併後〜令和4年12月）
 *
 * 議員の名前の表記の手本（kasama-member-profiles.ts と2つで1組）。会期データの議員名簿（packages/seed/kasama の
 * 各会期の *_MEMBERS）はここにある表記しか使えない（packages/seed/kasama/member-names.test.ts で確かめる）。
 *
 * 令和4年12月からの任期と今の任期（令和8年12月〜）は、公式名簿から写した形で kasama-member-profiles.ts にある。
 * ここには、その前の5つの期を持つ。
 * web からは web/src/features/members/shared/data/member-terms.ts（export し直すだけ）で読む。
 * キーは賛否データ（bills.member_votes）の氏名と同じ字体の、空白なしのフルネーム。
 * 賛否データに無い人（平成26年12月より前だけの議員）は、会議録の表記にそろえた。
 *
 * ## 材料
 * - 会議録（各期の最初の臨時会の正副議長の選挙・議席の指定・委員の選任、期の途中の議席の変更・辞職の報告、
 *   委員長報告の「〔○○委員長 ××君登壇〕」、一般質問などの冒頭の名乗り「○番、△△の××です」）
 * - かさま市議会だより（常任委員会の紹介・各種委員会等の構成、第25号の会派別名簿）
 * - 笠間市の議会議員名簿（令和4年6月2日現在）の写し
 *
 * ## 注意（member-profiles.ts と同じ方針）
 * - 出典に無いことは書かない（推測で埋めない）。わからない項目は null
 * - 会派・党派は出典の言葉どおりを asWritten に残す。政党名は party、会派名は faction に入れる。
 *   名乗りは「その会議でそう名乗った」という事実で、会派に入った日・出た日はわからない
 * - 委員会は選任・改選ごとの名簿（committeeSelections）に、出典の並びのまま持つ。
 *   議員ごとの所属は committeesOf() で引く（同じ名簿を議員の数だけ書き写さないため）
 * - 議席は「新しく入った人ほど若い番号、議長はいちばん後ろの番号」で期の途中に動くことがある。
 *   動いた日は会議録の「議席の変更」「議席の指定」で確かめた
 */

/** 出典の書き方（会議録・議会だより・市のページの名前） */
type SourceLabel = string;

export interface SeatChange {
  /** 変わった日（ISO 形式） */
  date: string;
  /** 新しい議席 */
  seat: number;
  source: SourceLabel;
}

/** 会派・党派。出典で確かめた時点ごと */
export interface Affiliation {
  /** 出典の言葉どおり（例: 「市政会・公明」「無所属」「自民クラブ自由民主党」） */
  asWritten: string;
  /** 政党名。書かれていなければ null */
  party: string | null;
  /** 会派名。書かれていなければ null */
  faction: string | null;
  /** いつの資料か（名乗りなら、確かめた会議の範囲） */
  observed: string;
  source: SourceLabel;
}

/** 議長・副議長・特別委員会の委員長など */
export interface RoleHeld {
  role: string;
  /** 始まり（表示用）。わからなければ null */
  from: string | null;
  /** 終わり（表示用）。期の終わりまでなら null */
  to: string | null;
  sources: readonly SourceLabel[];
}

/** 期の途中で就任した経緯 */
export interface JoinedMidTerm {
  /**
   * 補欠選挙の投票日（表示用）。就任の日は出典でそろわないため、追える投票日で統一する。
   * 無投票のときは予定されていた投票日に「（無投票）」を添える
   */
  byElectionDay: string;
  /** 就任したあと指定された議席 */
  seat: number;
  /** 議席を指定された日（ISO 形式） */
  seatAssignedOn: string;
  how: string;
  sources: readonly SourceLabel[];
}

/** 期の途中で退任した経緯 */
export interface LeftMidTerm {
  /** 退任した日（ISO 形式）。出典に無ければ null */
  date: string | null;
  /** 退任した日（表示用） */
  on: string;
  /** 出典の言葉どおり */
  how: string;
  sources: readonly SourceLabel[];
}

export interface TermMember {
  /** 空白なしのフルネーム（賛否データの氏名と同じ字体） */
  key: string;
  /** フルネーム（姓 名、半角スペース区切り） */
  fullName: string;
  /** ふりがな（姓 名）。わからなければ null */
  reading: string | null;
  /** ふりがなの出典 */
  readingSource: SourceLabel | null;
  /** 期の最初の会議で指定された議席。期の途中で就任した人は null（joined.seat を見る） */
  initialSeat: number | null;
  seatChanges: readonly SeatChange[];
  affiliations: readonly Affiliation[];
  roles: readonly RoleHeld[];
  joined: JoinedMidTerm | null;
  left: LeftMidTerm | null;
  /** 補足（出典で確かめた事実だけ） */
  note?: string;
}

/** 1つの委員会の名簿（出典の並び。委員長・副委員長は members に含めない） */
export interface CommitteeRoster {
  name: string;
  chair: string | null;
  viceChair: string | null;
  members: readonly string[];
}

/** 委員の選任・改選・補充、または名簿の時点 */
export interface CommitteeSelection {
  /** 選任の日（ISO 形式）。名簿の時点しかわからなければその日 */
  date: string;
  /** 表示用（例: 「平成19年1月5日の選任」） */
  label: string;
  kind: "選任" | "改選" | "補充" | "名簿";
  committees: readonly CommitteeRoster[];
  sources: readonly SourceLabel[];
  note?: string;
  /**
   * 委員会のページで note を出す委員会（名簿の委員会名）。無ければすべての委員会で出す。
   * 特定の委員会の話だけの注記を、ほかの委員会のページに出さないために使う
   */
  noteOnlyFor?: readonly string[];
}

export interface CouncilTerm {
  /** 例: "2018-12"（在任特例は "2006-03"） */
  id: string;
  /** 表示名 */
  label: string;
  /** 任期の始まり（ISO 形式） */
  startsOn: string;
  /** 任期の終わり（ISO 形式） */
  endsOn: string;
  /** 任期の日付についての補足 */
  periodNote: string;
  /** 一般選挙の日（ISO 形式）。無ければ null */
  electionOn: string | null;
  electionNote: string;
  /** 議員定数。無ければ null */
  seats: number | null;
  seatsNote: string;
  /** 期の最初の会議の日（ISO 形式） */
  firstSittingOn: string;
  sources: readonly SourceLabel[];
  members: readonly TermMember[];
  committeeSelections: readonly CommitteeSelection[];
}

// ---------------------------------------------------------------------------
// 出典
// ---------------------------------------------------------------------------

const M = {
  h18r1: "平成18年第1回臨時会 会議録（平成18年4月4日）",
  h18t1: "平成18年第1回定例会 会議録（平成18年6月6日）",
  h18t2d3: "平成18年第2回定例会 会議録（平成18年9月19日）",
  h18t3d1: "平成18年第3回定例会 会議録（初日、諸般の報告）",
  h18t3d3: "平成18年第3回定例会 会議録（平成18年11月17日、解散決議）",
  h19r1: "平成19年第1回臨時会 会議録（平成19年1月5日）",
  h20t4d6: "平成20年第4回定例会 会議録（平成20年12月16日）",
  h21r1: "平成21年第1回臨時会 会議録（平成21年2月20日）",
  h21t2d7: "平成21年第2回定例会 会議録（平成21年6月19日）",
  h22t1d1: "平成22年第1回定例会 会議録（平成22年3月2日）",
  h22t2d1: "平成22年第2回定例会 会議録（平成22年6月1日）",
  h23r1: "平成23年第1回臨時会 会議録（平成23年1月5日）",
  h24t4d6: "平成24年第4回定例会 会議録（平成24年12月18日）",
  h25t4d1: "平成25年第4回定例会 会議録（初日、諸般の報告）",
  h26t2d1: "平成26年第2回定例会 会議録（平成26年6月3日）",
  h26r1: "平成26年第1回臨時会 会議録（平成26年12月25日）",
  h28t4d6: "平成28年第4回定例会 会議録（平成28年12月15日）",
  h30t4d1: "平成30年第4回定例会 会議録（初日、諸般の報告）",
  h30r1: "平成30年第1回臨時会 会議録（平成30年12月27日）",
  r2t4d6: "令和2年第4回定例会 会議録（令和2年12月16日）",
  r3t2d1: "令和3年第2回定例会 会議録（初日、諸般の報告）",
  r3t4d1: "令和3年第4回定例会 会議録（初日）",
  r4t2d1: "令和4年第2回定例会 会議録（令和4年6月2日）",
  goR4ByElection:
    "笠間市議会議員補欠選挙（令和4年4月10日投票）の結果（選挙ドットコム https://go2senkyo.com/local/senkyo/22748）",
} as const;

const D = {
  no04: "かさま市議会だより 第4号（常任委員会の紹介・各委員会等構成名簿、平成19年1月の選任）",
  no12: "かさま市議会だより 第12号（常任委員会の紹介・各種委員会等構成名簿、平成20年12月の改選）",
  no20: "かさま市議会だより 第20号（2011.2.3、常任委員会の紹介・各種委員会等の構成）",
  no25: "かさま市議会だより 第25号（2012.5.24、会派別名簿）",
  no28: "かさま市議会だより 第28号（2013.2.21、常任委員会の紹介・各種委員会等の構成）",
  no36: "かさま市議会だより 第36号（常任委員会の紹介・各種委員会等の構成、平成26年12月の選任）",
  no44: "かさま市議会だより 第44号（2017.2.16、常任委員会の紹介・各種委員会等の構成）",
  no52: "かさま市議会だより 第52号（2019.2.14、常任委員会の紹介・各種委員会等の構成）",
  no60: "かさま市議会だより 第60号（常任委員会、各種委員会等の紹介、令和2年12月の改選）",
  rosterR4: "笠間市 議会議員名簿（令和4年6月2日現在）の写し",
} as const;

/** 一般質問などの冒頭の名乗り（会議録） */
const intro = (range: string) =>
  `${range} 会議録（一般質問などの冒頭の名乗り）`;

/** 委員長報告（会議録の「〔○○委員長 ××君登壇〕」） */
const report = (sessions: string) => `${sessions} 会議録（委員長報告）`;

/** 後の期の紙面からとったふりがな */
const laterReading = (src: string) =>
  `${src}（後の期の紙面。同じ氏名の議員を同一人物と扱った）`;

// ---------------------------------------------------------------------------
// 組み立て用
// ---------------------------------------------------------------------------

interface MemberInput {
  reading?: string | null;
  readingSource?: SourceLabel | null;
  seatChanges?: readonly SeatChange[];
  affiliations?: readonly Affiliation[];
  roles?: readonly RoleHeld[];
  joined?: JoinedMidTerm | null;
  left?: LeftMidTerm | null;
  note?: string;
}

function mem(
  key: string,
  fullName: string,
  initialSeat: number | null,
  input: MemberInput = {}
): TermMember {
  return {
    key,
    fullName,
    reading: input.reading ?? null,
    readingSource: input.reading ? (input.readingSource ?? null) : null,
    initialSeat,
    seatChanges: input.seatChanges ?? [],
    affiliations: input.affiliations ?? [],
    roles: input.roles ?? [],
    joined: input.joined ?? null,
    left: input.left ?? null,
    ...(input.note ? { note: input.note } : {}),
  };
}

const sc = (date: string, seat: number, source: SourceLabel): SeatChange => ({
  date,
  seat,
  source,
});

const role = (
  name: string,
  from: string | null,
  to: string | null,
  ...sources: SourceLabel[]
): RoleHeld => ({ role: name, from, to, sources });

/** 特別委員会の委員長（委員長報告をした会議） */
const specialChair = (
  committee: string,
  sessions: string,
  sessionKey: string
): RoleHeld => ({
  role: `${committee}委員長（${sessions}で委員長報告）`,
  from: null,
  to: null,
  sources: [report(sessionKey)],
});

const aff = (
  asWritten: string,
  party: string | null,
  faction: string | null,
  observed: string,
  source: SourceLabel
): Affiliation => ({ asWritten, party, faction, observed, source });

const jcp = (observed: string) =>
  aff("日本共産党", "日本共産党", null, observed, intro(observed));
const named = (faction: string, observed: string) =>
  aff(faction, null, faction, observed, intro(observed));

const committee = (
  name: string,
  chair: string | null,
  viceChair: string | null,
  members: readonly string[]
): CommitteeRoster => ({ name, chair, viceChair, members });

// ---------------------------------------------------------------------------
// 2006-03 合併直後（在任特例）
// ---------------------------------------------------------------------------

const D0606 = "2006-06-06";
const R0404 = (src: SourceLabel = D.no04) => laterReading(src);

const TERM_2006_03: CouncilTerm = {
  id: "2006-03",
  label: "平成18年3月〜平成18年11月（合併後の在任特例）",
  startsOn: "2006-03-19",
  endsOn: "2006-11-17",
  periodNote:
    "平成18年3月19日の笠間市・友部町・岩間町の合併で、3市町の議員が「引き続き２年間在任」する予定だったが、平成18年11月17日に解散決議が可決され「笠間市議会は解散されました」（出席48人全員起立）。",
  electionOn: null,
  electionNote:
    "選挙なし。合併前の旧笠間市・友部町・岩間町の議員がそのまま在任した（在任特例）。",
  seats: null,
  seatsNote:
    "在任特例の期の定数は手元の材料に書かれていない。最初の会議の出席は53人。議席番号は1〜55番で、42番と49番は最初から無い（理由は材料に無い）。",
  firstSittingOn: "2006-04-04",
  sources: [M.h18r1, M.h18t1, M.h18t3d1, M.h18t3d3],
  members: [
    mem("鈴木努", "鈴木 努", 1),
    mem("石田安夫", "石田 安夫", 2, {
      reading: "いしだ やすお",
      readingSource: R0404(),
    }),
    mem("金澤克彦", "金澤 克彦", 3),
    mem("蛯澤幸一", "蛯澤 幸一", 4, {
      reading: "えびさわ こういち",
      readingSource: R0404(),
    }),
    mem("野口圓", "野口 圓", 5, {
      reading: "のぐち ゆたか",
      readingSource: R0404(),
    }),
    mem("佐宗裕子", "佐宗 裕子", 6),
    mem("成田正", "成田 正", 7),
    mem("藤枝浩", "藤枝 浩", 8, {
      reading: "ふじえだ ひろし",
      readingSource: R0404(),
    }),
    mem("鈴木裕士", "鈴木 裕士", 9, {
      reading: "すずき ひろし",
      readingSource: R0404(),
    }),
    mem("村上武", "村上 武", 10),
    mem("鈴木貞夫", "鈴木 貞夫", 11, {
      reading: "すずき さだお",
      readingSource: R0404(),
      affiliations: [jcp("平成18年第1回臨時会〜平成18年第3回定例会")],
    }),
    mem("西山猛", "西山 猛", 12, {
      reading: "にしやま たけし",
      readingSource: R0404(),
      left: {
        date: null,
        on: "平成18年10月31日に辞職願（許可した日は会議録に無い）",
        how: "「10月31日に西山 猛議員及び町田征久議員から辞職願が提出されましたので、地方自治法第126条の規定により許可をいたしました」（閉会中、議長が許可）",
        sources: [M.h18t3d1],
      },
    }),
    mem("石松俊雄", "石松 俊雄", 13, {
      reading: "いしまつ としお",
      readingSource: R0404(),
    }),
    mem("畑岡進", "畑岡 進", 14, {
      reading: "はたおか すすむ",
      readingSource: R0404(),
      roles: [role("副議長", "平成18年4月4日", null, M.h18r1)],
    }),
    mem("鹿志村清一", "鹿志村 清一", 15, {
      reading: "かしむら せいいち",
      readingSource: R0404(D.no20),
    }),
    mem("海老澤勝", "海老澤 勝", 16, {
      reading: "えびさわ まさる",
      readingSource: R0404(),
    }),
    mem("萩原瑞子", "萩原 瑞子", 17, {
      reading: "はぎわら みずこ",
      readingSource: R0404(),
    }),
    mem("飯田正憲", "飯田 正憲", 18, {
      reading: "いいだ まさのり",
      readingSource: R0404(D.no20),
    }),
    mem("上野龍一", "上野 龍一", 19),
    mem("川澄清子", "川澄 清子", 20),
    mem("中澤猛", "中澤 猛", 21, {
      reading: "なかざわ たけし",
      readingSource: R0404(),
    }),
    mem("川﨑幸助", "川﨑 幸助", 22, {
      note: "会議録の表記は平成18年4〜9月が「川﨑幸助」、11月が「川崎幸助」。",
    }),
    mem("上野登", "上野 登", 23, {
      reading: "うえの のぼる",
      readingSource: R0404(),
    }),
    mem("菅原毅", "菅原 毅", 24),
    mem("村田定男", "村田 定男", 25),
    mem("箱田信夫", "箱田 信夫", 26),
    mem("阿内武臣", "阿内 武臣", 27),
    mem("髙安勝美", "髙安 勝美", 28, {
      note: "会議録の表記は平成18年4〜9月が「髙安勝美」、11月が「高安勝美」。",
    }),
    mem("宮本曻", "宮本 曻", 29),
    mem("横倉きん", "横倉 きん", 30, {
      reading: "よこくら きん",
      readingSource: R0404(),
      affiliations: [jcp("平成18年第1回臨時会〜平成18年第3回定例会")],
    }),
    mem("小磯章一", "小磯 章一", 31),
    mem("町田征久", "町田 征久", 32, {
      reading: "まちた ゆきひさ",
      readingSource: R0404(),
      left: {
        date: null,
        on: "平成18年10月31日に辞職願（許可した日は会議録に無い）",
        how: "「10月31日に西山 猛議員及び町田征久議員から辞職願が提出されましたので、地方自治法第126条の規定により許可をいたしました」（閉会中、議長が許可）",
        sources: [M.h18t3d1],
      },
    }),
    mem("枝川永男", "枝川 永男", 33),
    mem("大関久義", "大関 久義", 34, {
      reading: "おおぜき ひさよし",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 55, M.h18t1)],
      roles: [role("議長", "平成18年4月4日", null, M.h18r1)],
    }),
    mem("市村博之", "市村 博之", 35, {
      reading: "いちむら ひろゆき",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 34, M.h18t1)],
    }),
    mem("石田好一", "石田 好一", 36, {
      seatChanges: [sc(D0606, 35, M.h18t1)],
    }),
    mem("野原義昭", "野原 義昭", 37, {
      reading: "のはら よしあき",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 36, M.h18t1)],
    }),
    // 会議録の文字に「赤津榮之焏」とある日があるが、「焏」は PDF から文字を取り出したときの崩れ
    // （名前と関係のない所にも33回中28回出る）。感謝状の文（赤津榮之殿）と議会だよりの名簿にそろえる（2026-12-06 運営者の判断）
    mem("赤津榮之", "赤津 榮之", 38, {
      seatChanges: [sc(D0606, 37, M.h18t1)],
    }),
    mem("杉山一秀", "杉山 一秀", 39, {
      reading: "すぎやま かずひで",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 38, M.h18t1)],
      roles: [
        specialChair(
          "予算特別委員会",
          "平成18年第1回定例会",
          "平成18年第1回定例会"
        ),
      ],
    }),
    mem("斉藤清英", "斉藤 清英", 40, {
      seatChanges: [sc(D0606, 39, M.h18t1)],
    }),
    mem("渡辺浩一", "渡辺 浩一", 41, {
      left: {
        date: null,
        on: "平成18年5月12日付で辞職願（許可した日は会議録に無い）",
        how: "「去る５月12日付で渡辺浩一氏から議員を辞職したいとの願いが提出されましたので、地方自治法第126条の規定により許可いたしました」（閉会中、議長が許可）",
        sources: [M.h18t1],
      },
    }),
    mem("大貫千尋", "大貫 千尋", 43, {
      reading: "おおぬき ちひろ",
      readingSource: R0404(D.no36),
      seatChanges: [sc(D0606, 41, M.h18t1)],
      left: {
        date: "2006-09-19",
        on: "平成18年9月19日",
        how: "「大貫千尋君から、９月11日付で辞職願が提出されております」。本会議で辞職を許可。",
        sources: [M.h18t2d3],
      },
    }),
    mem("柴沼広", "柴沼 広", 44, {
      reading: "しばぬま ひろし",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 43, M.h18t1)],
    }),
    mem("小薗江一三", "小薗江 一三", 45, {
      reading: "おそのえ かずみ",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 44, M.h18t1)],
    }),
    mem("須藤勝雄", "須藤 勝雄", 46, {
      reading: "すとう かつお",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 45, M.h18t1)],
    }),
    mem("常井茂男", "常井 茂男", 47, {
      seatChanges: [sc(D0606, 46, M.h18t1)],
      roles: [
        role("臨時議長", "平成18年4月4日", "平成18年4月4日", M.h18r1),
        specialChair(
          "決算特別委員会",
          "平成18年第2回定例会",
          "平成18年第2回定例会"
        ),
      ],
    }),
    mem("竹江浩", "竹江 浩", 48, {
      reading: "たけえ ひろし",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 47, M.h18t1)],
    }),
    mem("石﨑勝三", "石﨑 勝三", 50, {
      reading: "いしざき しょうぞう",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 48, M.h18t1)],
    }),
    mem("常井好美", "常井 好美", 51, {
      reading: "とこい よしみ",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 50, M.h18t1)],
    }),
    mem("海老澤勝男", "海老澤 勝男", 52, {
      reading: "えびさわ かつお",
      readingSource: R0404(),
      seatChanges: [sc(D0606, 51, M.h18t1)],
      roles: [
        specialChair(
          "議員定数等調査特別委員会",
          "平成18年第3回定例会",
          "平成18年第3回定例会"
        ),
      ],
    }),
    mem("藤枝一弘", "藤枝 一弘", 53, {
      seatChanges: [sc(D0606, 52, M.h18t1)],
    }),
    mem("山口滋雄", "山口 滋雄", 54, {
      seatChanges: [sc(D0606, 53, M.h18t1)],
    }),
    mem("小池忠", "小池 忠", 55, {
      seatChanges: [sc(D0606, 54, M.h18t1)],
      left: {
        date: null,
        on: "平成18年9月22日に辞職願（許可した日は会議録に無い）",
        how: "「去る９月22日に小池 忠議員…から辞職願が提出されましたので、地方自治法第126条の規定により許可をいたしました」（閉会中、議長が許可）",
        sources: [M.h18t3d1],
      },
    }),
  ],
  committeeSelections: [
    {
      date: "2006-04-04",
      label: "平成18年4月4日の選任",
      kind: "選任",
      committees: [
        committee("総務委員会", "石﨑勝三", null, [
          "蛯澤幸一",
          "佐宗裕子",
          "成田正",
          "村上武",
          "西山猛",
          "海老澤勝",
          "菅原毅",
          "村田定男",
          "町田征久",
          "野原義昭",
          "大貫千尋",
          "柴沼広",
          "山口滋雄",
        ]),
        committee("文教厚生委員会", "斉藤清英", null, [
          "石田安夫",
          "野口圓",
          "石松俊雄",
          "畑岡進",
          "飯田正憲",
          "上野龍一",
          "川澄清子",
          "大関久義",
          "杉山一秀",
          "小薗江一三",
          "須藤勝雄",
          "海老澤勝男",
        ]),
        committee("産業経済委員会", "萩原瑞子", null, [
          "金澤克彦",
          "鈴木裕士",
          "鈴木貞夫",
          "鹿志村清一",
          "上野登",
          "箱田信夫",
          "宮本曻",
          "小磯章一",
          "枝川永男",
          "市村博之",
          "石田好一",
          "竹江浩",
        ]),
        committee("土木建設委員会", "常井茂男", null, [
          "鈴木努",
          "藤枝浩",
          "中澤猛",
          "川﨑幸助",
          "阿内武臣",
          "髙安勝美",
          "横倉きん",
          "赤津榮之",
          "渡辺浩一",
          "常井好美",
          "藤枝一弘",
          "小池忠",
        ]),
        committee("議会運営委員会", "須藤勝雄", null, [
          "畑岡進",
          "上野龍一",
          "中澤猛",
          "菅原毅",
          "石田好一",
          "渡辺浩一",
          "柴沼広",
          "常井好美",
        ]),
      ],
      sources: [M.h18r1, report("平成18年第1回〜第3回定例会")],
      note: "委員は選任の会議録から。委員長は選任の資料が無く、平成18年第1回〜第3回定例会の委員長報告をした議員を書いた。副委員長は材料に無い。",
    },
    {
      date: D0606,
      label: "平成18年6月6日の補充",
      kind: "補充",
      committees: [committee("議会運営委員会", null, null, ["市村博之"])],
      sources: [M.h18t1],
      note: "渡辺浩一議員の辞職の後、議会運営委員に1人を指名。",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2006-12 平成18年12月の一般選挙（定数28）
// ---------------------------------------------------------------------------

const D0902 = "2009-02-20";
const D1006 = "2010-06-01";
const IN_H19_H22 = "平成19年第1回定例会〜平成22年第4回定例会";

const TERM_2006_12: CouncilTerm = {
  id: "2006-12",
  label: "平成18年12月〜平成22年12月",
  startsOn: "2006-12-24",
  endsOn: "2010-12-23",
  periodNote:
    "任期満了の日は「12月23日に市議会議員の任期が満了」（平成22年第1回定例会 予算特別委員会）。始まりの日（選挙の日）を任期の始まりと書いた文は材料に無く、選挙の日と満了日から書いた。",
  electionOn: "2006-12-24",
  electionNote:
    "解散による一般選挙。「笠間市議会議員一般選挙費…これは12月24日に執行されております」（平成19年第3回定例会 決算特別委員会）。",
  seats: 28,
  seatsNote:
    "議案第87号「議員定数を28人とすることに決定」（平成18年第3回定例会）。",
  firstSittingOn: "2007-01-05",
  sources: [M.h19r1, M.h20t4d6, M.h21r1, M.h22t2d1, D.no04, D.no12],
  members: [
    mem("小磯節子", "小磯 節子", 1, {
      reading: "こいそ せつこ",
      readingSource: D.no04,
    }),
    mem("石田安夫", "石田 安夫", 2, {
      reading: "いしだ やすお",
      readingSource: D.no04,
      seatChanges: [sc(D1006, 3, M.h22t2d1)],
    }),
    mem("蛯澤幸一", "蛯澤 幸一", 3, {
      reading: "えびさわ こういち",
      readingSource: D.no04,
      seatChanges: [sc(D1006, 4, M.h22t2d1)],
    }),
    mem("野口圓", "野口 圓", 4, {
      reading: "のぐち ゆたか",
      readingSource: D.no04,
      seatChanges: [sc(D1006, 5, M.h22t2d1)],
    }),
    mem("藤枝浩", "藤枝 浩", 5, {
      reading: "ふじえだ ひろし",
      readingSource: D.no04,
      seatChanges: [sc(D1006, 6, M.h22t2d1)],
    }),
    mem("鈴木裕士", "鈴木 裕士", 6, {
      reading: "すずき ひろし",
      readingSource: D.no04,
      seatChanges: [sc(D1006, 7, M.h22t2d1)],
    }),
    mem("鈴木貞夫", "鈴木 貞夫", 7, {
      reading: "すずき さだお",
      readingSource: D.no04,
      seatChanges: [sc(D1006, 8, M.h22t2d1)],
      affiliations: [jcp(IN_H19_H22)],
      roles: [role("臨時議長", "平成19年1月5日", "平成19年1月5日", M.h19r1)],
    }),
    mem("西山猛", "西山 猛", 8, {
      reading: "にしやま たけし",
      readingSource: D.no04,
      seatChanges: [sc(D1006, 9, M.h22t2d1)],
    }),
    mem("村上典男", "村上 典男", 9, {
      reading: "むらかみ のりお",
      readingSource: D.no04,
      left: {
        date: "2009-06-19",
        on: "平成21年6月19日",
        how: "辞職願「平成21年６月19日をもって笠間市議会議員を辞職いたしたく」を本会議で許可。",
        sources: [M.h21t2d7],
      },
    }),
    mem("石松俊雄", "石松 俊雄", 10, {
      reading: "いしまつ としお",
      readingSource: D.no04,
      roles: [
        specialChair(
          "予算特別委員会",
          "平成22年第1回定例会",
          "平成22年第1回定例会"
        ),
      ],
    }),
    mem("畑岡進", "畑岡 進", 11, {
      reading: "はたおか すすむ",
      readingSource: D.no04,
      roles: [
        specialChair(
          "決算特別委員会",
          "平成19年第3回定例会",
          "平成19年第3回定例会"
        ),
      ],
    }),
    mem("海老澤勝", "海老澤 勝", 12, {
      reading: "えびさわ まさる",
      readingSource: D.no04,
      roles: [
        specialChair(
          "決算特別委員会",
          "平成22年第3回定例会",
          "平成22年第3回定例会"
        ),
      ],
    }),
    mem("萩原瑞子", "萩原 瑞子", 13, {
      reading: "はぎわら みずこ",
      readingSource: D.no04,
      roles: [
        role(
          "副議長",
          "平成19年1月5日",
          "平成20年12月16日（辞職を許可）",
          M.h19r1,
          M.h20t4d6
        ),
      ],
    }),
    mem("中澤猛", "中澤 猛", 14, {
      reading: "なかざわ たけし",
      readingSource: D.no04,
    }),
    mem("上野登", "上野 登", 15, {
      reading: "うえの のぼる",
      readingSource: D.no04,
      roles: [
        specialChair(
          "予算特別委員会",
          "平成21年第1回定例会",
          "平成21年第1回定例会"
        ),
      ],
    }),
    mem("横倉きん", "横倉 きん", 16, {
      reading: "よこくら きん",
      readingSource: D.no04,
      affiliations: [jcp(IN_H19_H22)],
    }),
    mem("町田征久", "町田 征久", 17, {
      reading: "まちた ゆきひさ",
      readingSource: D.no04,
      roles: [role("副議長", "平成20年12月16日", null, M.h20t4d6)],
    }),
    mem("大関久義", "大関 久義", 18, {
      reading: "おおぜき ひさよし",
      readingSource: D.no04,
      roles: [
        specialChair(
          "指定管理者制度に関する調査特別委員会",
          "平成22年第3回定例会",
          "平成22年第3回定例会"
        ),
      ],
    }),
    mem("市村博之", "市村 博之", 19, {
      reading: "いちむら ひろゆき",
      readingSource: D.no04,
      seatChanges: [sc(D0902, 28, M.h21r1)],
      roles: [role("議長", "平成20年12月16日", null, M.h20t4d6)],
    }),
    mem("野原義昭", "野原 義昭", 20, {
      reading: "のはら よしあき",
      readingSource: D.no04,
      seatChanges: [sc(D0902, 19, M.h21r1)],
    }),
    mem("杉山一秀", "杉山 一秀", 21, {
      reading: "すぎやま かずひで",
      readingSource: D.no04,
      seatChanges: [sc(D0902, 20, M.h21r1)],
      affiliations: [
        aff(
          "無所属",
          null,
          null,
          "平成22年第4回定例会",
          `${intro("平成22年第4回定例会")}「笠間市議会議員５期、約20年、無所属の杉山一秀でございます」`
        ),
      ],
    }),
    mem("柴沼広", "柴沼 広", 22, {
      reading: "しばぬま ひろし",
      readingSource: D.no04,
      seatChanges: [sc(D0902, 21, M.h21r1)],
    }),
    mem("小薗江一三", "小薗江 一三", 23, {
      reading: "おそのえ かずみ",
      readingSource: D.no04,
      seatChanges: [sc(D0902, 22, M.h21r1)],
    }),
    mem("須藤勝雄", "須藤 勝雄", 24, {
      reading: "すとう かつお",
      readingSource: D.no04,
      seatChanges: [sc(D0902, 23, M.h21r1)],
      roles: [
        specialChair(
          "予算特別委員会",
          "平成20年第1回定例会",
          "平成20年第1回定例会"
        ),
      ],
    }),
    mem("竹江浩", "竹江 浩", 25, {
      reading: "たけえ ひろし",
      readingSource: D.no04,
      roles: [
        specialChair(
          "議員定数等調査特別委員会",
          "平成19年第4回定例会",
          "平成19年第4回定例会"
        ),
      ],
      note: "平成22年3月2日に議員辞職勧告決議が可決された（平成22年第1回定例会）。辞職はしておらず、期の終わりまで出席議員欄に25番で載る。",
    }),
    mem("常井好美", "常井 好美", 26, {
      reading: "とこい よしみ",
      readingSource: D.no04,
      roles: [
        specialChair(
          "予算特別委員会",
          "平成19年第1回定例会",
          "平成19年第1回定例会"
        ),
        specialChair(
          "決算特別委員会",
          "平成21年第3回定例会",
          "平成21年第3回定例会"
        ),
      ],
    }),
    mem("海老澤勝男", "海老澤 勝男", 27, {
      reading: "えびさわ かつお",
      readingSource: D.no04,
      roles: [
        specialChair(
          "決算特別委員会",
          "平成20年第3回定例会",
          "平成20年第3回定例会"
        ),
      ],
    }),
    mem("石﨑勝三", "石﨑 勝三", 28, {
      reading: "いしざき しょうぞう",
      readingSource: D.no04,
      seatChanges: [sc(D0902, 24, M.h21r1)],
      roles: [
        role(
          "議長",
          "平成19年1月5日",
          "平成20年12月16日（辞職を許可）",
          M.h19r1,
          M.h20t4d6
        ),
      ],
      note: "この任期の会議録の表記は「石崎勝三」。賛否データ・議会だよりの「石﨑」にそろえた。",
    }),
    mem("飯田正憲", "飯田 正憲", null, {
      reading: "いいだ まさのり",
      readingSource: laterReading(D.no20),
      joined: {
        byElectionDay: "平成22年4月11日（無投票）",
        seat: 2,
        seatAssignedOn: D1006,
        how: "「４月11日が投票日でありました市長選挙及び市議会議員補欠選挙とも投票は行われなくなりました」（無投票）。平成22年6月1日に「今回の補欠選挙にて当選になりました飯田正憲君」を2番に議席指定。",
        sources: [M.h22t2d1],
      },
    }),
  ],
  committeeSelections: [
    {
      date: "2007-01-05",
      label: "平成19年1月5日の選任",
      kind: "選任",
      committees: [
        committee("総務委員会", "海老澤勝", "石田安夫", [
          "西山猛",
          "蛯澤幸一",
          "大関久義",
          "市村博之",
          "横倉きん",
        ]),
        committee("文教厚生委員会", "海老澤勝男", "杉山一秀", [
          "畑岡進",
          "萩原瑞子",
          "須藤勝雄",
          "竹江浩",
          "町田征久",
        ]),
        committee("産業経済委員会", "上野登", "野口圓", [
          "村上典男",
          "小磯節子",
          "石松俊雄",
          "小薗江一三",
          "石﨑勝三",
        ]),
        committee("土木建設委員会", "常井好美", "藤枝浩", [
          "柴沼広",
          "中澤猛",
          "野原義昭",
          "鈴木裕士",
          "鈴木貞夫",
        ]),
        committee("議会運営委員会", "市村博之", "柴沼広", [
          "畑岡進",
          "小薗江一三",
          "須藤勝雄",
          "竹江浩",
          "常井好美",
          "海老澤勝男",
        ]),
        committee("議会だより編集委員会", "町田征久", "鈴木裕士", [
          "石田安夫",
          "野口圓",
          "鈴木貞夫",
          "西山猛",
          "横倉きん",
          "杉山一秀",
        ]),
      ],
      sources: [M.h19r1, D.no04],
      note: "委員は会議録と第4号、委員長・副委員長は第4号。議会だより編集委員会は第4号だけにある。",
    },
    {
      date: "2008-12-16",
      label: "平成20年12月16日の改選",
      kind: "改選",
      committees: [
        committee("総務委員会", "西山猛", "蛯澤幸一", [
          "常井好美",
          "上野登",
          "鈴木貞夫",
          "市村博之",
          "海老澤勝男",
        ]),
        committee("文教厚生委員会", "畑岡進", "石田安夫", [
          "横倉きん",
          "海老澤勝",
          "村上典男",
          "竹江浩",
          "須藤勝雄",
        ]),
        committee("産業経済委員会", "杉山一秀", "野口圓", [
          "中澤猛",
          "萩原瑞子",
          "石松俊雄",
          "石﨑勝三",
          "大関久義",
        ]),
        committee("土木建設委員会", "藤枝浩", "鈴木裕士", [
          "野原義昭",
          "町田征久",
          "小磯節子",
          "小薗江一三",
          "柴沼広",
        ]),
        committee("議会運営委員会", "海老澤勝男", "柴沼広", [
          "西山猛",
          "村上典男",
          "萩原瑞子",
          "大関久義",
          "野原義昭",
          "須藤勝雄",
        ]),
        committee("議会だより編集委員会", "萩原瑞子", "小磯節子", [
          "石松俊雄",
          "上野登",
          "横倉きん",
          "大関久義",
          "杉山一秀",
          "小薗江一三",
        ]),
      ],
      sources: [M.h20t4d6, D.no12],
      note: "委員の名前は議会だより第12号によります。",
    },
    {
      date: "2009-06-19",
      label: "平成21年6月19日の補充",
      kind: "補充",
      committees: [committee("議会運営委員会", null, null, ["竹江浩"])],
      sources: [M.h21t2d7],
      note: "村上典男議員の辞職で議会運営委員に欠員が生じたため。竹江浩議員は平成22年3月2日までに委員を辞職した（「竹江 浩君の委員辞職に伴い」平成22年第1回定例会）。",
    },
    {
      date: "2010-03-02",
      label: "平成22年3月2日の補充",
      kind: "補充",
      committees: [committee("議会運営委員会", null, null, ["海老澤勝"])],
      sources: [M.h22t1d1],
      note: "「竹江 浩君の委員辞職に伴い、委員１名を選任」。",
    },
    {
      date: D1006,
      label: "平成22年6月1日の補充",
      kind: "補充",
      committees: [committee("文教厚生委員会", null, null, ["飯田正憲"])],
      sources: [M.h22t2d1],
      note: "補欠選挙で当選した飯田正憲議員を文教厚生委員に指名。",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2010-12 平成22年12月の一般選挙（定数24）
// ---------------------------------------------------------------------------

const D1212 = "2012-12-18";
const D1406 = "2014-06-03";
const SEIJI_NO_KAI = "笠間市政の会";
const no25 = (
  asWritten: string,
  party: string | null,
  faction: string | null
) => aff(asWritten, party, faction, "平成24年5月（第25号）", D.no25);
const AFF_SEIJI = no25("笠間市政の会（市政の会）", null, SEIJI_NO_KAI);
const AFF_SEIKEN = no25("政研会", null, "政研会");
const AFF_KOMEI = no25("公明党", "公明党", null);
const AFF_JCP = no25(
  "日本共産党笠間市議会議員団",
  "日本共産党",
  "日本共産党笠間市議会議員団"
);
const AFF_INDEP = no25("無所属", null, null);
const rep = (faction: string) =>
  role(`${faction}の代表者（第25号の会派別名簿）`, null, null, D.no25);

const TERM_2010_12: CouncilTerm = {
  id: "2010-12",
  label: "平成22年12月〜平成26年12月",
  startsOn: "2010-12-24",
  endsOn: "2014-12-23",
  periodNote:
    "始まりは前の任期の満了日（平成22年12月23日）の翌日として書いた。満了日は「任期満了が26年、ことし12月23日」（平成26年第1回定例会 予算特別委員会）。",
  electionOn: "2010-12-12",
  electionNote:
    "「市議会議員選挙につきましては、12月12日同じで62.63％の投票率」（平成23年第3回定例会 決算特別委員会。県議選と同日）。",
  seats: 24,
  seatsNote:
    "「28名を24人に改め、この条例は次の笠間市議会議員一般選挙から」（平成19年第4回定例会）。",
  firstSittingOn: "2011-01-05",
  sources: [M.h23r1, M.h24t4d6, M.h26t2d1, D.no20, D.no25, D.no28],
  members: [
    mem("畑岡洋二", "畑岡 洋二", 1, {
      reading: "はたおか ようじ",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 2, M.h26t2d1)],
      affiliations: [AFF_SEIKEN],
    }),
    mem("橋本良一", "橋本 良一", 2, {
      reading: "はしもと りょういち",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 3, M.h26t2d1)],
      affiliations: [AFF_SEIJI],
    }),
    mem("小磯節子", "小磯 節子", 3, {
      reading: "こいそ せつこ",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 4, M.h26t2d1)],
      affiliations: [AFF_SEIJI],
    }),
    mem("飯田正憲", "飯田 正憲", 4, {
      reading: "いいだ まさのり",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 5, M.h26t2d1)],
      affiliations: [AFF_SEIJI],
    }),
    mem("石田安夫", "石田 安夫", 5, {
      reading: "いしだ やすお",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 6, M.h26t2d1)],
      affiliations: [AFF_KOMEI],
    }),
    mem("鹿志村清一", "鹿志村 清一", 6, {
      reading: "かしむら せいいち",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 7, M.h26t2d1)],
      affiliations: [AFF_SEIKEN],
    }),
    mem("蛯澤幸一", "蛯澤 幸一", 7, {
      reading: "えびさわ こういち",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 8, M.h26t2d1)],
      affiliations: [AFF_INDEP],
      note: "平成23年1月5日の会議録の委員指名では「７番海老澤幸一君」と書かれている（同じ人の誤記と見た）。",
    }),
    mem("野口圓", "野口 圓", 8, {
      reading: "のぐち ゆたか",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 9, M.h26t2d1)],
      affiliations: [AFF_KOMEI],
      roles: [
        rep("公明党"),
        specialChair(
          "予算特別委員会",
          "平成24年第1回・平成26年第1回定例会",
          "平成24年第1回・平成26年第1回定例会"
        ),
        specialChair(
          "議会改革活性化特別委員会",
          "平成26年第2回・第3回定例会",
          "平成26年第2回・第3回定例会"
        ),
      ],
    }),
    mem("藤枝浩", "藤枝 浩", 9, {
      reading: "ふじえだ ひろし",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 10, M.h26t2d1)],
      affiliations: [AFF_SEIJI],
      roles: [
        role("副議長", "平成24年12月18日", null, M.h24t4d6),
        rep(SEIJI_NO_KAI),
      ],
    }),
    mem("鈴木裕士", "鈴木 裕士", 10, {
      reading: "すずき ひろし",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 11, M.h26t2d1)],
      affiliations: [AFF_INDEP],
      roles: [
        specialChair(
          "決算特別委員会",
          "平成26年第3回定例会",
          "平成26年第3回定例会"
        ),
      ],
    }),
    mem("鈴木貞夫", "鈴木 貞夫", 11, {
      reading: "すずき さだお",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 12, M.h26t2d1)],
      affiliations: [AFF_JCP],
    }),
    mem("西山猛", "西山 猛", 12, {
      reading: "にしやま たけし",
      readingSource: D.no20,
      affiliations: [AFF_INDEP],
      roles: [
        specialChair(
          "議会改革活性化特別委員会",
          "平成25年第3回定例会",
          "平成25年第3回定例会"
        ),
      ],
      left: {
        date: "2014-03-17",
        on: "平成26年3月17日",
        how: "「去る３月14日、西山 猛君から議員を辞職したい旨の議員辞職願が出ておりましてので、地方自治法第126条のただし書きの規定により、３月17日に願い出を通し、これを許可いたしました」（閉会中、議長が許可）",
        sources: [M.h26t2d1],
      },
    }),
    mem("石松俊雄", "石松 俊雄", 13, {
      reading: "いしまつ としお",
      readingSource: D.no20,
      affiliations: [AFF_SEIJI],
      roles: [
        specialChair(
          "決算特別委員会",
          "平成23年第3回定例会",
          "平成23年第3回定例会"
        ),
      ],
    }),
    mem("海老澤勝", "海老澤 勝", 14, {
      reading: "えびさわ まさる",
      readingSource: D.no20,
      affiliations: [AFF_SEIJI],
      roles: [
        role(
          "副議長",
          "平成23年1月5日",
          "平成24年12月18日（辞職を許可）",
          M.h23r1,
          M.h24t4d6
        ),
        specialChair(
          "決算特別委員会",
          "平成25年第3回定例会",
          "平成25年第3回定例会"
        ),
      ],
    }),
    mem("萩原瑞子", "萩原 瑞子", 15, {
      reading: "はぎわら みずこ",
      readingSource: D.no20,
      affiliations: [AFF_SEIKEN],
      roles: [
        specialChair(
          "決算特別委員会",
          "平成24年第3回定例会",
          "平成24年第3回定例会"
        ),
      ],
    }),
    mem("中澤猛", "中澤 猛", 16, {
      reading: "なかざわ たけし",
      readingSource: D.no20,
      affiliations: [AFF_SEIJI],
    }),
    mem("上野登", "上野 登", 17, {
      reading: "うえの のぼる",
      readingSource: D.no20,
      affiliations: [AFF_SEIJI],
      left: {
        date: "2013-11-30",
        on: "平成25年11月30日",
        how: "「去る11月19日、上野 登君から、11月30日限りで議員を辞職したい旨の議員辞職の願い出がありましたので、地方自治法第126条のただし書きの規定により、11月25日、願い出のとおりこれを許可いたしました」（閉会中、議長が許可）",
        sources: [M.h25t4d1],
      },
    }),
    mem("横倉きん", "横倉 きん", 18, {
      reading: "よこくら きん",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 17, M.h26t2d1)],
      affiliations: [AFF_JCP],
      roles: [rep("日本共産党笠間市議会議員団")],
    }),
    mem("町田征久", "町田 征久", 19, {
      reading: "まちた ゆきひさ",
      readingSource: D.no20,
      seatChanges: [sc(D1406, 18, M.h26t2d1)],
      affiliations: [AFF_SEIKEN],
    }),
    mem("大関久義", "大関 久義", 20, {
      reading: "おおぜき ひさよし",
      readingSource: D.no20,
      affiliations: [AFF_INDEP],
      roles: [
        specialChair(
          "予算特別委員会",
          "平成23年第1回・平成25年第1回定例会",
          "平成23年第1回・平成25年第1回定例会"
        ),
        role(
          "土木建設委員会委員長（平成26年第2回〜第4回定例会で委員長報告）",
          null,
          null,
          report("平成26年第2回〜第4回定例会")
        ),
      ],
    }),
    mem("市村博之", "市村 博之", 21, {
      reading: "いちむら ひろゆき",
      readingSource: D.no20,
      affiliations: [AFF_SEIKEN],
      roles: [rep("政研会")],
    }),
    mem("小薗江一三", "小薗江 一三", 22, {
      reading: "おそのえ かずみ",
      readingSource: D.no20,
      seatChanges: [sc(D1212, 24, M.h24t4d6)],
      affiliations: [AFF_SEIKEN],
      roles: [role("議長", "平成24年12月18日", null, M.h24t4d6)],
    }),
    mem("石﨑勝三", "石﨑 勝三", 23, {
      reading: "いしざき しょうぞう",
      readingSource: D.no20,
      affiliations: [AFF_INDEP],
      note: "この任期の会議録の表記は平成23年12月まで「石崎勝三」。賛否データ・議会だよりの「石﨑」にそろえた。",
    }),
    mem("柴沼広", "柴沼 広", 24, {
      reading: "しばぬま ひろし",
      readingSource: D.no20,
      seatChanges: [sc(D1212, 22, M.h24t4d6)],
      affiliations: [AFF_INDEP],
      roles: [
        role(
          "議長",
          "平成23年1月5日",
          "平成24年12月18日（辞職を許可）",
          M.h23r1,
          M.h24t4d6
        ),
      ],
    }),
    mem("菅井信", "菅井 信", null, {
      reading: "すがい しん",
      readingSource: laterReading(D.no36),
      joined: {
        byElectionDay: "平成26年4月13日（無投票）",
        seat: 1,
        seatAssignedOn: D1406,
        how: "市長選挙と同日の予定だった補欠選挙（「４月13日に投開票が予定」）が無投票となった。平成26年6月3日に1番に議席指定。",
        sources: [M.h26t2d1],
      },
    }),
    mem("大貫千尋", "大貫 千尋", null, {
      reading: "おおぬき ちひろ",
      readingSource: laterReading(D.no36),
      joined: {
        byElectionDay: "平成26年4月13日（無投票）",
        seat: 19,
        seatAssignedOn: D1406,
        how: "市長選挙と同日の予定だった補欠選挙（「４月13日に投開票が予定」）が無投票となった。平成26年6月3日に19番に議席指定。",
        sources: [M.h26t2d1],
      },
    }),
  ],
  committeeSelections: [
    {
      date: "2011-01-05",
      label: "平成23年1月5日の選任",
      kind: "選任",
      committees: [
        committee("総務委員会", "蛯澤幸一", "上野登", [
          "畑岡洋二",
          "横倉きん",
          "藤枝浩",
          "柴沼広",
        ]),
        committee("文教厚生委員会", "石松俊雄", "小磯節子", [
          "石田安夫",
          "萩原瑞子",
          "鈴木貞夫",
          "中澤猛",
        ]),
        committee("産業経済委員会", "野口圓", "飯田正憲", [
          "橋本良一",
          "海老澤勝",
          "鹿志村清一",
          "町田征久",
        ]),
        committee("土木建設委員会", "西山猛", "鈴木裕士", [
          "大関久義",
          "小薗江一三",
          "市村博之",
          "石﨑勝三",
        ]),
        committee("議会運営委員会", "藤枝浩", "石松俊雄", [
          "飯田正憲",
          "野口圓",
          "鈴木貞夫",
          "西山猛",
          "上野登",
          "大関久義",
        ]),
        committee("議会だより編集委員会", "鈴木貞夫", "橋本良一", [
          "畑岡洋二",
          "鹿志村清一",
          "野口圓",
          "大関久義",
        ]),
      ],
      sources: [M.h23r1, D.no20],
      note: "委員は会議録と第20号、委員長・副委員長は第20号。",
    },
    {
      date: D1212,
      label: "平成24年12月18日の改選",
      kind: "改選",
      committees: [
        committee("総務委員会", "海老澤勝", "飯田正憲", [
          "野口圓",
          "藤枝浩",
          "町田征久",
          "柴沼広",
        ]),
        committee("文教厚生委員会", "萩原瑞子", "横倉きん", [
          "石田安夫",
          "石松俊雄",
          "市村博之",
          "小薗江一三",
        ]),
        committee("産業経済委員会", "小磯節子", "橋本良一", [
          "畑岡洋二",
          "蛯澤幸一",
          "鈴木裕士",
          "鈴木貞夫",
        ]),
        committee("土木建設委員会", "西山猛", "上野登", [
          "鹿志村清一",
          "中澤猛",
          "大関久義",
          "石﨑勝三",
        ]),
        committee("議会運営委員会", "蛯澤幸一", "横倉きん", [
          "橋本良一",
          "野口圓",
          "西山猛",
          "石松俊雄",
          "大関久義",
          "柴沼広",
        ]),
        committee("議会だより編集委員会", "鹿志村清一", "畑岡洋二", [
          "橋本良一",
          "鈴木貞夫",
          "西山猛",
          "町田征久",
        ]),
      ],
      sources: [M.h24t4d6, D.no28],
      note: "委員の名前は議会だより第28号によります。",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2014-12 平成26年12月の一般選挙（定数22）
// ---------------------------------------------------------------------------

const D1612 = "2016-12-15";

const TERM_2014_12: CouncilTerm = {
  id: "2014-12",
  label: "平成26年12月〜平成30年12月",
  startsOn: "2014-12-24",
  endsOn: "2018-12-23",
  periodNote:
    "始まりは前の任期の満了日（平成26年12月23日）の翌日として書いた。満了日は「本年12月23日の任期満了」（平成30年第1回定例会 予算特別委員会）。",
  electionOn: "2014-12-14",
  electionNote: "「去る12月14日施行の市議会議員選挙」（平成26年第1回臨時会）。",
  seats: 22,
  seatsNote:
    "「議員定数を現在の24名から22名にすることで結論」（平成26年第3回定例会）。",
  firstSittingOn: "2014-12-25",
  sources: [M.h26r1, M.h28t4d6, M.h30t4d1, D.no36, D.no44],
  members: [
    mem("田村泰之", "田村 泰之", 1, {
      reading: "たむら やすゆき",
      readingSource: D.no36,
      affiliations: [named("市政会", "平成29年第1回〜平成30年第3回定例会")],
    }),
    mem("村上寿之", "村上 寿之", 2, {
      reading: "むらかみ ひさし",
      readingSource: D.no36,
      affiliations: [named("市政会", "平成27年第4回〜平成30年第3回定例会")],
    }),
    mem("石井栄", "石井 栄", 3, {
      reading: "いしい さかえ",
      readingSource: D.no36,
      affiliations: [jcp("平成27年第1回〜平成30年第4回定例会")],
    }),
    mem("小松﨑均", "小松﨑 均", 4, {
      reading: "こまつざき ひとし",
      readingSource: D.no36,
    }),
    mem("菅井信", "菅井 信", 5, {
      reading: "すがい しん",
      readingSource: D.no36,
      affiliations: [named("政研会", "平成27年第4回定例会")],
      roles: [
        specialChair(
          "決算特別委員会",
          "平成28年第3回定例会",
          "平成28年第3回定例会"
        ),
      ],
      left: {
        date: "2018-10-31",
        on: "平成30年10月31日",
        how: "「菅井 信君から、平成30年10月12日、同月31日をもって議員辞職をしたい旨の願いが提出されました。地方自治法第126条ただし書きの規定のとおり、10月18日付で辞職を許可いたしました」（閉会中、議長が許可）。補欠選挙の記載は無い。",
        sources: [M.h30t4d1],
      },
    }),
    mem("畑岡洋二", "畑岡 洋二", 6, {
      reading: "はたおか ようじ",
      readingSource: D.no36,
      affiliations: [named("政研会", "平成27年第1回〜平成30年第3回定例会")],
    }),
    mem("橋本良一", "橋本 良一", 7, {
      reading: "はしもと りょういち",
      readingSource: D.no36,
    }),
    mem("石田安夫", "石田 安夫", 8, {
      reading: "いしだ やすお",
      readingSource: D.no36,
      roles: [
        specialChair(
          "予算特別委員会",
          "平成28年第1回定例会",
          "平成28年第1回定例会"
        ),
      ],
    }),
    mem("蛯澤幸一", "蛯澤 幸一", 9, {
      reading: "えびさわ こういち",
      readingSource: D.no36,
    }),
    mem("野口圓", "野口 圓", 10, {
      reading: "のぐち ゆたか",
      readingSource: D.no36,
      affiliations: [
        aff(
          "公明党",
          "公明党",
          null,
          "平成28年第1回〜平成30年第3回定例会",
          intro("平成28年第1回〜平成30年第3回定例会")
        ),
      ],
      roles: [
        role(
          "副議長",
          "平成26年12月25日",
          "平成28年12月15日（辞職を許可）",
          M.h26r1,
          M.h28t4d6
        ),
        specialChair(
          "決算特別委員会",
          "平成30年第3回定例会",
          "平成30年第3回定例会"
        ),
      ],
    }),
    mem("飯田正憲", "飯田 正憲", 11, {
      reading: "いいだ まさのり",
      readingSource: D.no36,
      seatChanges: [sc(D1612, 12, M.h28t4d6)],
      affiliations: [named("市政会", "平成27年第2回〜平成29年第4回定例会")],
      roles: [
        specialChair(
          "決算特別委員会",
          "平成27年第3回定例会",
          "平成27年第3回定例会"
        ),
      ],
    }),
    mem("西山猛", "西山 猛", 12, {
      reading: "にしやま たけし",
      readingSource: D.no36,
      seatChanges: [sc(D1612, 13, M.h28t4d6)],
      roles: [
        specialChair(
          "予算特別委員会",
          "平成30年第1回定例会",
          "平成30年第1回定例会"
        ),
      ],
    }),
    mem("石松俊雄", "石松 俊雄", 13, {
      reading: "いしまつ としお",
      readingSource: D.no36,
      seatChanges: [sc(D1612, 14, M.h28t4d6)],
      affiliations: [named("市政会", "平成27年第1回〜平成30年第4回定例会")],
      roles: [role("副議長", "平成28年12月15日", null, M.h28t4d6)],
    }),
    mem("海老澤勝", "海老澤 勝", 14, {
      reading: "えびさわ まさる",
      readingSource: D.no36,
      seatChanges: [sc(D1612, 22, M.h28t4d6)],
      affiliations: [named("自民クラブ", "平成28年第2回定例会")],
      roles: [role("議長", "平成28年12月15日", null, M.h28t4d6)],
    }),
    mem("萩原瑞子", "萩原 瑞子", 15, {
      reading: "はぎわら みずこ",
      readingSource: D.no36,
      affiliations: [named("政研会", "平成27年第3回〜平成30年第4回定例会")],
      roles: [
        specialChair(
          "予算特別委員会",
          "平成29年第1回定例会",
          "平成29年第1回定例会"
        ),
        specialChair(
          "決算特別委員会",
          "平成29年第3回定例会",
          "平成29年第3回定例会"
        ),
      ],
    }),
    mem("横倉きん", "横倉 きん", 16, {
      reading: "よこくら きん",
      readingSource: D.no36,
      affiliations: [jcp("平成27年第1回〜平成30年第4回定例会")],
    }),
    mem("大貫千尋", "大貫 千尋", 17, {
      reading: "おおぬき ちひろ",
      readingSource: D.no36,
      affiliations: [
        aff(
          "自由民主党",
          "自由民主党",
          null,
          "平成28年第3回定例会",
          intro("平成28年第3回定例会")
        ),
      ],
    }),
    mem("大関久義", "大関 久義", 18, {
      reading: "おおぜき ひさよし",
      readingSource: D.no36,
      affiliations: [named("市政会", "平成27年第3回〜平成30年第3回定例会")],
      roles: [
        specialChair(
          "予算特別委員会",
          "平成27年第1回定例会",
          "平成27年第1回定例会"
        ),
      ],
    }),
    mem("市村博之", "市村 博之", 19, {
      reading: "いちむら ひろゆき",
      readingSource: D.no36,
      affiliations: [named("政研会", "平成28年第1回定例会")],
    }),
    mem("小薗江一三", "小薗江 一三", 20, {
      reading: "おそのえ かずみ",
      readingSource: D.no36,
    }),
    mem("石﨑勝三", "石﨑 勝三", 21, {
      reading: "いしざき しょうぞう",
      readingSource: D.no36,
    }),
    mem("藤枝浩", "藤枝 浩", 22, {
      reading: "ふじえだ ひろし",
      readingSource: D.no44,
      seatChanges: [sc(D1612, 11, M.h28t4d6)],
      roles: [
        role(
          "議長",
          "平成26年12月25日",
          "平成28年12月15日（辞職を許可）",
          M.h26r1,
          M.h28t4d6
        ),
      ],
    }),
  ],
  committeeSelections: [
    {
      date: "2014-12-25",
      label: "平成26年12月25日の選任",
      kind: "選任",
      committees: [
        committee("総務産業委員会", "飯田正憲", "小松﨑均", [
          "田村泰之",
          "蛯澤幸一",
          "野口圓",
          "萩原瑞子",
          "横倉きん",
        ]),
        committee("教育福祉委員会", "畑岡洋二", "石井栄", [
          "菅井信",
          "石田安夫",
          "石松俊雄",
          "海老澤勝",
          "市村博之",
        ]),
        committee("建設土木委員会", "西山猛", "橋本良一", [
          "村上寿之",
          "大貫千尋",
          "大関久義",
          "小薗江一三",
          "石﨑勝三",
        ]),
        committee("議会運営委員会", "石松俊雄", "橋本良一", [
          "畑岡洋二",
          "海老澤勝",
          "萩原瑞子",
          "横倉きん",
          "大貫千尋",
          "市村博之",
        ]),
        committee("広報委員会", "大関久義", "村上寿之", [
          "石井栄",
          "菅井信",
          "畑岡洋二",
          "橋本良一",
          "石田安夫",
          "西山猛",
        ]),
      ],
      sources: [M.h26r1, D.no36],
      note: "名簿と委員長・副委員長は第36号。常任委員会はこの任期から3つ（議長は委員にならない）。広報委員会は「旧議会だより編集委員会」。",
    },
    {
      date: D1612,
      label: "平成28年12月15日の改選",
      kind: "改選",
      committees: [
        committee("総務産業委員会", "小松﨑均", "田村泰之", [
          "蛯澤幸一",
          "野口圓",
          "藤枝浩",
          "横倉きん",
          "市村博之",
        ]),
        committee("教育福祉委員会", "石田安夫", "村上寿之", [
          "石井栄",
          "菅井信",
          "石松俊雄",
          "大関久義",
          "小薗江一三",
        ]),
        committee("建設土木委員会", "橋本良一", "畑岡洋二", [
          "飯田正憲",
          "西山猛",
          "萩原瑞子",
          "大貫千尋",
          "石﨑勝三",
        ]),
        committee("議会運営委員会", "飯田正憲", "石井栄", [
          "菅井信",
          "蛯澤幸一",
          "藤枝浩",
          "萩原瑞子",
          "大貫千尋",
          "大関久義",
        ]),
        committee("広報委員会", "大関久義", "野口圓", [
          "田村泰之",
          "石井栄",
          "小松﨑均",
          "菅井信",
          "畑岡洋二",
          "大貫千尋",
        ]),
      ],
      sources: [M.h28t4d6, D.no44],
      note: "名簿と委員長・副委員長は第44号。",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2018-12 平成30年12月の一般選挙（定数22）
// ---------------------------------------------------------------------------

const D2012 = "2020-12-16";
const D2206 = "2022-06-02";
const SEIJI_KOMEI = "市政会・公明";

const TERM_2018_12: CouncilTerm = {
  id: "2018-12",
  label: "平成30年12月〜令和4年12月",
  startsOn: "2018-12-24",
  endsOn: "2022-12-23",
  periodNote:
    "始まりは前の任期の満了日（平成30年12月23日）の翌日として書いた。満了日は「本年12月23日に任期満了」（令和4年第1回定例会 予算特別委員会）。",
  electionOn: "2018-12-09",
  electionNote: "「去る12月９日執行の市議会議員選挙」（平成30年第1回臨時会）。",
  seats: 22,
  seatsNote: "「笠間市の定員22人」（令和4年第3回定例会）。",
  firstSittingOn: "2018-12-27",
  sources: [M.h30r1, M.r2t4d6, M.r3t2d1, M.r4t2d1, D.no52, D.no60, D.rosterR4],
  members: [
    mem("坂本奈央子", "坂本 奈央子", 1, {
      reading: "さかもと なおこ",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 2, M.r4t2d1)],
      affiliations: [named("かさま未来", "令和元年第2回〜令和4年第4回定例会")],
    }),
    mem("安見貴志", "安見 貴志", 2, {
      reading: "あみ たかし",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 3, M.r4t2d1)],
      affiliations: [named("かさま未来", "令和元年第2回〜令和4年第4回定例会")],
    }),
    mem("内桶克之", "内桶 克之", 3, {
      reading: "うちおけ かつゆき",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 4, M.r4t2d1)],
      affiliations: [named("かさま未来", "令和元年第2回〜令和4年第4回定例会")],
    }),
    mem("田村幸子", "田村 幸子", 4, {
      reading: "たむら さちこ",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 5, M.r4t2d1)],
      affiliations: [
        aff(
          "公明党",
          "公明党",
          null,
          "令和元年第2回〜令和2年第4回定例会",
          intro("令和元年第2回〜令和2年第4回定例会")
        ),
        named(SEIJI_KOMEI, "令和3年第2回〜令和4年第2回定例会"),
      ],
    }),
    mem("益子康子", "益子 康子", 5, {
      reading: "ましこ やすこ",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 6, M.r4t2d1)],
      affiliations: [named("政研会", "令和元年第2回〜令和4年第2回定例会")],
    }),
    mem("中野英一", "中野 英一", 6, {
      reading: "なかの えいいち",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 7, M.r4t2d1)],
      affiliations: [named("政研会", "令和2年第1回〜令和4年第3回定例会")],
      roles: [
        specialChair(
          "決算特別委員会",
          "令和4年第3回定例会",
          "令和4年第3回定例会"
        ),
      ],
    }),
    mem("林田美代子", "林田 美代子", 7, {
      reading: "はやしだ みよこ",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 8, M.r4t2d1)],
      affiliations: [jcp("令和元年第2回〜令和4年第4回定例会")],
    }),
    mem("田村泰之", "田村 泰之", 8, {
      reading: "たむら やすゆき",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 9, M.r4t2d1)],
      affiliations: [
        named("市政会", "平成31年第1回〜令和2年第3回定例会"),
        named(SEIJI_KOMEI, "令和4年第2回〜第3回定例会"),
      ],
      roles: [
        specialChair(
          "決算特別委員会",
          "令和元年第3回定例会",
          "令和元年第3回定例会"
        ),
        specialChair(
          "予算特別委員会",
          "令和3年第1回・令和4年第1回定例会",
          "令和3年第1回・令和4年第1回定例会"
        ),
      ],
    }),
    mem("村上寿之", "村上 寿之", 9, {
      reading: "むらかみ ひさし",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 10, M.r4t2d1)],
      affiliations: [
        named("市政会", "平成31年第1回〜令和3年第1回定例会"),
        named(SEIJI_KOMEI, "令和4年第1回〜第3回定例会"),
      ],
      roles: [
        specialChair(
          "予算特別委員会",
          "平成31年第1回定例会",
          "平成31年第1回定例会"
        ),
        specialChair(
          "決算特別委員会",
          "令和2年第3回・令和3年第3回定例会",
          "令和2年第3回・令和3年第3回定例会"
        ),
      ],
    }),
    mem("石井栄", "石井 栄", 10, {
      reading: "いしい さかえ",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 11, M.r4t2d1)],
      affiliations: [jcp("平成31年第1回〜令和4年第4回定例会")],
    }),
    mem("小松﨑均", "小松﨑 均", 11, {
      reading: "こまつざき ひとし",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 12, M.r4t2d1)],
      affiliations: [
        aff(
          "自民クラブ自由民主党",
          "自由民主党",
          "自民クラブ",
          "令和2年第1回定例会",
          `${intro("令和2年第1回定例会")}「11番、自民クラブ自由民主党の小松﨑 均でございます」`
        ),
      ],
    }),
    mem("畑岡洋二", "畑岡 洋二", 12, {
      reading: "はたおか ようじ",
      readingSource: D.no52,
      seatChanges: [sc(D2206, 13, M.r4t2d1)],
      affiliations: [named("政研会", "令和元年第2回〜令和4年第1回定例会")],
      roles: [role("副議長", "令和2年12月16日", null, M.r2t4d6)],
    }),
    mem("石田安夫", "石田 安夫", 13, {
      reading: "いしだ やすお",
      readingSource: D.no52,
      affiliations: [
        aff(
          "公明党",
          "公明党",
          null,
          "平成31年第1回〜令和3年第1回定例会",
          intro("平成31年第1回〜令和3年第1回定例会")
        ),
      ],
      roles: [
        role(
          "副議長",
          "平成30年12月27日",
          "令和2年12月16日（辞職を許可）",
          M.h30r1,
          M.r2t4d6
        ),
      ],
      left: {
        date: "2021-05-31",
        on: "令和3年5月31日",
        how: "「13番石田安夫君から、令和３年５月25日、同月31日をもって議員辞職したい旨の辞表が提出をされました。地方自治法の第126条ただし書の規定により、５月28日付で辞職を許可いたしました」（閉会中、議長が許可）",
        sources: [M.r3t2d1],
      },
    }),
    mem("藤枝浩", "藤枝 浩", 14, {
      reading: "ふじえだ ひろし",
      readingSource: D.no52,
      affiliations: [named(SEIJI_KOMEI, "令和4年第1回定例会")],
    }),
    mem("西山猛", "西山 猛", 15, {
      reading: "にしやま たけし",
      readingSource: D.no52,
      seatChanges: [sc(D2012, 16, M.r2t4d6)],
    }),
    mem("石松俊雄", "石松 俊雄", 16, {
      reading: "いしまつ としお",
      readingSource: D.no52,
      seatChanges: [sc(D2012, 22, M.r2t4d6)],
      affiliations: [named("市政会", "平成31年第1回〜令和2年第4回定例会")],
      roles: [
        role("議長", "令和2年12月16日", null, M.r2t4d6),
        specialChair(
          "予算特別委員会",
          "令和2年第1回定例会",
          "令和2年第1回定例会"
        ),
      ],
    }),
    mem("大貫千尋", "大貫 千尋", 17, {
      reading: "おおぬき ちひろ",
      readingSource: D.no52,
      affiliations: [named("自民クラブ", "令和元年第2回定例会")],
    }),
    mem("大関久義", "大関 久義", 18, {
      reading: "おおぜき ひさよし",
      readingSource: D.no52,
      affiliations: [
        named("市政会", "平成31年第1回〜令和3年第2回定例会"),
        named(SEIJI_KOMEI, "令和3年第4回〜令和4年第2回定例会"),
      ],
    }),
    mem("市村博之", "市村 博之", 19, {
      reading: "いちむら ひろゆき",
      readingSource: D.no52,
      affiliations: [named("政研会", "令和4年第4回定例会")],
    }),
    mem("小薗江一三", "小薗江 一三", 20, {
      reading: "おそのえ かずみ",
      readingSource: D.no52,
    }),
    mem("石﨑勝三", "石﨑 勝三", 21, {
      reading: "いしざき しょうぞう",
      readingSource: D.no52,
    }),
    mem("飯田正憲", "飯田 正憲", 22, {
      reading: "いいだ まさのり",
      readingSource: D.no60,
      seatChanges: [sc(D2012, 15, M.r2t4d6)],
      roles: [
        role(
          "議長",
          "平成30年12月27日",
          "令和2年12月16日（辞職を許可）",
          M.h30r1,
          M.r2t4d6
        ),
      ],
    }),
    mem("髙野聖也", "髙野 聖也", null, {
      reading: "たかの せいや",
      readingSource: D.rosterR4,
      joined: {
        byElectionDay: "令和4年4月10日（無投票）",
        seat: 1,
        seatAssignedOn: D2206,
        how: "市長選挙と併せて行われた補欠選挙（令和4年4月3日告示、定数1）で、立候補の届け出が1人だけだったため無投票で当選。令和4年6月2日に「今回の補欠選挙により当選されました」髙野聖也君を1番に議席指定し、1〜12番を1つずつずらした。",
        sources: [M.r3t4d1, M.r4t2d1, M.goR4ByElection],
      },
    }),
  ],
  committeeSelections: [
    {
      date: "2018-12-27",
      label: "平成30年12月27日の選任",
      kind: "選任",
      committees: [
        committee("総務産業委員会", "田村泰之", "内桶克之", [
          "坂本奈央子",
          "田村幸子",
          "林田美代子",
          "藤枝浩",
          "市村博之",
        ]),
        committee("教育福祉委員会", "村上寿之", "益子康子", [
          "安見貴志",
          "石井栄",
          "小松﨑均",
          "石松俊雄",
          "大関久義",
        ]),
        committee("建設土木委員会", "西山猛", "中野英一", [
          "畑岡洋二",
          "石田安夫",
          "大貫千尋",
          "小薗江一三",
          "石﨑勝三",
        ]),
        committee("議会運営委員会", "畑岡洋二", "石井栄", [
          "石田安夫",
          "藤枝浩",
          "西山猛",
          "石松俊雄",
          "大関久義",
          "市村博之",
        ]),
        committee("広報委員会", "西山猛", "益子康子", [
          "安見貴志",
          "内桶克之",
          "田村幸子",
          "中野英一",
          "村上寿之",
          "石井栄",
        ]),
      ],
      sources: [M.h30r1, D.no52],
      note: "名簿と委員長・副委員長は第52号。",
    },
    {
      date: D2012,
      label: "令和2年12月16日の改選",
      kind: "改選",
      committees: [
        committee("総務産業委員会", "田村幸子", "林田美代子", [
          "田村泰之",
          "小松﨑均",
          "藤枝浩",
          "飯田正憲",
          "小薗江一三",
        ]),
        committee("教育福祉委員会", "大関久義", "安見貴志", [
          "村上寿之",
          "石井栄",
          "石田安夫",
          "西山猛",
          "市村博之",
        ]),
        committee("建設土木委員会", "内桶克之", "益子康子", [
          "坂本奈央子",
          "中野英一",
          "畑岡洋二",
          "大貫千尋",
          "石﨑勝三",
        ]),
        committee("議会運営委員会", "市村博之", "内桶克之", [
          "畑岡洋二",
          "藤枝浩",
          "飯田正憲",
          "西山猛",
          "大貫千尋",
          "大関久義",
        ]),
        committee("広報委員会", "西山猛", "坂本奈央子", [
          "安見貴志",
          "内桶克之",
          "田村幸子",
          "石井栄",
          "大関久義",
          "小薗江一三",
        ]),
      ],
      sources: [M.r2t4d6, D.no60],
      note: "名簿と委員長・副委員長は第60号。",
    },
    {
      date: D2206,
      label: "令和4年6月2日現在の市の名簿",
      kind: "名簿",
      committees: [
        committee("総務産業委員会", "田村幸子", "林田美代子", [
          "田村泰之",
          "小松﨑均",
          "藤枝浩",
          "飯田正憲",
          "小薗江一三",
        ]),
        committee("教育福祉委員会", "大関久義", "安見貴志", [
          "髙野聖也",
          "村上寿之",
          "石井栄",
          "西山猛",
          "市村博之",
        ]),
        committee("建設土木委員会", "内桶克之", "益子康子", [
          "坂本奈央子",
          "中野英一",
          "畑岡洋二",
          "大貫千尋",
          "石﨑勝三",
        ]),
      ],
      sources: [D.rosterR4],
      note: "市の名簿の「所属常任委員会」の欄（◎委員長、○副委員長）。補欠選挙で入った髙野聖也議員の所属が分かる唯一の資料。",
      // 髙野議員は教育福祉委員会なので、委員会のページではそこにだけ出す（12/5 運営者の判断）
      noteOnlyFor: ["教育福祉委員会"],
    },
  ],
};

// ---------------------------------------------------------------------------
// 公開するもの
// ---------------------------------------------------------------------------

/** 会議録と議会だよりから起こした前の期（令和4年12月より前）。古い順 */
export const PAST_TERMS: readonly CouncilTerm[] = [
  TERM_2006_03,
  TERM_2006_12,
  TERM_2010_12,
  TERM_2014_12,
  TERM_2018_12,
];

/** 期の id から期を引く。無ければ null */
export function getPastTerm(id: string): CouncilTerm | null {
  return PAST_TERMS.find((t) => t.id === id) ?? null;
}

/** その期の議員を key で引く。無ければ null */
export function findTermMember(
  term: CouncilTerm,
  key: string
): TermMember | null {
  return term.members.find((m) => m.key === key) ?? null;
}

export interface CommitteeAssignment {
  /** 選任・改選・名簿の時点（表示用） */
  asOf: string;
  date: string;
  kind: CommitteeSelection["kind"];
  committee: string;
  position: "委員長" | "副委員長" | "委員";
  sources: readonly SourceLabel[];
}

/** その期の、ある議員の所属委員会（時点の古い順） */
export function committeesOf(
  term: CouncilTerm,
  key: string
): CommitteeAssignment[] {
  const result: CommitteeAssignment[] = [];
  for (const sel of term.committeeSelections) {
    for (const c of sel.committees) {
      const position =
        c.chair === key
          ? "委員長"
          : c.viceChair === key
            ? "副委員長"
            : c.members.includes(key)
              ? "委員"
              : null;
      if (!position) continue;
      result.push({
        asOf: sel.label,
        date: sel.date,
        kind: sel.kind,
        committee: c.name,
        position,
        sources: sel.sources,
      });
    }
  }
  return result;
}

/**
 * ある日（ISO 形式）の議席。期の初めの議席（途中就任は指定された議席）に、その日までの変更を当てたもの。
 * 就任前・退任後かどうかは見ない
 */
export function seatOn(member: TermMember, date: string): number | null {
  let seat = member.initialSeat ?? member.joined?.seat ?? null;
  for (const change of member.seatChanges) {
    if (change.date <= date) seat = change.seat;
  }
  return seat;
}
