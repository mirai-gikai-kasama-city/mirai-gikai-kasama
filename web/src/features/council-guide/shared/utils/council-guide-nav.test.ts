import { describe, expect, it } from "vitest";
import {
  councilGuideNavItems,
  councilGuideNeighbors,
} from "./council-guide-nav";

describe("councilGuideNavItems", () => {
  it("市のページと同じ並びで4ページを返す", () => {
    expect(councilGuideNavItems().map((item) => item.title)).toEqual([
      "市政と市議会",
      "市議会の組織",
      "市議会の運営",
      "市議会の権限",
    ]);
  });

  it("リンク先はすべて /council 以下で重ならない", () => {
    const hrefs = councilGuideNavItems().map((item) => item.href);
    expect(hrefs).toEqual([
      "/council",
      "/council/organization",
      "/council/operation",
      "/council/powers",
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

  it("最後のページは次が無い", () => {
    const { prev, next } = councilGuideNeighbors("powers");
    expect(prev?.key).toBe("operation");
    expect(next).toBeNull();
  });
});
