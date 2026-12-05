import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { FileText, MessageSquareText, Video } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { jumpTargetClassName } from "@/components/ui/jump-nav";
import { TextLink } from "@/components/ui/text-link";
import { MemberLink } from "@/features/members/server/components/member-link";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { groupDayoriEntriesByItem } from "../../shared/utils/dayori-topics";
import { questionAnchorId } from "../../shared/utils/group-questions";
import {
  alignOutlineWithItems,
  resolveMemberPageKey,
} from "../../shared/utils/question-links";
import type { QuestionLinkContext } from "../loaders/get-general-questions";
import {
  AiMinutesSummary,
  DayoriSummary,
  DayoriTopicEntries,
  DayoriTopicsNote,
} from "./dayori-summary";
import { OutlinePoints } from "./outline-points";

interface QuestionCardProps {
  record: GeneralQuestionRecord;
  context: QuestionLinkContext;
  /** 見出しの階層（一覧ページでは h4、会期ページでは h3） */
  headingLevel: "h3" | "h4";
  /** 会期まとめ・議員ページ向けの小さめ表示（要旨・PDFは省略） */
  compact?: boolean;
  /** 議員名の代わりに会期名を見出しにし、会期ページの該当箇所へリンクする（議員ページ用） */
  headingBySession?: boolean;
  /**
   * 見出しを出さない（折りたたみの見出しに会期名を出す議員ページ用）。
   * 代わりに、会期ページの該当箇所へのリンクを下に置く
   */
  hideHeading?: boolean;
}

/**
 * 議員1人の一般質問（通告）カード。
 * 質問事項を番号付きで並べ、通告書PDFの要旨があれば項目ごとに示す。
 * 録画・その日の本会議の記録・通告書PDFへの導線を下に置く
 */
