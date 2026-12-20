/**
 * scripts/upsert-bill-tags.mjs の計算部分（DB に触らない純粋な関数）。
 * 生成済み CSV の bills_tags と DB の bills_tags を議案ごとに比べ、
 * 足す行・消す行と、admin で手で直したとみられる議案を出す。
 */

/** @param {Iterable<string>} a @param {Iterable<string>} b */
function sameSet(a, b) {
  const sa = new Set(a);
  const sb = new Set(b);
  return sa.size === sb.size && [...sa].every((value) => sb.has(value));
}

/**
 * 行の配列を bill_id ごとの tag_id の集合にまとめる
 * @param {{ bill_id: string; tag_id: string }[]} rows
 * @returns {Map<string, Set<string>>}
 */
export function groupTagIdsByBill(rows) {
  const map = new Map();
  for (const row of rows) {
    if (!map.has(row.bill_id)) map.set(row.bill_id, new Set());
    map.get(row.bill_id).add(row.tag_id);
  }
  return map;
}

/**
 * 足すタグ（提出者のタグ）を DB の tags と比べる。
 * - 同じ id が DB にある: そのまま
 * - 同じ名前で別の id が DB にある（admin で作った）: 食い違いとして止める
 * - 無い: 挿入する
 * あわせて、主のタグの付け替え先（請願・陳情）など、DB にあるはずのタグが無ければ止める
 * @param {{ id: string; label: string }[]} csvTagsToEnsure 無ければ足すタグ
 * @param {{ id: string; label: string }[]} csvTagsRequired DB に同じ id で無ければならないタグ
 * @param {{ id: string; label: string }[]} dbTags
 */
export function planTags(csvTagsToEnsure, csvTagsRequired, dbTags) {
  const dbById = new Map(dbTags.map((tag) => [tag.id, tag]));
  const dbByLabel = new Map(dbTags.map((tag) => [tag.label, tag]));
  const inserts = [];
  const conflicts = [];
  for (const tag of csvTagsToEnsure) {
    const sameId = dbById.get(tag.id);
    if (sameId) {
      if (sameId.label !== tag.label) {
        conflicts.push(
          `タグ ${tag.id} の名前が DB では「${sameId.label}」（CSV は「${tag.label}」）`
        );
      }
      continue;
    }
    const sameLabel = dbByLabel.get(tag.label);
    if (sameLabel) {
      conflicts.push(
        `タグ「${tag.label}」が DB に別の id（${sameLabel.id}）で既にある（admin で作ったもの）`
      );
      continue;
    }
    inserts.push(tag);
  }
  for (const tag of csvTagsRequired) {
    if (!dbById.has(tag.id)) {
      conflicts.push(`タグ「${tag.label}」（${tag.id}）が DB に無い`);
    }
  }
  return { inserts, conflicts };
}

/**
 * 議案とタグの組を比べる。
 *
 * CSV の古い状態（今回の変更の前）は、CSV の今の状態から
 * 「提出者のタグを除き、付け替えた議案は新しい主のタグを古い主のタグに戻したもの」として決まる
 * （origin/main の CSV と一致することを確かめてある）。
 * DB のある議案のタグ（提出者のタグを除く）が、古い状態・新しい状態・その両方を合わせたもの
 * （途中で止まったとき）のどれでもなければ、admin で手で直したとみなして食い違いに出す。
 * DB にある提出者のタグが CSV に無いときも食い違いにする。
 *
 * @param {object} input
 * @param {string[]} input.csvBillIds CSV の議案の id（全件）
 * @param {{ bill_id: string; tag_id: string; created_at?: string | null }[]} input.csvBillsTags
 * @param {string[]} input.proposerTagIds 提出者のタグの id
 * @param {{ billId: string; oldTagId: string; newTagId: string }[]} input.retags 主のタグの付け替え
 * @param {{ bill_id: string; tag_id: string; pinned_priority?: number | null }[]} input.dbBillsTags
 *   CSV の議案についての DB の行
 * @param {string[]} input.dbBillIds DB にある議案の id
 */
export function planBillsTags({
  csvBillIds,
  csvBillsTags,
  proposerTagIds,
  retags,
  dbBillsTags,
  dbBillIds,
}) {
  const proposer = new Set(proposerTagIds);
  const csvByBill = groupTagIdsByBill(csvBillsTags);
  const dbByBill = groupTagIdsByBill(dbBillsTags);
  const dbBillIdSet = new Set(dbBillIds);
  const retagByBill = new Map(retags.map((r) => [r.billId, r]));
  const csvRowByKey = new Map(
    csvBillsTags.map((row) => [`${row.bill_id}|${row.tag_id}`, row])
  );
  const dbRowByKey = new Map(
    dbBillsTags.map((row) => [`${row.bill_id}|${row.tag_id}`, row])
  );

  const missingBills = [];
  const conflicts = [];
  const inserts = [];
  const deletes = [];

  for (const billId of csvBillIds) {
    if (!dbBillIdSet.has(billId)) {
      missingBills.push(billId);
      continue;
    }
    const csvTags = csvByBill.get(billId) ?? new Set();
    const dbTags = dbByBill.get(billId) ?? new Set();
    const coreNew = [...csvTags].filter((t) => !proposer.has(t));
    const retag = retagByBill.get(billId);
    const coreOld = retag
      ? coreNew.map((t) => (t === retag.newTagId ? retag.oldTagId : t))
      : coreNew;
    const coreDb = [...dbTags].filter((t) => !proposer.has(t));
    const coreOk =
      sameSet(coreDb, coreOld) ||
      sameSet(coreDb, coreNew) ||
      sameSet(coreDb, [...coreOld, ...coreNew]);
    const proposerOk = [...dbTags]
      .filter((t) => proposer.has(t))
      .every((t) => csvTags.has(t));
    if (!coreOk || !proposerOk) {
      conflicts.push({
        billId,
        db: [...dbTags].sort(),
        csvOld: [...coreOld].sort(),
        csvNew: [...csvTags].sort(),
      });
      continue;
    }
    for (const tagId of csvTags) {
      if (!dbTags.has(tagId)) inserts.push(csvRowByKey.get(`${billId}|${tagId}`));
    }
    for (const tagId of dbTags) {
      if (csvTags.has(tagId)) continue;
      const row = dbRowByKey.get(`${billId}|${tagId}`);
      // admin でタグのページの先頭に固定した行は、消すと設定が失われるので止める
      if (row?.pinned_priority != null) {
        conflicts.push({
          billId,
          db: [...dbTags].sort(),
          csvOld: [...coreOld].sort(),
          csvNew: [...csvTags].sort(),
          pinned: tagId,
        });
        continue;
      }
      deletes.push({ bill_id: billId, tag_id: tagId });
    }
  }
  return { inserts, deletes, conflicts, missingBills };
}

/**
 * サムネイルの直し。今の値が古い値のときだけ直す（admin で手で変えたものは触らない）
 * @param {{ billId: string; oldThumbnail: string; newThumbnail: string }[]} targets
 * @param {Map<string, string | null>} dbThumbnailByBill
 */
export function planThumbnails(targets, dbThumbnailByBill) {
  const updates = [];
  const alreadyDone = [];
  const keptManual = [];
  for (const target of targets) {
    const current = dbThumbnailByBill.get(target.billId) ?? null;
    if (current === target.newThumbnail) alreadyDone.push(target.billId);
    else if (current === target.oldThumbnail) updates.push(target);
    else keptManual.push({ billId: target.billId, current });
  }
  return { updates, alreadyDone, keptManual };
}
