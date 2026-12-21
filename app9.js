"use strict";

const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(path.join(__dirname + "/public")));
app.use(express.urlencoded({ extended: true }));

// ==========================================
// 1. 初期データ定義（変数内に記録）
// ==========================================

let monsters = [
  { id: 1, name: "チャタカブラ", species: "両生種", element: "無属性", weakness: "雷属性", habitat: "隔ての砂原" },
  { id: 2, name: "ケマトリス", species: "獣竜種", element: "火属性", weakness: "水属性", habitat: "隔ての砂原・油涌き谷" },
  { id: 3, name: "ラバラ・バリナ", species: "鋏角種", element: "無属性（麻痺）", weakness: "火属性", habitat: "緋の森・竜都の跡形" },
  { id: 4, name: "ババコンガ", species: "牙獣種", element: "無属性（毒・爆破）", weakness: "火属性", habitat: "緋の森" },
  { id: 5, name: "バーラハーラ", species: "海竜種", element: "水属性", weakness: "雷属性", habitat: "隔ての砂原" },
  { id: 6, name: "ドシャグマ", species: "牙獣種", element: "無属性", weakness: "火・雷属性", habitat: "隔ての砂原・緋の森・竜都の跡形" },
  { id: 7, name: "ウズ・トゥナ", species: "海竜種", element: "水属性", weakness: "雷属性", habitat: "緋の森" },
  { id: 8, name: "ププロポル", species: "獣竜種", element: "無属性（毒）", weakness: "水属性", habitat: "油涌き谷" },
  { id: 9, name: "レ・ダウ", species: "飛竜種", element: "雷属性", weakness: "氷属性", habitat: "隔ての砂原・竜都の跡形" },
  { id: 10, name: "ネルスキュラ", species: "鋏角種", element: "無属性（毒・睡眠）", weakness: "火属性", habitat: "氷霧の断崖・竜都の跡形" },
  { id: 11, name: "ヒラバミ", species: "海竜種", element: "氷属性", weakness: "火・雷属性", habitat: "氷霧の断崖・竜都の跡形" },
  { id: 12, name: "アジャラカン", species: "牙獣種", element: "無属性（爆破）", weakness: "水属性", habitat: "油涌き谷・竜都の跡形" },
  { id: 13, name: "ヌ・エグドラ", species: "頭足種", element: "火属性", weakness: "水属性", habitat: "油涌き谷" },
  { id: 14, name: "護竜ドシャグマ", species: "造竜種", element: "無属性", weakness: "氷・火属性", habitat: "竜都の跡形" },
  { id: 15, name: "護竜リオレウス", species: "造竜種", element: "火属性", weakness: "龍属性", habitat: "竜都の跡形" },
  { id: 16, name: "ジン・ダハド", species: "海竜種", element: "氷属性", weakness: "火属性", habitat: "氷霧の断崖" },
  { id: 17, name: "護竜オドガロン亜種", species: "造竜種", element: "龍属性", weakness: "水属性", habitat: "竜都の跡形" },
  { id: 18, name: "シーウー", species: "頭足種", element: "無属性", weakness: "氷属性", habitat: "竜都の跡形" },
  { id: 19, name: "護竜アルシュベルド", species: "造竜種", element: "龍属性", weakness: "龍属性", habitat: "竜都の跡形" },
  { id: 20, name: "ゾ・シア", species: "造竜種", element: "火・雷・龍属性", weakness: "龍属性", habitat: "竜都の跡形" },
  { id: 21, name: "イャンクック", species: "鳥竜種", element: "火属性", weakness: "水・雷・氷属性", habitat: "緋の森" },
  { id: 22, name: "ゲリョス", species: "鳥竜種", element: "無属性（毒）", weakness: "火属性", habitat: "隔ての砂原・緋の森・油涌き谷・氷霧の断崖" },
  { id: 23, name: "リオレイア", species: "飛竜種", element: "火属性", weakness: "龍属性", habitat: "隔ての砂原・緋の森・油涌き谷" },
  { id: 24, name: "護竜アンジャナフ亜種", species: "造竜種", element: "雷属性", weakness: "氷属性", habitat: "竜都の跡形" },
  { id: 25, name: "リオレウス", species: "飛竜種", element: "火属性", weakness: "龍属性", habitat: "緋の森・油涌き谷・竜都の跡形" },
  { id: 26, name: "グラビモス", species: "飛竜種", element: "火属性", weakness: "水・龍属性", habitat: "油涌き谷・竜都の跡形" },
  { id: 27, name: "ドドブランゴ", species: "牙獣種", element: "氷属性", weakness: "火属性", habitat: "氷霧の断崖" },
  { id: 28, name: "ゴア・マガラ", species: "？？？", element: "龍属性", weakness: "火・龍属性", habitat: "氷霧の断崖・竜都の跡形" },
  { id: 29, name: "アルシュベルド", species: "飛竜種", element: "龍属性", weakness: "龍属性", habitat: "禁足地全域" },
  { id: 30, name: "タマミツネ", species: "海竜種", element: "水属性", weakness: "雷・龍属性", habitat: "緋の森" },
  { id: 31, name: "ラギアクルス", species: "海竜種", element: "雷属性", weakness: "火属性", habitat: "緋の森" },
  { id: 32, name: "セルレギオス", species: "飛竜種", element: "無属性（裂傷）", weakness: "雷属性", habitat: "隔ての砂原・竜都の跡形" },
  { id: 33, name: "オメガ・プラネテス", species: "？？？", element: "火・雷属性", weakness: "雷属性", habitat: "氷霧の断崖" },
  { id: 34, name: "ゴグマジオス", species: "古龍種", element: "火属性", weakness: "火・龍属性", habitat: "油涌き谷" }
];


