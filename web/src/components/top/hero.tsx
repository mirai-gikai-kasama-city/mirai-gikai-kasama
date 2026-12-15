import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import Image from "next/image";
import {
  type HeaderSessionLink,
  QuickNavLinks,
} from "@/components/header/header-client";
import { Container } from "@/components/layouts/container";

export function Hero({ sessions }: { sessions: HeaderSessionLink[] }) {
  return (
    // data-top-hero: TOPではヘッダー2段目のボタンを隠し、見出しの下に出す（globals.css）
    <div data-top-hero className="w-full bg-mirai-surface-key md:rounded-lg">
      {/* md未満は固定ヘッダー（TOPではボタン行を隠して1段）に見出しが隠れないよう
          ヘッダー高ぶんの上余白を確保する。md以上はmain-layoutのmtが効く */}
      <div className="relative overflow-hidden pt-24 pb-12 md:pt-14 md:pb-16">
        {/* 丘の連なりの背景画像（装飾）。空の部分が見出しの後ろに来るよう上端にそろえる */}
        <Image
          src="/img/hero_background.png"
          alt=""
          aria-hidden
          fill
          priority
          sizes="(min-width: 768px) 700px, 100vw"
          className="pointer-events-none object-cover object-top"
        />
        <Container>
          <div className="relative flex flex-col gap-6">
            {/* 文節単位のinline-blockで、拡大フォント環境でも語の途中で折り返さないようにする */}
            <h1 className="font-bold text-2xl md:text-3xl leading-relaxed text-mirai-text">
              <span className="inline-block">合併から20年。</span>
              <br />
              <span className="inline-block">{COUNCIL_NAME}の</span>
              <span className="inline-block">20年分の情報を</span>
              <span className="inline-block">詰め込みました。</span>
              <br />
              <span className="inline-block">できるだけ</span>
              <span className="inline-block">見やすく整理し、</span>
              <span className="inline-block">説明します。</span>
            </h1>
            {/* 主要ページへのボタン（lg未満。lg以上はヘッダーにテキストリンクがある） */}
            <nav
              className="flex flex-wrap items-center gap-1.5 lg:hidden"
              aria-label="クイックナビゲーション"
            >
              <QuickNavLinks sessions={sessions} />
            </nav>
          </div>
        </Container>
      </div>
    </div>
  );
}
