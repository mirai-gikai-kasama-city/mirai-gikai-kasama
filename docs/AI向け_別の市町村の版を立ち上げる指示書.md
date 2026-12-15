# AI向け指示書：議会ノートの「別の市町村の版」を立ち上げる

> この文書は、AIコーディングエージェント（Claude Code、Codex など）に読み込ませるための指示書です。
> 読み手は AI であることを前提に、省略せずに書いています。人間向けの概要は別紙「議会ノートのしくみと作り方」を参照してください。

---

## 0. この文書の読み方と、あなた（AI）の役割

- あなたの仕事は、**かさま議会ノート（茨城県笠間市版）のリポジトリを土台に、別の市町村（以下「対象市」）の版を立ち上げ、公開可能な状態まで持っていくこと**です。
- 作業を始める前に、この文書を最後まで読み、続けてリポジトリの `AGENTS.md`・`FORK_GUIDELINES.md`・`docs/20261213_2000_別の市町村の版を作る手順.md` を読んでください。この文書と `AGENTS.md` が食い違うときは、**この文書を優先**します（`AGENTS.md` は本家 team-mirai の開発規約で、fork 運用には合わない部分があります）。
- 依頼主（人間）は非エンジニアの可能性があります。人間への報告・質問は、専門用語を避け、**何が決まれば次に進めるか**を短く伝えてください。
- **§5「人間に必ず確認すること」に当たる操作は、自分で実行せず、人間に確認・依頼してください。** それ以外は自律的に進めて構いません。
- 推測で事実を埋めないでください。資料で確かめられないことは「未確認」として残し、人間に報告します。

---

## 1. ゴール（完了の定義）

### 1.1 最初のゴール（MVP）

次の状態になったら、MVP 完了として人間に報告します。

1. 対象市の名前・サイト名・運営者・色・ロゴで、公開サイト（web）と管理画面（admin）が表示される。
2. **直近の1任期分**（人間と合意した範囲）の本会議の議案が、番号・件名・議決結果・議決日・出典つきで載っている。
3. 議員の一覧（現職）が載っている。
4. 対象市のデータがまだ無いページは、**非表示**になっている（笠間市の内容が1つも表示されない）。
5. `pnpm lint`・`pnpm typecheck`・単体テストが通る（§7 の既知の失敗を除く）。
6. 本番環境（Vercel＋Supabase）に、人間の承認を得てデプロイ済み。または、デプロイ直前の状態で人間の承認待ち。

### 1.2 その後に広げるもの（MVP の後）

- 過去の任期の議案、議員ごとの賛否、一般質問、請願・陳情、委員会、「市議会のしくみ」ページ、議員の任期の履歴。
- 毎回の議会（定例会・臨時会）の後の更新手順の定着（§4 フェーズ6）。

---

## 2. 前提知識

### 2.1 系譜とライセンス

```
team-mirai/mirai-gikai（本家「みらい議会」、AGPL-3.0、政党チームみらい）
  └─ Suuuisui/mirai-gikai-tagawa（福岡県田川市版）
       └─ mirai-gikai-kasama-city/mirai-gikai-kasama（茨城県笠間市版＝かさま議会ノート）
            └─ （これから作る）対象市版
```

- AGPL-3.0 と `FORK_GUIDELINES.md` により、次の4つは**必須**です。
  1. サービス名・ロゴ・primary 色を本家と変える（笠間版とも変える）。
  2. 「これは政党チームみらいが運営しているものではありません」をサイト内に表示する（笠間版で表示済み。消さない）。
  3. 改変後のソースコードを公開し、サイトから公開先へリンクする（`SITE.sourceCodeUrl`）。
  4. 改変した旨と日付を明記する。
- コードのあちこちに「田川市」「tagawa」が残っています。これは**田川市版から引き継いだ部品**で、笠間版では使っていないか非表示にしています（§2.5）。消す必要はありませんが、対象市の画面に出ないことは確認してください。

### 2.2 リポジトリの構成（pnpm モノレポ）