let weapons = [
  // シューター（14種）
  { id: 1, name: "ボールドマーカー", category: "シューター", sub: "カーリングボム", special: "ウルトラハンコ", points: 190 },
  { id: 2, name: "わかばシューター", category: "シューター", sub: "スプラッシュボム", special: "グレートバリア", points: 180 },
  { id: 3, name: "シャープマーカー", category: "シューター", sub: "クイックボム", special: "カニタンク", points: 210 },
  { id: 4, name: "プロモデラーMG", category: "シューター", sub: "タンサンボム", special: "サメライド", points: 180 },
  { id: 5, name: "スプラシューター", category: "シューター", sub: "キューバンボム", special: "ウルトラショット", points: 200 },
  { id: 6, name: ".52ガロン", category: "シューター", sub: "スプラッシュシールド", special: "メガホンレーザー5.1ch", points: 210 },
  { id: 7, name: "N-ZAP85", category: "シューター", sub: "キューバンボム", special: "エナジースタンド", points: 200 },
  { id: 8, name: "プライムシューター", category: "シューター", sub: "ラインマーカー", special: "カニタンク", points: 190 },
  { id: 9, name: ".96ガロン", category: "シューター", sub: "スプリンクラー", special: "キューインキ", points: 190 },
  { id: 10, name: "ジェットスイーパー", category: "シューター", sub: "ラインマーカー", special: "キューインキ", points: 180 },
  { id: 11, name: "スペースシューター", category: "シューター", sub: "ポイントセンサー", special: "メガホンレーザー5.1ch", points: 190 },
  { id: 12, name: "L3リールガン", category: "シューター", sub: "カーリングボム", special: "カニタンク", points: 190 },
  { id: 13, name: "H3リールガン", category: "シューター", sub: "ポイントセンサー", special: "エナジースタンド", points: 190 },
  { id: 14, name: "ボトルガイザー", category: "シューター", sub: "スプラッシュシールド", special: "ウルトラショット", points: 220 },

  // ローラー（5種）
  { id: 15, name: "カーボンローラー", category: "ローラー", sub: "ロボットボム", special: "ショクワンダー", points: 160 },
  { id: 16, name: "スプラローラー", category: "ローラー", sub: "カーリングボム", special: "グレートバリア", points: 180 },
  { id: 17, name: "ダイナモローラー", category: "ローラー", sub: "スプリンクラー", special: "エナジースタンド", points: 210 },
  { id: 18, name: "ヴァリアブルローラー", category: "ローラー", sub: "トラップ", special: "マルチミサイル", points: 210 },
  { id: 19, name: "ワイドローラー", category: "ローラー", sub: "スプラッシュシールド", special: "キューインキ", points: 180 },

  // チャージャー（8種）
  { id: 20, name: "スクイックリンα", category: "チャージャー", sub: "ポイントセンサー", special: "グレートバリア", points: 190 },
  { id: 21, name: "スプラチャージャー", category: "チャージャー", sub: "スプラッシュボム", special: "キューインキ", points: 190 },
  { id: 22, name: "スプラスコープ", category: "チャージャー", sub: "スプラッシュボム", special: "キューインキ", points: 190 },
  { id: 23, name: "リッター4K", category: "チャージャー", sub: "トラップ", special: "ホップソナー", points: 210 },
  { id: 24, name: "4Kスコープ", category: "チャージャー", sub: "トラップ", special: "ホップソナー", points: 210 },
  { id: 25, name: "14式竹筒銃・甲", category: "チャージャー", sub: "ロボットボム", special: "メガホンレーザー5.1ch", points: 190 },
  { id: 26, name: "ソイチューバー", category: "チャージャー", sub: "トーピード", special: "マルチミサイル", points: 200 },
  { id: 27, name: "R-PEN/5H", category: "チャージャー", sub: "スプリンクラー", special: "エナジースタンド", points: 220 },

  // スロッシャー（6種）
  { id: 28, name: "バケットスロッシャー", category: "スロッシャー", sub: "スプラッシュボム", special: "トリプルトルネード", points: 220 },
  { id: 29, name: "ヒッセン", category: "スロッシャー", sub: "ポイズンミスト", special: "ジェットパック", points: 180 },
  { id: 30, name: "スクリュースロッシャー", category: "スロッシャー", sub: "タンサンボム", special: "ナイスダマ", points: 210 },
  { id: 31, name: "オーバーフロッシャー", category: "スロッシャー", sub: "スプリンクラー", special: "アメフラシ", points: 190 },
  { id: 32, name: "エクスプロッシャー", category: "スロッシャー", sub: "ポイントセンサー", special: "アメフラシ", points: 200 },
  { id: 33, name: "モップリン", category: "スロッシャー", sub: "キューバンボム", special: "サメライド", points: 190 },

  // スピナー（6種）
  { id: 34, name: "スプラスピナー", category: "スピナー", sub: "クイックボム", special: "ウルトラハンコ", points: 190 },
  { id: 35, name: "バレルスピナー", category: "スピナー", sub: "スプリンクラー", special: "ホップソナー", points: 200 },
  { id: 36, name: "ハイドラント", category: "スピナー", sub: "ロボットボム", special: "ナイスダマ", points: 200 },
  { id: 37, name: "クーゲルシュライバー", category: "スピナー", sub: "タンサンボム", special: "ジェットパック", points: 210 },
  { id: 38, name: "ノーチラス47", category: "スピナー", sub: "ポイントセンサー", special: "アメフラシ", points: 190 },
  { id: 39, name: "イグザミナー", category: "スピナー", sub: "カーリングボム", special: "エナジースタンド", points: 190 },

  // マニューバー（6種）
  { id: 40, name: "スパッタリー", category: "マニューバー", sub: "ジャンプビーコン", special: "エナジースタンド", points: 190 },
  { id: 41, name: "スプラマニューバー", category: "マニューバー", sub: "キューバンボム", special: "カニタンク", points: 200 },
  { id: 42, name: "ケルビン525", category: "マニューバー", sub: "スプラッシュシールド", special: "ナイスダマ", points: 200 },
  { id: 43, name: "デュアルスイーパー", category: "マニューバー", sub: "スプラッシュボム", special: "ホップソナー", points: 200 },
  { id: 44, name: "クアッドホッパーブラック", category: "マニューバー", sub: "ロボットボム", special: "サメライド", points: 200 },
  { id: 45, name: "ガエンFF", category: "マニューバー", sub: "トラップ", special: "メガホンレーザー5.1ch", points: 200 },

  // シェルター（4種）
  { id: 46, name: "パラシェルター", category: "シェルター", sub: "スプリンクラー", special: "トリプルトルネード", points: 200 },
  { id: 47, name: "キャンピングシェルター", category: "シェルター", sub: "ジャンプビーコン", special: "キューインキ", points: 200 },
  { id: 48, name: "スパイガジェット", category: "シェルター", sub: "トラップ", special: "サメライド", points: 180 },
  { id: 49, name: "24式張替傘・甲", category: "シェルター", sub: "ラインマーカー", special: "グレートバリア", points: 190 },

  // ブラスター（7種）
  { id: 50, name: "ノヴァブラスター", category: "ブラスター", sub: "スプラッシュボム", special: "ショクワンダー", points: 170 },
  { id: 51, name: "ホットブラスター", category: "ブラスター", sub: "ロボットボム", special: "グレートバリア", points: 180 },
  { id: 52, name: "ロングブラスター", category: "ブラスター", sub: "キューバンボム", special: "ホップソナー", points: 210 },
  { id: 53, name: "クラッシュブラスター", category: "ブラスター", sub: "スプラッシュボム", special: "ウルトラショット", points: 180 },
  { id: 54, name: "ラピッドブラスター", category: "ブラスター", sub: "トラップ", special: "トリプルトルネード", points: 190 },
  { id: 55, name: "Rブラスターエリート", category: "ブラスター", sub: "ポイズンミスト", special: "キューインキ", points: 180 },
  { id: 56, name: "S-BLAST92", category: "ブラスター", sub: "スプリンクラー", special: "サメライド", points: 180 },

  // フデ（3種）
  { id: 57, name: "パブロ", category: "フデ", sub: "スプラッシュボム", special: "メガホンレーザー5.1ch", points: 190 },
  { id: 58, name: "ホクサイ", category: "フデ", sub: "キューバンボム", special: "ショクワンダー", points: 190 },
  { id: 59, name: "フィンセント", category: "フデ", sub: "カーリングボム", special: "ホップソナー", points: 200 },

  // ストリンガー（3種）
  { id: 60, name: "トライストリンガー", category: "ストリンガー", sub: "ポイズンミスト", special: "メガホンレーザー5.1ch", points: 200 },
  { id: 61, name: "LACT-450", category: "ストリンガー", sub: "カーリングボム", special: "マルチミサイル", points: 200 },
  { id: 62, name: "フルイドV", category: "ストリンガー", sub: "ロボットボム", special: "ウルトラハンコ", points: 200 },

  // ワイパー（3種）
  { id: 63, name: "ドライブワイパー", category: "ワイパー", sub: "トーピード", special: "ウルトラハンコ", points: 180 },
  { id: 64, name: "ジムワイパー", category: "ワイパー", sub: "クイックボム", special: "ショクワンダー", points: 200 },
  { id: 65, name: "デンタルワイパーミント", category: "ワイパー", sub: "キューバンボム", special: "グレートバリア", points: 200 }
];


