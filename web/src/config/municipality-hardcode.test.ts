import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { stripComments } from "@/test-utils/strip-comments";

/**
 * 市町村の名前・サイト名を、画面の文言やページの説明に直接書いていないかを見張る。
 *
 * 名前は packages/shared/src/municipality.ts に集めてあり、別の市町村の版は
 * そこを書き換えるだけで名前が変わる（docs/20261213_2000_別の市町村の版を作る手順.md）。
 * 文言に「笠間市議会」などを直接書くと、別の市の版に笠間の名前が残るので、
 * COUNCIL_NAME・CITY_NAME・SITE_NAME などを使うこと。
 *
 * 市の事実そのもの（議案の件名、議員名簿など）を持つデータファイルは対象外。
 */

const repoRoot = path.resolve(__dirname, "../../..");

/** 検査するディレクトリ */
const TARGET_DIRS = ["web/src", "admin/src", "packages/shared/src"];

/** 市の名前を直接書いてはいけない言葉 */
const FORBIDDEN = /笠間|かさま/;

/** 名前を持つことが役目のファイル・データを持つファイル（repoRoot からの相対パス） */
function isExempt(rel: string): boolean {
  return (
    rel === "packages/shared/src/municipality.ts" ||
    // 笠間市のデータ（議案の件名・議員名簿など）
    rel.startsWith("packages/shared/src/council/kasama-") ||
    rel.includes("/shared/data/") ||
    rel.endsWith(".test.ts") ||
    rel.endsWith(".test.tsx")
  );
}

/**
 * 市の事実として、名前を書いたまま残してよい文。
 * 別の市の版では、この文ごと書き直す（手順書の「市ごとに中身を作り直すもの」）
 */
const ALLOWED_TEXTS = [
  // 合併前の旧市町村の名前（council-organization-page.tsx）
  "旧笠間市・友部町・岩間町",
];

function collectSources(dir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectSources(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

function findHardcodedNames(): string[] {
  const found: string[] = [];
  for (const dir of TARGET_DIRS) {
    for (const file of collectSources(path.join(repoRoot, dir))) {
      const rel = path.relative(repoRoot, file).split(path.sep).join("/");
      if (isExempt(rel)) continue;
      const lines = stripComments(fs.readFileSync(file, "utf8")).split("\n");
      lines.forEach((line, index) => {
        let text = line;
        for (const allowed of ALLOWED_TEXTS)
          text = text.replaceAll(allowed, "");
        if (FORBIDDEN.test(text)) {
          found.push(`${rel}:${index + 1}: ${line.trim().slice(0, 80)}`);
        }
      });
    }
  }
  return found;
}

describe("市町村の名前の直書き", () => {
  it("画面の文言・ページの説明に、市の名前・サイト名を直接書いていない（municipality.ts の定数を使う）", () => {
    expect(findHardcodedNames()).toEqual([]);
  });
});