| ディレクトリ | 役割 |
| --- | --- |
| `web/` | 公開サイト（Next.js App Router、ポート3000） |
| `admin/` | 管理画面（Next.js、ポート3001）。議案の編集、トップの注目議案、AIインタビュー設定など |
| `packages/shared/` | web・admin・seed の共通部品。**`src/municipality.ts` が自治体ごとの設定の置き場所** |
| `packages/seed/` | データ投入。`kasama/` が笠間市の議案データ、`csv/` が CSV → DB の投入、`tagawa/` は田川市版の残り |
| `packages/supabase/` | Supabase クライアントと生成された型 |
| `supabase/` | DB のマイグレーション（約100本）と `config.toml` |
| `worker/` | トピック分析（AIインタビューの集計。MVP では触らない） |
| `.github/workflows/` | CI とデプロイ。**`main` への push で本番デプロイ**（`deploy.yml`） |
| `docs/` | 設計・運用の記録。ファイル名は `YYYYMMDD_HHMM_題名.md` |

### 2.3 データの流れは2系統ある

**系統A：議案（DB に入るもの）**

```
公開資料（議会だより・会議録・市の議決結果ページ）
  → packages/seed/<市>/<会期>.ts に、会期ごとの議案を TypeScript のデータとして書き起こす（人＋AI）
  → pnpm --filter @mirai-gikai/seed <市>:build-csv   … packages/seed/csv/data/*.csv を生成
  → pnpm seed:csv                                    … CSV を Supabase に全削除→再投入
  → web が DB から読んで表示
```

- 笠間版は**スクレイピングではなく、会期ごとのデータファイルに書き起こす方式**です（`packages/seed/kasama/h18-1-rinji.ts` 〜 `r8-4-teirei.ts`、約110会期）。1ファイルには、会期の情報（`KasamaSession`）と議案の配列（`KasamaBill[]`）が入ります。形は `packages/seed/kasama/types.ts` を読んでください。
- 各ファイルの冒頭のコメントに、**どの資料の何ページから転記したか、資料どうしの食い違いをどちらに寄せたか**が書いてあります。対象市でも必ず同じように書きます（例：`r8-3-teirei.ts` の冒頭）。
- 議案の本文の末尾には「## 出典」が自動で付きます（`packages/shared/src/council/bill-source-section.ts`）。web はこの文言を目印に出典バッジを出すので、**議会名（`MUNICIPALITY.councilName`）を変えたら、CSV を作り直してから投入**してください。
- 市の番号が無い議事（会期の決定、委員の選任など）は、当サイト独自の番号「種類-番号」を付けて載せられます（`packages/seed/kasama/unnumbered.ts`、`docs/20261123_2044_当サイトで付ける番号の種類.md`）。**MVP では省略して構いません。**

**系統B：web に直接持つ静的データ（DB に入らないもの）**

| 中身 | 置き場所 | 作り方 |
| --- | --- | --- |
| 議員の名簿・任期 | `web/src/features/members/shared/data/member-profiles.ts`、`member-terms.ts` | 市の議員名簿・会議録から手で起こす |
| 委員会 | `web/src/features/committees/shared/data/kasama-committees.ts`、`kasama-committee-referrals.ts`、`packages/shared/src/council/kasama-committee-rosters.ts` | 条例・委員会名簿から |
| 一般質問 | `web/src/features/general-questions/shared/data/*` | 笠間市は「一般質問通告」の検索ページを `packages/seed/kasama/scrape-questions.ts` で読み取り、議会だよりの要約は別に起こしている |
| 「市議会のしくみ」 | `web/src/features/council-guide/` | 市の公式サイトの説明から書く |
| 会議録の索引 | `web/src/features/official-minutes/shared/data/` | 田川市版の部品 |
| 用語集・テーマ | `web/src/features/glossary/`、`web/src/features/search/shared/data/bill-themes.ts` | 大半は市に依らない。確認して残す |

**重要**：系統Bのファイルは、コピーした時点では**笠間市の中身のまま**です。置き換えるか、§2.5 の方法で非表示にしないと、対象市のサイトに笠間市の議員が出ます。

### 2.4 自治体の設定（`packages/shared/src/municipality.ts`）

自治体ごとに変わる名前・リンク・運営者は、すべてここに集めてあります。web・admin の画面の文言、ページの題名と説明、AI チャットへの指示、議案の出典は、ここの値から組み立てています。

