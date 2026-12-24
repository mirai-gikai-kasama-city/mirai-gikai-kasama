// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MemberTermNav } from "./member-term-nav";
import { NewTermMemberPage } from "./new-term-member-page";

// パンくずは構造化データのために環境変数を読むので、ここでは中身を出さない（vi.mock は先頭へ巻き上げられる）
vi.mock("@/components/ui/breadcrumb", () => ({ Breadcrumb: () => null }));

describe("MemberTermNav", () => {
  it("先頭（いちばん新しい側）に「今の任期（準備中）」を出し、準備中のページへ送る", () => {
    render(<MemberTermNav termId="2022-12" view="faction" />);
    const links = within(screen.getByRole("navigation")).getAllByRole("link");
    expect(links[0]).toHaveTextContent("今の任期（準備中）");
    expect(links[0]).toHaveAttribute("href", "/members/terms/2026-12");
    expect(links[1]).toHaveTextContent("令和4〜8年");
    expect(links[1]).toHaveAttribute("href", "/members/by-faction");
    expect(links[1]).toHaveAttribute("aria-current", "page");
  });
});

describe("NewTermMemberPage", () => {
  it("準備中の文を出し、任期のボタンは「今の任期（準備中）」を選んだ形にする", () => {
    render(<NewTermMemberPage />);
    expect(
      screen.getByText("令和8年12月24日からの任期の議員一覧は準備中です。")
    ).toBeInTheDocument();
    const current = screen
      .getAllByRole("link")
      .find((link) => link.getAttribute("aria-current") === "page");
    expect(current).toHaveTextContent("今の任期（準備中）");
  });
});
