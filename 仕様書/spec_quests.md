# 開発者向け仕様書：モンスターストライク 破界の星墓 クエスト一覧システム

## 概要

本システムは，『モンスターストライク』のコンテンツ「破界の星墓」に登場するクエスト情報を閲覧・追加・編集・削除（CRUD）できるWebアプリケーションである．Node.js，Express，EJSで構成され，データはサーバ側（`app9.js`）のJavaScript配列変数内に保持する．初期データとして全23クエストを登録している．

本仕様書は，本プログラムの保守・改良を行う開発者を対象とする．

- **ベースURL**：`http://localhost:8080/quests`
- **サーバ本体**：`app9.js`（先頭に `"use strict";` を記述，ポート番号 `8080`）
- **テンプレート配置先**：`views/quests/`（`index.ejs`，`detail.ejs`，`create.ejs`，`edit.ejs`，`delete.ejs`）
- **共通リソース**：トップページ `views/index.ejs`（`GET /`），スタイルシート `public/style.css`（`app.use("/public", express.static(path.join(__dirname + "/public")))` で配信）

## ページ構造

以下の5画面で構成され，すべての画面で `/public/style.css` を読み込む．

- **一覧表示画面（`index.ejs`）**：上部ナビゲーションバー（`/`，`/monsters`，`/weapons`，`/quests`），「新規クエスト追加」ボタン，全データの `ID`，`クエスト名`（詳細画面へのリンク），`属性`，`ボス` の4列表を表示する．
- **詳細表示画面（`detail.ejs`）**：全6項目（`ID`，`クエスト名`，`クエスト属性`，`ボスモンスター`，`主要ギミック`，`主な適正キャラクター`）を表形式で表示し，「編集」「削除」「一覧へ戻る」ボタンを配置する．
- **追加画面（`create.ejs`）**：IDを除く5項目の入力欄（すべて `required` 指定のテキスト入力），「登録」「キャンセル」ボタンを配置する．
- **編集画面（`edit.ejs`）**：既存値が入った5項目の入力欄（すべて `required` 指定），「更新」「詳細へ戻る」ボタンを配置する．
- **削除画面（`delete.ejs`）**：削除対象の `ID`，`クエスト名`，`ボスモンスター` を確認表示し，「削除を実行する」「キャンセル」ボタンを配置する．

## ページ遷移図

戻るリンク・キャンセル・上部メニューからの移動は可読性のため省略している．

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: クエスト名からリンク
    一覧表示 --> 追加画面: 新規クエスト追加ボタン
    追加画面 --> 登録処理: 登録ボタン
    登録処理 --> 一覧表示
    詳細表示 --> 編集画面: 編集ボタン
    編集画面 --> 更新処理: 更新ボタン
    更新処理 --> 一覧表示
    詳細表示 --> 削除画面: 削除ボタン
    削除画面 --> 削除処理: 削除を実行するボタン
    削除処理 --> 一覧表示
