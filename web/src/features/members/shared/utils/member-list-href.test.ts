import { describe, expect, it } from "vitest";
import { availableViews, memberListHref } from "./member-list-href";

describe("memberListHref", () => {
  it("今の任期は /members のまま", () => {
    expect(memberListHref("seat", "2022-12")).toBe("/members");
    expect(memberListHref("faction", "2022-12")).toBe("/members/by-faction");
    expect(memberListHref("committee", "2022-12")).toBe(
      "/members/by-committee"
    );
  });

  it("前の任期は /members/terms/[任期]", () => {
    expect(memberListHref("seat", "2006-03")).toBe("/members/terms/2006-03");
    expect(memberListHref("faction", "2010-12")).toBe(
      "/members/terms/2010-12/by-faction"
    );
    expect(memberListHref("committee", "2018-12")).toBe(
      "/members/terms/2018-12/by-committee"
    );
  });

  it("新しい任期（準備中）は、どの見せ方でも準備中のページ", () => {
    expect(memberListHref("seat", "2026-12")).toBe("/members/terms/2026-12");
    expect(memberListHref("faction", "2026-12")).toBe("/members/terms/2026-12");
    expect(memberListHref("committee", "2026-12")).toBe(
      "/members/terms/2026-12"
    );
  });
});

describe("availableViews", () => {
  it("新しい任期（準備中）は議席番号順の URL だけ", () => {
    expect(availableViews("2026-12")).toEqual(["seat"]);
  });

  it("今の任期は3つの見せ方", () => {
    expect(availableViews("2022-12")).toEqual(["seat", "faction", "committee"]);
  });
});
