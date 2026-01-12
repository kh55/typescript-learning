# TypeScript Learning - 売上データ処理アプリケーション

このプロジェクトは、TypeScriptで実装されたCSV形式の売上データを処理・集計するアプリケーションです。

## 概要

`data/sales.csv` から売上データを読み込み、以下の処理を行います：

1. **パース**: CSVファイルを解析してデータ行を抽出
2. **検証**: データの妥当性をチェック（必須フィールド、型チェックなど）
3. **集計**: 売上データを集計してレポートを生成
4. **出力**: 検証済みデータの集計結果とエラーデータを出力

## プロジェクト構成

```
.
├── src/                    # TypeScriptソースコード
│   ├── index.ts           # エントリーポイント
│   └── sales/
│       ├── types.ts       # 型定義
│       ├── parse.ts       # CSVパーサー
│       ├── validate.ts    # データ検証
│       └── aggregate.ts   # データ集計
├── data/
│   └── sales.csv          # 入力CSVファイル
├── dist/                  # ビルド出力（自動生成）
│   ├── report.json        # 集計レポート
│   └── errors.csv         # エラーデータ
├── package.json
├── tsconfig.json
├── Dockerfile
└── docker-compose.yml
```

## データ形式

### 入力CSV形式

CSVファイルは以下のカラムを持つ必要があります：

- `orderId`: 注文ID（必須）
- `customerId`: 顧客ID（必須）
- `productId`: 商品ID（必須）
- `quantity`: 数量（必須、正の整数）
- `unitPrice`: 単価（必須、正の数）
- `orderedAt`: 注文日（必須、YYYY-MM-DD形式）

### 出力

#### `dist/report.json`

集計レポートには以下の情報が含まれます：

- `totalRevenue`: 総売上
- `revenueByProduct`: 商品別売上
- `topCustomer`: 最高売上顧客
- `revenueByDate`: 日付別売上
- `revenueByDateAndProduct`: 日付×商品別売上

#### `dist/errors.csv`

検証エラーが発生した行の情報：

- `rowNumber`: 行番号
- `reason`: エラー理由
- `raw`: 元のデータ（JSON形式）

## セットアップ

### 必要な環境

- Node.js 20以上
- npm

### インストール

```bash
npm install
```

## 使用方法

### ビルド

```bash
npm run build
```

### 実行

```bash
npm run run
```

または、ビルドと実行を一度に行う場合：

```bash
npm run build && npm run run
```

実行後、以下の出力が生成されます：

- `dist/report.json`: 集計レポート
- `dist/errors.csv`: エラーデータ

コンソールには以下の情報が表示されます：

- 有効な行数
- エラー行数
- 出力ファイルのパス

## Dockerでの実行

### Docker Composeを使用

```bash
docker-compose up --build
```

### Dockerfileを使用

```bash
docker build -t typescript-learning .
docker run typescript-learning
```

## 技術スタック

- **言語**: TypeScript 5.0+
- **ランタイム**: Node.js 20+
- **ビルドツール**: TypeScript Compiler (tsc)
- **モジュールシステム**: CommonJS

## 開発

### TypeScript設定

- ターゲット: ES2021
- 厳密モード: 有効
- 出力ディレクトリ: `dist/`

### コード構造

- **`src/sales/types.ts`**: 型定義（`Sale`, `SaleRowRaw`, `ValidationError`, `Report`）
- **`src/sales/parse.ts`**: CSV文字列をパースして `SaleRowRaw[]` に変換
- **`src/sales/validate.ts`**: 生データを検証して `Sale[]` と `ValidationError[]` に分離
- **`src/sales/aggregate.ts`**: 検証済みデータを集計して `Report` を生成
- **`src/index.ts`**: メイン処理（ファイル読み込み、処理実行、結果出力）

## ライセンス

このプロジェクトはプライベートプロジェクトです。
