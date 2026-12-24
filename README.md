# Nucleo ピンロケーター

ST の Nucleo ボードのピンが基板のどこにあるかと、各ピンに割り当てられた PWM・UART・CAN などの機能を、基板の図の上で探せる Web ページです。Cloudflare Workers で静的ファイルとして配信します。

| ボード | マイコン | コネクタ | ディレクトリ |
| --- | --- | --- | --- |
| NUCLEO-G431KB（Nucleo-32） | STM32G431KBT6 | Arduino Nano | `nucleo-g431kb/` |
| NUCLEO-F446RE（Nucleo-64） | STM32F446RET6 | モルフォ、Arduino Uno | `nucleo-f446re/` |
| NUCLEO-F207ZG（Nucleo-144） | STM32F207ZGT6 | モルフォ、Zio（Arduino Uno を含む） | `nucleo-f207zg/` |
| NUCLEO-H723ZG（Nucleo-144） | STM32H723ZGT6 | モルフォ、Zio（Arduino Uno を含む） | `nucleo-h723zg/` |
| NUCLEO-H753ZI（Nucleo-144） | STM32H753ZIT6 | モルフォ、Zio（Arduino Uno を含む） | `nucleo-h753zi/` |

## できること

- ピン名（`PA5`、`pa_5`）、Arduino の呼び名（`D13`、`A0`）、コネクタの位置（`CN7-21`、`CN7の21番`）、電源（`GND`、`3.3V`）で探せます。
- 機能名でも探せます。`CAN` や `PWM` のような種類、`TIM2` や `USART2` のような周辺機能、`TIM2_CH1` のような信号名、`SCL` や `TX` のような末尾の語、mbed の表記（`PWM2/1`、`ADC1/0`）に対応しています。
- 当てはまったピンは基板の図で強調され、ラベルが信号名に切り替わります。
- ピンを選ぶと、コネクタごとに上（USB 側）から何段目・下から何段目かを目盛りで数えて示します。2 列のコネクタは段、1 列のコネクタはピンの並びで数えます。
- 詳細欄には AF 番号付きの機能一覧、5 V に耐えるかどうか、ボード上の配線（LED、ボタン、ST-LINK、はんだブリッジなど）を出します。配線はアイコンと短い名前で並べ、カーソルを合わせるかタップすると説明が開きます。
- 図のユーザーボタンやリセットボタンを押すと、つながっているピンを選びます。Nucleo-144 では RJ45 と USB OTG のコネクタも押せて、つながっているピンがすべて信号名つきで光ります。
- PC では、上のバーのスライダーで図の大きさを 50% から 200% まで変えられます。丸を押すと 50%、100%、200% になります。図の上で Ctrl（Mac は Command も可）を押しながらスクロールするか、タッチパッドでピンチしても変えられます。
- スマートフォンでは、図の上でピンチすると図だけを拡大・縮小できます。いちばん小さくすると基板の全体が見えます。
- 選んだ大きさはブラウザに保存されます。100% は最初の表示の大きさです。PC では、縦に長い Nucleo-144 は図を枠の幅に合わせ、ほかのボードは全体を枠に収めます。スマートフォンでは、文字が読める大きさにします。
- PC では、検索に当てはまったピンが枠の外にあるときに、上下の端に数を出します。
- 裏面から見た図（左右反転）に切り替えられます。
- 配色はシステムの設定に従い、ライトとダークを手動でも選べます。選んだ配色はブラウザに保存され、どのボードのページでも共通です。
- 検索語と選んだピンは URL（`?q=CAN&pin=PB8`）に入るので、そのまま共有できます。

## データの出典

| ボード | コネクタ、はんだブリッジの既定値、電源 | 5 V 耐性などの電気的特性 |
| --- | --- | --- |
| NUCLEO-G431KB | UM2397 Rev 2 | DS12589 Rev 6 |
| NUCLEO-F446RE | UM1724 Rev 17 | DS10693 Rev 11 |
| NUCLEO-F207ZG | UM1974 Rev 11 | DS6329 Rev 18 |
| NUCLEO-H723ZG | UM2407 Rev 6 | DS13313 Rev 5 |
| NUCLEO-H753ZI | UM2407 Rev 6 | DS12117 Rev 10 |

参照した表と節の番号は、各ボードの `board.ts` の先頭に書いてあります。H723ZG と H753ZI は同じ基板（MB1364）なので、コネクタと配線の分は `src/data/mb1364.ts` にあります。

