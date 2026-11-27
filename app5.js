"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let monsters = [
  { id: 1, name: "チャタカブラ", species: "両生種", weakness: "雷", habitat: "隔ての砂原", status: "討伐済" },
  { id: 2, name: "ドシャグマ", species: "牙獣種", weakness: "火", habitat: "隔ての砂原", status: "討伐済" },
  { id: 3, name: "バーラハーラ", species: "海竜種", weakness: "雷", habitat: "隔ての砂原", status: "討伐済" },
  { id: 4, name: "レ・ダウ", species: "飛竜種", weakness: "氷", habitat: "隔ての砂原", status: "討伐済" },
  { id: 5, name: "ラバラ・バリナ", species: "鋏角種", weakness: "火", habitat: "緋の森", status: "討伐済" },
  { id: 6, name: "ウズ・トゥナ", species: "海竜種", weakness: "雷", habitat: "緋の森", status: "未討伐" },
  { id: 7, name: "ププロポル", species: "獣竜種", weakness: "水", habitat: "油涌き谷", status: "未討伐" },
  { id: 8, name: "アルシュベルド", species: "飛竜種", weakness: "龍", habitat: "隔ての砂原", status: "未討伐" }
];

// 一覧表示 (Read)
app.get("/monsters", (req, res) => {
  res.render('monsters', { data: monsters });
});

// 新規登録画面の表示 (Createフォーム) ※必ず :number より前に記述する
app.get("/monsters/create", (req, res) => {
  res.redirect('/public/monsters_new.html');
});

// 詳細表示 (Read)
app.get("/monsters/:number", (req, res) => {
  const number = req.params.number;
  const detail = monsters[number];
  res.render('monsters_detail', { id: number, data: detail });
});

// 新規登録処理 (Create)
app.post("/monsters", (req, res) => {
  const id = monsters.length + 1;
  const name = req.body.name;
  const species = req.body.species;
  const weakness = req.body.weakness;
  const habitat = req.body.habitat;
  const status = req.body.status;
  monsters.push({ id: id, name: name, species: species, weakness: weakness, habitat: habitat, status: status });
  console.log(monsters);
  res.redirect('/monsters');
});

// 編集画面の表示 (Updateフォーム)
app.get("/monsters/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = monsters[number];
  res.render('monsters_edit', { id: number, data: detail });
});

// 更新処理 (Update)
app.post("/monsters/update/:number", (req, res) => {
  const number = req.params.number;
  monsters[number].name = req.body.name;
  monsters[number].species = req.body.species;
  monsters[number].weakness = req.body.weakness;
  monsters[number].habitat = req.body.habitat;
  monsters[number].status = req.body.status;
  console.log(monsters);
  res.redirect('/monsters');
});

// 削除処理 (Delete)
app.get("/monsters/delete/:number", (req, res) => {
  monsters.splice(req.params.number, 1);
  res.redirect('/monsters');
});

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/keiyo2", (req, res) => {
  res.render('keiyo2', {data: station2});
});

app.get("/keiyo2/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = station2[number];
  if (!detail) {
    return res.status(404).send("駅が見つかりません");
  }
  res.render('keiyo2_detail', {data: detail});
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

// データ追加画面
app.get("/keiyo2_add", (req, res) => {
  res.render('keiyo2_add');
});

// データ追加処理
app.get("/keiyo2_add_data", (req, res) => {
  const id = station2.length > 0
    ? Math.max(...station2.map(row => row.id)) + 1
    : 1;

  const code = req.query.code;
  const name = req.query.name;
  const change = req.query.change;
  const passengers = Number(req.query.passengers);
  const distance = Number(req.query.distance);

  if (!code || !name ||
      req.query.passengers === undefined ||
      req.query.distance === undefined ||
      !Number.isFinite(passengers) ||
      !Number.isFinite(distance)) {
    return res.status(400).send("入力内容を確認してください");
  }

  const newdata = {
    id: id,
    code: code,
    name: name,
    change: change || "",
    passengers: passengers,
    distance: distance
  };

  station2.push(newdata);

  res.redirect("/keiyo2");
});
