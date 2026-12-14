const board = document.getElementById("board");

// いま入力中の入力欄。入力中でないときは null
let activeInput = null;

// 入力欄を作って、入力できる状態にする（新規でも、続きを書くときでも使う）
function startInput(left, top, text) {
  const input = document.createElement("input");
  input.type = "text";
  input.className = "memo-input";
  input.style.left = left;
  input.style.top = top;
  input.value = text;

  board.appendChild(input);
  input.focus();
  // カーソルを文字の末尾に置く（続きから書き始められるように）
  input.setSelectionRange(text.length, text.length);
  return input;
}

// 入力を確定する：空なら消し、文字があれば普通の文字として置く
function finishInput(input) {
  const text = input.value;

  if (text.trim() === "") {
    input.remove();
    return;
  }

  const label = document.createElement("div");
  label.className = "memo-text";
  label.textContent = text;
  label.style.left = input.style.left;
  label.style.top = input.style.top;
  board.appendChild(label);
  input.remove();
}

board.addEventListener("click", (event) => {
  // 入力中のとき
  if (activeInput !== null) {
    // 入力欄の中をクリックしたときは、入力を続けるだけ
    if (event.target === activeInput) return;

    // 外をクリックしたら、確定して終わり（新しい入力欄は出さない）
    finishInput(activeInput);
    activeInput = null;
    return;
  }

  // 入力中でないとき：確定済みの文字をクリックしたら、続きを書く
  if (event.target.classList.contains("memo-text")) {
    const label = event.target;
    activeInput = startInput(label.style.left, label.style.top, label.textContent);
    label.remove();
    return;
  }

  // 入力中でないとき：空いている場所をクリックしたら、新しい入力欄を出す
  if (event.target !== board) return;
  activeInput = startInput(event.offsetX + "px", event.offsetY + "px", "");
});