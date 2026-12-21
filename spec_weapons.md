# 開発者向け仕様書：スプラトゥーン3 武器一覧システム

## 概要

本システムは，『スプラトゥーン3』に登場する全11ブキ種の基本（無印）メインウェポン情報を閲覧・追加・編集・削除（CRUD）できるWebアプリケーションである．Node.js，Express，EJSで構成され，データはサーバ側（`app9.js`）のJavaScript配列変数内に保持する．初期データとして全65種を登録している．

本仕様書は，本プログラムの保守・改良を行う開発者を対象とする．

- **ベースURL**：`http://localhost:8080/weapons`
- **サーバ本体**：`app9.js`（先頭に `"use strict";` を記述，ポート番号 `8080`）
- **テンプレート配置先**：`views/weapons/`（`index.ejs`，`detail.ejs`，`create.ejs`，`edit.ejs`，`delete.ejs`）
- **共通リソース**：トップページ `views/index.ejs`（`GET /`），スタイルシート `public/style.css`（`app.use("/public", express.static(path.join(__dirname + "/public")))` で配信）

## ページ構造

以下の5画面で構成され，すべての画面で `/public/style.css` を読み込む．一覧画面はサブウェポンを含む5列構成のため，`public/style.css` に `thead th { width: auto; }` を指定し，詳細画面の列幅設定（`th { width: 25%; }`）と干渉せず列幅が自動調整されるようにしている．

- **一覧表示画面（`index.ejs`）**：上部ナビゲーションバー（`/`，`/monsters`，`/weapons`，`/quests`），「新規武器追加」ボタン，全データの `ID`，`ブキ名`（詳細画面へのリンク），`ブキ種`，`サブウェポン`，`スペシャルウェポン` の5列表を表示する．
- **詳細表示画面（`detail.ejs`）**：全6項目（`ID`，`ブキ名`，`ブキ種`，`サブウェポン`，`スペシャルウェポン`，`スペシャル必要ポイント`［単位：`pt` 表記］）を表形式で表示し，「編集」「削除」「一覧へ戻る」ボタンを配置する．
- **追加画面（`create.ejs`）**：4項目のテキスト入力と `スペシャル必要ポイント`（`type="number"`，初期値 `200`）の入力欄（すべて `required` 指定），「登録」「キャンセル」ボタンを配置する．
- **編集画面（`edit.ejs`）**：既存値が入った5項目の入力欄（すべて `required` 指定），「更新」「詳細へ戻る」ボタンを配置する．
- **削除画面（`delete.ejs`）**：削除対象の `ID`，`ブキ名`，`ブキ種` を確認表示し，「削除を実行する」「キャンセル」ボタンを配置する．

## ページ遷移図

戻るリンク・キャンセル・上部メニューからの移動は可読性のため省略している．

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: ブキ名からリンク
    一覧表示 --> 追加画面: 新規武器追加ボタン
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

他の2システム（`/monsters`，`/quests`）とリソース名およびページ遷移のルールを完全に統一している．

機能 | HTTPメソッド | リソース名 | 遷移元の操作 | 処理後に表示する内容
-|-|-|-|-
一覧表示 | `GET` | `/weapons` | URL直接アクセス / ナビゲーション / 一覧へ戻る | 全件の一覧表示画面（`views/weapons/index.ejs`）
追加画面表示 | `GET` | `/weapons/create` | 一覧画面の「新規武器追加」ボタンを押下 | 新規入力フォーム画面（`views/weapons/create.ejs`）
詳細表示 | `GET` | `/weapons/:id` | 一覧画面のブキ名リンクをクリック | 対象1件の詳細表示画面（`views/weapons/detail.ejs`）
データ追加登録 | `POST` | `/weapons` | 追加画面の「登録」ボタンを押下 | `/weapons` へリダイレクトし，追加後の一覧画面を表示
編集画面表示 | `GET` | `/weapons/edit/:id` | 詳細画面の「編集」ボタンを押下 | 既存値が入力された編集画面（`views/weapons/edit.ejs`）
データ更新登録 | `POST` | `/weapons/update/:id` | 編集画面の「更新」ボタンを押下 | `/weapons` へリダイレクトし，更新後の一覧画面を表示
削除画面表示 | `GET` | `/weapons/delete/:id` | 詳細画面の「削除」ボタンを押下 | 削除対象の確認画面（`views/weapons/delete.ejs`）
データ削除実行 | `POST` | `/weapons/delete/:id` | 削除画面の「削除を実行する」ボタンを押下 | `/weapons` へリダイレクトし，削除後の一覧画面を表示

※ Expressではルートが上から順に評価されるため，`GET /weapons/create` は必ず `GET /weapons/:id` より前に記述する．

## データ構造

### 配列変数定義（変数名：`weapons`，初期件数：65件）

内訳：シューター14種，ローラー5種，チャージャー8種，スロッシャー6種，スピナー6種，マニューバー6種，シェルター4種，ブラスター7種，フデ3種，ストリンガー3種，ワイパー3種（計65種）．

キー名 | データ型 | 内容 | サンプル値
-|-|-|-
`id` | Number | 一意の識別ID（自動採番） | `5`
`name` | String | ブキ名 | `"スプラシューター"`
`category` | String | ブキ種 | `"シューター"`
`sub` | String | サブウェポン | `"キューバンボム"`
`special` | String | スペシャルウェポン | `"ウルトラショット"`
`points` | Number | スペシャル必要ポイント | `200`

