/** 「そもそもを知るページ」の図（二元代表制の図、国と地方のくらべ） */
import type { LucideIcon } from "lucide-react";
import { Landmark, UserRound, UsersRound } from "lucide-react";
import type { ReactNode } from "react";

/**
 * 下向きの太い矢印（選挙で選ぶ）。上の枝分かれの線から続けて描く（線の太さは 4px でそろえる）。
 * 言葉の札は線の上に重ねる
 */
function DownArrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center pb-1">
      <div className="h-3 w-1 bg-primary-accent" />
      <span className="rounded-full border-2 border-primary-accent bg-white px-2.5 py-0.5 text-xs font-bold text-primary-accent">
        {label}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 40"
        className="h-10 w-6 text-primary-accent"
      >
        <path d="M12 0v28" stroke="currentColor" strokeWidth="4" />
        <path d="M2 24l10 14 10-14z" fill="currentColor" />
      </svg>
    </div>
  );
}

/** 市長と市議会のあいだの横向きの矢印。左端が市長、右端が市議会（上の箱の並びと同じ） */
function SideArrow({
  label,
  toward,
}: {
  label: string;
  toward: "council" | "mayor";
}) {
  // 市議会は右にあるので、市議会へ向かう矢印は右向き
  const pointsRight = toward === "council";
  const head = pointsRight ? "M28 0l12 8-12 8z" : "M12 0L0 8l12 8z";
  return (
    <div className="flex flex-col gap-1">
      <span className="text-center text-xs font-bold text-mirai-text">
        {label}
      </span>
      <div className="flex items-center gap-2 text-[11px] text-mirai-text-secondary">
        <span className="shrink-0">市長</span>
        <div className="relative flex flex-1 items-center">
          <div
            className={`h-1 flex-1 bg-mirai-text-secondary ${pointsRight ? "mr-2" : "ml-2"}`}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 40 16"
            className={`absolute h-4 w-10 text-mirai-text-secondary ${pointsRight ? "right-0" : "left-0"}`}
          >
            <path d={head} fill="currentColor" />
          </svg>
        </div>
        <span className="shrink-0">市議会</span>
      </div>
    </div>
  );
}

/** 図の中の、市議会・市長の箱 */
function RoleCard({
  icon: Icon,
  name,
  members,
  kind,
  highlight,
}: {
  icon: LucideIcon;
  name: string;
  members: string;
  kind: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-1.5 rounded-xl border-2 bg-white px-2 py-4 text-center ${highlight ? "border-primary-accent" : "border-mirai-border"}`}
    >
      <Icon
        aria-hidden="true"
        className={`h-8 w-8 ${highlight ? "text-primary-accent" : "text-mirai-text-secondary"}`}
      />
      <span className="text-lg font-bold leading-tight text-mirai-text">
        {name}
      </span>
      <span className="text-xs text-mirai-text-secondary">{members}</span>
      <span
        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${highlight ? "bg-mirai-surface-key text-mirai-text" : "bg-mirai-surface text-mirai-text"}`}
      >
        {kind}
      </span>
    </div>
  );
}

/**
 * 市民が市長と議員をそれぞれ選挙で選ぶ（二元代表制）関係の図。左が市長、右が市議会。
 * 「決める」「実行する」は書かない（市長が決めることもあるため。運営者の判断 2026-12-05）。
 * スマホ幅（約340px）でも2列のまま読めるよう、文字は短くしている
 */
