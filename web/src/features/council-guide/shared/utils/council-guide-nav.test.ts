import { describe, expect, it } from "vitest";
import {
  councilGuideNavItems,
  councilGuideNeighbors,
} from "./council-guide-nav";

describe("councilGuideNavItems", () => {
  it("市のページと同じ並びで5ページを返す", () => {
    expect(councilGuideNavItems().map((item) => item.title)).toEqual([
      "市議会とは",
      "市議会の組織",
      "市議会の運営",
      "市議会の権限",
      "請願・陳情とは",
    ]);
  });

  it("リンク先はすべて /council 以下で重ならない", () => {
    const hrefs = councilGuideNavItems().map((item) => item.href);
    expect(hrefs).toEqual([
      "/council",
      "/council/organization",
      "/council/operation",
      "/council/powers",
      "/council/petitions",
    ]);
  });
});

describe("councilGuideNeighbors", () => {
  it("最初のページは前が無い", () => {
    const { prev, next } = councilGuideNeighbors("overview");
    expect(prev).toBeNull();
    expect(next?.key).toBe("organization");
  });

  it("途中のページは前と次がある", () => {
    const { prev, next } = councilGuideNeighbors("operation");
    expect(prev?.key).toBe("organization");
    expect(next?.key).toBe("powers");
  });

  it("市議会の権限の次は請願・陳情とは", () => {
    const { prev, next } = councilGuideNeighbors("powers");
    expect(prev?.key).toBe("operation");
    expect(next?.key).toBe("petitions");
  });

  it("最後のページは次が無い", () => {
    const { prev, next } = councilGuideNeighbors("petitions");
    expect(prev?.key).toBe("powers");
    expect(next).toBeNull();
  });
});
