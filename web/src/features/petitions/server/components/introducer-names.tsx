import type { Route } from "next";
import { Fragment } from "react";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { toIntroducerName } from "../../shared/utils/petition-introducers";

/**
 * 紹介議員の名前を文書表の並び順に「、」でつないで出す。議員ページがある人はリンクにし、
 * 手本の議員データにいない名前は添え書きを付けてリンクにしない
 */
export function IntroducerNames({ names }: { names: readonly string[] }) {
  return (
    <>
      {names.map(toIntroducerName).map((item, index) => (
        <Fragment key={item.name}>
          {index > 0 && "、"}
          {item.memberKey ? (
            <TextLink
              href={routes.memberDetail(item.memberKey) as Route}
              className="inline font-medium"
            >
              {item.name}
            </TextLink>
          ) : (
            <span>
              {item.name}
              {item.suffix}
            </span>
          )}
        </Fragment>
      ))}
    </>
  );
}
