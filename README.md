# しばいぬとむげんのほね — 開発者サイト

GitHub Pages向けの静的サイトです。ビルド・npm・外部ライブラリは不要です。
公開操作・GitHubへのプッシュは行っていません。

## ローカルで確認する

`index.html` をブラウザで開いてください。CSS・画像・JavaScriptは相対パスで読み込むため、ローカルでも動作します。

## ファイル

- `index.html`：日本語版のアプリ紹介・あそびかた・ゲーム情報・問い合わせ先
- `en/index.html`：英語版
- `es/index.html`：スペイン語版
- `pt-br/index.html`：ポルトガル語（ブラジル）版。ヘッダーの4言語リンクで相互に移動
- `styles.css`：PC／スマホ用レイアウト
- `site-config.js`：公開情報の設定
- `site.js`：メール・公開状況・任意リンクの反映
- `assets/`：アプリ内のドット絵素材とアイコン
- `.nojekyll`：Jekyll処理を使わず静的ファイルとして配信

本ページのダンジョンの図は実際のゲーム素材を組み合わせた紹介用イメージです。ゲームのスクリーンショットとしては使用しないでください。

## 公開前に確認する項目

1. `site-config.js` の `contactEmail` を確認してください。現在は指定された `6uu6mr@gmail.com` を設定しています。メールは4言語のHTMLにもJavaScript無効時の代替として記載しているので、変更時には5ファイルを更新してください。
2. `developerName` に、Play Consoleに表示する正式な開発者名を記入してください。未設定では開発者名の行を表示しません。
3. Playで公開されたら、`playStoreUrl` に実際のGoogle Play URLを記入してください。「公開準備中」がストアリンクに変わります。
4. プライバシーポリシーを別途作成・確認・公開したら、`privacyPolicyUrl` にURLまたは `privacy.html` などの相対パスを記入してください。言語別のポリシーを用意する場合は `privacyPolicyUrls.ja`・`privacyPolicyUrls.en`・`privacyPolicyUrls.es`・`privacyPolicyUrls["pt-BR"]` を設定します。相対パスはどちらのページからもサイトのルート基準で解決します。設定後にフッターへリンクを表示します。**この一式にはプライバシーポリシー本文は含まれていません。** Google Play公開前に必ず用意し、アプリ内からも閲覧できるようにしてください。
5. 最終リリースのアプリ名・対応OS・対応言語・広告の有無に合わせて各言語のHTMLを確認してください。現在のソースに合わせ、日本語・英語・スペイン語・ポルトガル語、Android 8.0以降、広告ありと記載しています。
6. 本文に掲載した問い合わせアドレスはインターネットへ公開されます。ログイン用と別のサポートアドレスに変更する場合は、設定と各言語のHTMLを更新してください。

このサイト自体にはアクセス解析・広告・外部フォント・問い合わせフォームを追加していません。問い合わせリンクは端末のメールアプリを開きます。

## このリポジトリからGitHub Pagesで公開する場合

リポジトリの Settings → Pages → Build and deployment で、Sourceを **Deploy from a branch** にします。
公開するブランチと **/docs** を選んで保存します。

現在のGitリモートが `akira14/zombidog` のままで独自ドメインを使わなければ、想定URLは以下です（実際の公開URLはPages設定画面で確認してください）。

`https://akira14.github.io/zombidog/`

## ユーザーサイトのルートで公開する場合

`akira14.github.io` という別リポジトリを作成し、この `docs` 内の公開用ファイル・`assets`・`.nojekyll` をそのリポジトリのルートへコピーしてください。Settings → Pagesでは公開ブランチの **/ (root)** を指定します。

想定URL：`https://akira14.github.io/`

READMEは運用メモなので、サイトへリンクする必要はありません。

## AdMobのapp-ads.txtについて

今回の作成範囲は開発者サイト・アプリ紹介ページです。`app-ads.txt` は同梱していません。
AdMob管理画面の「app-ads.txtの設定方法」から、自分のパブリッシャーIDを含む正しいコードを取得してください。

開発者サイトを `https://akira14.github.io/zombidog/` にしても、ファイルの設置先は通常 `https://akira14.github.io/app-ads.txt` です。`/zombidog/app-ads.txt` に置くだけでは不十分です。

広告確認まで一括で進める場合は、ユーザーサイト（`akira14.github.io`）のルートに本サイトと `app-ads.txt` を配置する構成が扱いやすいです。設置後はAdMob画面に表示される取得先URLと検証状況を確認してください。

## 敵キャラクターの表示

紹介イメージの敵は、ページを開くたびに黒柴・ダックスフンド・ボーダーコリー・プードルの4種類から等確率で選びます。JavaScript無効時は黒柴を表示します。

## 4言語の構成

- 日本語：`index.html`
- 英語：`en/index.html`
- スペイン語：`es/index.html`
- ポルトガル語（ブラジル）：`pt-br/index.html`（言語コード `pt-BR`）
- CSS・JavaScript・公開情報の設定・画像は共通です。翻訳文の変更は各HTMLで行います。
- ヘッダーの言語リンクはJavaScriptなしでも使えます。自動リダイレクトは行いません。
- 敵のランダム表示、ストア公開時のボタン切り替え、メールアドレスの反映は全言語で動作します。
- HTMLに相互の `hreflang` を設定しています。公開URLが確定したら、検索向けには全ページの `rel="alternate"` のURLをそれぞれの完全なHTTPS URLに置き換えてください（ユーザーサイトかプロジェクトサイトかでURLが異なるため、現状は相対パス）。
- GitHub Pagesへ配置するときは `en/`・`es/`・`pt-br/` フォルダも含めてください。