機能と AF 番号は、ST が公開している [STM32_open_pin_data](https://github.com/STMicroelectronics/STM32_open_pin_data) から作っています。取得するコミットは固定です。各ボードの `mcu.generated.ts` は手で編集せず、次のコマンドで作り直します（Python 3 の標準ライブラリだけで動きます）。

```sh
npm run gen:data                                  # すべてのボード
python3 tools/gen_mcu_data.py nucleo-g431kb       # 1 つのボードだけ
```

基板の図は実物を簡略化して描いたもので、部品の位置は目安です。コネクタの並びと段の位置はマニュアルに合わせています。

## ボードを足す

1. `tools/gen_mcu_data.py` の `SOURCES` に、チップの XML と I/O の本数を加えます。`nucleo-xxxx/` ディレクトリを作ってからスクリプトを動かすと、`mcu.generated.ts` ができます。
2. `nucleo-xxxx/board.ts` に、コネクタの表、はんだブリッジの既定値、電源、検索の別名を書きます。ピン名の打ち間違いは型検査で見つかります。同じ基板でチップだけが違うボードは、`nucleo-h753zi/` のように共通の配線を読み込み、チップの違いだけを書きます。
3. 基板の形は `src/layouts/` から選びます。Nucleo-32、64、144 があり、同じ形ならそのまま使えます。
4. `nucleo-xxxx/index.html` と `main.ts` を、ほかのボードから写して直します。ビルドの対象と `sitemap.xml` には自動で入ります。
5. `index.html` と `src/home.ts` にそのボードを加えると、一覧に出ます。
6. `tests/boards.test.ts` の `BOARDS` と `tests/families.test.ts` の `CHIPS` にそのボードを加え、`tests/nucleo-xxxx/` にテストを書きます。

## 開発

ホストに Node.js がなくても、`.devcontainer/` の開発コンテナで作業できます（Node.js 26、Python 3）。VS Code で「Reopen in Container」を選ぶと `npm ci` まで済みます。

```sh
npm run dev        # 開発サーバー（http://localhost:5173/tools/pin-locator/）
npm test           # Vitest
npm run typecheck  # tsc --noEmit
npm run build      # dist/ に出力
npm run preview    # ビルドして wrangler dev で確認（http://localhost:8787/tools/pin-locator/）
```

開発コンテナを使わない場合は、Docker で同じことができます。

```sh
docker run --rm -it -u 1000:1000 -e HOME=/tmp/home -v "$PWD":/app -w /app -p 5173:5173 node:26-trixie-slim npm run dev
```

## デプロイ（Cloudflare Workers）

`https://5c6f2f.com/tools/pin-locator/` で公開します。`wrangler.jsonc` は `dist/` を静的ファイルとして配信するだけの設定で、Worker のスクリプトはありません。ドメインのほかのパスは別のサイトが使っているので、`routes` でこのパスだけを受け持ちます。

公開するパスは `vite.config.ts` の `base` と、`wrangler.jsonc` の `assets.base_path` と `routes` で決めています。パスを変えるときは、これらと `public/_headers`、`public/404.html` を直してください。

`routes` の末尾は `/*` ではなく `*` にしています。`/*` にすると、`/tools/pin-locator?q=CAN` のように `/` のない URL がこの Worker に届かず、404 になります。

以前の URL（`https://5c6f2f.com/nucleo-f446re-pin-locator/`）から `/tools/pin-locator/nucleo-f446re/` への転送は、Cloudflare の Redirect Rules で設定します。検索語を引き継げるように、クエリも転送します。

`sitemap.xml` には一覧と各ボードのページの URL が入ります。ビルドのたびに作り直すので、手で直す必要はありません。

### 手元からデプロイする

1. Cloudflare にログインします。
   - ブラウザが開ける環境: `npx wrangler login`
   - 開発コンテナの中: `npx wrangler login --device` を実行し、表示された URL をホストのブラウザで開いて許可します。
2. `npm run deploy` でビルドとアップロードを行います。

### GitHub に push してデプロイする

Cloudflare の Workers Builds を使うと、GitHub の main ブランチに push するたびにテスト、ビルド、デプロイが動きます。

1. Cloudflare のダッシュボードで Workers & Pages から pin-locator を開き、Settings → Builds → Connect で GitHub のリポジトリを選びます。
2. ビルドの設定を次のようにします。
   - Build command: `npm test && npm run build`
   - Deploy command: `npx wrangler deploy`
   - Production branch: `main`

テストが失敗すると、そこで止まってデプロイされません。

`public/_headers` で `/tools/pin-locator/assets/*` に長期キャッシュを、全体に CSP などのセキュリティヘッダーを付けています。CSP で許可している外部のスクリプトは、Cloudflare が自動で挿入する Web Analytics（`static.cloudflareinsights.com`）だけです。ほかの外部サービスを足すときは CSP も直してください。

## 構成

```
index.html      ボードの一覧
nucleo-*/       ボードごとのページとデータ
  board.ts          コネクタ、配線の説明、検索の別名
  mcu.generated.ts  マイコンのピンと機能（自動生成）
src/
  data/         ボードのデータの型と、複数のボードで共通のデータ（Nucleo-144 の接続表、MB1364 の配線、H7 の I/O の種類）
  layouts/      基板の形とコネクタの位置（Nucleo-32、64、144）
  domain/       検索、位置と段数の計算、表示範囲と拡大率の計算、状態と URL の変換（DOM を使わない純粋な関数）
  view/         基板の SVG と拡大表示、検索結果と詳細、吹き出し、配色の切り替え
  styles/       CSS（light-dark() でライトとダークを切り替え）
templates/      各ページに差し込む HTML の共通部分
build/          ビルド時に使う処理（sitemap.xml の生成）
tests/          データの整合性と検索のテスト
tools/          ピンデータの生成スクリプト
public/         _headers、404 ページ、配色の初期化スクリプト、第三者のライセンス表示
```

## ライセンス

このリポジトリのコードは MIT License です（`LICENSE`）。ただし、次のものは元のライセンスに従います。全文は `public/third-party-notices.txt` にあり、公開したページからも開けます。

- `nucleo-*/mcu.generated.ts` の元データ（STM32_open_pin_data）: BSD 3-Clause License
- フォント（Barlow Semi Condensed、BIZ UDPGothic）: SIL Open Font License 1.1

STMicroelectronics とは関係のない非公式のツールです。STM32 と Nucleo は STMicroelectronics の商標です。
