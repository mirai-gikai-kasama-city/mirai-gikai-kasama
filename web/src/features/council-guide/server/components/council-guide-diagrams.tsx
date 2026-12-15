/** 「そもそもを知るページ」の図（二元代表制の図、国と地方のくらべ、請願・陳情の流れ） */

import { CITY_NAME, COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { LucideIcon } from "lucide-react";
import { ArrowDown, Landmark, UserRound, UsersRound } from "lucide-react";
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
        <span className="flex shrink-0 flex-col items-center leading-tight">
          <span>市長</span>
          <span>（執行機関）</span>
        </span>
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
        <span className="flex shrink-0 flex-col items-center leading-tight">
          <span>市議会</span>
          <span>（議決機関）</span>
        </span>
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
      {/* 「市長がトップの組織が ↓ 執行機関」のように、説明の文から下の札へ矢印でつなぐ */}
      <span className="flex flex-col items-center text-xs text-mirai-text-secondary">
        {members}
        <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
      </span>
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
        市（地方）の仕組み：二元代表制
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
          members="市長がトップの組織が"
          kind="執行機関"
        />
        <RoleCard
          icon={Landmark}
          name="市議会議員"
          members="議員が集まった市議会が"
          kind="議決機関"
          highlight
        />
      </div>
    </figure>
  );
}

/**
 * 市長と市議会のやりとりの図（議案を出す・議決する／一般質問でただす）。
 * 二元代表制の図とは分け、あいだに見出し「市議会とは」を挟む（運営者の判断 2026-12-05）
 */
export function CouncilMayorRelationDiagram() {
  return (
    <figure className="rounded-xl bg-mirai-surface px-3 py-3 md:px-6">
      <div className="flex flex-col gap-3 rounded-xl bg-white px-3 py-3">
        <SideArrow label="議案（予算・条例など）を出す" toward="council" />
        <SideArrow label="議決する・一般質問でただす" toward="mayor" />
      </div>
    </figure>
  );
}

/** 小さな図の中の箱。icon を渡すと言葉の前に出す（二元代表制の図の「市民」と同じアイコン） */
function MiniBox({
  children,
  icon: Icon,
}: {
  children: ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex items-center justify-center gap-1.5 rounded-lg border-2 border-mirai-border bg-white px-2 py-1.5 text-center text-sm font-bold leading-tight text-mirai-text">
      {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />}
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

/**
 * 国（議院内閣制）の選ばれ方の図。
 * 地方（二元代表制）の図は上の大きな図と重なるので載せない（運営者の判断 2026-12-05）
 */
export function NationalSystemDiagram() {
  return (
    <figure className="mx-auto flex w-full max-w-60 flex-col rounded-xl bg-mirai-surface px-3 py-4">
      <figcaption className="pb-3 text-center text-sm font-bold text-mirai-text-secondary">
        国：議院内閣制
      </figcaption>
      <MiniBox icon={UsersRound}>国民</MiniBox>
      <MiniArrow label="選挙" />
      <MiniBox icon={Landmark}>国会議員</MiniBox>
      <MiniArrow label="国会が指名" />
      <MiniBox icon={UserRound}>内閣総理大臣</MiniBox>
    </figure>
  );
}

/**
 * 持参した請願・陳情が審査される流れの図（「請願・陳情とは」のページ）。
 * 市の「請願・陳情について」に書いてある順のまま（文書表にして本会議へ → 委員会に付託・審査 → 本会議で採択・不採択 → 通知）。
 * 本会議と委員会の箱は「市議会の運営」の図と同じ見た目にする
 */
export function PetitionFlowDiagram() {
  const steps = [
    {
      name: "提出（持参）",
      note: `${COUNCIL_NAME}議長あてに出す`,
      highlight: false,
    },
    {
      name: "本会議",
      note: "文書表にして本会議に出し、所管の委員会に付託する",
      highlight: false,
    },
    { name: "委員会", note: "審査する", highlight: false },
    {
      name: "本会議",
      note: "委員会の審査の結果をもとに、採択か不採択かを決める",
      highlight: true,
    },
    {
      name: "通知",
      note: "結果を提出者と、市長・関係機関に知らせる",
      highlight: false,
    },
  ] as const;
  return (
    <figure className="mx-auto flex w-full max-w-sm flex-col rounded-xl bg-mirai-surface px-3 py-4">
      <figcaption className="pb-3 text-center text-sm font-bold text-mirai-text-secondary">
        持参した請願・陳情の流れ
      </figcaption>
      {steps.map((step, index) => (
        // 同じ「本会議」が2回出るので、key には順番も入れる
        <div key={`${index}-${step.name}`} className="flex flex-col">
          {index > 0 && <MiniArrow label="" />}
          <div
            className={`flex flex-col items-center gap-0.5 rounded-lg border-2 bg-white px-2 py-1.5 text-center ${step.highlight ? "border-primary-accent" : "border-mirai-border"}`}
          >
            <span className="text-sm font-bold leading-tight text-mirai-text">
              {step.name}
            </span>
            <span className="text-[11px] leading-snug text-mirai-text-secondary">
              {step.note}
            </span>
          </div>
        </div>
      ))}
    </figure>
  );
}

/** 国と地方のちがいの表（見出し「まとめ」の下に出す） */
export function SystemComparisonTable() {
  const rows = [
    {
      point: "選挙で選ぶ人",
      national: "国会議員だけ",
      local: "市長と市議会議員の両方",
    },
    {
      point: "トップの選ばれ方",
      national: "国会が内閣総理大臣を指名する",
      local: "市民が市長を直接選ぶ",
    },
  ];
  return (
    <table className="w-full table-fixed border-collapse text-sm leading-relaxed">
      <thead>
        <tr className="text-xs text-mirai-text-secondary">
          <th scope="col" className="w-[28%] pb-2 text-left font-normal">
            <span className="sr-only">比べること</span>
          </th>
          {/* 地方（笠間市）を先、国を後に並べる（運営者の判断 2026-12-05） */}
          <th
            scope="col"
            className="pb-2 text-left font-bold text-primary-accent"
          >
            地方（{CITY_NAME}）
          </th>
          <th scope="col" className="pb-2 text-left font-bold">
            国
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
              {row.local}
            </td>
            <td className="py-2.5 align-top text-mirai-text">{row.national}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
