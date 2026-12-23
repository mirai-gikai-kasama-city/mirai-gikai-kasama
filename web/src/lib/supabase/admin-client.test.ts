import { createAdminClient } from "@mirai-gikai/supabase";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("createAdminClient", () => {
  beforeEach(() => {
    vi.stubEnv("SUPABASE_URL", "http://127.0.0.1:54321");
    vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("くり返しのタイマーを残さない（残ると、ページを開くたびにメモリが増え続ける）", async () => {
    const setIntervalSpy = vi.spyOn(globalThis, "setInterval");
    const client = createAdminClient();
    // 初期化（タイマーを始めるならここ）が終わるのを待つ
    await client.auth.getSession();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(setIntervalSpy).not.toHaveBeenCalled();
  });
});
