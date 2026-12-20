/**
 * 笠間市議会の議案データを、seed:csv が読む CSV の行へ変換する（純粋関数）。
 * 実際の書き出しは build-csv.ts が行う
 */
import { buildBillSourceSection } from "@mirai-gikai/shared/council/bill-source-section";
import {
  parseSiteNumber,
  SITE_NUMBER_NOTE,
} from "@mirai-gikai/shared/council/site-bill-number";
import { uuidv5 } from "../tagawa/uuidv5";
import {
  type KasamaBill,
  type KasamaSession,
  REJECTED_RESULT_LABELS,
  type VoteMark,
} from "./types";

/** 笠間市版のシードID専用の名前空間。変えると /bills/{id} の URL がすべて変わる */
const KASAMA_SEED_NAMESPACE = "6f1d2c7e-3b84-4a59-9e21-7c0a5d8b4f13";

export function seedId(name: string): string {
  return uuidv5(KASAMA_SEED_NAMESPACE, name);
}

export type KasamaCategory =
  | "予算"
  | "決算"
  | "条例"
  | "人事"
  | "指定管理者"
  | "契約・工事"
  | "請願・陳情"
  | "意見書・決議"
  | "損害賠償"
  | "市道"
  | "その他";

/** 議案の提出者のタグ。決め方は web の getProposerType（features/members/shared/utils/proposer.ts）と同じ */
export type KasamaProposerTag = "市長提出" | "議員提出" | "委員会提出";

/** 主のタグ（categorizeBill）とは別に追加で付けるタグ（件名の言葉で付ける「専決処分」と、提出者のタグ） */
export type KasamaExtraTag = "専決処分" | KasamaProposerTag;

export type KasamaTag = KasamaCategory | KasamaExtraTag;

/** 番号が「請願第」「陳情第」で始まる議案（請願・陳情の本体）か */
function isPetitionNumber(billNumberLabel: string): boolean {
  return /^(請願|陳情)第/.test(billNumberLabel);
}

/**
 * 議案を1つの主のタグに振り分ける（上から順に判定）。サムネイルはこのタグで決める。
 * 請願・陳情の本体（番号が「請願第」「陳情第」で始まる）は、件名にかかわらず「請願・陳情」にする
 * （件名が「〜意見書の提出について」などで、請願・陳情の言葉を含まないものがあるため）。
 * それ以外は件名に含まれる言葉で決める
 */
export function categorizeBill(
  title: string,
  billNumberLabel = ""
): KasamaCategory {
  if (isPetitionNumber(billNumberLabel)) return "請願・陳情";
  // 陳情・請願・意見書は件名に「条例」「予算」を含むことがある（例: 〇〇条例の制定を求める陳情）ので先に判定する
  if (/陳情|請願/.test(title)) return "請願・陳情";
  if (/意見書|決議/.test(title)) return "意見書・決議";
  if (title.includes("予算")) return "予算";
  if (title.includes("決算")) return "決算";
  // 「選挙」は条例名にも出てくるので、条例を先に判定する
  if (title.includes("条例")) return "条例";
  if (/選任|任命|推薦|選挙/.test(title)) return "人事";
  if (title.includes("指定管理者")) return "指定管理者";
  if (/契約|工事/.test(title)) return "契約・工事";
  // 損害賠償の額を定める（和解を含む）もの。多くは専決処分の承認・報告。市道上の事故でもこちらにする
  if (/損害賠償|損害額/.test(title)) return "損害賠償";
  // 市道路線の認定・廃止・変更など。条例・陳情など上で決まった市道の議案はそちらのまま
  if (title.includes("市道")) return "市道";
  return "その他";
}

/** 件名の言葉で主のタグに加えて付けるタグ（例: 専決処分の補正予算は「予算」＋「専決処分」） */
export function extraTagsOf(title: string): KasamaExtraTag[] {
  // 「市長の専決処分事項の指定」は、市長が専決処分してよい事柄を議会が決める議案で、専決処分そのものではない
  if (title.includes("専決処分事項の指定")) return [];
  return title.includes("専決処分") ? ["専決処分"] : [];
}

/** 提出者の値として本文の「提出者」の行に出るもの（buildBillContent と同じ。null は行が無い） */
function submitterLineOf(submitter: KasamaBill["submitter"]): string | null {
  return submitter === null ? null : (submitter ?? "市長提出");
}

