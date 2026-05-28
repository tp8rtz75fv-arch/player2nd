// キャラクターの最初の位置
let x = 200;
let y = 200;
// 移動するスピード
let speed = 5;

function setup() {
  createCanvas(400, 400); // 400x400マスの画面を作る
}

function draw() {
  background(220); // 画面をグレーでリセット

  // 1. キーボードの入力に合わせて位置（x, y）を変える
  if (keyIsDown(LEFT_ARROW)) {  // 左矢印キー
    x -= speed;
  }
  if (keyIsDown(RIGHT_ARROW)) { // 右矢印キー
    x += speed;
  }
  if (keyIsDown(UP_ARROW)) {    // 上矢印キー
    y -= speed;
  }
  if (keyIsDown(DOWN_ARROW)) {  // 下矢印キー
    y += speed;
  }

  // 2. キャラクター（緑色の丸）を画面に描く
  fill(0, 150, 0); // 緑色
  noStroke();
  circle(x, y, 40); // 直径40の丸を描く
}
