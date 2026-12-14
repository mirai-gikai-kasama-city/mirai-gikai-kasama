import { SourceBadge } from "@/features/sources/shared/components/source-badge";

/**
 * 市長が出した議案への賛否の、数え方の説明と出典（議員ページと任期ごとのまとめで同じ文を出す）
 */
export function MayorBillVotesNote() {
  return (
    <div className="flex flex-col gap-1 text-xs leading-[1.8] text-mirai-text-note">
      <p>
        ※市長が議会に出した議案のうち、採決があったものを数えています。議会だより第44号（平成28年12月の定例会の分）からの記録です。審査請求に関する諮問は含めていません。
      </p>
      <p>
        ※賛成率は、賛成
        ÷（賛成＋反対）です。欠席したもの、議長として採決に加わらなかったもの、会議録で確かめられなかったもの（不明）は、分母に入れていません。賛否が分かれたのに議員ごとの記録が無い採決は、出席した議員を「不明」に数えています。反対した議員がいなかった議案は、出席した議員を賛成に数えています。
      </p>
      <p>
        ※議会だよりの賛否一覧と会議録が食い違うときは、会議録に合わせました。
      </p>
      <p>
        ※賛成率は議員の評価を示すものではありません。個々の議案の内容と併せてご覧ください。
      </p>
      <p>議会だより・会議録をもとにまとめました。</p>
      <SourceBadge
        kind="official"
        detail="議会だより・会議録"
        className="mt-1 bg-white"
      />
    </div>
  );
}
