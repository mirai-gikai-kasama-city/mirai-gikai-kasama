import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/routes";
import { SITE_NAME } from "@/lib/seo/share-metadata";

/**
 * デスクトップメニュー: ロゴ (画面左上)
 */
export function DesktopMenuLogo() {
  return (
    <Link
      href={routes.home()}
      className="fixed top-6 left-6 z-50 flex items-center gap-6 hover:opacity-90 transition-opacity"
    >
      {/* ロゴ */}
      <div className="relative w-[116px] h-[98.38px]">
        <Image
          src="/img/logo.svg"
          alt={`${SITE_NAME}ロゴ`}
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* テキスト */}
      <div className="flex flex-col gap-1.5">
        <h1
          className="font-extrabold text-black"
          style={{
            fontSize: "36px",
            lineHeight: "1em",
            letterSpacing: "0.1em",
          }}
        >
          {SITE_NAME}
        </h1>
        <p
          className="font-bold text-black"
          style={{
            fontSize: "16px",
            lineHeight: "2em",
          }}
        >
          {COUNCIL_NAME}の議論を分かりやすく
        </p>
      </div>
    </Link>
  );
}
