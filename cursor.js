// Animated Christmas tree cursor (public domain, rw-designer.com/cursor-detail/104338).
// Browsers can't play .ani files, so cycle its frames like the original (200ms each).
const cursorFrames = ["cursor/tree-0.png", "cursor/tree-1.png", "cursor/tree-2.png"];
const cursorStyle = document.createElement("style");
document.head.append(cursorStyle);

cursorFrames.forEach((src) => { new Image().src = src; });

let cursorFrame = 0;
function nextCursorFrame() {
  cursorStyle.textContent = `*, *:hover { cursor: url("${cursorFrames[cursorFrame]}") 0 0, auto !important; }`;
  cursorFrame = (cursorFrame + 1) % cursorFrames.length;
}

nextCursorFrame();
setInterval(nextCursorFrame, 200);
