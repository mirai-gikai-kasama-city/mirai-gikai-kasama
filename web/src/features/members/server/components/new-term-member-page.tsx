import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NEW_TERM_ID } from "@/features/general-questions/shared/utils/council-terms";
import { routes } from "@/lib/routes";
import { NEW_TERM_PREPARING_MESSAGE } from "../../shared/data/new-term";
import { MemberTermNav } from "./member-term-nav";

/**
 * 新しい任期（令和8年12月24日〜）の議員一覧（/members/terms/2026-12）。
 * 名簿がまだ無いので、任期の切り替えのボタンと「準備中」の文だけを出す
 */
export function NewTermMemberPage() {
  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="pb-4">
          <h1 className="text-[22px] font-bold text-black leading-[1.48]">
            議員一覧
          </h1>
        </div>

        <MemberTermNav termId={NEW_TERM_ID} view="seat" />

        <p className="mt-6 rounded-md bg-white px-4 py-6 text-sm leading-[1.8] text-mirai-text">
          {NEW_TERM_PREPARING_MESSAGE}
        </p>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "議員一覧", href: routes.memberArchive() },
            { label: "今の任期（準備中）" },
          ]}
        />
      </Container>
    </div>
  );
}
