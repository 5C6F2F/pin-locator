// CSS より先に読み、保存された配色を適用して読み込み時のちらつきを防ぐ。
// キーは src/view/theme.ts と同じ。
(function () {
  try {
    var choice = window.localStorage.getItem("nucleo-pin-locator:theme");
    if (choice === "light" || choice === "dark") {
      document.documentElement.dataset.theme = choice;
    }
  } catch (error) {
    // ストレージが使えないときはシステムの配色のまま表示する
  }
})();
