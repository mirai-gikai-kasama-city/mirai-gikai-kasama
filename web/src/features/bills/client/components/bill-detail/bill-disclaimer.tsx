import { COUNCIL_NAME, SITE_NAME } from "@mirai-gikai/shared/municipality";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

export function BillDisclaimer() {
  return (
    <div className="space-y-6 pt-4 pb-10">
      {/* データの出典について */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-black">掲載コンテンツについて</h3>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          掲載されている議案情報は、{COUNCIL_NAME}
          の議会だより・本会議の会議録・委員会の記録などの公開情報を基に、
          {SITE_NAME}
          の運営者がAIを活用しながら背景情報を整理したものです。具体的に何をもとにしているかは、ページ上部の「この議案の情報のもと」と本文末尾の「出典」に示しています。
        </p>
        <TextLink href={routes.sources()} className="text-xs">
          出典の種類と読み方について
        </TextLink>
      </div>

      {/* 掲載コンテンツについての免責事項 */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-black">免責事項</h3>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          本サイトで公開する情報は、可能な限り正確かつ最新の情報を反映するよう努めていますが、その正確性・完全性・即時性について保証するものではありません。また、解説文はAIを使って作成しており、不正確または誤解を招く内容を含む可能性があります。正確な情報は、公式文書や一次資料をご確認ください。
        </p>
      </div>
    </div>
  );
}
