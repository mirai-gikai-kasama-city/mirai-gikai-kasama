import { OPERATOR } from "@mirai-gikai/shared/municipality";

/*
 * 運営者の情報。値は packages/shared/src/municipality.ts の OPERATOR で決める。
 * 運営者名は、フッターの「運営: …」、WebSite 構造化データの publisher
 * （app/layout.tsx）、Organization 構造化データ、議案・委員会記録の Article の
 * author が共有する（運営者は個人なので、いずれも schema.org の Person として出す）
 */
export const OPERATOR_NAME = OPERATOR.name;

/** 運営者の氏名（漢字と読み）。画面右下の連絡先の枠、フッター、トップの説明で使う */
export const OPERATOR_FULL_NAME = OPERATOR.fullName;

/** 運営者の連絡先。フッターとプライバシーポリシーに表示する */
export const OPERATOR_EMAIL = OPERATOR.email;

/**
 * 運営者の Person 構造化データ。トップページに置く。
 * 運営者名とサイトの URL だけを載せる。連絡先・SNS・ロゴなど、サイトの
 * どこにも定めていない項目は入れない
 */
export function buildOperatorJsonLd(baseUrl: string): Record<string, unknown> {
  const siteUrl = new URL("/", baseUrl).toString();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}#operator`,
    name: OPERATOR_NAME,
    url: siteUrl,
  };
}
