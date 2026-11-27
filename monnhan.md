# システム設計書：モンハンワイルズ モンスター管理（/monsters）

## 1. スキーマ（データ構造）
| 項目名 | 型 | 内容 |
| :--- | :--- | :--- |
| id | 数値 | モンスターID |
| name | 文字列 | モンスター名 |
| species | 文字列 | 種族 |
| weakness | 文字列 | 弱点属性 |
| habitat | 文字列 | 主な生息地 |
| status | 文字列 | 討伐状況 |

## 2. ページ遷移図
```mermaid
flowchart LR
  List["一覧表示<br>(GET /monsters)"]
  Detail["詳細表示<br>(GET /monsters/:number)"]
  Create["新規登録画面<br>(GET /monsters/create)"]
  CreateProc["新規登録処理<br>(POST /monsters)"]
  Edit["編集画面<br>(GET /monsters/edit/:number)"]
  UpdateProc["更新処理<br>(POST /monsters/update/:number)"]
  DeleteProc["削除処理<br>(GET /monsters/delete/:number)"]

  List --> Detail
  Detail --> List
  Detail --> Edit
  Detail --> DeleteProc
  Edit --> UpdateProc
  Edit --> List
  UpdateProc --> List
  DeleteProc --> List
  List --> Create
  Create --> CreateProc
  Create --> List
  CreateProc --> List