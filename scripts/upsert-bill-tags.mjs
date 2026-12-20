/**
 * 生成済みCSV（packages/seed/csv/data）の、提出者のタグ（市長提出・議員提出・委員会提出）と
 * 請願・陳情8件の主のタグの付け替えを、本番の DB に入れる（12/20 運営者の判断）。
 *
 * scripts/upsert-sessions.mjs は「タグが1件でも付いている既存の議案」の bills_tags に触らないため、
 * 既存の議案に足した提出者のタグと、8件の主のタグの付け替え（と thumbnail_url）は入らない。
 * その足りない分だけをこれで入れる。先に upsert-sessions.mjs で新しい7件の会期
 * （kasama-r3-2-teirei kasama-r6-1-teirei kasama-h26-4-teirei）を入れておくこと。
 *
 * すること:
 * 1. tags: 提出者のタグ3つのうち DB に無いものを挿入する（ある行は触らない）
 * 2. bills_tags: CSV にあって DB に無い行を足す（重複は無視）。8件の古い主のタグの行を消す
 * 3. bills.thumbnail_url: 8件について、今の値が古い値のときだけ CSV の値にする
 *    （admin で手で変えたものは上書きせず、一覧に出す）
 * 4. 書き換える前に、DB のタグを CSV の古い状態（今回の変更の前）と比べ、
 *    admin で手で直したとみられる議案があれば一覧に出して止まる（何も書き換えない）
 *
 * 何度流しても同じ結果になる（2回目は足す・消す・直すが0件）。
 *
 * 使い方:
 *   npx dotenv-cli -e <envファイル> -- node scripts/upsert-bill-tags.mjs
 *   DRY_RUN=1 を付けると書き換えずに件数だけ表示する
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import {
  planBillsTags,
  planTags,
  planThumbnails,
} from "../packages/seed/csv/bill-tags-sync.mjs";

const SEED_DIR = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../packages/seed"
);
// csv-parse は seed パッケージの依存なので、そこから解決する
const { parse } = createRequire(path.join(SEED_DIR, "package.json"))(
  "csv-parse/sync"
);
const CSV_DIR = path.join(SEED_DIR, "csv/data");

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) {
  console.error("SUPABASE_URL / SUPABASE_SECRET_KEY が未設定です");
  process.exit(1);
}
const DRY_RUN = Boolean(process.env.DRY_RUN);

/** 提出者のタグ（今回足したタグ） */
const PROPOSER_TAG_LABELS = ["市長提出", "議員提出", "委員会提出"];
/** 主のタグを付け替えた請願・陳情8件（古い主のタグとサムネイル） */
const PETITION_TAG_LABEL = "請願・陳情";
const RETAGS = [
  { billId: "6f7e3b33-8d00-52cd-bf44-676521bcb3a8", number: "請願第20-4号", oldTag: "意見書・決議", oldThumbnail: "/img/bill-thumbnails/opinion.webp" },
  { billId: "51ec8698-afc2-5cf1-b0b3-2275d7009087", number: "請願第22-1号", oldTag: "意見書・決議", oldThumbnail: "/img/bill-thumbnails/opinion.webp" },
  { billId: "d3ceca7f-d25a-5559-a5bf-105971443d01", number: "陳情第25-5号", oldTag: "意見書・決議", oldThumbnail: "/img/bill-thumbnails/opinion.webp" },
  { billId: "2144c24d-10db-5da2-8f00-8f8dcfb17ea3", number: "陳情第28-5号", oldTag: "意見書・決議", oldThumbnail: "/img/bill-thumbnails/opinion.webp" },
  { billId: "19b365c3-f148-5900-9aef-16fef5df3dc8", number: "陳情第30-2号", oldTag: "意見書・決議", oldThumbnail: "/img/bill-thumbnails/opinion.webp" },
  { billId: "5f445141-fd8b-5a13-92b0-fda45f3ef8ee", number: "陳情第2-2号", oldTag: "意見書・決議", oldThumbnail: "/img/bill-thumbnails/opinion.webp" },
  { billId: "946941c8-9d37-5ae1-b83d-5cbb047560ab", number: "陳情第3-7号", oldTag: "意見書・決議", oldThumbnail: "/img/bill-thumbnails/opinion.webp" },
  { billId: "431944ac-e158-52fc-9320-214685f6d213", number: "請願第6-3号", oldTag: "その他", oldThumbnail: "/img/bill-thumbnails/other.webp" },
];