| 定数 | 中身 |
| --- | --- |
| `MUNICIPALITY.prefecture` / `cityName` / `councilName` | 都道府県、市町村名、議会名 |
| `MUNICIPALITY.officialSiteName` / `officialSiteUrl` | 公式サイトの呼び方とトップ |
| `MUNICIPALITY.newsletterName` | 議会だよりの名前（無ければ人間に相談） |
| `MUNICIPALITY.minutes` | 会議録の呼び方と、会議録（検索システム）のトップの URL |
| `MUNICIPALITY.broadcast` | 本会議中継の呼び方と URL（無ければ人間に相談） |
| `MUNICIPALITY.sessionKeyPrefix` | 会期キーの頭（笠間は `kasama`）。seed の会期の `slug` の頭と**必ず揃える** |
| `SITE` | サイト名、トップの副題、説明、ソースコードの公開先 |
| `OPERATOR` | 運営者名、氏名（漢字と読み）、連絡先メール |

`web/src/config/municipality-hardcode.test.ts` が、画面の文言に「笠間」「かさま」を直接書いていないかを見張っています。対象市版では、このテストの `FORBIDDEN` を対象市の名前（例：`/水戸|みと/`）に変え、`ALLOWED_TEXTS` を対象市の事実の文に変えてください。以後、文言に市の名前を直接書くとテストが落ちます。

### 2.5 対象市のデータが無いページを隠す

`web/src/config/site-sections.ts` の `HIDDEN_SECTION_PREFIXES` に入れたパスは、ミドルウェア（404）・メニュー・サイトマップから外れます。MVP では、データを用意できていないページ（例：`/committees`、`/questions`、`/petitions`、`/members/terms`、`/council`、`/sessions/terms` など）をここに足してください。足したら、そのページへのリンクがトップやフッターに残っていないかも確かめます（`site-sections.test.ts` が一部を検査します）。

---

## 3. 絶対に守るルール

1. **秘密の値をコミットしない。** `.env`、API キー、Supabase の service_role キー、Vercel トークン、OAuth のシークレットは、`.env` と Vercel／GitHub の Secrets にだけ置く。
2. **本家（team-mirai）・田川市版・笠間市版のリポジトリに push しない。** push 先は対象市版のリポジトリだけ。
3. **`main` への push は本番デプロイになる。** 作業はブランチで行い、プルリクエストで `main` に取り込む（笠間版もこの流れ）。取り込みは人間の承認を得てから行う。
4. **公式サイトへのアクセスは控えめに。** 自動で取得するときは1リクエストごとに1.5秒以上あける。User-Agent にはサイト名を入れる（例：`<サイト名>-seed`）。取得結果はキャッシュし、同じページを何度も取りに行かない。
5. **事実は公開資料から転記し、出典を残す。** 番号・件名・議決結果・議決日・賛否・提出者は、議会だより・会議録・市の公式ページにあるとおりに書く。要約・言い換えで事実を変えない。
6. **資料どうしが食い違ったら、どちらかに黙って寄せない。** どれを正としたか、もう一方に何と書いてあるかを、会期ファイルの冒頭のコメントに残す（笠間版は「会議録を正」とした例が多い）。
7. **中立に書く。** 議員の評価につながる表現（「〜した議員は問題だ」など）を書かない。討論の主張は「○○議員は〜と主張した」の形で、発言者の主張として書く。賛否の数は議員の評価ではない。
8. **AI が書いた解説は、運営者（人間）の確認を経てから本番に入れる。** 確認前の会期は、本番 DB への投入（`seed:csv` を本番に向けること）をしない。
9. **推測で埋めない。** 分からないことは `未確認` とコメントに書き、人間への報告に載せる。
10. **笠間市の中身を対象市のサイトに出さない。** 系統Bのデータは置き換えるか隠す（§2.5）。

---

## 4. 手順（フェーズごと）

各フェーズの終わりに、§8 の形で人間に報告してください。

### フェーズ0：対象市の公開情報を調べる（ここで全体の作業量が決まる）

対象市の公式サイトで次を調べ、`docs/YYYYMMDD_HHMM_<市名>の公開情報の調査.md` にまとめます。

