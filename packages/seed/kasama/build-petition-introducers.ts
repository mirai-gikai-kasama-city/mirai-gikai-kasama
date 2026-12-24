/**
 * 請願の紹介議員の一覧（kasama-work/petition-introducers/introducers.tsv）を読み、
 * packages/shared/src/council/kasama-petition-introducers.ts に書き出す。
 * 使い方: packages/seed で  pnpm kasama:build-petition-introducers [introducers.tsv のパス]
 *   （= npx tsx kasama/build-petition-introducers.ts。パスを省くと、リポジトリと同じ階層の
 *    Documents/kasama-work/petition-introducers/introducers.tsv を読む）
 *
 * 一覧の1行（会期slug・請願番号）を会期データ（KASAMA_SESSIONS）の議案と結び付け、議案ページの id を付ける。
 * 番号は会期データの書き方（令和元年の「請願第01-1号」など）に合わせてあるので、そのまま突き合わせる。
 * 結び付かない行・会期データにあって一覧に無い請願があれば止める
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { PetitionIntroducerRecord } from "@mirai-gikai/shared/council/kasama-petition-introducers-types";
import { seedId } from "./csv-rows";
import { KASAMA_SESSIONS } from "./sessions";

const DEFAULT_TSV = fileURLToPath(
  new URL(
    "../../../../../kasama-work/petition-introducers/introducers.tsv",
    import.meta.url
  )
);
const OUT = fileURLToPath(
  new URL(
    "../../shared/src/council/kasama-petition-introducers.ts",
    import.meta.url
  )
);

const tsvPath = process.argv[2] ?? DEFAULT_TSV;
const lines = readFileSync(tsvPath, "utf8")
  .replace(/^﻿/, "")
  .split(/\r?\n/)
  .filter((line) => line.trim() !== "");
const [header, ...rows] = lines;
if (!header.startsWith("会期slug\t請願番号")) {
  throw new Error(`見出しの行が違います: ${header}`);
}

const sessionBySlug = new Map(KASAMA_SESSIONS.map((s) => [s.slug, s]));

/** 出典欄の画像の名前（img\h21-4-teirei-p1-ov.png）から、文書表が載っている会期を決める */
function sourceSessionOf(source: string) {
  const m = /img\\((?:h|r)\d+-\d+-(?:teirei|rinji))-p\d+(-ov)?\.png/.exec(
    source
  );
  if (!m) throw new Error(`出典欄に画像の名前がありません: ${source}`);
  const session = sessionBySlug.get(`kasama-${m[1]}`);
  if (!session) throw new Error(`会期データに無い会期: kasama-${m[1]}`);
  const page = /紙面のページ\s*(\d+)/.exec(source);
  return {
    sessionName: session.name,
    paperPage: page ? Number(page[1]) : null,
    checkedOn: m[2] ? ("文字データから描き直した画像" as const) : ("紙面の画像" as const),
  };
}

const records: PetitionIntroducerRecord[] = rows.map((row) => {
  const [slug, label, title, introducers, source] = row.split("\t");
  const session = sessionBySlug.get(slug as `kasama-${string}`);
  if (!session) throw new Error(`会期データに無い会期: ${slug}`);
  const bill = session.bills.find((b) => b.billNumberLabel === label);
  if (!bill) throw new Error(`${slug} に ${label} がありません`);
  if (bill.title !== title) {
    throw new Error(`${slug} ${label} の件名が違います: ${title} / ${bill.title}`);
  }
  const noRecord = introducers === "記録なし";
  return {
    billId: seedId(`bill:${session.slug}:${bill.billNumberLabel}`),
    sessionSlug: session.slug,
    sessionName: session.name,
    billNumberLabel: bill.billNumberLabel,
    title: bill.title,
    decidedOn: bill.decidedOn,
    introducers: noRecord ? [] : introducers.split("、").map((n) => n.trim()),
    source: noRecord ? null : sourceSessionOf(source),
  };
});

// 会期データの請願がすべて一覧にあるか
const listed = new Set(records.map((r) => `${r.sessionSlug}:${r.billNumberLabel}`));
const missing = KASAMA_SESSIONS.flatMap((s) =>
  s.bills
    .filter((b) => b.billNumberLabel.startsWith("請願第"))
    .map((b) => `${s.slug}:${b.billNumberLabel}`)
    .filter((key) => !listed.has(key))
);
if (missing.length > 0) {
  throw new Error(`一覧に無い請願: ${missing.join(", ")}`);
}
if (listed.size !== records.length) throw new Error("一覧に同じ請願が2行あります");

const body = `/**
 * 自動生成。手で直さない。
 * 元は kasama-work\\petition-introducers\\introducers.tsv（請願陳情文書表の紹介議員の欄を画像で読んだ一覧）。
 * 作り直し: packages/seed で  pnpm kasama:build-petition-introducers [introducers.tsv のパス]
 *
 * 請願ごとの紹介議員（文書表の並び順）と出典の要点。議案ページの id（billId）で引く。
 * 名前は手本の議員データ（packages/shared/src/council の kasama-member-terms.ts・kasama-member-profiles.ts）の表記
 * （packages/seed/kasama/petition-introducers.test.ts で確かめる。例外は UNLISTED_INTRODUCER_NAMES）。
 * introducers が空で source が null の請願は、会議録資料に文書表が無く紹介議員の記録が無いもの
 */
import type { PetitionIntroducerRecord } from "./kasama-petition-introducers-types";

export type {
  PetitionIntroducerRecord,
  PetitionIntroducerSource,
} from "./kasama-petition-introducers-types";

/**
 * 文書表にあるが、手本の議員データにいない名前。画面では名前に添え書きを付け、議員ページへリンクしない。
 * 請願第27-2号（平成27年第1回定例会）の「大貫久義」: 同じ期に大関久義・大貫千尋がいるが、
 * どちらの誤記かは文書表だけでは決められないため、表記のまま載せる（添え書きは運営者が決めた書き方）
 */
export const UNLISTED_INTRODUCER_NAMES: Readonly<Record<string, string>> = {
  大貫久義: "（文書表の表記のまま）（※ただしそのような議員はいない）",
};

export const PETITION_INTRODUCERS: readonly PetitionIntroducerRecord[] = [
${records.map((r) => `  ${JSON.stringify(r)},`).join("\n")}
];
`;
writeFileSync(OUT, body);

const known = records.filter((r) => r.introducers.length > 0).length;
console.log(
  `請願 ${records.length}件（紹介議員が分かった ${known}件、記録なし ${records.length - known}件）`
);
console.log(`-> ${OUT}`);
