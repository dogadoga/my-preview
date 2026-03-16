# my-preview

JSX メモビューアー — `src/components/` に JSX ファイルを追加するだけで自動的にサイドバーに表示されるプレビュー環境。

## セットアップ

```bash
npm install
npm run dev
# http://localhost:5173 をブラウザで開く
```

## コンポーネントの追加方法

`src/components/` に JSX ファイルを追加するだけ。`export default function` が必要。

```jsx
// src/components/MyNewMemo.jsx
export default function MyNewMemo() {
  return <div>新しいメモ</div>;
}
```

ファイル名からタイトルが自動生成されます（例: `MyNewMemo.jsx` → `My New Memo`）。

## 仕組み

Vite の `import.meta.glob` で `src/components/*.jsx` を自動検出し、サイドバーに一覧表示します。