| 調べること | 記録すること |
| --- | --- |
| 議案と議決結果 | 公開されている場所（HTML の一覧か、PDF だけか）、何年分あるか、会期ごとの URL の形 |
| 議会だより | 名前、何号から公開されているか、審議結果の表と**議員ごとの賛否一覧**があるか（あれば何号から） |
| 会議録 | 検索システムの種類（URL のドメイン、提供している会社）、何年分あるか、会議ごとの URL の形 |
| 本会議の中継・録画 | YouTube か独自のシステムか、何年分あるか |
| 議員名簿 | 現職の名簿のページ、党派・会派・委員会が載っているか、過去の任期の名簿があるか |
| 一般質問 | 通告の一覧があるか、議会だよりに要約があるか |
| 請願・陳情 | 一覧があるか、議会だよりの審議結果に載るか |
| 議会のしくみの説明 | 「市議会の組織」「運営」「請願の出し方」などのページの URL |
| 定数・任期 | 議員の定数、任期の始まりの日、直近の一般選挙の日 |
| 合併 | 合併した市町村なら、その年と旧市町村 |

調査の後、人間に次を提案し、合意をとります。

- **MVP に載せる範囲**（例：直近の1任期分の議案と現職の議員）。
- 議案の書き起こしの主な資料（議会だよりの審議結果か、市の議決結果ページか）。

### フェーズ1：リポジトリを用意する

1. 人間から、対象市版の GitHub リポジトリの場所を受け取る（作成は人間に依頼：§5）。
2. 土台を取得する。土台は笠間版リポジトリ `https://github.com/mirai-gikai-kasama-city/mirai-gikai-kasama` の **`main`（本番）の、作業を始める時点の最新**。笠間版は今も育っているので、決まった断面は無い。履歴ごとコピーして、対象市版のリポジトリへ push する（`git remote` で origin を対象市版、upstream を笠間版にする）。どのコミットから始めたかを、対象市版の `docs/` に記録する。
   - 後から笠間版の改良を取り込みたいときは、`git fetch upstream` → `upstream/main` を作業ブランチにマージする。対象市のデータ・設定（`municipality.ts`、`packages/seed/<市>/`、系統Bのデータ）と衝突したら、対象市側を残す。
3. 作業ブランチを作る（例：`feature/<市のローマ字>-setup`）。
4. `pnpm install`（Node 22 以上、pnpm 10）。
5. ローカルの DB を起動する：`npx supabase start` → `npx supabase status` の値で `.env` を作る（`.env.example` を写して埋める）。続けて `pnpm db:migrate`。
6. `pnpm dev` で web（3000）と admin（3001）が開けることを確かめる。

### フェーズ2：名前・見た目・運営者を差し替える

1. `packages/shared/src/municipality.ts` の全項目を対象市の値にする（運営者の情報は人間から受け取る）。
2. 色：`web/src/app/globals.css` の `--primary`・`--primary-accent`・`--mirai-gradient-start`・`--mirai-gradient-end`、`web/src/app/layout.tsx` の `themeColor`。本家（`#2aa693` 系）とも笠間（`#4a7f1c` 系）とも違う色にする。色は人間に候補を出して決めてもらう。
3. 画像：`web/public/img/logo.svg`・`service-logo.svg`・`ogp-logo.png`・`hero_background.png`、`web/public/ogp.jpg`、`web/public/icons/`。素材は人間から受け取るか、人間の了承を得て作る。
4. `web/public/manifest.json` の `name`・`short_name`・`description`（JSON なので設定ファイルを読めない。手で合わせる）。
5. 市の事実を含む文言を書き直す：
   - `web/src/components/top/about.tsx`（「合併から20年」など）
   - `web/src/lib/seo/page-copy.ts` のうち、委員会の名前・合併の年などを含む説明
   - `web/src/features/council-guide/`（MVP で隠すなら後回しでよい）
6. 残っている笠間の表記を確かめる：`笠間|かさま|kasama` を `web/src`・`admin/src`・`packages/shared/src` で検索し、**画面に出るもの**が残っていないか確認する（コメント、`kasama-` で始まるファイル名・変数名、系統Bのデータは除く）。見張りのテスト（§2.4）の `FORBIDDEN` を対象市の名前に変える前に、一度 `笠間|かさま` のまま走らせて、取りこぼしが無いことを確かめるとよい。
7. 運営者の情報（`OPERATOR`）は、サイトを見る人が誰の運営か判断できるよう正確に書く。人間に確認する。

