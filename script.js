let matrix = [];
let steps = [];
let stepIndex = 0;
let timer = null;


function createGrid() {
    

  const r = parseInt(document.getElementById("rows").value);
  const c = parseInt(document.getElementById("cols").value);

  if (!r || !c) {
    alert("Enter valid rows & columns");
    return;
  }

  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = `repeat(${c}, 55px)`;

  for (let i = 0; i < r * c; i++) {
    const input = document.createElement("input");
    input.className = "cell";
    input.type = "text";
    grid.appendChild(input);
  }

  steps = [];
  stepIndex = 0;
  document.getElementById("complexity").classList.add("hidden");
}

function prepareMatrix() {
  const r = parseInt(document.getElementById("rows").value);
  const c = parseInt(document.getElementById("cols").value);
  const cells = document.querySelectorAll(".cell");

  matrix = [];
  let idx = 0;
  for (let i = 0; i < r; i++) {
    let row = [];
    for (let j = 0; j < c; j++) {
      row.push(cells[idx++].value || "0");
    }
    matrix.push(row);
  }

  generateSpiralSteps(r, c);
}

function generateSpiralSteps(r, c) {
  steps = [];
  let top = 0, bottom = r - 1, left = 0, right = c - 1;

  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++)
      steps.push({ r: top, c: i, dir: "→ Right" });
    top++;

    for (let i = top; i <= bottom; i++)
      steps.push({ r: i, c: right, dir: "↓ Down" });
    right--;

    if (top <= bottom) {
      for (let i = right; i >= left; i--)
        steps.push({ r: bottom, c: i, dir: "← Left" });
      bottom--;
    }

    if (left <= right) {
      for (let i = bottom; i >= top; i--)
        steps.push({ r: i, c: left, dir: "↑ Up" });
      left++;
    }
  }
}

function startStep() {
  if (steps.length === 0) prepareMatrix();
  showStep();
}

function togglePlay() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  } else {
    if (steps.length === 0) prepareMatrix();
    timer = setInterval(showStep, 700);
  }
}

function showStep() {
  if (stepIndex >= steps.length) {
    clearInterval(timer);
    document.getElementById("complexity").classList.remove("hidden");
    return;
  }

  const r = parseInt(document.getElementById("rows").value);
  const c = parseInt(document.getElementById("cols").value);
  const cells = document.querySelectorAll(".cell");

  cells.forEach(cell => cell.classList.remove("current"));

  const s = steps[stepIndex];
  const index = s.r * c + s.c;

  cells[index].classList.add("visited", "current");

  document.getElementById("direction").innerText = s.dir;
 document.getElementById("order").innerText += matrix[s.r][s.c] + " ";

// document.getElementById("order").innerText = traversalOrder.join("  ");

  stepIndex++;
}