```

## HTTPメソッドとリソース名一覧

他の2システム（`/monsters`，`/weapons`）とリソース名およびページ遷移のルールを完全に統一している．

機能 | HTTPメソッド | リソース名 | 遷移元の操作 | 処理後に表示する内容
-|-|-|-|-
一覧表示 | `GET` | `/quests` | URL直接アクセス / ナビゲーション / 一覧へ戻る | 全件の一覧表示画面（`views/quests/index.ejs`）
追加画面表示 | `GET` | `/quests/create` | 一覧画面の「新規クエスト追加」ボタンを押下 | 新規入力フォーム画面（`views/quests/create.ejs`）
詳細表示 | `GET` | `/quests/:id` | 一覧画面のクエスト名リンクをクリック | 対象1件の詳細表示画面（`views/quests/detail.ejs`）
データ追加登録 | `POST` | `/quests` | 追加画面の「登録」ボタンを押下 | `/quests` へリダイレクトし，追加後の一覧画面を表示
編集画面表示 | `GET` | `/quests/edit/:id` | 詳細画面の「編集」ボタンを押下 | 既存値が入力された編集画面（`views/quests/edit.ejs`）
データ更新登録 | `POST` | `/quests/update/:id` | 編集画面の「更新」ボタンを押下 | `/quests` へリダイレクトし，更新後の一覧画面を表示
削除画面表示 | `GET` | `/quests/delete/:id` | 詳細画面の「削除」ボタンを押下 | 削除対象の確認画面（`views/quests/delete.ejs`）
データ削除実行 | `POST` | `/quests/delete/:id` | 削除画面の「削除を実行する」ボタンを押下 | `/quests` へリダイレクトし，削除後の一覧画面を表示

※ Expressではルートが上から順に評価されるため，`GET /quests/create` は必ず `GET /quests/:id` より前に記述する．

## データ構造

### 配列変数定義（変数名：`quests`，初期件数：23件）

内訳：第1期10種，第2期5種，第3期（6〜10階層）5種，EXクエスト3種（計23種）．

キー名 | データ型 | 内容 | サンプル値
-|-|-|-
`id` | Number | 一意の識別ID（自動採番） | `10`
`name` | String | クエスト名 | `"パラノヴィアの星墓"`
`element` | String | クエスト属性 | `"闇属性"`
`boss` | String | ボスモンスター名 | `"パラノヴィア"`
`gimmick` | String | 主要ギミック（`/` 区切り表記） | `"DW / ワープ / 魔法陣 / 減速壁"`
`recommended` | String | 主な適正キャラクター（`/` 区切り表記） | `"コナン / 桜 / 東方萌萌"`

```javascript
// 抜粋（実際の app9.js には id: 1〜23 の全23件を格納）
let quests = [
  { id: 1, name: "パライソの星墓", element: "木属性", boss: "パライソ", gimmick: "狂化 / ヒーリングウォール / ワープ / 地雷", recommended: "マナ / パンサー / ペルセウス" },
  { id: 10, name: "パラノヴィアの星墓", element: "闇属性", boss: "パラノヴィア", gimmick: "DW / ワープ / 魔法陣 / 減速壁", recommended: "コナン / 桜 / 東方萌萌" },
  { id: 23, name: "ヒステリシア【EX】", element: "水属性", boss: "ヒステリシア", gimmick: "DW / ワープ / 地雷 / ウィンド / ウォールカウントアタック", recommended: "ビナー / ドーヴァーオーズ" }
];
```

### 共通関数（3システム共通）

```javascript
// 最大のIDを探して +1 した値を返す
function getNextId(list) {
  let maxId = 0;
  for (let item of list) {
    if (item.id > maxId) {
      maxId = item.id;
    }
  }
  return maxId + 1;
}

