/**
 * 任期の切れ目のお知らせ（12/24 運営者。外すときはこの部品と呼び出しを消す）
 *
 * 令和8年12月13日の一般選挙のあと、12月23日で前の任期が満了し、
 * 12月24日から新しい任期が始まったことを、トップページの会期の枠（「本日は」）のすぐ上で知らせる。
 * スマホ幅では、下の会期の枠と同じ地の色でつながるので、下端の線で区切る。
 * PC幅では、会期の枠と同じく上に余白を取った角丸の枠にする（この部品を外しても余白は崩れない）。
 * 日付で自動に消す作りにはしていない（運営者「しばらく表示」）。
 * 「今日」の印は、出し続けるうちに合わなくなるので付けない
 */

/** 図と文に使う日付（コードに直接書く） */
export const TERM_TRANSITION = {
  /** 一般選挙の日 */
  electionDay: "12月13日",
  /** 前の任期 */
  previousTerm: { startsOn: "令和4年12月24日", endsOn: "12月23日" },
  /** 新しい任期 */
  newTerm: {
    startsOn: "12月24日",
    startsOnFull: "令和8年12月24日",
    endsOn: "令和12年12月23日",
  },
  /** 新しい任期の最初の臨時会 */
  firstExtraSession: {
    day: "12月25日",
    agenda: "議長・副議長の選挙など",
  },
} as const;

/** お知らせの文（議員一覧についての文は入れない＝運営者） */
export function termTransitionMessage(): string {
  const { newTerm } = TERM_TRANSITION;
  return `${newTerm.startsOn}から、議員の新しい任期が始まりました（${newTerm.startsOnFull}〜${newTerm.endsOn}）。`;
}

export function TermTransitionNotice() {
  const { electionDay, previousTerm, newTerm, firstExtraSession } =
    TERM_TRANSITION;

  return (
    <section
      aria-label="議員の任期の切れ目"
      className="w-full border-b border-mirai-border bg-mirai-surface px-6 py-5 md:mt-2 md:rounded-lg md:border-b-0"
    >
      <p className="text-sm font-bold leading-relaxed text-mirai-text">
        {termTransitionMessage()}
      </p>

      {/* 横の時間の線。左半分が前の任期、右半分が新しい任期（どちらも4年なので半々） */}
      <div className="mt-4 grid grid-cols-2 text-xs leading-[1.5] text-mirai-text-secondary">
        {/* 一般選挙の印（前の任期の終わり近く） */}
        <div className="flex flex-col items-end pr-3 text-right">
          <span className="font-bold text-mirai-text">
            {electionDay} 一般選挙
          </span>
          <span aria-hidden className="leading-none text-mirai-text">
            ▼
          </span>
        </div>
        <div />

        {/* 線 */}
        <div className="mt-1 flex h-7 items-center rounded-l-md border-r-2 border-mirai-text bg-mirai-surface-muted px-2 text-xs font-bold text-mirai-text">
          前の任期
        </div>
        <div className="mt-1 flex h-7 items-center border-l-2 border-mirai-text">
          <div className="flex h-full flex-1 items-center bg-primary-accent pl-2 text-xs font-bold text-white">
            新しい任期
          </div>
          {/* 矢印の先 */}
          <div
            aria-hidden
            className="h-7 w-2.5 shrink-0 bg-primary-accent [clip-path:polygon(0_0,100%_50%,0_100%)]"
          />
        </div>

        {/* 日付。入りきらない幅では、終わりの日付を次の行の右に回す */}
        <div className="mt-1 flex flex-wrap justify-between gap-x-2 pr-1">
          <span>{previousTerm.startsOn}</span>
          <span className="ml-auto">{previousTerm.endsOn}</span>
        </div>
        <div className="mt-1 flex flex-wrap justify-between gap-x-2 pl-1">
          <span>{newTerm.startsOn}</span>
          <span className="ml-auto">{newTerm.endsOn}</span>
        </div>

        {/* 最初の臨時会の印（▲を任期の境目の線の下に置く）。スマホ幅では議題を次の行に回す */}
        <div className="col-span-2 mt-2 flex gap-1 pl-[calc(50%-0.4rem)]">
          <span aria-hidden className="leading-[1.5] text-mirai-text">
            ▲
          </span>
          <span>
            <span className="font-bold text-mirai-text">
              {firstExtraSession.day} 最初の臨時会
            </span>
            <span className="block sm:inline">
              （{firstExtraSession.agenda}）
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
