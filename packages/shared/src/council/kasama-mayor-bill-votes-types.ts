/**
 * 市長提出議案への議員ごとの賛否（kasama-mayor-bill-votes.ts）の形。
 * 数え方は packages/seed/kasama/mayor-bill-votes.ts にある
 */

/** 1人分の件数。賛成率は yes ÷ (yes + no)。absent・chair・unknown は分母に入れない */
export interface MayorBillVoteCounts {
  /** 賛成 */
  yes: number;
  /** 反対 */
  no: number;
  /** 欠席（除斥・途中の退席・遅刻を含む） */
  absent: number;
  /** 議長席にいた（採決に加わらない） */
  chair: number;
  /** 会議録で欠席かどうか決められない、または議員ごとの賛否の記録が無い */
  unknown: number;
}

/** 反対した議案 */
export interface MayorBillRef {
  /** 任期の id（例: "2018-12"。web の COUNCIL_TERMS と同じ） */
  termId: string;
  sessionSlug: string;
  /** 会期の名前（例: 「平成29年第1回定例会」） */
  sessionName: string;
  billNumberLabel: string;
  title: string;
  /** 議案ページの id（/bills/{id}） */
  billId: string;
  decidedOn: string;
}

export interface MemberMayorBillTermVotes {
  termId: string;
  counts: MayorBillVoteCounts;
}

export interface MemberMayorBillVotes {
  /** 議員のキー（空白なしのフルネーム） */
  key: string;
  /** 期間全体 */
  total: MayorBillVoteCounts;
  /** 任期ごと（古い順） */
  terms: readonly MemberMayorBillTermVotes[];
  /** 反対した議案（議決日の新しい順） */
  opposed: readonly MayorBillRef[];
}

/** 数えた範囲 */
export interface MayorBillVotesScope {
  /** 最初の会期（例: 「平成28年第4回定例会」） */
  firstSessionName: string;
  /** 最後の会期 */
  lastSessionName: string;
  firstDecidedOn: string;
  lastDecidedOn: string;
  /** 数えた議案の数 */
  billCount: number;
  /** 数えなかった審査請求に関する諮問の数 */
  excludedBillCount: number;
}