### フェーズ3：議案データ（系統A）を作る

1. `packages/seed/kasama/` を `packages/seed/<市のローマ字>/` に写し、共通の部品（`types.ts`・`csv-rows.ts`・`build-csv.ts`・`sessions.ts`・`unnumbered.ts`）を残して、会期ファイル（`h18-1-rinji.ts` 〜）を消す。
2. 型の名前の `Kasama` と、会期の `slug` の型 `` `kasama-${string}` `` を対象市のものに変える。`slug` の頭は `MUNICIPALITY.sessionKeyPrefix` と同じにする。
3. `KasamaResultLabel`（議決結果の言葉）を、対象市の議会だより・議決結果ページの言葉に合わせて見直す。
4. `packages/seed/package.json` に `"<市>:build-csv": "tsx <市>/build-csv.ts"` を足す。
5. 会期ファイルを書く。1会期＝1ファイル、名前は `r8-3-teirei.ts`（令和8年第3回定例会）の形。
   - 冒頭のコメントに、転記した資料（号・ページ・会議録の号）、資料の食い違いと判断、未確認の点を書く。
   - `members`（その会期の議員名簿）は、議会だよりの賛否一覧の列の順と同じにする（`vote.marks` がこの順で対応する）。
   - `source`（解説の典拠）は `minutes`（会議録）・`explanation-materials`（議案説明資料）・`broadcast`（中継）から選ぶ。会議録がまだ公開されていない直近の会期は `explanation-materials` か `broadcast`。
   - 賛否一覧が無い時期の採決は `vote: { unpublished: true }`。全会一致なら `vote` を省く。
   - `summary`（短い要約）と `body`（解説の本文、Markdown）は、§3 の 5〜7 に従って書く。
6. `sessions.ts` に会期を足し、`pnpm --filter @mirai-gikai/seed <市>:build-csv` → `pnpm seed:csv`（ローカル DB）で投入。
7. web で、会期の一覧・議案の一覧・議案の詳細（出典バッジ、議決結果、賛否）を確かめる。
8. 会期ファイルごとに、`packages/seed/kasama/*.test.ts` にならって最低限のテストを足す（件数、番号の重複が無い、`members` と `marks` の長さが合う など）。

### フェーズ4：静的データ（系統B）と、隠すページ

1. MVP では、議員の一覧（`member-profiles.ts` の現職分と、`member-terms.ts` の直近の任期）を対象市のものに置き換える。
2. それ以外の系統Bのページは、`web/src/config/site-sections.ts` で隠す（§2.5）。隠したページのデータファイルは、笠間市の中身のまま残っていても表示はされない。ただし、**サイトマップ・検索・トップのリンクに出ないこと**を確かめる。
3. 一般質問を載せる場合：対象市に通告の一覧があれば、`packages/seed/kasama/parse-questions.ts`・`scrape-questions.ts` を参考に読み取りを作る（§3 の 4 を守る）。

### フェーズ5：本番環境を用意して公開する

アカウントの作成・支払い・ドメインの購入は人間の作業です（§5）。人間に、次を**この順で**依頼してください。

1. Supabase のプロジェクト（東京リージョン）。受け取るもの：プロジェクト ref、URL、publishable キー、service_role キー。
   - 田川市版の運用ガイドに「新形式の `sb_secret_` キーで Invalid API key になったので旧形式の service_role JWT を使う」とある（`docs/20260716_1100_運用保守ガイド.md`）。同じ症状が出たら旧形式を使う。
2. マイグレーションを本番に当てる：`npx supabase link --project-ref <ref>` → `npx supabase db push`（実行前に人間の承認をとる）。
3. 管理画面の Google ログイン：`docs/20260407_1800_adminGoogleログイン設定手順.md` に従い、人間に Google Cloud で OAuth クライアントを作ってもらう。
4. Vercel：プロジェクトを2つ（rootDirectory が `web` と `admin`）。環境変数は `.env.example` の一覧どおり。
   - `AI_GATEWAY_API_KEY` は**月額の上限つき**で発行してもらう。`CHAT_DAILY_USER_COST_LIMIT_USD`・`CHAT_DAILY_TOTAL_COST_LIMIT_USD`・`CHAT_MONTHLY_TOTAL_COST_LIMIT_USD` も必ず設定する（値は人間と決める）。