/**
 * 提出者のタグ。web の getProposerType と同じく、本文の「提出者」の行が市長提出・議員提出・委員会提出なら
 * それを、そうでなければ番号ラベルの頭（議員提出議案・委員会提出議案）で決める。
 * 請願・陳情（提出者「請願者」）と、番号の無い議事・選挙（提出者なし）には付けない
 */
export function proposerTagOf(
  bill: Pick<KasamaBill, "billNumberLabel" | "submitter">
): KasamaProposerTag | null {
  const line = submitterLineOf(bill.submitter);
  if (line === "市長提出" || line === "議員提出" || line === "委員会提出") {
    return line;
  }
  if (bill.billNumberLabel.startsWith("議員提出議案")) return "議員提出";
  if (bill.billNumberLabel.startsWith("委員会提出議案")) return "委員会提出";
  return null;
}

/** 議案に付けるタグをすべて返す。先頭が主のタグ、続いて専決処分、提出者の順 */
export function tagsOfBill(
  bill: Pick<KasamaBill, "title" | "billNumberLabel" | "submitter">
): KasamaTag[] {
  const proposer = proposerTagOf(bill);
  return [
    categorizeBill(bill.title, bill.billNumberLabel),
    ...extraTagsOf(bill.title),
    ...(proposer ? [proposer] : []),
  ];
}

const CATEGORY_THUMBNAIL: Record<KasamaCategory, string> = {
  予算: "/img/bill-thumbnails/budget.webp",
  決算: "/img/bill-thumbnails/settlement.webp",
  条例: "/img/bill-thumbnails/ordinance.webp",
  人事: "/img/bill-thumbnails/personnel.webp",
  指定管理者: "/img/bill-thumbnails/property.webp",
  "契約・工事": "/img/bill-thumbnails/contract.webp",
  "請願・陳情": "/img/bill-thumbnails/petition.webp",
  "意見書・決議": "/img/bill-thumbnails/opinion.webp",
  // 専用の画像は無いので、道路の工事に近い「契約・工事」の画像を使う
  市道: "/img/bill-thumbnails/contract.webp",
  // 専用の画像は無いので、文字の入っていない「その他」の画像を使う
  損害賠償: "/img/bill-thumbnails/other.webp",
  その他: "/img/bill-thumbnails/other.webp",
};

/** トップページのタグ別セクションに出すもの（小さいほど上） */
const FEATURED_TAGS: Partial<
  Record<KasamaTag, { priority: number; description: string }>
> = {
  予算: { priority: 1, description: "市のお金の使いみちを決める予算案" },
  条例: { priority: 2, description: "市民生活に関わるルールを定める条例案" },
};

const VOTE_VALUE: Record<VoteMark, "yes" | "no" | "absent" | "not_voting"> = {
  "○": "yes",
  "●": "no",
  欠: "absent",
  "－": "not_voting",
};

/** bills.member_votes の中身。会派は名簿に無いので、全員を同じ「議員」の枠に入れる */
export function buildMemberVotes(session: KasamaSession, bill: KasamaBill) {
  if (!bill.vote) return null;
  const { marks } = bill.vote;
  if (!marks) {
    // 賛否が分かれたことだけを残す目印。entries が空なので web は議員別の表を出さず、
    // 全会一致とも表示しない。notes は議案ページの「議員別の賛否」に記録が無い理由として出す（URL は出典として残しておく）
    return {
      imageUrl: session.voteSourceUrl,
      sourceUrl: session.voteSourceUrl,
      notes: [
        bill.vote.unpublished
          ? (bill.vote.note ??
            "議会だより・会議録に議員ごとの賛否の記録がありません（起立による採決）")
          : "議会だよりの賛否一覧に載っていません",
      ],
      entries: [],
    };
  }
  if (marks.length !== session.members.length) {
    throw new Error(`${bill.billNumberLabel}: 賛否の数が議員数と違います`);
  }
  return {
    imageUrl: session.voteSourceUrl,
    sourceUrl: session.voteSourceUrl,
    notes: ["議長は採決に加わりません"],
    entries: session.members.map((name, index) => ({
      name,
      faction: "議員",
      vote: VOTE_VALUE[marks[index]],
    })),
  };
}

