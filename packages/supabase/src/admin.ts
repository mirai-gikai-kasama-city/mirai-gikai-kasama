import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/supabase.types";

// Secret key client for server-side operations that bypass RLS
export function createAdminClient() {
  return createClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    {
      // 秘密の鍵でつなぐので、ログインの状態は持たない。
      // autoRefreshToken を切らないと、クライアントを作るたびに30秒ごとのタイマーが
      // 止まらずに残り、そのとき作っていたページの読み込み結果をつかんで離さないので、
      // サーバーのメモリが増え続ける
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    }
  );
}