5. GitHub の Secrets：`VERCEL_TOKEN`（期限なし）、`VERCEL_TEAM_ID`、`VERCEL_PROJECT_ID_WEB`、`VERCEL_PROJECT_ID_ADMIN`（`deploy.yml` が使う）。
6. **自動更新は止めたままにする**：`.github/workflows/council_auto_update.yml` は田川市版の取り込み（`tagawa:*`）のまま。笠間版でスケジュールを外し、手動実行でもジョブが動かないようにしてある（ファイル冒頭の【停止中】）。対象市版でもこのまま止めておき、対象市の自動更新は MVP の後で作る。
7. 本番 DB への投入：`.env` を本番の値にして `SEED_CSV_ALLOW_REMOTE=1 pnpm seed:csv`（**localhost 以外への投入はこの変数が無いと止まる仕組み**。実行前に人間の承認をとる）。
8. `main` に反映 → `deploy.yml` でデプロイ → 完了**後**に `/api/revalidate`（`REVALIDATE_SECRET`）でキャッシュを破棄。
9. ドメインを Vercel に向ける（DNS の設定は人間の作業。手順を具体的に案内する）。
10. 公開後、スマホ幅（375px）と PC 幅（1280px）で主要ページを確かめ、人間に URL を報告する。

### フェーズ6：運用（議会のたびに）

定例会（多くは年4回）・臨時会の後に、次を行う手順を `docs/` に対象市版の運用ガイドとして書き、人間に渡します。

1. 新しい会期の会期ファイルを書く（議会だより・会議録の公開を待つ。先に議決結果ページだけで事実を入れ、解説は後から足してもよい）。
2. `<市>:build-csv` → 人間の確認 → 本番に `seed:csv` → revalidate。
3. 管理画面の「トップページ編集」で、注目の議案を新しい会期のものに入れ替える（人間の判断）。
4. 議員の異動（辞職・補欠選挙）があれば系統Bの名簿を直す。

---

## 5. 人間に必ず確認・依頼すること

次の操作は、**自分では実行せず**、人間に確認するか、人間に作業してもらってください。

| 操作 | 理由 |
| --- | --- |
| アカウントの作成（GitHub・Vercel・Supabase・Google Cloud・AI Gateway）、料金の支払い、ドメインの購入 | 名義と費用の負担は人間が決める |
| 運営者の情報（`OPERATOR`）、サイト名、色、ロゴ | サイトに表示され、責任の所在になる |
| MVP に載せる範囲（何年分か） | 作業量が大きく変わる |
| 本番 DB へのマイグレーション・データ投入 | 取り消しが難しい |
| `main` への反映（＝本番デプロイ） | 公開される |
| AI が書いた解説の公開 | 内容の責任は運営者にある |
| AI の月額の上限、チャットのコストの上限 | 費用 |
| 資料どうしの食い違いのうち、判断が付かないもの | 事実の扱い |

---

## 6. 完了前のチェックリスト

- [ ] `municipality.ts` の全項目が対象市の値になっている
- [ ] 画面に「笠間」「かさま」が出ない（トップ・会期一覧・議案詳細・議員一覧・フッター・利用規約・プライバシーポリシー・管理画面のログイン）
- [ ] 「これは政党チームみらいが運営しているものではありません」が表示されている
- [ ] フッターのソースコードのリンクが、対象市版のリポジトリを指している
- [ ] 色・ロゴ・ファビコン・共有画像（OGP）が対象市のもの
- [ ] 議案の詳細に出典バッジと「## 出典」が出る
- [ ] 隠したページが 404 になり、メニュー・サイトマップに出ない
- [ ] `pnpm lint`・`pnpm typecheck`・`pnpm test` が通る（§7 の既知の失敗を除く）
- [ ] `.env` やキーがコミットに含まれていない（`git log -p` で確認）
- [ ] `council_auto_update.yml` が止まったまま（`on:` に `schedule` が無い）
- [ ] AI チャットのコストの上限が設定されている

