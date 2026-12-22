# 個人ホームページの編集方法

日本語版と英語版の本文を、それぞれ別の HTML ファイルに分けています。
HTML を直接編集でき、ビルド作業や追加のソフトウェアは必要ありません。

## ファイルの場所

| ページ | 日本語版 | 英語版 |
| --- | --- | --- |
| About | `jp/index.html` | `en/index.html` |
| Research | `jp/research.html` | `en/research.html` |
| CV | `jp/cv.html` | `en/cv.html` |
| Publications | `jp/publications.html` | `en/publications.html` |
| Presentations | `jp/presentations.html` | `en/presentations.html` |

デザインは `css/style.css`、言語の記憶に使う処理は `js/language.js`、
プロフィール写真は `assets/images/profile.png` にあります。

トップ階層の `index.html`、`research.html`、`cv.html`、`publications.html`、
`presentations.html` は、以前の URL から新しいページへの案内用です。
内容を追加する場合は、上の表にある `jp` または `en` 内のファイルを編集してください。

## 論文・発表を追加する

1. 日本語版と英語版にそれぞれ追加する場合は、表にある２つのファイルを開きます。
2. 追加したい分類の見出し（例：`プレプリント`、`国内学会（口頭発表）`）を探します。
3. 既存の `<li>...</li>` をコピーし、著者・題名・日付・会議名などを変更して、同じリスト内に貼り付けます。
4. 両方の言語に表示する場合は、もう一方の言語版にも追加します。英語版に掲載する日本語の発表題目は、必要に応じて日本語のまま記載できます。

既存の表示内容は移行前の各言語版をそのまま引き継いでいます。
片方のファイルを編集しても、もう片方には自動では反映されません。

## 研究紹介を編集する

研究紹介は `jp/research.html`（日本語）と `en/research.html`（英語）にあります。
研究ごとに `<section class="section">...</section>` でまとまっているので、
研究を追加するときは、既存の section を丸ごとコピーして書き換えてください。

表や図の体裁も `css/style.css` にあります。
図は `assets/images/research/` にあります。日本語版は `_ja.svg`、英語版は `_en.svg` です。
数式は HTML の `<i>`、`<sub>`、`<sup>` で書いており、外部のライブラリは使っていません。
日本語版の本文は、段落ごとに1行で書いています。文の途中で改行すると、
ブラウザ上で余分な空白が入るためです。

## デザインを変える

見た目はすべて `css/style.css` で決めています。色・本文の幅は、冒頭の `:root` の値を変えるだけで全ページに反映されます。

`css/style.css` を変えたら、各ページの `style.css?v=20261222` の数字も変えてください
（例：`?v=20270110`）。数字が同じままだと、閲覧者のブラウザに古いデザインが残ることがあります。

## 折りたたみ

研究（`research.html`）と発表（`presentations.html`）は、見出しを押すと開きます。

```html
<details class="fold">
<summary><h2>見出し</h2><span class="fold-note">3件</span></summary>
<div class="fold-body">
    ...中身...
</div>
</details>
```

- 最初から開いておくには、`<details class="fold" open>` にします。
- 発表を追加・削除したら、見出しの横の件数（`fold-note`）も直してください。
- ページの最後の折りたたみには `fold-last` を付けています（下の罫線用）。
- 動画は、日本語ページが `stacked-cylinders.mp4`、英語ページが字幕を英語にした `stacked-cylinders-en.mp4` です。

## スライド・動画・画像の保存場所

関連ファイルはすべて `assets` の中にまとめています。

| 種類 | 保存場所 |
| --- | --- |
| 画像 | `assets/images/` |
| スライドのPDF | `assets/slides/` |
| 動画 | `assets/movies/` |

APS発表の動画は、ファイル名を `stacked-cylinders.mp4` にしています。
元の「円柱の積み上げ.mp4」と内容は同じです。

発表にスライドや動画を追加するときは、ファイルを該当フォルダに入れ、
`jp/presentations.html` または `en/presentations.html` の既存の
`<div class="presentation-media">...</div>` を参考にコピーして、
ファイル名と表示する文言を変更してください。PDFは `../assets/slides/`、
動画は `../assets/movies/` から始まるパスで指定します。
日英両方に表示する場合は、それぞれの HTML を編集します。

スライドは「スライドを見る」、動画は「動画を見る」を押すと開きます。
埋め込み表示を利用できない環境のために、別タブで開くリンクも付けています。

## GitHub Pages への反映

ZIP を展開した `ryudo-suzuki.github.io` フォルダの**中身**を、
現在の GitHub Pages リポジトリのルートへコピーし、同名ファイルを上書きしてください。
`jp`、`en`、`css`、`js`、`assets` の各フォルダも含めて反映します。
以前のリポジトリにルート直下の `images`、`slides`、`movies` が残っている場合は、
内容が `assets` 内に揃ったことを確認したうえで、それらを削除してください。
既存リポジトリの `.git` はそのまま残し、変更をコミット・プッシュしてください。
古い `/cv.html` などの URL からは、保存されている言語のページに移動します。
保存された言語がない場合は日本語版を開きます。
