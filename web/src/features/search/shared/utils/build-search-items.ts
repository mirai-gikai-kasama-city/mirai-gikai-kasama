import type { BillWithContentLite } from "@/features/bills/shared/types";
import { detectBillThemes } from "../data/bill-themes";
import type { SearchItem } from "../types";
import { proposerFromTags } from "./term-proposer";

/** 検索結果カードに表示するsummaryの最大文字数 */
const SUMMARY_MAX_LENGTH = 120;

function truncateSummary(summary?: string | null): string {
  if (!summary) return "";
  return summary.length > SUMMARY_MAX_LENGTH
    ? `${summary.slice(0, SUMMARY_MAX_LENGTH)}…`
    : summary;
}

/**
 * 議案データから検索ページ用の軽量データを作る
 * contentは含めないため、ページに渡すデータ量を抑えられる。
 * termIdBySessionId（会期の id → 任期の id。buildTermIdBySessionId で作る）を渡すと、
 * 議案ごとの任期を入れる（任期と提出者で絞り込むため）
 */
export function buildSearchItems(
  bills: BillWithContentLite[],
  termIdBySessionId: ReadonlyMap<string, string> = new Map()
): SearchItem[] {
  return bills.map((bill) => {
    const title = bill.bill_content?.title || bill.name;
    const summary = bill.bill_content?.summary ?? "";
    const tags = bill.tags.map((tag) => tag.label);
    return {
      id: bill.id,
      title,
      name: bill.name,
      summary: truncateSummary(summary),
      submittedDate: bill.submitted_date,
      status: bill.status,
      statusNote: bill.status_note,
      tags,
      // 概要は切り詰める前の全文で判定する
      themes: detectBillThemes(`${title} ${bill.name} ${summary}`),
      termId: bill.diet_session_id
        ? (termIdBySessionId.get(bill.diet_session_id) ?? null)
        : null,
      proposer: proposerFromTags(tags),
    };
  });
}
