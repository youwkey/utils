# Project Instructions

## Commands

- `npm run dev` - 開発実行 (tsx)
- `npm run build` - ビルド (tsc)
- `npm run lint` - lint + prettier チェック
- `npm run lint:fix` - lint + prettier 自動修正
- コード変更後は必ず `npm run lint:fix` を実行すること

## Import

- `moduleResolution: "NodeNext"` のため、ローカルimportには `.js` 拡張子を付けること
  - `import { Foo } from './Foo.js'` (正)
  - `import { Foo } from './Foo'` (誤)

## Code Style

- オブジェクト型定義には `interface` ではなく `type` を使う
- import/export の順序は `simple-import-sort` が自動整理する

## Project Structure

```
src/
  index.tsx       # エントリポイント
  App.tsx         # レイアウト + 画面ルーティング
  types.ts        # 共有型定義
  screens/        # 各画面コンポーネント
```