let quests = [
  // 第1期クエスト（10種）
  { id: 1, name: "パライソの星墓", element: "木属性", boss: "パライソ", gimmick: "狂化 / ヒーリングウォール / ワープ / 地雷", recommended: "アンドロイドダイナーα / パンサー / アトス" },
  { id: 2, name: "黄泉の星墓", element: "闇属性", boss: "黄泉", gimmick: "DW / 撃種反撃モード / ランチャーパネル", recommended: "ソロモン / ジュゲム(デットエンド) / ワトソン" },
  { id: 3, name: "ティル・ナ・ノーグの星墓", element: "水属性", boss: "ティル・ナ・ノーグ", gimmick: "トライアングルエリア / 色ドクロ / 弱点移動", recommended: "ミライ(ピースフル) / 不死川実弥 / ジャヒーα" },
  { id: 4, name: "アアルの星墓", element: "光属性", boss: "アアル", gimmick: "ワープ / 減速床 / ウィンド / カウントブースト", recommended: "リンネ(六道) / MEMちょ / ナイトホーク" },
  { id: 5, name: "アヴァロンの星墓", element: "火属性", boss: "アヴァロン", gimmick: "地雷 / PCW / マルチレイヤガード", recommended: "サクリファイス(魔獣憑依) / エボニー&アイボリー(ストレンジ) / アンドロイドダイナー" },
  { id: 6, name: "シャンバラの星墓", element: "木属性", boss: "シャンバラ", gimmick: "重力バリア / ワープ / 剣アイテム効果アップ", recommended: "釘崎野薔薇 / カルマロックスター / ムーラン" },
  { id: 7, name: "アポカリプスの星墓", element: "光属性", boss: "アポカリプス", gimmick: "ヒットチャージウォール / 透明化パネル", recommended: "黒川あかね / インゼムニア / モンタナα" },
  { id: 8, name: "アラミタマの星墓", element: "水・木属性", boss: "アラミタマ", gimmick: "エレメントエリア / ランチャーパネル", recommended: "パンドラα / ビナー / ノンノ" },
  { id: 9, name: "ラブの星墓", element: "闇属性", boss: "ラブ", gimmick: "HP個別ステージ / センサー攻撃アップ / 貫通制限", recommended: "リンネ / アルセーヌ / フォギルエ" },
  { id: 10, name: "パラノヴィアの星墓", element: "闇属性", boss: "パラノヴィア", gimmick: "DW / ワープ / 魔法陣 / 減速壁", recommended: "アガスティア / キャローネ / 東方萌萌美人" },

  // 第2期追加クエスト（5種）
  { id: 11, name: "ニギミタマの星墓", element: "火属性", boss: "ニギミタマ", gimmick: "フォトンチャージアタック / 敵同士の挟まり", recommended: "乙骨憂太 / サクリファイス(復讐代行) / エボニー&アイボリー(ストレンジ)" },
  { id: 12, name: "桃源郷の星墓", element: "木属性", boss: "桃源郷", gimmick: "味方ふれ攻撃アップ / 天使ドクロ回復 / ロックオン地雷", recommended: "風火輪α / ツクモ / 三日月宗近" },
  { id: 13, name: "コキュートスの星墓", element: "火属性", boss: "コキュートス", gimmick: "スルーチェンジウォール / センサー防御ダウン", recommended: "スカーレット / セレボラ / 音ノ木坂2年" },
  { id: 14, name: "ラルガメンテの星墓", element: "光属性", boss: "ラルガメンテ", gimmick: "敵ふれ攻撃アップ / 撃種反撃モード / 内部弱点", recommended: "アンダーワールドトラベラーズ / 五条悟 / 凪誠士郎" },
  { id: 15, name: "メラン＆コリンの星墓", element: "光属性", boss: "メラン＆コリン", gimmick: "ボム自傷攻撃アップ / センサー回復", recommended: "大典太光世 / かぐや(恋の少女) / フィロソフィア" },

  // 第3期追加クエスト・6〜10階層（5種）
  { id: 16, name: "エリュシオンの星墓", element: "光属性", boss: "エリュシオン", gimmick: "地雷 / ブロック / ウィンド / リミットパワーウォール", recommended: "ルルネーヴェα / 武則天 / 華佗" },
  { id: 17, name: "カリ・ユガの星墓", element: "水属性", boss: "カリ・ユガ", gimmick: "重力バリア / DW / 減速床 / ディレクションガード", recommended: "アラミス / ロヴァー / 麻倉葉" },
  { id: 18, name: "ディエス・イレの星墓", element: "火属性", boss: "ディエス・イレ", gimmick: "ワープ / ブロック / ウィンド / ダメージリンク / ビジョンベース", recommended: "ロキシー / 太公望" },
  { id: 19, name: "アガルタの星墓", element: "闇属性", boss: "アガルタ", gimmick: "地雷 / 減速壁 / 減速床 / 収束弱点 / フォトンアタック", recommended: "マザーグース / ゼウス / 風火輪" },
  { id: 20, name: "ドーヴァーオーズの星墓", element: "木属性", boss: "ドーヴァーオーズ", gimmick: "DW / 地雷 / 減速床 / 各星墓ギミック", recommended: "平家物語 / リンネ / 五条悟" },

  // EXクエスト（3種）
  { id: 21, name: "アムネディア【EX】", element: "木属性", boss: "アムネディア", gimmick: "重力バリア / ウィンド / 魔法陣 / 勾玉HP共有", recommended: "カマエル / ワルキューレ / ガブちゃん" },
  { id: 22, name: "インゼムニア【EX】", element: "光属性", boss: "インゼムニア", gimmick: "DW / 減速壁 / 減速床 / パワーアップウォール", recommended: "アリス / アルカ / 五条悟" },
  { id: 23, name: "ヒステリシア【EX】", element: "水属性", boss: "ヒステリシア", gimmick: "DW / ワープ / 地雷 / ウィンド / ウォールカウントアタック", recommended: "ビナー / ドーヴァーオーズ" }
];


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

