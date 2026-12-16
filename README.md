# NUCLEO-F446RE ピンロケーター

NUCLEO-F446RE のピンが基板のどこにあるかと、各ピンに割り当てられた PWM・UART・CAN などの機能を、基板の図の上で探せる Web ページです。Cloudflare Workers で静的ファイルとして配信します。

## できること

- ピン名（`PA5`、`pa_5`）、Arduino の呼び名（`D13`、`A0`）、コネクタの位置（`CN7-21`、`CN7の21番`）、電源（`GND`、`3.3V`）で探せます。
- 機能名でも探せます。`CAN` や `PWM` のような種類、`TIM2` や `USART2` のような周辺機能、`TIM2_CH1` のような信号名、`SCL` や `TX` のような末尾の語、mbed の表記（`PWM2/1`、`ADC1/0`）に対応しています。
- 当てはまったピンは基板の図で強調され、ラベルが信号名に切り替わります。
- ピンを選ぶと、コネクタごとに上（USB 側）から何段目・下から何段目かを目盛りで数えて示します。モルフォコネクタは段、Arduino コネクタはピンの並びで数えます。
- 詳細欄には AF 番号付きの機能一覧、5 V トレラントかどうか、ボード上の配線（LED、ボタン、ST-LINK、ソルダーブリッジ）を出します。
- 図の B1 USER ボタンを押すと PC13 を、B2 RESET ボタンを押すと RESET（NRST）を選びます。
- 裏面から見た図（左右反転）に切り替えられます。
- 配色はシステムの設定に従い、ライトとダークを手動でも選べます。選んだ配色はブラウザに保存されます。
- 検索語と選んだピンは URL（`?q=CAN&pin=PB8`）に入るので、そのまま共有できます。

## データの出典

| 内容 | 出典 | 場所 |
| --- | --- | --- |
| コネクタの配置、ソルダーブリッジの既定値、電源 | UM1724 Rev 17（Table 10・19・29、Figure 24） | `src/data/board.ts` |
| 機能と AF 番号 | [STM32_open_pin_data](https://github.com/STMicroelectronics/STM32_open_pin_data)（コミット固定） | `src/data/mcu.generated.ts` |
| 5 V トレラント（FT・FTf・TTa）、出力電流 | DS10693 Rev 11（Table 10・13） | `src/data/mcu.ts`、`src/data/board.ts` |

AF 番号はデータシートの Table 11 とも突き合わせてあります。`mcu.generated.ts` は手で編集せず、次のコマンドで作り直します（Python 3 の標準ライブラリだけで動きます）。

```sh
npm run gen:data
```

基板の図は実物を簡略化して描いたもので、部品の位置は目安です。コネクタの並びと段の位置は UM1724 に合わせています。

## 開発

ホストに Node.js がなくても、`.devcontainer/` の開発コンテナで作業できます（Node.js 26、Python 3）。VS Code で「Reopen in Container」を選ぶと `npm ci` まで済みます。

```sh
npm run dev        # 開発サーバー（http://localhost:5173/nucleo-f446re-pin-locator/）
npm test           # Vitest
npm run typecheck  # tsc --noEmit
npm run build      # dist/ に出力
npm run preview    # ビルドして wrangler dev で確認（http://localhost:8787/nucleo-f446re-pin-locator/）
```

開発コンテナを使わない場合は、Docker で同じことができます。

```sh
docker run --rm -it -u 1000:1000 -e HOME=/tmp/home -v "$PWD":/app -w /app -p 5173:5173 node:26-trixie-slim npm run dev
```

## デプロイ（Cloudflare Workers）

`https://5c6f2f.com/nucleo-f446re-pin-locator/` で公開します。`wrangler.jsonc` は `dist/` を静的ファイルとして配信するだけの設定で、Worker のスクリプトはありません。ドメインのほかのパスは別のサイトが使っているので、`routes` でこのパスだけを受け持ちます。

公開するパスは `vite.config.ts` の `base` と `wrangler.jsonc` の `assets.base_path` の 2 か所で決めています。パスを変えるときは、両方と `public/_headers`、`public/404.html` を直してください。

### 手元からデプロイする

1. Cloudflare にログインします。
   - ブラウザが開ける環境: `npx wrangler login`
   - 開発コンテナの中: `npx wrangler login --device` を実行し、表示された URL をホストのブラウザで開いて許可します。
2. `npm run deploy` でビルドとアップロードを行います。

### GitHub に push してデプロイする

Cloudflare の Workers Builds を使うと、GitHub の main ブランチに push するたびにテスト、ビルド、デプロイが動きます。

1. Cloudflare のダッシュボードで Workers & Pages から nucleo-f446re-pin-locator を開き、Settings → Builds → Connect で GitHub のリポジトリを選びます。
2. ビルドの設定を次のようにします。
   - Build command: `npm test && npm run build`
   - Deploy command: `npx wrangler deploy`
   - Production branch: `main`

テストが失敗すると、そこで止まってデプロイされません。

`public/_headers` で `/nucleo-f446re-pin-locator/assets/*` に長期キャッシュを、全体に CSP などのセキュリティヘッダーを付けています。CSP は外部のスクリプトとフォントを読み込まない前提です。外部のアクセス解析などを足すときは CSP も直してください。

## 構成

```
src/
  data/       ボードとマイコンのデータ（mcu.generated.ts は自動生成）
  domain/     検索、位置と段数の計算、状態と URL の変換（DOM を使わない純粋な関数）
  view/       基板の SVG、検索結果と詳細、配色の切り替え
  styles/     CSS（light-dark() でライトとダークを切り替え）
tests/        データの整合性と検索のテスト
tools/        ピンデータの生成スクリプト
public/       _headers、404 ページ、配色の初期化スクリプト、第三者のライセンス表示
```

## ライセンス

このリポジトリのコードは MIT License です（`LICENSE`）。ただし、次のものは元のライセンスに従います。全文は `public/third-party-notices.txt` にあり、公開したページからも開けます。

- `src/data/mcu.generated.ts` の元データ（STM32_open_pin_data）: BSD 3-Clause License
- フォント（Barlow Semi Condensed、BIZ UDPGothic）: SIL Open Font License 1.1

STMicroelectronics とは関係のない非公式のツールです。STM32 と Nucleo は STMicroelectronics の商標です。