// IDに一致するデータの配列位置（添字）を返す．見つからない場合は -1
function findIndexById(list, id) {
  let index = -1;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id == id) {
      index = i;
    }
  }
  return index;
}
```

## リソース名ごとの機能の詳細

- **`GET /quests`（一覧表示）**：配列変数 `quests` の全要素を `views/quests/index.ejs` に渡して一覧HTMLをレンダリングする．
- **`GET /quests/create`（追加画面表示）**：新規入力フォーム（`views/quests/create.ejs`）をレンダリングする．
- **`GET /quests/:id`（詳細表示）**：`Number(req.params.id)` と `findIndexById(quests, id)` で配列の添字を検索する．`index >= 0` の場合は `quests[index]` を `views/quests/detail.ejs` に渡してレンダリングし，それ以外（`-1`）の場合は `404`（`'データが見つかりません'`）を返す．
- **`POST /quests`（データ追加登録）**：`express.urlencoded({ extended: true })` で解析した `req.body` から5項目を取得し，`getNextId(quests)` で採番したオブジェクトを `quests.push()` で追加して `/quests` へリダイレクトする．
- **`GET /quests/edit/:id`（編集画面表示）**：`Number(req.params.id)` と `findIndexById(quests, id)` で配列の添字を検索する．`index >= 0` の場合は `quests[index]` を `views/quests/edit.ejs` に渡して各 `<input>` の `value` 属性へ初期値設定し，それ以外は `404`（`'データが見つかりません'`）を返す．
- **`POST /quests/update/:id`（データ更新登録）**：`Number(req.params.id)` と `findIndexById(quests, id)` で検索し，`index >= 0` の場合は `quests[index]` の5項目を `req.body` の各値で上書きして `/quests` へリダイレクトする（それ以外は `404`）．
- **`GET /quests/delete/:id`（削除画面表示）**：`Number(req.params.id)` と `findIndexById(quests, id)` で検索し，`index >= 0` の場合は `quests[index]` を `views/quests/delete.ejs` に渡して確認画面をレンダリングする（それ以外は `404`）．
- **`POST /quests/delete/:id`（データ削除実行）**：`Number(req.params.id)` と `findIndexById(quests, id)` で検索し，`index >= 0` の場合は `quests.splice(index, 1)` で削除して `/quests` へリダイレクトする（それ以外は `404`）．

## 授業の実装例との主な違いと設計理由

- **削除を確認画面（`GET`）＋実行（`POST`）に分離**：授業例では `GET /keiyo2/delete/:number` で即時削除していたが，誤操作によるデータ消失を防ぐため確認画面を挟み，状態変更を `POST` で実行する構成にした．
- **新規作成画面に静的HTMLではなくEJSを使用**：他画面と共通のナビゲーション・デザイン構成で管理しやすくするため `views/quests/create.ejs` をレンダリングする構成にした．
- **新規登録後にも `res.redirect('/quests')` を使用**：ブラウザの再読み込みによる二重登録を防ぐためリダイレクト方式に統一した．
- **添字直接参照・`length + 1` を `findIndexById()`・`getNextId()` へ変更**：授業例の `station2[number]` や `length + 1` では途中削除後にURLの番号とデータのずれやID重複が生じるため，`for` 文・`for...of`・`if` で `id` を検索し，最大ID `+ 1` を採番する処理とした（削除は授業例と同様に `splice()` を使用）．

## 授業で説明していない技術の概要と採用理由

サーバ側のJavaScript処理（`app9.js`）はすべて授業資料（第1〜5回・第7〜11回）で扱われた技術のみで実装した．画面構成とデザインに関する補足は以下の通りである．

技術名 | 概要 | 採用理由
-|-|-
HTML5セマンティックタグ（`<nav>`，`<thead>`，`<tbody>`） | ナビゲーション領域や表のヘッダ・本体を明示する構造化タグ | 授業資料で表をきちんとした構造で書くことが推奨されており，共通の `public/style.css` で一覧表と詳細表の列幅制御（`thead th { width: auto; }`）を明確に分けるため採用した．
CSSレイアウト・装飾プロパティ（CSS Grid，`box-shadow`，`border-radius`，`box-sizing`，疑似クラス） | 格子状配置（`display: grid`，`gap`），角丸・影・余白込み幅計算，偶数列配色（`:nth-child(even)`），ホバー変化（`:hover`） | 授業でCSS利用が推奨されていたため，トップページのカード配置や表・フォーム・ボタンの視認性と操作性を高めるため採用した．

## 改良時の注意点

- 項目を追加する場合は，`app9.js` と `views/quests/` の各テンプレートを同時に更新する．
- ギミックや適正キャラクターを配列化し絞り込み検索へ拡張する場合は，入力フォーム（カンマ区切り解析やチェックボックス等）の見直しが必要である．

## 関連資料

- [利用者向け仕様書](spec_user.md)
- [管理者向け仕様書](spec_admin.md)
- [開発者向け仕様書（モンスター一覧）](spec_monsters.md)
- [開発者向け仕様書（武器一覧）](spec_weapons.md)

