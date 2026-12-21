# myportfolio-site

吉田 龍生（tabunnhito）の就活向けポートフォリオサイトです。
ビルド不要の静的サイト（HTML / CSS / JS）で、GitHub Pages 等にそのまま公開できます。

## ファイル構成

- `index.html` — サイト本体（Hero → About → Works → Skills → Contact の1ページ構成）
- `style.css` — スタイル
- `script.js` — ナビ開閉・フェードイン・Works詳細モーダル・フォーム送信

## ローカルで確認する

`index.html` をブラウザで直接開くだけで表示できます。

## 更新するとき

- Works の概要と数字は `index.html` の `#works` セクション、取り組みの詳細はページ下部の `<dialog>`（`#detail-hinoe` / `#detail-hitoblog`）にあります。
- ひのえみくじのサムネイルは `.work-thumb` の中身です。画像を使う場合は `images/` に置き、プレースホルダーの `<div class="thumb-placeholder">` を `<img>` に置き換えてください。
