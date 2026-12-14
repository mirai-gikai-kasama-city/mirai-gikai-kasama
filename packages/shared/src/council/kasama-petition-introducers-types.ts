/**
 * 請願の紹介議員の一覧（kasama-petition-introducers.ts）の型。
 * 書き出しの道具（packages/seed/kasama/build-petition-introducers.ts）と web の両方から読む
 */

/** 紹介議員を確かめた請願陳情文書表 */
export interface PetitionIntroducerSource {
  /** 文書表が会議録資料に載っている会期（受理した会期。議決した会期と違うことがある） */
  sessionName: string;
  /** 会議録の紙面のページ。分からなければ null */
  paperPage: number | null;
  /**
   * 何で確かめたか。平成19年〜平成24年第3回の文書表PDFは字の形が埋め込まれていないため、
   * PDFの文字データを記録された位置に描き直した画像で確かめた
   */
  checkedOn: "紙面の画像" | "文字データから描き直した画像";
}

export interface PetitionIntroducerRecord {
  /** bills.id（議案ページ /bills/{id} のID） */
  billId: string;
  /** 議決した会期のキー（例 "kasama-r8-3-teirei"） */
  sessionSlug: string;
  sessionName: string;
  /** 会期データの番号（例 "請願第01-1号"） */
  billNumberLabel: string;
  title: string;
  /** 議決日（YYYY-MM-DD） */
  decidedOn: string;
  /** 紹介議員（文書表の並び順、空白なしのフルネーム）。記録が無ければ空 */
  introducers: readonly string[];
  /** 記録が無ければ null */
  source: PetitionIntroducerSource | null;
}