---

## 7. 既知の落とし穴

- **Windows で作業する場合**
  - `git config core.autocrlf` が `true` だと、`biome format --write .` をリポジトリ全体にかけると、全ファイルの改行が変わって差分が1,000件以上に見える。整形は**変更したファイルだけ**にかける（例：`node node_modules/@biomejs/biome/bin/biome check --write <ファイル>`）。
  - PowerShell からファイル名の配列を `pnpm exec` や `.cmd` 経由で渡すと、`(main)` や `[slug]` の括弧で壊れる。`node` で biome を直接呼ぶ。
  - 次の単体テストは、パスの区切り（`\`）のせいで Windows では元から失敗する。変更のせいではない：`packages/seed/tagawa/council-update-utils.test.ts`（parseOutDir）、`admin/src/lib/routes.test.ts`（2件）、`admin/src/features/auth/server/lib/admin-guard-coverage.test.ts`（1件）。
- **整形ツールの巻き込み**：整形で、作業と関係のないファイル（大きなデータファイルなど）まで書き換わることがある。コミット前に `git diff --stat` を見て、関係のないファイルは `git restore` で戻す。
- **会期キーの頭**：`MUNICIPALITY.sessionKeyPrefix` と、seed の会期の `slug` の頭が違うと、委員会の名簿の会期名や一般質問の並び順が崩れる。
- **出典の文言**：`bill-source-section.ts` の文言を変えたら、本番 DB の本文が作り直されるまで、古い文言も読めるように `parseBillSources` 側を先に直す。
- **市長ページ（`web/src/features/mayor/`）**は田川市のデータ。`site-sections.ts` で隠したままにする。
- **田川市の CSV**：`packages/seed/csv/data/*.csv` は `<市>:build-csv` を実行すると置き換わる。笠間版の CSV を誤って本番に投入しないよう、投入前に `diet_sessions_rows.csv` の中身を確認する。
- **Vercel のトークン失効**：Actions が `The token provided via --token argument is not valid` で落ちたら、人間に期限なしのトークンを作り直してもらい、`VERCEL_TOKEN` を更新する。

---

## 8. 人間への報告の形

各フェーズの終わりに、次の形で、専門用語を避けて報告してください。

```
【フェーズN 完了／途中】
できたこと：（1〜3行）
確かめたこと：（テスト、画面で見たこと）
決めてほしいこと：（あれば。選択肢と、おすすめ）
お願いしたい作業：（アカウント作成など、人間にしかできないこと。手順を具体的に）
次にやること：（1行）
```

---

## 9. 参照ドキュメント（リポジトリ内）

| ファイル | 内容 |
| --- | --- |
| `docs/20261213_2000_別の市町村の版を作る手順.md` | 差し替えるファイルの一覧（作業者向けの短い版） |
| `FORK_GUIDELINES.md` | フォークの決まり（名前・ロゴ・色・免責文言・ソース公開） |
| `AGENTS.md` | 本家の開発規約（fork 運用と合わない部分はこの文書を優先） |
| `docs/20260716_1100_運用保守ガイド.md` | 田川市版の運用ガイド。デプロイ、データ更新、トラブル対応の実例 |
| `docs/20261123_2044_当サイトで付ける番号の種類.md` | 市の番号が無い議事の番号の付け方 |
| `docs/20261011_1300_出典の明示と会議録の取り込み.md` | 出典の示し方と会議録の扱い |
| `docs/20260407_1800_adminGoogleログイン設定手順.md` | 管理画面の Google ログインの設定 |
| `docs/20260923_0000_市議会データの定期自動更新.md` | 田川市版の毎日の自動更新の仕組み（対象市で作るときの参考） |
| `packages/seed/kasama/types.ts` | 会期・議案のデータの形 |
| `packages/seed/kasama/r8-3-teirei.ts` | 会期ファイルの書き方の見本（冒頭のコメントを特に参照） |
| `packages/shared/src/municipality.ts` | 自治体の設定 |
| `web/src/config/site-sections.ts` | 隠すページの設定 |
