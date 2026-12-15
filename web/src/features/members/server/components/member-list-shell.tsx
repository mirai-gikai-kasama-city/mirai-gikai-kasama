import {
  COUNCIL_NAME,
  OFFICIAL_SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TextLink } from "@/components/ui/text-link";
import { COUNCIL_TERMS } from "@/features/general-questions/shared/utils/council-terms";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  ROSTER_AS_OF,
  ROSTER_SOURCES,
  VACANT_SEATS,
} from "../../shared/data/member-profiles";
import { NO_FACTION_LABEL } from "../../shared/utils/group-members";
import {
  availableViews,
  type MemberListView,
  memberListHref,
} from "../../shared/utils/member-list-href";
import { CURRENT_TERM_ID } from "../../shared/utils/term-rosters";

export type { MemberListView };

const VIEWS: { view: MemberListView; label: string; verb: string }[] = [
  { view: "seat", label: "議席番号順", verb: "並べています" },
  { view: "faction", label: "党派・会派ごと", verb: "まとめています" },
  { view: "committee", label: "所属委員会ごと", verb: "まとめています" },
];

const CHIP_CLASS =
  "inline-flex rounded-full border px-3 py-1.5 text-xs font-medium transition-colors";
const CHIP_CURRENT = "border-primary-accent bg-primary-accent text-white";
const CHIP_OTHER =
  "border-mirai-border bg-white text-mirai-text hover:bg-muted/50";

interface MemberListShellProps {
  view: MemberListView;
  /** パンくずの最後に出す名前（見出しはどの見せ方でも「議員一覧」） */
  title: string;
  /** 冒頭の文の出だし（任期と並べ方）に続ける文。無ければ出だしだけ */
  lead?: string;
  /** 任期の id（既定は今の任期） */
  termId?: string;
  children: ReactNode;
}

/** 議員一覧の3つの見せ方に共通する枠（見出し・任期と見せ方の切り替え・注記・パンくず） */
export function MemberListShell({
  view,
  title,
  lead,
  termId = CURRENT_TERM_ID,
  children,
}: MemberListShellProps) {
  const isCurrent = termId === CURRENT_TERM_ID;
  const isTop = view === "seat" && isCurrent;
  const views = availableViews(termId);
  const termLabel =
    COUNCIL_TERMS.find((term) => term.id === termId)?.shortLabel ?? "";
  const viewItem = VIEWS.find((item) => item.view === view) ?? VIEWS[0];
  // 任期を切り替えるときは、その任期で出せる見せ方なら同じ見せ方のまま移る
  const hrefForTerm = (id: string) =>
    memberListHref(availableViews(id).includes(view) ? view : "seat", id);

  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="pb-4">
          <h1 className="text-[22px] font-bold text-black leading-[1.48]">
            議員一覧
          </h1>
        </div>

        <nav aria-label="任期" className="mb-3">
          <p className="mb-1.5 text-xs font-bold text-mirai-text-muted">
            任期を選ぶ
          </p>
          <ul className="flex flex-wrap gap-2">
            {COUNCIL_TERMS.map((term) => {
              const current = term.id === termId;
              return (
                <li key={term.id}>
                  <Link
                    href={hrefForTerm(term.id) as Route}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      CHIP_CLASS,
                      current ? CHIP_CURRENT : CHIP_OTHER
                    )}
                  >
                    {term.shortLabel}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <nav aria-label="議員一覧の見せ方" className="mb-4">
          <p className="mb-1.5 text-xs font-bold text-mirai-text-muted">
            並べ方
          </p>
          <ul className="flex flex-wrap gap-2">
            {VIEWS.filter((item) => views.includes(item.view)).map((item) => {
              const current = item.view === view;
              return (
                <li key={item.view}>
                  <Link
                    href={memberListHref(item.view, termId) as Route}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      CHIP_CLASS,
                      current ? CHIP_CURRENT : CHIP_OTHER
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {!views.includes("faction") && (
            <p className="mt-1.5 text-xs text-mirai-text-muted">
              この任期は会派を書いた資料がそろっていないため、党派・会派ごとの並べ方はありません。
            </p>
          )}
        </nav>

        {/* 冒頭の文は、任期と並べ方を選ぶ欄の下に置く。出だしは選んでいるタブの文字に合わせる */}
        <p className="mb-6 text-xs text-mirai-text-secondary">
          {COUNCIL_NAME}の<strong>「{termLabel}」</strong>の議員を、
          <strong>「{viewItem.label}」</strong>に{viewItem.verb}。{lead}
        </p>

        {children}

        <div className="mt-10 flex flex-col gap-1 rounded-md bg-white px-4 py-4 text-xs leading-[1.8] text-mirai-text-note">
          <SourceBadge
            kind="official"
            detail="議員名簿・議会だより・会議録"
            className="mb-1"
          />
          {isCurrent ? (
            <>
              <p>
                ※今の任期の議員を載せています（{ROSTER_AS_OF}
                現在の公式名簿より）。前の任期の議員は、上の「任期を選ぶ」から見られます。議席
                {VACANT_SEATS.join("番・")}番は欠員です。
              </p>
              <p>
                ※氏名・ふりがな・党派・会派・役職・所属委員会は公式名簿のとおりです。党派・会派は名簿の「党派「所属会派」」の欄で、空欄の議員は「
                {NO_FACTION_LABEL}」としています。
              </p>
            </>
          ) : (
            <p>
              ※前の任期の議員は、会議録（議長・副議長の選挙、議席の指定、委員の選任、一般質問の冒頭の名乗りなど）と議会だより（委員会の紹介・会派別名簿）から起こしています。資料に無い項目は「記録なし」としています。
            </p>
          )}
          <p>
            ※賛否が分かれた議案での賛否と一般質問は、議員ごとのページで確認できます。
          </p>
          {isCurrent && (
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              {ROSTER_SOURCES.map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-accent underline underline-offset-[3px] hover:opacity-70"
                >
                  {source.label}（{OFFICIAL_SITE_NAME}）
                </a>
              ))}
            </div>
          )}
          <TextLink href={routes.sources()} className="mt-1 text-xs">
            出典の種類と読み方について
          </TextLink>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={
            isTop
              ? [{ label: "TOP", href: routes.home() }, { label: "議員一覧" }]
              : [
                  { label: "TOP", href: routes.home() },
                  { label: "議員一覧", href: routes.memberArchive() },
                  { label: title },
                ]
          }
        />
      </Container>
    </div>
  );
}
