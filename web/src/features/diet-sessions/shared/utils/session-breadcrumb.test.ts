import { describe, expect, it } from "vitest";
import { buildSessionSummaryBreadcrumbItems } from "./session-breadcrumb";

describe("buildSessionSummaryBreadcrumbItems", () => {
  it("任期ごとのまとめと、その会期の任期を挟んだ 4 段にする", () => {
    expect(
      buildSessionSummaryBreadcrumbItems("令和8年第3回定例会", "2026-09-01")
    ).toEqual([
      { label: "TOP", href: "/" },
      { label: "任期ごとのまとめ", href: "/sessions" },
      {
        label: "令和4年12月〜令和8年12月の任期",
        href: "/sessions/terms/2022-12",
      },
      { label: "令和8年第3回定例会のまとめ" },
    ]);
  });

  it("任期の表に無い日付なら任期を挟まない", () => {
    expect(
      buildSessionSummaryBreadcrumbItems("合併前の会期", "2005-06-01")
    ).toEqual([
      { label: "TOP", href: "/" },
      { label: "任期ごとのまとめ", href: "/sessions" },
      { label: "合併前の会期のまとめ" },
    ]);
  });
});