// ==================================================
// トップページ
// ==================================================
app.get("/", (req, res) => {
  res.render('index');
});

// ==================================================
// モンスターハンターワイルズ モンスター一覧 (/monsters)
// ==================================================
app.get("/monsters", (req, res) => {
  res.render('monsters/index', { monsters: monsters });
});

// 順序注意：/:id より前に記述する
app.get("/monsters/create", (req, res) => {
  res.render('monsters/create');
});

app.get("/monsters/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(monsters, id);
  if (index >= 0) {
    res.render('monsters/detail', { monster: monsters[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/monsters", (req, res) => {
  const newMonster = {
    id: getNextId(monsters),
    name: req.body.name,
    species: req.body.species,
    element: req.body.element,
    weakness: req.body.weakness,
    habitat: req.body.habitat
  };
  monsters.push(newMonster);
  res.redirect('/monsters');
});

app.get("/monsters/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(monsters, id);
  if (index >= 0) {
    res.render('monsters/edit', { monster: monsters[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/monsters/update/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(monsters, id);
  if (index >= 0) {
    monsters[index].name = req.body.name;
    monsters[index].species = req.body.species;
    monsters[index].element = req.body.element;
    monsters[index].weakness = req.body.weakness;
    monsters[index].habitat = req.body.habitat;
    res.redirect('/monsters');
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.get("/monsters/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(monsters, id);
  if (index >= 0) {
    res.render('monsters/delete', { monster: monsters[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/monsters/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(monsters, id);
  if (index >= 0) {
    monsters.splice(index, 1);
    res.redirect('/monsters');
  } else {
    res.status(404).send('データが見つかりません');
  }
});

// ==================================================
// スプラトゥーン3 武器一覧 (/weapons)
// ==================================================
app.get("/weapons", (req, res) => {
  res.render('weapons/index', { weapons: weapons });
});

app.get("/weapons/create", (req, res) => {
  res.render('weapons/create');
});

app.get("/weapons/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(weapons, id);
  if (index >= 0) {
    res.render('weapons/detail', { weapon: weapons[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/weapons", (req, res) => {
  const newWeapon = {
    id: getNextId(weapons),
    name: req.body.name,
    category: req.body.category,
    sub: req.body.sub,
    special: req.body.special,
    points: Number(req.body.points)
  };
  weapons.push(newWeapon);
  res.redirect('/weapons');
});

app.get("/weapons/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(weapons, id);
  if (index >= 0) {
    res.render('weapons/edit', { weapon: weapons[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/weapons/update/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(weapons, id);
  if (index >= 0) {
    weapons[index].name = req.body.name;
    weapons[index].category = req.body.category;
    weapons[index].sub = req.body.sub;
    weapons[index].special = req.body.special;
    weapons[index].points = Number(req.body.points);
    res.redirect('/weapons');
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.get("/weapons/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(weapons, id);
  if (index >= 0) {
    res.render('weapons/delete', { weapon: weapons[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/weapons/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(weapons, id);
  if (index >= 0) {
    weapons.splice(index, 1);
    res.redirect('/weapons');
  } else {
    res.status(404).send('データが見つかりません');
  }
});

// ==================================================
// モンスターストライク 破界の星墓 クエスト一覧 (/quests)
// ==================================================
app.get("/quests", (req, res) => {
  res.render('quests/index', { quests: quests });
});

app.get("/quests/create", (req, res) => {
  res.render('quests/create');
});

app.get("/quests/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(quests, id);
  if (index >= 0) {
    res.render('quests/detail', { quest: quests[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/quests", (req, res) => {
  const newQuest = {
    id: getNextId(quests),
    name: req.body.name,
    element: req.body.element,
    boss: req.body.boss,
    gimmick: req.body.gimmick,
    recommended: req.body.recommended
  };
  quests.push(newQuest);
  res.redirect('/quests');
});

app.get("/quests/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(quests, id);
  if (index >= 0) {
    res.render('quests/edit', { quest: quests[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/quests/update/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(quests, id);
  if (index >= 0) {
    quests[index].name = req.body.name;
    quests[index].element = req.body.element;
    quests[index].boss = req.body.boss;
    quests[index].gimmick = req.body.gimmick;
    quests[index].recommended = req.body.recommended;
    res.redirect('/quests');
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.get("/quests/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(quests, id);
  if (index >= 0) {
    res.render('quests/delete', { quest: quests[index] });
  } else {
    res.status(404).send('データが見つかりません');
  }
});

app.post("/quests/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findIndexById(quests, id);
  if (index >= 0) {
    quests.splice(index, 1);
    res.redirect('/quests');
  } else {
    res.status(404).send('データが見つかりません');
  }
});

// 未定義URL向けの404応答
app.use(function(req, res, next) {
  res.status(404).send('ページが見つかりません');
});

const port = 8080;
app.listen(port, () => console.log("Server running at http://localhost:" + port + "/"));
