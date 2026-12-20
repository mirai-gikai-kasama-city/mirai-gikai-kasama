import type { BillStatusEnum } from "@/features/bills/shared/types";
import type { ProposerType } from "@/features/members/shared/utils/proposer";

/** 検索一覧に表示する議案の軽量データ（本文は含めない） */
export interface SearchItem {
  id: string;
  /** bill_content.title（無ければbill.name） */
  title: string;
  /** 議案番号ラベル入りの正式名 */
  name: string;
  /** summaryの先頭120文字程度 */
  summary: string;
  submittedDate: string | null;
  status: BillStatusEnum;
  /** bills.status_note（議決結果の語。バッジの「認定」「同意」などを決めるのに使う） */
  statusNote: string | null;
  tags: string[];
  /** 議案名・概要から判定したテーマの id（BILL_THEMES）。どれにも入らなければ空 */
  themes: string[];
  /** 会期の初日で決めた任期の id。会期の分からない議案は null */
  termId: string | null;
  /** 提出者のタグ（市長提出・議員提出・委員会提出）から決めた区分。タグが無ければ null */
  proposer: ProposerType | null;
}
