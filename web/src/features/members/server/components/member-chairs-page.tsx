import type { Route } from "next";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TextLink } from "@/components/ui/text-link";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes } from "@/lib/routes";
import {
  listPresidingOfficers,
  type PresidingOfficer,
} from "../../shared/utils/presiding-officers";
import { MemberLink } from "./member-link";

const PAGE_TITLE = "議長・副議長一覧";

function OfficerItem({ officer }: { officer: PresidingOfficer }) {
  return (
    <li className="flex flex-col gap-0.5 border-t border-mirai-border-muted py-2 first:border-t-0 first:pt-0">
      <MemberLink memberKey={officer.key} className="w-fit text-sm">
        {officer.fullName}
      </MemberLink>
      <p className="text-xs leading-[1.7] text-mirai-text-secondary">
        {officer.from}〜{officer.to ?? ""}
      </p>
    </li>
  );
}

function OfficerList({
  label,
  officers,
}: {
  label: string;
  officers: PresidingOfficer[];
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <h3 className="text-xs font-bold text-mirai-text-muted">{label}</h3>
      {officers.length === 0 ? (
        <p className="text-xs text-mirai-text-secondary">記録なし</p>
      ) : (
        <ol className="flex flex-col">
          {officers.map((officer) => (
            <OfficerItem
              key={`${officer.key}-${officer.from}`}
              officer={officer}
            />
          ))}
        </ol>
      )}
    </div>
  );
}

/** 議長・副議長一覧（/members/chairs）。合併からの歴代の議長・副議長を任期ごとに */
export function MemberChairsPage() {
  // 古い任期から並べる（運営者の判断 2026-12-05）。任期の id は "2006-03" のような年-月なので文字の順で古い順になる
  const terms = [...listPresidingOfficers()].sort((a, b) =>
    a.roster.id.localeCompare(b.roster.id)
  );
  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="flex flex-col gap-1.5 pb-6">
          <h1 className="text-[22px] font-bold text-black leading-[1.48]">
            {PAGE_TITLE}
          </h1>
          <p className="text-xs leading-[1.7] text-mirai-text-secondary">
            平成18年3月の合併から、議長・副議長を任期ごとに並べています（古い任期から）。就任と退任の日は、会議録の議長・副議長の選挙と辞職の記録をもとにまとめました（今の任期は、会議録がまだ出ていないため、市の議員名簿と会期日程によります）。名前を選ぶと議員ごとのページを開きます。
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {terms.map(({ roster, chairs, viceChairs }) => (
            <section
              key={roster.id}
              aria-labelledby={`term-${roster.id}`}
              className="flex flex-col gap-3 rounded-md bg-white px-4 py-4"
            >
              <h2 id={`term-${roster.id}`} className="text-base font-bold">
                <TextLink
                  href={routes.sessionTerm(roster.id) as Route}
                  className="text-base"
                >
                  {roster.label}
                </TextLink>
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                <OfficerList label="議長" officers={chairs} />
                <OfficerList label="副議長" officers={viceChairs} />
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-1 rounded-md bg-white px-4 py-4 text-xs leading-[1.8] text-mirai-text-note">
          <SourceBadge
            kind="official"
            detail="会議録・議員名簿"
            className="mb-1"
          />
          {/* 出典は名前ごとに書くと長くなるので、任期ごとに重ならないようまとめてここに出す（運営者の判断 2026-12-05） */}
          <dl className="mb-2 flex flex-col gap-1.5">
            {terms.map(({ roster, chairs, viceChairs }) => (
              <div key={roster.id} className="flex flex-col">
                <dt className="font-bold text-mirai-text-secondary">
                  {roster.label}
                </dt>
                <dd>
                  {[
                    ...new Set(
                      [...chairs, ...viceChairs].flatMap((o) => o.sources)
                    ),
                  ].join("、")}
                </dd>
              </div>
            ))}
          </dl>
          <p>
            ※議長・副議長は、議員の中から選挙で選ばれ、任期は議員の任期と同じです。任期の初めから、最初の会議で議長・副議長を選ぶまでは、議長・副議長はいません。
          </p>
          <p>
            ※途中で替わったときは、本会議で辞職が許可された日に後任を選挙しています。合併後の在任特例の期は、平成18年11月17日の議会の解散で終わりました。
          </p>
          <TextLink
            href={routes.councilOrganization()}
            className="mt-1 text-xs"
          >
            議長・副議長の役目（市議会の組織）
          </TextLink>
          <TextLink href={routes.sources()} className="text-xs">
            出典の種類と読み方について
          </TextLink>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "議員一覧", href: routes.memberArchive() },
            { label: PAGE_TITLE },
          ]}
        />
      </Container>
    </div>
  );
}
