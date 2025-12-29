const queueEl = document.getElementById("queue");
const nameInput = document.getElementById("nameInput");
const enqBtn = document.getElementById("enqBtn");
const deqBtn = document.getElementById("deqBtn");
const autoBtn = document.getElementById("autoBtn");
const speedEl = document.getElementById("speed");

let queue = [];
let autoTimer = null;

function renderQueue() {
  queueEl.innerHTML = "";
  queue.forEach((item, idx) => {
    const p = document.createElement("div");
    p.className = "person";
    p.textContent = item;
    p.title = item;
    queueEl.appendChild(p);
  });
}

function enqueue() {
  const v = nameInput.value.trim() || `User ${queue.length + 1}`;
  queue.push(v);
  nameInput.value = "";
  renderQueue();
}

function dequeue() {
  if (queue.length === 0) return;
  const leavingIndex = 0;
  const node = queueEl.children[leavingIndex];
  if (node) {
    node.classList.add("removing");
    setTimeout(() => {
      queue.shift();
      renderQueue();
    }, 280);
  } else {
    queue.shift();
    renderQueue();
  }
}

function startAuto() {
  if (autoTimer) return stopAuto();
  autoBtn.textContent = "Stop Auto";
  autoTimer = setInterval(() => {
    if (queue.length) dequeue();
  }, Number(speedEl.value));
}

function stopAuto() {
  if (!autoTimer) return;
  clearInterval(autoTimer);
  autoTimer = null;
  autoBtn.textContent = "Start Auto";
}

enqBtn.addEventListener("click", enqueue);
deqBtn.addEventListener("click", dequeue);
autoBtn.addEventListener("click", () => {
  autoTimer ? stopAuto() : startAuto();
});
speedEl.addEventListener("input", () => {
  if (autoTimer) {
    stopAuto();
    startAuto();
  }
});
nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") enqueue();
});

renderQueue();
