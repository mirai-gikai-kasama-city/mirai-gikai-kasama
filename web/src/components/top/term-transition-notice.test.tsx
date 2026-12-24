// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  TermTransitionNotice,
  termTransitionMessage,
} from "./term-transition-notice";

describe("termTransitionMessage", () => {
  it("新しい任期が始まった日と、任期の始まりと終わりを書く", () => {
    expect(termTransitionMessage()).toBe(
      "12月24日から、議員の新しい任期が始まりました（令和8年12月24日〜令和12年12月23日）。"
    );
  });
});

describe("TermTransitionNotice", () => {
  it("文と、図の一般選挙・任期の境目・最初の臨時会の印を出す", () => {
    render(<TermTransitionNotice />);
    expect(screen.getByText(termTransitionMessage())).toBeInTheDocument();
    expect(screen.getByText("12月13日 一般選挙")).toBeInTheDocument();
    expect(screen.getByText("前の任期")).toBeInTheDocument();
    expect(screen.getByText("新しい任期")).toBeInTheDocument();
    expect(screen.getByText("令和4年12月24日")).toBeInTheDocument();
    expect(screen.getByText("12月23日")).toBeInTheDocument();
    expect(screen.getByText("12月24日")).toBeInTheDocument();
    expect(screen.getByText("令和12年12月23日")).toBeInTheDocument();
    expect(screen.getByText("12月25日 最初の臨時会")).toBeInTheDocument();
    expect(screen.getByText("（議長・副議長の選挙など）")).toBeInTheDocument();
  });

  it("議員一覧への案内は入れない", () => {
    render(<TermTransitionNotice />);
    expect(screen.queryByText(/議員一覧/)).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
