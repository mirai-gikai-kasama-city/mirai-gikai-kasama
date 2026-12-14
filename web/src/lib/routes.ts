/**
 * web アプリの内部ルート定義
 *
 * app/ ディレクトリの page.tsx と 1:1 対応する。
 * Link href や router.push には必ずこのファイルの関数を使うこと。
 * 新しいページを追加したらここにもルートを追加し、テストを通すこと。
 */

/** 委員会記録一覧でテーマ絞り込みを載せるクエリ名（routes.committeesByTopic と CommitteeExplorer が共有） */
export const COMMITTEE_TOPIC_PARAM = "topic";

/** 任期の一覧（routes.sessionArchive）のページ名。ナビ・パンくず・見出しで同じ名前を使う */
export const SESSION_ARCHIVE_LABEL = "任期ごとのまとめ";

export const routes = {
  // ── 静的ルート ──────────────────────────────────────
  home: () => "/" as const,
  terms: () => "/terms" as const,
  privacy: () => "/privacy" as const,
  search: () => "/search" as const,
  /** 情報のもと（出典）の種類と読み方の説明 */
  sources: () => "/sources" as const,
  // 「そもそもを知るページ」の5ページ（市の「議会の役割としくみ」の4ページと「請願・陳情について」に対応）
  /** 市議会とは（市議会と市長の関係、二元代表制。市の「市政と市議会」に対応） */
  council: () => "/council" as const,
  /** 市議会の組織（議員・議長と副議長・議会事務局） */
  councilOrganization: () => "/council/organization" as const,
  /** 市議会の運営（定例会と臨時会・本会議・委員会） */
  councilOperation: () => "/council/operation" as const,
  /** 市議会の権限 */
  councilPowers: () => "/council/powers" as const,
  /** 請願・陳情とは（市の「請願・陳情について」に対応。一覧は petitions） */
  councilPetitions: () => "/council/petitions" as const,

  // ── 議案 ──────────────────────────────────────────
  billDetail: (billId: string) => `/bills/${billId}` as const,
  billOpinions: (billId: string) => `/bills/${billId}/opinions` as const,
  billTopics: (billId: string) => `/bills/${billId}/topics` as const,
  billTopicDetail: (billId: string, topicId: string, filter?: string) =>
    filter && filter !== "all"
      ? (`/bills/${billId}/topics/${topicId}?filter=${encodeURIComponent(filter)}` as const)
      : (`/bills/${billId}/topics/${topicId}` as const),

  // ── インタビュー ──────────────────────────────────
  interviewLP: (billId: string) => `/bills/${billId}/interview` as const,
  interviewDisclosure: (billId: string) =>
    `/bills/${billId}/interview/disclosure` as const,
  interviewChat: (billId: string) => `/bills/${billId}/interview/chat` as const,

  // ── プレビュー（token 付き） ──────────────────────
  previewBillDetail: (billId: string, token: string) =>
    `/preview/bills/${billId}?token=${encodeURIComponent(token)}` as const,
  previewInterviewLP: (billId: string, token: string) =>
    `/preview/bills/${billId}/interview?token=${encodeURIComponent(token)}` as const,
  previewInterviewDisclosure: (billId: string, token: string) =>
    `/preview/bills/${billId}/interview/disclosure?token=${encodeURIComponent(token)}` as const,
  previewInterviewChat: (billId: string, token: string) =>
    `/preview/bills/${billId}/interview/chat?token=${encodeURIComponent(token)}` as const,

  // ── レポート ──────────────────────────────────────
  publicReport: (reportId: string) => `/report/${reportId}` as const,
  reportComplete: (reportId: string) => `/report/${reportId}/complete` as const,
  legacyReportChatLog: (reportId: string) =>
    `/report/${reportId}/chat-log` as const,

  // ── 田川市議会セッション（過去の議案アーカイブ） ─────────────
  archive: () => "/archive" as const,
  archiveSessionBills: (slug: string) => `/archive/${slug}/bills` as const,

  // ── 任期・会期まとめ ──────────────────────────────
  /** 任期の一覧（任期ごとのまとめ） */
  sessionArchive: () => "/sessions" as const,
  /** 任期ごとのまとめ。termId は "2018-12" のような任期の id */
  sessionTerm: (termId: string) => `/sessions/terms/${termId}` as const,
  sessionSummary: (id: string) => `/sessions/${id}` as const,

  // ── 市長・選挙 ────────────────────────────────────
  mayor: () => "/mayor" as const,
  elections: () => "/elections" as const,
  attendance: () => "/attendance" as const,

  // ── 一般質問・請願陳情 ────────────────────────────
  questions: () => "/questions" as const,
  /** 定例会1回分の一般質問（sessionKey は diet_sessions.slug と同じ形式） */
  questionSession: (sessionKey: string) => `/questions/${sessionKey}` as const,
  petitions: () => "/petitions" as const,

  // ── 委員会 ────────────────────────────────────────
  /** 委員会の一覧（笠間市議会の委員会の役割・委員長・人数） */
  committees: () => "/committees" as const,
  /** 委員会ごとのページ（役割・委員の名簿・付託された議案）。slug は KASAMA_COMMITTEES の slug */
  committeeDetail: (slug: string) => `/committees/${slug}` as const,
  /**
   * 委員会の会議録の一覧（フォーク元の田川市版の部品。笠間市では常任委員会の会議録が
   * 公開されていないため site-sections.ts で隠している）
   */
  committeeMeetings: () => "/committees/meetings" as const,
  /** テーマで絞り込み済みの委員会記録一覧（CommitteeExplorer がクエリを読む） */
  committeesByTopic: (topicId: string) =>
    `/committees/meetings?${COMMITTEE_TOPIC_PARAM}=${encodeURIComponent(topicId)}` as const,
  committeeMeeting: (id: string) => `/committees/meetings/${id}` as const,
  /**
   * 委員会ごとの記録ページ（その委員会の全会議を年ごとに並べる）。
   * slug は getCommitteeSlug の戻り値。未登録の委員会は委員会名そのものなのでエンコードする
   */
  committeeGroup: (slug: string) =>
    `/committees/group/${encodeURIComponent(slug)}` as const,

  // ── タグ ──────────────────────────────────────────
  tagBills: (tagId: string) => `/tags/${tagId}` as const,

  // ── 議員・提出者 ──────────────────────────────────
  memberArchive: () => "/members" as const,
  memberByFaction: () => "/members/by-faction" as const,
  memberByCommittee: () => "/members/by-committee" as const,
  /** 議長・副議長一覧（合併からの歴代の議長・副議長を任期ごとに） */
  memberChairs: () => "/members/chairs" as const,
  /** 前の任期の議員一覧（今の任期は memberArchive）。termId は "2018-12" のような任期の id */
  memberTermArchive: (termId: string) => `/members/terms/${termId}` as const,
  memberTermByFaction: (termId: string) =>
    `/members/terms/${termId}/by-faction` as const,
  memberTermByCommittee: (termId: string) =>
    `/members/terms/${termId}/by-committee` as const,
  memberDetail: (name: string) =>
    `/members/${encodeURIComponent(name)}` as const,
  proposerBills: (proposer: string) => `/proposers/${proposer}` as const,
} as const;