export function QuestionCard({
  record,
  context,
  headingLevel,
  compact = false,
  headingBySession = false,
  hideHeading = false,
}: QuestionCardProps) {
  const Heading = headingLevel;
  const sessionAnchorHref =
    `${routes.questionSession(record.sessionKey)}#${questionAnchorId(record)}` as Route;
  const memberKey = resolveMemberPageKey({ name: record.memberName }, context);
  const answerRecordId = record.questionDate
    ? context.answerRecordIdByDate.get(record.questionDate)
    : undefined;
  const alignedOutline = compact ? null : alignOutlineWithItems(record);
  // 議会だよりの問と答を題ごとに分ける（分けられないときは、今までどおり1つにまとめて出す）
  const dayoriGroups =
    !compact && record.dayoriSummary
      ? groupDayoriEntriesByItem(
          record.items,
          record.dayoriSummary,
          record.dayoriEntryTopics
        )
      : null;
  const minutesTopicItems = new Set(
    record.minutesSummary?.topics.map((t) => t.item) ?? []
  );
  const unalignedOutline =
    !compact && !alignedOutline && record.outline ? record.outline : null;
  const unalignedPointCount =
    unalignedOutline?.reduce((sum, item) => sum + item.points.length, 0) ?? 0;
  // 公式サイトに通告書PDFが無い会期は、開示請求で交付を受けた通告書から要旨を起こしている
  const outlineFromDisclosure =
    !compact &&
    record.outline !== null &&
    record.outlineSource === "disclosure";

  return (
    <article
      id={headingBySession ? undefined : questionAnchorId(record)}
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-mirai-border bg-white",
        compact ? "p-3.5" : "p-4 md:p-5",
        !headingBySession && jumpTargetClassName
      )}
    >
      {!hideHeading && (
        <header className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          {!headingBySession && (
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-mirai-surface-key text-xs font-bold text-primary-accent">
              {record.order}
              <span className="sr-only">番目</span>
            </span>
          )}
          <Heading className="text-base font-bold leading-[1.5] text-mirai-text">
            {headingBySession ? (
              <Link href={sessionAnchorHref} className="hover:underline">
                {record.sessionName}
              </Link>
            ) : (
              <MemberLink memberKey={memberKey} className="text-mirai-text">
                {record.memberName} 議員
              </MemberLink>
            )}
          </Heading>
          {record.isRepresentative && record.faction && (
            <Badge variant="muted">代表質問（{record.faction}）</Badge>
          )}
          {record.format && !compact && (
            <span className="text-xs text-mirai-text-muted">
              {record.format}
            </span>
          )}
        </header>
      )}

      <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm leading-[1.7] text-mirai-text">
        {record.items.map((item, index) => {
          const outlineItem = alignedOutline?.[index];
          const dayoriEntries = dayoriGroups?.[index]?.entries;
          return (
            <li key={`${index}-${item}`}>
              <span className="font-medium">{item}</span>
              {outlineItem && outlineItem.points.length > 0 && (
                <div className="mt-1">
                  <OutlinePoints points={outlineItem.points} muted />
                </div>
              )}
              {dayoriEntries && dayoriEntries.length > 0 && (
                <DayoriTopicEntries entries={dayoriEntries} />
              )}
              {dayoriEntries &&
                dayoriEntries.length === 0 &&
                !minutesTopicItems.has(item) && (
                  <p className="mt-1 text-xs text-mirai-text-muted">
                    この題だけの問と答は、議会だよりにはありません（ほかの題の問と答にまとめて載っていることがあります）
                  </p>
                )}
            </li>
          );
        })}
      </ol>

      {dayoriGroups && record.dayoriSummary && (
        <DayoriTopicsNote
          summary={record.dayoriSummary}
          multipleItems={record.items.length > 1}
        />
      )}

      {/* 要旨の区切りが公式ページの項目と合わないときは、PDFの並びのまま別枠で示す */}
      {unalignedOutline && unalignedPointCount > 0 && (
        <details className="rounded-md bg-mirai-surface px-3 py-2 text-[13px] text-mirai-text-secondary">
          <summary className="cursor-pointer font-medium text-mirai-text">
            通告書に書かれた要旨（{unalignedPointCount}点）
          </summary>
          <ul className="mt-2 flex flex-col gap-2">
            {unalignedOutline.map((item, index) => (
              <li key={`${index}-${item.title}`}>
                {item.title && (
                  <p className="font-medium text-mirai-text">{item.title}</p>
                )}
                <OutlinePoints points={item.points} />
              </li>
            ))}
          </ul>
        </details>
      )}

      {!compact && record.dayoriSummary && !dayoriGroups && (
        <DayoriSummary summary={record.dayoriSummary} />
      )}
      {!compact && record.minutesSummary && (
        <AiMinutesSummary summary={record.minutesSummary} />
      )}

      {(hideHeading ||
        record.videoUrl ||
        record.minutesUrl ||
        answerRecordId ||
        record.pdfUrl ||
        outlineFromDisclosure ||
        record.itemsSource) && (
        <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          {hideHeading && (
            <TextLink href={sessionAnchorHref}>
              <MessageSquareText aria-hidden className="size-3.5" />
              会期のページで見る
            </TextLink>
          )}
          {record.videoUrl && (
            <TextLink external href={record.videoUrl}>
              <Video aria-hidden className="size-3.5" />
              録画を見る
            </TextLink>
          )}
          {record.minutesUrl && (
            <TextLink external href={record.minutesUrl}>
              <FileText aria-hidden className="size-3.5" />
              公式の会議録（質問と答弁の全文）
            </TextLink>
          )}
          {answerRecordId && (
            <TextLink href={routes.committeeMeeting(answerRecordId) as Route}>
              <MessageSquareText aria-hidden className="size-3.5" />
              この日の本会議の記録（答弁の要約）
            </TextLink>
          )}
          {record.pdfUrl && !compact && (
            <TextLink external href={record.pdfUrl}>
              <FileText aria-hidden className="size-3.5" />
              通告書（PDF）
            </TextLink>
          )}
          {outlineFromDisclosure && (
            <SourceBadge kind="disclosure" detail="要旨は通告書の写しから" />
          )}
          {record.itemsSource === "minutes" && !compact && (
            <SourceBadge kind="official" detail="質問事項は会議録から" />
          )}
          {record.itemsSource === "dayori" && !compact && (
            <SourceBadge
              kind="official"
              detail="質問事項は議会だよりの見出しから（議会だよりに無い題は会議録から）"
            />
          )}
        </footer>
      )}
    </article>
  );
}