function readRows(file) {
  return parse(readFileSync(path.join(CSV_DIR, file), "utf8"), {
    columns: true,
    skip_empty_lines: true,
  });
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });

/**
 * 指定した列の値で絞り込んで全件取得する（upsert-sessions.mjs と同じ作り）。
 * Supabase は1回の応答が max_rows（既定1000）で黙って切れ、.in() は URL 長に限りがあるため、
 * 値を100件ずつに分けて .range() でページングする。
 */
async function fetchAllIn(table, columns, filterColumn, values) {
  const rows = [];
  for (let i = 0; i < values.length; i += 100) {
    const chunk = values.slice(i, i + 100);
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase
        .from(table)
        .select(columns)
        .in(filterColumn, chunk)
        .order(filterColumn)
        .range(from, from + 999);
      if (error) fail(`${table} の既存行の確認に失敗: ${error.message}`);
      rows.push(...(data ?? []));
      if ((data ?? []).length < 1000) break;
    }
  }
  return rows;
}

// --- CSV を読む ---
const csvTags = readRows("tags_rows.csv");
const csvTagByLabel = new Map(csvTags.map((tag) => [tag.label, tag]));
const tagOf = (label) =>
  csvTagByLabel.get(label) ?? fail(`CSV の tags にタグ「${label}」が無い`);
const proposerTags = PROPOSER_TAG_LABELS.map(tagOf);
const petitionTag = tagOf(PETITION_TAG_LABEL);

const csvBills = readRows("bills_rows.csv");
const csvBillById = new Map(csvBills.map((bill) => [bill.id, bill]));
const csvBillsTags = readRows("bills_tags_rows.csv");
const retags = RETAGS.map((r) => {
  const bill = csvBillById.get(r.billId);
  if (!bill?.name.startsWith(r.number)) {
    fail(`CSV の bills に ${r.number}（${r.billId}）が無い`);
  }
  return {
    ...r,
    oldTagId: tagOf(r.oldTag).id,
    newTagId: petitionTag.id,
    newThumbnail: bill.thumbnail_url,
  };
});

console.log(`接続先: ${new URL(url).host}${DRY_RUN ? "（DRY_RUN: 書き換えません）" : ""}`);
console.log(
  `CSV: 議案${csvBills.length}件 / タグ${csvTags.length}件 / 議案とタグの組${csvBillsTags.length}件`
);

// --- DB を読んで比べる ---
const { data: dbTags, error: tagsError } = await supabase
  .from("tags")
  .select("id,label");
if (tagsError) fail(`tags の確認に失敗: ${tagsError.message}`);
const oldTagsRequired = [
  petitionTag,
  ...[...new Set(retags.map((r) => r.oldTag))].map(tagOf),
];
const tagPlan = planTags(proposerTags, oldTagsRequired, dbTags ?? []);

const csvBillIds = csvBills.map((bill) => bill.id);
const dbBills = await fetchAllIn("bills", "id,thumbnail_url", "id", csvBillIds);
const dbBillsTags = await fetchAllIn(
  "bills_tags",
  "bill_id,tag_id,pinned_priority",
  "bill_id",
  csvBillIds
);
const plan = planBillsTags({
  csvBillIds,
  csvBillsTags,
  proposerTagIds: proposerTags.map((tag) => tag.id),
  retags,
  dbBillsTags,
  dbBillIds: dbBills.map((bill) => bill.id),
});
const thumbPlan = planThumbnails(
  retags,
  new Map(dbBills.map((bill) => [bill.id, bill.thumbnail_url]))
);

// --- 結果を出す ---
const labelById = new Map([
  ...csvTags.map((tag) => [tag.id, tag.label]),
  ...(dbTags ?? []).map((tag) => [tag.id, tag.label]),
]);
const labels = (ids) => ids.map((id) => labelById.get(id) ?? id).join("・") || "（なし）";
const billName = (id) => (csvBillById.get(id)?.name ?? id).slice(0, 30);