export function TwoRepresentativesDiagram() {
  return (
    <figure className="flex flex-col gap-1 rounded-xl bg-mirai-surface px-3 py-5 md:px-6">
      <span className="pb-3 text-center text-sm font-bold text-mirai-text-secondary">
        地方のしくみ：二元代表制
      </span>
      {/* 市民から1本の線が下りて左右に分かれ、市長と市議会へ向かう。間を空けないよう gap の無い枠に入れる */}
      <div className="flex flex-col">
        <div className="mx-auto flex items-center gap-2 rounded-full border-2 border-mirai-border bg-white px-6 py-2">
          <UsersRound aria-hidden="true" className="h-6 w-6 text-mirai-text" />
          <span className="text-lg font-bold text-mirai-text">市民</span>
        </div>
        <div className="mx-auto h-4 w-1 bg-primary-accent" />
        {/* 横の線: 左の列の真ん中から右の列の真ん中まで（列の間の gap-3 の半分ずつはみ出してつなぐ） */}
        <div aria-hidden="true" className="grid grid-cols-2 gap-3">
          <div className="-mr-1.5 ml-[calc(50%-2px)] h-1 bg-primary-accent" />
          <div className="mr-[calc(50%-2px)] -ml-1.5 h-1 bg-primary-accent" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <DownArrow label="選挙で選ぶ" />
          <DownArrow label="選挙で選ぶ" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <RoleCard
          icon={UserRound}
          name="市長"
          members="1人"
          kind="執行機関"
        />
        <RoleCard
          icon={Landmark}
          name="市議会"
          members="議員の集まり"
          kind="議決機関"
          highlight
        />
      </div>

      <div className="mt-3 flex flex-col gap-3 rounded-xl bg-white px-3 py-3">
        <SideArrow label="議案（予算・条例など）を出す" toward="council" />
        <SideArrow label="議決する・一般質問でただす" toward="mayor" />
      </div>

      <figcaption className="pt-3 text-center text-xs leading-relaxed text-mirai-text-secondary">
        市長と議員は、どちらも市民が選挙で選ぶ代表です。
        <br />
        教育委員会なども、市長と同じく執行機関です。
      </figcaption>
    </figure>
  );
}

/** 小さな図の中の箱 */
function MiniBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border-2 border-mirai-border bg-white px-2 py-1.5 text-center text-sm font-bold leading-tight text-mirai-text">
      {children}
    </div>
  );
}

/** 小さな図の中の下向き矢印と、その横の言葉 */
function MiniArrow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-1 py-1 text-xs font-bold text-primary-accent">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 24"
        className="h-5 w-3.5 text-primary-accent"
      >
        <path d="M8 0v15" stroke="currentColor" strokeWidth="3" />
        <path d="M1 13l7 10 7-10z" fill="currentColor" />
      </svg>
      {label}
    </div>
  );
}

/** 国（議院内閣制）と地方（二元代表制）の、選ばれ方の図と、ちがいの表 */
export function SystemComparison() {
  const rows = [
    {
      point: "選挙で選ぶ人",
      national: "国会議員だけ",
      local: "議員と市長の両方",
    },
    {
      point: "トップの選ばれ方",
      national: "国会が総理大臣を指名する",
      local: "市民が市長を直接選ぶ",
    },
    {
      point: "議会とトップの関係",
      national: "国会の多数派が内閣をつくり、一体で動く",
      local: "それぞれ市民に選ばれ、独立してチェックし合う",
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <figure className="flex flex-col rounded-xl bg-mirai-surface px-3 py-4">
          <figcaption className="pb-3 text-center text-sm font-bold text-mirai-text-secondary">
            国：議院内閣制
          </figcaption>
          <MiniBox>国民</MiniBox>
          <MiniArrow label="選挙" />
          <MiniBox>国会議員</MiniBox>
          <MiniArrow label="国会が指名" />
          <MiniBox>総理大臣</MiniBox>
        </figure>
        <figure className="flex flex-col rounded-xl border-2 border-primary-accent bg-mirai-surface px-3 py-4">
          <figcaption className="pb-3 text-center text-sm font-bold text-primary-accent">
            地方：二元代表制
          </figcaption>
          <MiniBox>市民</MiniBox>
          <div className="grid grid-cols-2 gap-1.5">
            <MiniArrow label="選挙" />
            <MiniArrow label="選挙" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <MiniBox>市長</MiniBox>
            <MiniBox>議員</MiniBox>
          </div>
          <p className="pt-3 text-center text-xs leading-relaxed text-mirai-text-secondary">
            どちらも直接選ぶ
          </p>
        </figure>
      </div>

      <table className="w-full table-fixed border-collapse text-sm leading-relaxed">
        <thead>
          <tr className="text-xs text-mirai-text-secondary">
            <th scope="col" className="w-[28%] pb-2 text-left font-normal">
              <span className="sr-only">くらべること</span>
            </th>
            <th scope="col" className="pb-2 text-left font-bold">
              国
            </th>
            <th
              scope="col"
              className="pb-2 text-left font-bold text-primary-accent"
            >
              地方（笠間市）
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.point} className="border-t border-mirai-border-muted">
              <th
                scope="row"
                className="py-2.5 pr-2 text-left align-top text-xs font-bold text-mirai-text-secondary"
              >
                {row.point}
              </th>
              <td className="py-2.5 pr-2 align-top text-mirai-text">
                {row.national}
              </td>
              <td className="py-2.5 align-top text-mirai-text">{row.local}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
