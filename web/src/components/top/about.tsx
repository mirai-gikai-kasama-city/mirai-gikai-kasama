import { COUNCIL_NAME, SITE_NAME } from "@mirai-gikai/shared/municipality";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { OPERATOR_FULL_NAME } from "@/lib/seo/operator-json-ld";

export function About() {
  return (
    <div id="about" className="py-10 scroll-mt-24">
      <div className="flex flex-col gap-4">
        {/* ヘッダー */}
        <SectionHeading>{SITE_NAME}とは</SectionHeading>

        {/* コンテンツ */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-bold leading-[43.2px]">
              {COUNCIL_NAME}でのことを
              <br />
              できる限り分かりやすく
            </h3>
            <p className="text-[15px] leading-[28px] text-black">
              {SITE_NAME}は、{COUNCIL_NAME}
              でどんなことが行われてきたか、分かりやすく伝えるプラットフォームです。合併から20年、これまでの市議会の歩みと現在地を市民に届けることを目指して、継続的にアップデートしていきます。
            </p>
            <p className="text-[15px] leading-[28px] text-black">
              {`このサイトは${OPERATOR_FULL_NAME}が運営しています。`}
            </p>
            <TextLink href={routes.sources()} className="text-sm">
              情報のもと（出典）について
            </TextLink>
          </div>
        </div>
      </div>
    </div>
  );
}