```javascript
// 抜粋（実際の app9.js には id: 1〜65 の全65件を格納）
let weapons = [
  { id: 1, name: "ボールドマーカー", category: "シューター", sub: "カーリングボム", special: "ウルトラハンコ", points: 190 },
  { id: 5, name: "スプラシューター", category: "シューター", sub: "キューバンボム", special: "ウルトラショット", points: 200 },
  { id: 65, name: "デンタルワイパーミント", category: "ワイパー", sub: "キューバンボム", special: "グレートバリア", points: 200 }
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

- **`GET /weapons`（一覧表示）**：配列変数 `weapons` の全要素を `views/weapons/index.ejs` に渡してサブウェポンを含む5列の一覧HTMLをレンダリングする．
- **`GET /weapons/create`（追加画面表示）**：新規入力フォーム（`views/weapons/create.ejs`）をレンダリングする．
- **`GET /weapons/:id`（詳細表示）**：`Number(req.params.id)` と `findIndexById(weapons, id)` で配列の添字を検索する．`index >= 0` の場合は `weapons[index]` を `views/weapons/detail.ejs` に渡してレンダリングし，それ以外（`-1`）の場合は `404`（`'データが見つかりません'`）を返す．
- **`POST /weapons`（データ追加登録）**：`express.urlencoded({ extended: true })` で解析した `req.body` から5項目を取得（`points` は `Number(req.body.points)` で数値化）し，`getNextId(weapons)` で採番したオブジェクトを `weapons.push()` で追加して `/weapons` へリダイレクトする．
- **`GET /weapons/edit/:id`（編集画面表示）**：`Number(req.params.id)` と `findIndexById(weapons, id)` で配列の添字を検索する．`index >= 0` の場合は `weapons[index]` を `views/weapons/edit.ejs` に渡して各 `<input>` の `value` 属性へ初期値設定し，それ以外は `404`（`'データが見つかりません'`）を返す．
- **`POST /weapons/update/:id`（データ更新登録）**：`Number(req.params.id)` と `findIndexById(weapons, id)` で検索し，`index >= 0` の場合は `weapons[index]` の5項目（`points` は `Number()` で数値化）を `req.body` の各値で上書きして `/weapons` へリダイレクトする（それ以外は `404`）．
- **`GET /weapons/delete/:id`（削除画面表示）**：`Number(req.params.id)` と `findIndexById(weapons, id)` で検索し，`index >= 0` の場合は `weapons[index]` を `views/weapons/delete.ejs` に渡して確認画面をレンダリングする（それ以外は `404`）．
- **`POST /weapons/delete/:id`（データ削除実行）**：`Number(req.params.id)` と `findIndexById(weapons, id)` で検索し，`index >= 0` の場合は `weapons.splice(index, 1)` で削除して `/weapons` へリダイレクトする（それ以外は `404`）．

## 授業の実装例との主な違いと設計理由

- **削除を確認画面（`GET`）＋実行（`POST`）に分離**：授業例では `GET /keiyo2/delete/:number` で即時削除していたが，誤操作によるデータ消失を防ぐため確認画面を挟み，状態変更を `POST` で実行する構成にした．
- **新規作成画面に静的HTMLではなくEJSを使用**：他画面と共通のナビゲーション・デザイン構成で管理しやすくするため `views/weapons/create.ejs` をレンダリングする構成にした．
- **新規登録後にも `res.redirect('/weapons')` を使用**：ブラウザの再読み込みによる二重登録を防ぐためリダイレクト方式に統一した．
- **添字直接参照・`length + 1` を `findIndexById()`・`getNextId()` へ変更**：授業例の `station2[number]` や `length + 1` では途中削除後にURLの番号とデータのずれやID重複が生じるため，`for` 文・`for...of`・`if` で `id` を検索し，最大ID `+ 1` を採番する処理とした（削除は授業例と同様に `splice()` を使用）．

## 授業で説明していない技術の概要と採用理由

サーバ側のJavaScript処理（`app9.js`）はすべて授業資料（第1〜5回・第7〜11回）で扱われた技術のみで実装した．画面構成とデザインに関する補足は以下の通りである．

技術名 | 概要 | 採用理由
-|-|-
HTML5セマンティックタグ（`<nav>`，`<thead>`，`<tbody>`） | ナビゲーション領域や表のヘッダ・本体を明示する構造化タグ | 授業資料で表をきちんとした構造で書くことが推奨されており，共通の `public/style.css` で一覧表と詳細表の列幅制御（`thead th { width: auto; }`）を明確に分けるため採用した．
CSSレイアウト・装飾プロパティ（CSS Grid，`box-shadow`，`border-radius`，`box-sizing`，疑似クラス） | 格子状配置（`display: grid`，`gap`），角丸・影・余白込み幅計算，偶数列配色（`:nth-child(even)`），ホバー変化（`:hover`） | 授業でCSS利用が推奨されていたため，トップページのカード配置や表・フォーム・ボタンの視認性と操作性を高めるため採用した．

## 改良時の注意点

- 項目を追加する場合は，`app9.js` と `views/weapons/` の各テンプレートを同時に更新する．数値項目を増やす場合は，`POST` 処理内で `Number()` 変換を行う．
- 一覧画面に列を追加した際は，`public/style.css` の `thead th { width: auto; }` が有効か確認する．
- フォームを経由しない不正送信への対策が必要な場合は，`Number.isNaN()` を用いたサーバ側バリデーションを追加する．

## 関連資料

- [利用者向け仕様書](spec_user.md)
- [管理者向け仕様書](spec_admin.md)
- [開発者向け仕様書（モンスター一覧）](spec_monsters.md)
- [開発者向け仕様書（クエスト一覧）](spec_quests.md)