export function buildBillContent(session: KasamaSession, bill: KasamaBill): string {
  const pending = bill.resultLabel === null;
  return [
    "## 解説",
    "",
    bill.body,
    "",
    "## 議案情報",
    "",
    `- **議案番号**: ${bill.billNumberLabel}`,
    ...(parseSiteNumber(bill.billNumberLabel) ? [`- ${SITE_NUMBER_NOTE}`] : []),
    `- **件名**: ${bill.title}`,
    ...(submitterLineOf(bill.submitter) === null
      ? []
      : [`- **提出者**: ${submitterLineOf(bill.submitter)}`]),
    `- **会期**: ${session.name}（${session.startDate}〜${session.endDate}）`,
    `- **議決結果**: ${bill.resultLabel ?? "審議中（会期中）"}`,
    `- **${pending ? "提出日" : "議決日"}**: ${bill.decidedOn}`,
    "",
    ...buildBillSourceSection({
      sessionName: session.name,
      sourceUrl: session.sourceUrl,
      // 審議中の議案は「〇〇の提出議案」という既定の題にする（web はこの語尾で「提出議案のページ」と見分ける）
      officialPageTitle: pending ? undefined : session.sourceTitle,
      isOngoing: pending,
      descriptionSource: bill.source,
      // 市の番号が無い議事は議会だよりの審議結果に載らないので、出典を会議録だけにする
      resultSource: parseSiteNumber(bill.billNumberLabel)
        ? "unnumbered-minutes"
        : undefined,
    }),
  ].join("\n");
}

export function buildCsvRows(sessions: readonly KasamaSession[]) {
  const sessionRows: Record<string, unknown>[] = [];
  const billRows: Record<string, unknown>[] = [];
  const contentRows: Record<string, unknown>[] = [];
  const billTagRows: Record<string, unknown>[] = [];
  const tagRows = new Map<KasamaTag, Record<string, unknown>>();

  for (const session of sessions) {
    const sessionId = seedId(`session:${session.slug}`);
    const sessionAt = `${session.startDate}T00:00:00.000Z`;
    sessionRows.push({
      id: sessionId,
      name: session.name,
      start_date: session.startDate,
      end_date: session.endDate,
      created_at: sessionAt,
      updated_at: sessionAt,
      slug: session.slug,
      shugiin_url: session.sourceUrl,
      is_active: false,
    });

    for (const bill of session.bills) {
      const billId = seedId(`bill:${session.slug}:${bill.billNumberLabel}`);
      const decidedAt = `${bill.decidedOn}T00:00:00.000Z`;
      const category = categorizeBill(bill.title, bill.billNumberLabel);
      const memberVotes = buildMemberVotes(session, bill);

      billRows.push({
        id: billId,
        name: `${bill.billNumberLabel}　${bill.title}`,
        originating_house: "HR",
        // まだ議決されていない議案は「提出された」状態（サイトでは「笠間市議会審議中」と提出日）
        status:
          bill.resultLabel === null
            ? "introduced"
            : REJECTED_RESULT_LABELS.has(bill.resultLabel)
              ? "rejected"
              : "enacted",
        status_note: bill.resultLabel,
        submitted_date: bill.decidedOn,
        created_at: decidedAt,
        updated_at: decidedAt,
        thumbnail_url: CATEGORY_THUMBNAIL[category],
        publish_status: "published",
        is_featured: false,
        featured_priority: null,
        share_thumbnail_url: null,
        shugiin_url: session.sourceUrl,
        diet_session_id: sessionId,
        knowledge_source: null,
        use_knowledge_source_in_chat: false,
        explanation_material_urls: null,
        member_votes: memberVotes ? JSON.stringify(memberVotes) : null,
        sponsors: null,
      });

      contentRows.push({
        id: seedId(`bill_content:${billId}:normal`),
        bill_id: billId,
        difficulty_level: "normal",
        title: bill.title,
        summary: bill.summary,
        content: buildBillContent(session, bill),
        created_at: decidedAt,
        updated_at: decidedAt,
      });

      for (const tag of tagsOfBill(bill)) {
        const tagId = seedId(`tag:${tag}`);
        if (!tagRows.has(tag)) {
          const featured = FEATURED_TAGS[tag];
          tagRows.set(tag, {
            id: tagId,
            label: tag,
            created_at: sessionAt,
            updated_at: sessionAt,
            featured_priority: featured?.priority ?? null,
            description: featured?.description ?? null,
          });
        }
        billTagRows.push({
          bill_id: billId,
          tag_id: tagId,
          created_at: decidedAt,
        });
      }
    }
  }

  return {
    sessionRows,
    billRows,
    contentRows,
    billTagRows,
    tagRows: [...tagRows.values()],
  };
}
