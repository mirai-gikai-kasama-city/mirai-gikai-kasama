import type { BillCardItem, BillWithContentLite } from "../types";
import { countVotes, parseMemberVotes } from "./member-votes";

/** 議案カードに出す概要の文字数。超えた分は「…」にする */
export const BILL_CARD_SUMMARY_LENGTH = 132;

/** 議案から、カードの表示に使う項目だけを取り出す（議員ごとの賛否は人数だけにする） */
export function toBillCardItem(bill: BillWithContentLite): BillCardItem {
  const memberVotes = parseMemberVotes(bill.member_votes);
  return {
    id: bill.id,
    name: bill.name,
    status: bill.status,
    status_note: bill.status_note,
    submitted_date: bill.submitted_date,
    thumbnail_url: bill.thumbnail_url,
    is_featured: bill.is_featured,
    is_review_completed: bill.is_review_completed,
    bill_content: bill.bill_content && {
      title: bill.bill_content.title,
      // 1文字多く残し、カード側で「…」を付けるかどうかを判定できるようにする
      summary: bill.bill_content.summary?.slice(
        0,
        BILL_CARD_SUMMARY_LENGTH + 1
      ),
    },
    tags: bill.tags,
    hasPublicInterview: bill.hasPublicInterview,
    voteCounts: memberVotes ? countVotes(memberVotes.entries) : null,
  };
}
