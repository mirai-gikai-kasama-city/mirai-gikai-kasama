import Image from "next/image";
import { RubySafeLineClamp } from "@/components/ruby-safe-line-clamp";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { AI_FEATURES_ENABLED } from "@/config/ai-features";
import { formatDateWithDots } from "@/lib/utils/date";
import type { BillCardItem, BillWithContent } from "../../../shared/types";
import {
  BILL_CARD_SUMMARY_LENGTH,
  toBillCardItem,
} from "../../../shared/utils/bill-card-item";
import { isDefaultThumbnail } from "../../../shared/utils/bill-cover";
import { withBillDateLabel } from "../../../shared/utils/bill-status";
import { formatVoteCounts } from "../../../shared/utils/member-votes";
import { ReviewCompleteBadge } from "../bill-detail/review-status-banner";
import { BillCover } from "./bill-cover";
import { BillStatusBadge } from "./bill-status-badge";
import { BillTag } from "./bill-tag";

interface BillCardProps {
  bill: BillWithContent;
}

export function BillCard({ bill }: BillCardProps) {
  return <BillCardView bill={toBillCardItem(bill)} />;
}

/** カードの表示に使う項目だけを受け取る版。件数の多い一覧をブラウザ側で描画するときに使う */
export function BillCardView({ bill }: { bill: BillCardItem }) {
  const showInterviewBadge = AI_FEATURES_ENABLED && bill.hasPublicInterview;
  const displayTitle = bill.bill_content?.title;
  const summary = bill.bill_content?.summary;
  const voteLabel = bill.voteCounts
    ? formatVoteCounts(bill.voteCounts.yes, bill.voteCounts.no)
    : null;

  return (
    <Card className="border border-mirai-border hover:bg-muted/50 transition-colors relative overflow-hidden max-w-[634px]">
      <div className="flex flex-col">
        {/* 注目バッジエリア（サムネイル領域は動的カバー含め常に表示されるため常に絶対配置）。
            カバーが低い（h-24）ので、左上に置くと番号の接頭辞（議案・認定）に重なる。
            カバーの文字は左寄せなので、空いている右上に置く */}
        {bill.is_featured && (
          <div className="absolute top-3 right-3 z-1">
            <span className="inline-flex items-center justify-center px-3 py-0.5 text-xs font-bold text-white bg-primary rounded-md">
              注目
            </span>
          </div>
        )}

        {/* サムネイル領域: 個別差し替え画像があればそれを表示、無ければ動的カバー(BillCover)を表示 */}
        <div className="relative w-full h-24 md:h-28">
          {isDefaultThumbnail(bill.thumbnail_url) ? (
            <BillCover bill={bill} />
          ) : (
            bill.thumbnail_url && (
              <Image
                src={bill.thumbnail_url}
                alt={bill.name}
                fill
                className="object-cover"
                sizes="100vw"
              />
            )
          )}
        </div>

        {/* コンテンツエリア */}
        <div className="flex-1">
          <CardHeader>
            <div className="flex flex-col gap-3">
              <CardTitle className="text-xl/7 md:text-2xl/8 tracking-normal">
                {displayTitle}
                {bill.is_review_completed && (
                  <>
                    {" "}
                    <ReviewCompleteBadge />
                  </>
                )}
              </CardTitle>
              <div className="flex flex-row flex-wrap items-center gap-x-4 gap-y-2">
                <BillStatusBadge
                  status={bill.status}
                  statusNote={bill.status_note}
                  className="w-fit"
                />
                {voteLabel && (
                  <Badge variant="light" className="w-fit">
                    {voteLabel.text}
                  </Badge>
                )}
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  {bill.submitted_date && (
                    <time className="whitespace-nowrap">
                      {withBillDateLabel(
                        formatDateWithDots(bill.submitted_date),
                        bill.status,
                        bill.status_note
                      )}
                    </time>
                  )}
                </div>
              </div>
              <RubySafeLineClamp
                text={summary}
                maxLength={BILL_CARD_SUMMARY_LENGTH}
                lineClamp={4}
                className="text-sm leading-relaxed"
              />
              {/* タグ表示 */}
              {(bill.tags.length > 0 || showInterviewBadge) && (
                <div className="flex flex-wrap gap-3">
                  {bill.tags.map((tag) => (
                    <BillTag key={tag.id} tag={tag} />
                  ))}
                  {showInterviewBadge && (
                    <span className="inline-flex items-center justify-center px-3 py-1 text-xs font-medium text-primary-accent bg-mirai-surface-key-subtle rounded-md">
                      AIインタビュー受付中
                    </span>
                  )}
                </div>
              )}
            </div>
          </CardHeader>
        </div>
      </div>
    </Card>
  );
}
