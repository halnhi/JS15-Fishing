// JS15 JavaScript / 釣りシミュレーター
// README.md の仕様に沿って、釣りとリセットの処理を完成させる。

let catches = {};

// 釣りボタン：魚を1匹選び、釣果と図鑑に反映する。
function fish() {
  // TODO: fishingPool からランダムに1匹取得する。
  // TODO: catches に獲得数を記録する。
  // TODO: renderResult() と renderCollection() で画面を更新する。
  showNotice("app.js の fish() を実装してください。");
}

// リセットボタン：釣果を空にし、初期画面に戻す。
function reset() {
  // TODO: catches を初期化する。
  // TODO: 画面を初期状態に戻す。
  showNotice("app.js の reset() を実装してください。");
}

// イベント登録と初期表示は実装済み。
$("fish-button").addEventListener("click", fish);
$("reset-button").addEventListener("click", reset);
renderResult(null);
renderCollection(catches, renderResult);
