import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { getBillsLite } from "@/features/bills/server/loaders/get-bills";
import { getDietSessionArchive } from "@/features/bills/server/loaders/get-diet-session-archive";
import { routes } from "@/lib/routes";
import { SearchClient } from "../../client/components/search-client";
import { buildSearchItems } from "../../shared/utils/build-search-items";
import { buildTermIdBySessionId } from "../../shared/utils/term-proposer";
import { SessionTermList } from "./session-term-list";

/**
 * 議案をキーワードで検索するページ
 *
 * 検索対象データはgetBillsLite()（キャッシュ済み）から軽量化して作り、
 * 実際の絞り込みはSearchClient（Client Component）側で行う。
 * 「タグで探す」の下に「任期・会期で探す」（任期ごとに会期を並べ、会期の議案一覧へ送る）を載せる。
 * 任期ごとのまとめの提出者ごとの件数からは ?term=&proposer= 付きで来る（SearchClient が読む）
 */
export async function SearchPage() {
  const [bills, sessions] = await Promise.all([
    getBillsLite(),
    getDietSessionArchive(),
  ]);
  const items = buildSearchItems(
    bills,
    buildTermIdBySessionId(sessions.map((item) => item.session))
  );

  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="flex flex-col gap-1.5 pb-8">
          <h1 className="text-[22px] font-bold text-black leading-[1.48]">
            議案を検索
          </h1>
          <p className="text-xs text-mirai-text-secondary">
            {COUNCIL_NAME}
            に提出された議案を、キーワード・テーマ・タグから探せます。
          </p>
        </div>

        <SearchClient items={items}>
          <SessionTermList items={sessions} />
        </SearchClient>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "議案を検索" },
          ]}
        />
      </Container>
    </div>
  );
}