console.log(`tags: 足す ${tagPlan.inserts.length}件（${tagPlan.inserts.map((t) => t.label).join("・") || "なし"}）`);
console.log(`bills_tags: 足す ${plan.inserts.length}件 / 消す ${plan.deletes.length}件`);
const insertsByTag = new Map();
for (const row of plan.inserts) {
  const label = labelById.get(row.tag_id) ?? row.tag_id;
  insertsByTag.set(label, (insertsByTag.get(label) ?? 0) + 1);
}
for (const [label, count] of insertsByTag) console.log(`  足す「${label}」 ${count}件`);
for (const row of plan.deletes) {
  console.log(`  消す ${billName(row.bill_id)} の「${labelById.get(row.tag_id)}」`);
}
console.log(
  `bills.thumbnail_url: 直す ${thumbPlan.updates.length}件 / 直し済み ${thumbPlan.alreadyDone.length}件 / 手で変えてあるので触らない ${thumbPlan.keptManual.length}件`
);
for (const item of thumbPlan.keptManual) {
  console.warn(`  触らない ${billName(item.billId)}: 今の値 ${item.current}`);
}

const problems = [];
if (tagPlan.conflicts.length > 0) problems.push(...tagPlan.conflicts);
if (plan.missingBills.length > 0) {
  problems.push(
    `CSV の議案のうち ${plan.missingBills.length} 件が DB に無い（先に upsert-sessions.mjs で会期を入れる）: ${plan.missingBills.slice(0, 10).map(billName).join(" / ")}`
  );
}
for (const c of plan.conflicts.slice(0, 50)) {
  problems.push(
    `admin で手で直したとみられる議案: ${billName(c.billId)}\n    DB: ${labels(c.db)}\n    CSV（前）: ${labels(c.csvOld)}\n    CSV（今）: ${labels(c.csvNew)}${c.pinned ? `\n    固定（pinned）された「${labelById.get(c.pinned)}」を消すことになる` : ""}`
  );
}
if (plan.conflicts.length > 50) problems.push(`…ほか ${plan.conflicts.length - 50} 件`);
if (problems.length > 0) {
  console.error(`\n止めます（何も書き換えていません）。食い違い ${problems.length} 件:`);
  for (const p of problems) console.error(`- ${p}`);
  process.exit(1);
}
console.log("食い違い: なし（admin で手で直したタグは見つかりません）");

if (DRY_RUN) {
  console.log("DRY_RUN のため書き換えません");
  process.exit(0);
}

// --- 書き換える ---
if (tagPlan.inserts.length > 0) {
  const { error } = await supabase
    .from("tags")
    .upsert(
      // CSV の空欄（featured_priority・description）は null にする
      tagPlan.inserts.map((tag) =>
        Object.fromEntries(
          Object.entries(tag).map(([column, value]) => [column, value === "" ? null : value])
        )
      ),
      { onConflict: "id", ignoreDuplicates: true }
    );
  if (error) fail(`tags: ${error.message}`);
  console.log(`tags: ${tagPlan.inserts.length}件 挿入`);
}
for (let i = 0; i < plan.inserts.length; i += 500) {
  const chunk = plan.inserts.slice(i, i + 500).map((row) => ({
    bill_id: row.bill_id,
    tag_id: row.tag_id,
    created_at: row.created_at || undefined,
  }));
  const { error } = await supabase
    .from("bills_tags")
    .upsert(chunk, { onConflict: "bill_id,tag_id", ignoreDuplicates: true });
  if (error) fail(`bills_tags の挿入に失敗（${i}件目から）: ${error.message}`);
}
console.log(`bills_tags: ${plan.inserts.length}件 挿入`);
for (const row of plan.deletes) {
  const { error } = await supabase
    .from("bills_tags")
    .delete()
    .eq("bill_id", row.bill_id)
    .eq("tag_id", row.tag_id);
  if (error) fail(`bills_tags の削除に失敗: ${error.message}`);
}
console.log(`bills_tags: ${plan.deletes.length}件 削除`);
for (const target of thumbPlan.updates) {
  // 読んだあとに admin で変えられていても上書きしないよう、古い値のときだけ更新する
  const { error } = await supabase
    .from("bills")
    .update({ thumbnail_url: target.newThumbnail })
    .eq("id", target.billId)
    .eq("thumbnail_url", target.oldThumbnail);
  if (error) fail(`bills.thumbnail_url の更新に失敗: ${error.message}`);
}
console.log(`bills.thumbnail_url: ${thumbPlan.updates.length}件 更新`);
console.log("終わりました。もう一度流すと、足す・消す・直すが0件になります");
