import {
  COUNCIL_NAME,
  NEWSLETTER_NAME,
} from "@mirai-gikai/shared/municipality";
import { SourceNote } from "@/components/ui/source-note";
import { TextLink } from "@/components/ui/text-link";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes } from "@/lib/routes";

/**
 * 一般質問とは何か（一覧・会期ページの冒頭で共通に使う説明）と、このページのもとの資料。
 * withSearchGuide は検索のある一覧ページだけで使う（会期ページには検索が無い）
 */
export function QuestionIntro({
  withSearchGuide = false,
}: {
  withSearchGuide?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm leading-relaxed text-mirai-text-secondary">
        一般質問は、定例会ごとに設けられている場で、議員が市長や市の担当部署に対して市政全般について質問できます。
        {withSearchGuide &&
          "ここでは一般質問の検索ができます。キーワード、テーマ、議員、任期・会期で探すことができます。"}
      </p>
      <SourceBadge kind="official" detail="一般質問通告" className="bg-white" />
    </div>
  );
}

/** 出典と注意書き */
export function QuestionSourceNote() {
  return (
    <SourceNote>
      質問する内容は事前に「通告」されます。 質問者と質問事項は、{COUNCIL_NAME}
      が公開している「一般質問通告」の内容をそのまま載せています。
      通告が公開されていない平成26年8月までの分は、議会だよりの見出し（無ければ会議録の題）を載せています。
      問と答の要約は、{NEWSLETTER_NAME}
      の一般質問のページ（議会がまとめたもの）をそのまま写したものです。議会だよりがまだ出ていない定例会の分は、出た後に足します。
      議会だよりに要約が載っていない題だけは、会議録をもとにAIで要約し、「AIによる要約」と示しています。評価はしていません。
      実際の質問・答弁の内容は、各質問のリンクから公式の会議録や録画をご確認ください。
      <TextLink href={routes.sources()} className="ml-1">
        出典の種類と読み方について
      </TextLink>
    </SourceNote>
  );
}
