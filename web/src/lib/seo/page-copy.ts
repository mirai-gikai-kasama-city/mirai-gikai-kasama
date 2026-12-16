import {
  CITY_NAME,
  COUNCIL_NAME,
  SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import { formatDate } from "@/lib/utils/date";
import { OPERATOR_NAME } from "./operator-json-ld";
import { fitDescription, joinWithinLimit } from "./page-description";

/**
 * 検索結果と共有（SNS）に出す、ページごとの題名と説明。
 * - 題名: 「何のページか＋市議会名」が分かる形。サイト名はルートの title.template が後ろに付ける
 * - 説明: 80〜120 字。事実だけを書き、あおる表現や、特定の議員・市長を疑わせる表現は使わない
 *   （page-copy.test.ts が長さを検査する）
 */
export interface StaticPageCopy {
  title: string;
  description: string;
}

/** 内容が固定のページ。市長ページのように日付で変わるものはページ側で組み立てる */
export const PAGE_COPY = {
  home: {
    title: `${COUNCIL_NAME}のことを説明`,
    description: `${COUNCIL_NAME}のことを短い要約と詳しい解説で読み解きます。議決結果や議員ごとの賛否、会期（定例会・臨時会）ごとのまとめ、一般質問を確認できます。出典（会議録・議会だより）も併せて示します。`,
  },
  search: {
    title: `${COUNCIL_NAME}の議案を検索`,
    description: `${COUNCIL_NAME}に提出された議案を、キーワードで検索できます。議案名・概要・タグに含まれる言葉で絞り込み、予算・条例・決議・意見書など気になる議案の解説と議決結果をすぐに確認できます。`,
  },
  sessions: {
    title: `${COUNCIL_NAME} 任期ごとのまとめ`,
    description: `${COUNCIL_NAME}の議員の任期（合併直後の在任特例〜今の任期）ごとのまとめ。任期ごとの会期・提出議案数・議決の結果、議員ごとの一般質問の回数が分かり、会期を選ぶと議決結果の内訳と主な議案の解説を読めます。`,
  },
  archive: {
    title: `${COUNCIL_NAME} 会期一覧`,
    description: `${COUNCIL_NAME}の全ての会期（定例会・臨時会）を、年ごとに一覧で確認できます。会期を選ぶと、その会期に提出された議案の一覧と、議案ごとの解説・議決結果を見ることができます。`,
  },
  members: {
    title: `${COUNCIL_NAME}の議員一覧｜党派・会派・委員会・賛否`,
    description: `${COUNCIL_NAME}の現職の議員を議席番号の順に一覧にし、党派・会派・役職・所属委員会を公式名簿のとおり載せています。党派・会派ごと、所属委員会ごとにも見られます。議員ごとのページでは、賛否が分かれた議案での賛否と一般質問を確認できます。`,
  },
  membersByFaction: {
    title: `${COUNCIL_NAME}の党派・会派ごとの議員`,
    description: `${COUNCIL_NAME}の現職の議員を、公式名簿の党派・会派ごとにまとめています。会派に入っていない議員は党派でまとめています。議員ごとのページでは、賛否が分かれた議案での賛否と一般質問を確認できます。`,
  },
  memberChairs: {
    title: `議長・副議長一覧（${COUNCIL_NAME}）`,
    description: `平成18年3月の合併から、${COUNCIL_NAME}の議長・副議長を任期ごとに並べています。それぞれの就任と退任の日を、会議録の議長・副議長の選挙と辞職の記録をもとにまとめました。`,
  },
  membersByCommittee: {
    title: `${COUNCIL_NAME}の所属委員会ごとの議員`,
    description: `${COUNCIL_NAME}の現職の議員を、公式名簿の所属委員会ごとにまとめています。常任委員会・議会運営委員会・予算決算委員会・広報委員会の委員長・副委員長と委員を確認でき、議員ごとのページも開けます。`,
  },
  committees: {
    title: `${COUNCIL_NAME}の委員会一覧`,
    description: `${COUNCIL_NAME}の委員会の一覧です。総務企画・教育福祉・建設産業・予算決算の常任委員会と、議会運営委員会・広報委員会などについて、受け持つ分野と役割、委員長と人数を、市の条例と公式名簿をもとにまとめています。`,
  },
  // フォーク元（田川市）の委員会の会議録の一覧。笠間市では site-sections.ts で隠している
  committeeMeetings: {
    title: "田川市議会 委員会の記録",
    description:
      "田川市議会の総務文教委員会・百条委員会（特別委員会）など、公式には公開されていない委員会の議事録・審議内容を、情報開示請求で入手した文書と公式YouTube中継をもとに公開しています。",
  },
  questions: {
    title: `${COUNCIL_NAME}の一般質問を検索`,
    description: `${COUNCIL_NAME}の定例会で議員が市長や市に質問する「一般質問」の通告内容を、公式の一覧からそのまま載せています。質問者と質問事項に、公式の会議録と録画へのリンクを添えています。`,
  },
  petitions: {
    title: `${COUNCIL_NAME}の請願・陳情一覧`,
    description: `${COUNCIL_NAME}に出された請願・陳情を、議員の任期ごと・会期ごとに並べています。番号と件名、採択・不採択などの結果、付託された委員会が分かり、件名から議案ごとの解説を読めます。議会だより・会議録をもとにまとめました。`,
  },
  elections: {
    title: "田川市の選挙の投票率（年代別・投票区別）",
    description:
      "令和8年7月12日の田川市長選挙と市議会議員補欠選挙の投票率を、年代別（1歳刻み）・投票区別・期日前投票の割合で見られます。令和5年の市議選との比較や、これまでの投票率の推移も掲載しています。",
  },
  attendance: {
    title: "田川市議会 本会議の傍聴者数（令和3年〜）",
    description:
      "田川市議会の本会議に何人が傍聴に来ていたかを、令和3年から年ごと・会期ごとにグラフでまとめました。情報開示請求で入手した議会事務局の「傍聴人調」をもとにしています。",
  },
  // 「そもそもを知るページ」の5ページ
  council: {
    title: `市議会とは（${COUNCIL_NAME}の仕組み）`,
    description: `市議会は何をするところで、市長とはどんな関係なのか。市民が議員と市長をそれぞれ選挙で選ぶ「二元代表制」と、国の議院内閣制との違いを、${CITY_NAME}の公式サイトの説明をもとにまとめました。`,
  },
  councilOrganization: {
    title: `市議会の組織（${COUNCIL_NAME}の仕組み）`,
    description: `${COUNCIL_NAME}の議員の定数と任期、議員の中から選ばれる議長・副議長の役目、議会を支える議会事務局の仕事を、${CITY_NAME}の公式サイトの「市議会の組織」の説明をもとにまとめました。`,
  },
  councilOperation: {
    title: `市議会の運営（${COUNCIL_NAME}の仕組み）`,
    description: `${COUNCIL_NAME}の年4回の定例会と臨時会、会期の中で開く本会議と委員会、本会議で行う一般質問、常任委員会・議会運営委員会・特別委員会を、${CITY_NAME}の公式サイトの説明をもとにまとめました。`,
  },
  councilPowers: {
    title: `市議会の権限（${COUNCIL_NAME}の仕組み）`,
    description: `${COUNCIL_NAME}が持つ議決権・調査権・検閲検査及び監査請求権と、議長などの選挙、人事への同意、意見書の提出、請願・陳情の受理といったその他の権限を、${CITY_NAME}の公式サイトの説明をもとにまとめました。`,
  },
  councilPetitions: {
    title: `請願・陳情とは（${COUNCIL_NAME}の仕組み）`,
    description: `${COUNCIL_NAME}への請願と陳情の違い（紹介議員の有無）、文書に書く事項と出し方、持参したものを委員会で審査し本会議で採択・不採択を決める流れを、${CITY_NAME}の公式サイトの「請願・陳情について」の説明をもとにまとめました。`,
  },
  sources: {
    title: "情報のもと（出典）について",
    description: `${SITE_NAME}に載せている内容が、何をもとにしているかの説明です。${CITY_NAME}と${COUNCIL_NAME}の公式サイトで公開されている、議会だより・本会議の会議録・委員会の記録などをもとにしています。`,
  },
  terms: {
    title: "利用規約",
    description: `${SITE_NAME}の利用規約です。投稿などの禁止事項、違反行為への対応、知的財産権、AIが下書きした解説を含む情報の不保証、サービスの変更・停止、規約の変更、準拠法・管轄について定めています。`,
  },
  privacy: {
    title: "プライバシーポリシー",
    description: `${SITE_NAME}を運営する${OPERATOR_NAME}のプライバシーポリシーです。個人情報の定義、収集方法と使用範囲、第三者への提供、安全管理措置、Cookieの利用、保管期間、問い合わせ窓口を説明しています。`,
  },
} as const satisfies Record<string, StaticPageCopy>;

/**
 * 会期の期間の表記。1 日だけの会期は日付 1 つ、同じ年なら終わりの年を省く
 * （例: 2026年9月7日〜10月8日）
 */
export function formatDateRange(startDate: string, endDate: string): string {
  const start = formatDate(startDate);
  if (startDate === endDate) return start;

  const end = formatDate(endDate);
  const sameYear = startDate.slice(0, 4) === endDate.slice(0, 4);
  return `${start}〜${sameYear ? end.replace(/^\d{4}年/, "") : end}`;
}

interface SessionCopyInput {
  name: string;
  startDate: string;
  endDate: string;
  billCount: number;
}

/** 会期まとめ（/sessions/[id]）の説明 */
export function describeSessionSummary({
  name,
  startDate,
  endDate,
  billCount,
}: SessionCopyInput): string {
  const range = formatDateRange(startDate, endDate);
  const bills =
    billCount > 0
      ? `提出議案${billCount}件の議決結果の内訳、`
      : "議決結果の内訳、";
  return fitDescription(
    `${COUNCIL_NAME} ${name}（${range}）のまとめ。${bills}賛否が分かれた案件、主な議案のハイライトをまとめ、各議案の解説ページへもたどれます。`
  );
}

/** 会期別の議案一覧（/archive/[slug]/bills）の説明 */
export function describeSessionBills({
  name,
  startDate,
  endDate,
  billCount,
}: SessionCopyInput): string {
  const range = formatDateRange(startDate, endDate);
  const bills = billCount > 0 ? `議案${billCount}件` : "議案";
  return fitDescription(
    `${COUNCIL_NAME} ${name}（${range}）に提出された${bills}の一覧。議案ごとの内容の解説と、可決・否決などの議決結果、議決日を確認できます。`
  );
}

/** タグ別の議案一覧（/tags/[tagId]）の説明。description はタグに登録された一言説明 */
export function describeTagBills({
  label,
  description,
  billCount,
}: {
  label: string;
  description?: string | null;
  billCount: number;
}): string {
  const note = description?.trim().replace(/。$/, "");
  return fitDescription(
    `${COUNCIL_NAME}に提出された議案のうち、「${label}」${note ? `（${note}）` : ""}に関するもの${billCount}件の一覧です。会期をまたいで、議案ごとの内容の解説と、可決・否決などの議決結果、議決日を確認できます。`
  );
}

/**
 * 提出者別の議案一覧（/proposers/[proposer]）の説明。description は提出者区分の説明文。
 * 先頭を「一覧できます」と「N件を掲載」の短い 2 文に分けているのは、件数の桁が変わっても、
 * 区分の説明文を文の切れ目で切った長さが 80〜120 字に収まり、「…」で切れないようにするため
 * （1 文にすると、委員会提出が 1〜9 件のとき 79 字になり、文の途中で切れていた）。
 * page-copy.test.ts が、実際の説明文と全ての提出者区分で検査する
 */
export function describeProposerBills({
  label,
  description,
  billCount,
}: {
  label: string;
  description: string;
  billCount: number;
}): string {
  return fitDescription(
    `田川市議会の${label}議案を一覧できます。議決日の新しい順に${billCount}件を掲載しています。${description}`
  );
}

/** 議員ページ（/members/[name]）の説明。賛否の数は評価ではない旨を添える */
export function describeMember({
  displayName,
  faction,
}: {
  displayName: string;
  /** 名簿の党派・会派の欄（例: 「公明党」「会派「政研会」」）。欄が空なら null */
  faction: string | null;
}): string {
  const factionText = faction ? `（${faction}）` : "";
  return fitDescription(
    `${COUNCIL_NAME} ${displayName} 議員${factionText}の、公式名簿による党派・会派・役職・所属委員会と、賛否が分かれた議案での賛否、一般質問の一覧です。賛否の数は議員の評価を示すものではありません。`
  );
}

/** 会期ごとの一般質問（/questions/[sessionKey]）の説明 */
export function describeQuestionSession({
  sessionName,
  memberNames,
}: {
  sessionName: string;
  memberNames: readonly string[];
}): string {
  return joinWithinLimit({
    prefix: `${COUNCIL_NAME} ${sessionName}で${memberNames.length}人の議員が通告した一般質問の質問事項を掲載しています。質問者: `,
    items: memberNames,
    overflow: (omitted) => `ほか${omitted}人`,
  });
}
