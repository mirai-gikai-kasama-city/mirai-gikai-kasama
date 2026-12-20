import type { BillStatusEnum } from "../types";
import { getBillResultLabel, stripResultNoteSuffix } from "./bill-result-label";

/**
 * カード用の簡略化されたステータスラベルを取得。
 * 議決済みの議案は、議決の種類に合った語（認定・同意・承認・不認定など）を
 * bills.status_note から決める（bill-result-label.ts）。
 * 結果がまだ無い議案は status_note に委員会の結論などが入るので使わない。
 * 笠間市の結果は議会だより・会議録から入れるので、会期が終わっていても
 * それが出るまでは「結果未判定」（議会だよりの発行を待って判断。12/5 運営者の判断）
 */
export function getCardStatusLabel(
  status: BillStatusEnum,
  statusNote?: string | null
): string {
  switch (status) {
    case "introduced":
    case "in_originating_house":
    case "in_receiving_house":
      return "結果未判定";
    case "enacted":
    case "rejected":
      return getBillResultLabel(status, statusNote);
    default:
      return "議案提出前";
  }
}

/** ステータスに対応するBadgeのvariantを取得 */
export function getStatusVariant(
  status: BillStatusEnum
): "light" | "default" | "dark" | "muted" {
  switch (status) {
    case "introduced":
    case "in_originating_house":
    case "in_receiving_house":
      return "light";
    case "enacted":
      return "default";
    case "rejected":
      return "dark";
    default:
      return "muted";
  }
}

/**
 * 議案の日付（bills.submitted_date）に添える語。
 * 田川市のデータでは submitted_date に、議決済み（可決・否決）の議案は議決日、
 * 会期中で結果がまだ無い議案は提出日が入る（seed の resolvedDate）。
 * in_originating_house / in_receiving_house は継続審議（閉会中審査）に付された議案で、
 * 日付はその議決の日。
 * 結果が「結論なし」（閉会中の継続審査のまま議員の任期が満了した請願・陳情）の議案は、
 * 結論が出ていないので語を添えず、日付だけにする（null を返す。12/20 運営者の判断）
 */
export function getBillDateLabel(
  status: BillStatusEnum,
  statusNote?: string | null
): "議決" | "提出" | "継続審議" | null {
  switch (status) {
    case "enacted":
      return "議決";
    case "rejected":
      return isNoConclusionResult(statusNote) ? null : "議決";
    case "in_originating_house":
    case "in_receiving_house":
      return "継続審議";
    default:
      return "提出";
  }
}

/** 結果が「結論なし」の議案か（status_note の末尾の注記は外して見る） */
function isNoConclusionResult(statusNote: string | null | undefined): boolean {
  return statusNote != null && stripResultNoteSuffix(statusNote) === "結論なし";
}

/**
 * 議案の日付の文字列に、getBillDateLabel の語を空白でつないで添える
 * （例: 「2014.11.12 議決」。語が無い「結論なし」の議案は「2014.11.12」だけ）
 */
export function withBillDateLabel(
  dateText: string,
  status: BillStatusEnum,
  statusNote?: string | null
): string {
  const label = getBillDateLabel(status, statusNote);
  return label ? `${dateText} ${label}` : dateText;
}
