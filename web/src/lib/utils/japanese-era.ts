/** 元号の開始日（新しい順）。ISO 日付の文字列比較でどの元号かを判定する */
const ERAS = [
  { name: "令和", start: "2019-05-01", firstYear: 2019 },
  { name: "平成", start: "1989-01-08", firstYear: 1989 },
  { name: "昭和", start: "1926-12-25", firstYear: 1926 },
] as const;

/**
 * "YYYY-MM-DD" を和暦の日付にする（例: 2026-10-08 → 令和8年10月8日）。
 * 元年は「元年」と書く。昭和より前の日付や、日付として読めない入力は null。
 * 時刻付きの文字列（2026-10-08T00:00:00Z）は日付の部分だけを使う
 */
export function formatJapaneseEraDate(isoDate: string): string | null {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const era = ERAS.find(
    (candidate) => `${match[1]}-${match[2]}-${match[3]}` >= candidate.start
  );
  if (!era) return null;

  const eraYear = year - era.firstYear + 1;
  const yearLabel = eraYear === 1 ? "元" : String(eraYear);
  return `${era.name}${yearLabel}年${month}月${day}日`;
}

/**
 * 文の中で最初に出てくる和暦の日付（例: 「平成22年4月11日（無投票）」「令和元年5月1日」）を
 * "YYYY-MM-DD" にする。年月日がそろっていなければ null
 */
export function parseJapaneseEraDate(text: string): string | null {
  const match = text.match(/(令和|平成|昭和)(元|\d+)年(\d+)月(\d+)日/);
  if (!match) return null;
  const era = ERAS.find((candidate) => candidate.name === match[1]);
  if (!era) return null;
  const eraYear = match[2] === "元" ? 1 : Number(match[2]);
  const pad = (n: string) => n.padStart(2, "0");
  return `${era.firstYear + eraYear - 1}-${pad(match[3])}-${pad(match[4])}`;
}
