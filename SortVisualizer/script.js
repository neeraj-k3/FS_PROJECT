const container = document.getElementById("bars-container");
const generateBtn = document.getElementById("generate");
const sortBtn = document.getElementById("sort");
const sizeInput = document.getElementById("size");
const speedInput = document.getElementById("speed");
const algorithmSelect = document.getElementById("algorithm");

// Stats
const algoName = document.getElementById("algo-name");
const comparisonsEl = document.getElementById("comparisons");
const swapsEl = document.getElementById("swaps");
const timeEl = document.getElementById("time");
const timeCompEl = document.getElementById("time-comp");
const spaceCompEl = document.getElementById("space-comp");

let delay = 200;
let array = [];
let comparisons = 0, swaps = 0;
let startTime = 0;

const complexities = {
  bubble: { name: "Bubble Sort", time: "O(n²)", space: "O(1)" },
  selection: { name: "Selection Sort", time: "O(n²)", space: "O(1)" },
  insertion: { name: "Insertion Sort", time: "O(n²)", space: "O(1)" },
  merge: { name: "Merge Sort", time: "O(n log n)", space: "O(n)" },
  quick: { name: "Quick Sort", time: "O(n log n)", space: "O(log n)" },
  heap: { name: "Heap Sort", time: "O(n log n)", space: "O(1)" },
};

// Update info panel
algorithmSelect.addEventListener("change", () => {
  const c = complexities[algorithmSelect.value];
  algoName.textContent = c.name;
  timeCompEl.textContent = c.time;
  spaceCompEl.textContent = c.space;
});

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function generateArray(size = 40) {
  container.innerHTML = "";
  array = [];
  for (let i = 0; i < size; i++) {
    const value = Math.floor(Math.random() * 300) + 10;
    array.push(value);
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;
    bar.style.width = `${600 / size}px`;
    container.appendChild(bar);
  }
  resetStats();
}

function resetStats() {
  comparisons = 0;
  swaps = 0;
  comparisonsEl.textContent = "0";
  swapsEl.textContent = "0";
  timeEl.textContent = "0 ms";
}

function updateStats() {
  comparisonsEl.textContent = comparisons;
  swapsEl.textContent = swaps;
}

generateArray(sizeInput.value);
speedInput.addEventListener("input", () => delay = 600 - speedInput.value);
sizeInput.addEventListener("input", () => generateArray(sizeInput.value));
generateBtn.addEventListener("click", () => generateArray(sizeInput.value));

function setControls(disabled) {
  [generateBtn, sizeInput, speedInput, algorithmSelect, sortBtn].forEach(btn => btn.disabled = disabled);
}

function swapBars(el1, el2) {
  const temp = el1.style.height;
  el1.style.height = el2.style.height;
  el2.style.height = temp;
  swaps++;
  updateStats();
}

// 🔵 Universal coloring
function colorBars(bars, indexes, color) {
  indexes.forEach(i => {
    if (bars[i]) bars[i].style.background = color;
  });
}

// 🫧 Bubble Sort
async function bubbleSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 0; i < bars.length - 1; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {
      comparisons++;
      updateStats();
      colorBars(bars, [j, j + 1], "#00bfff");
      await sleep(delay);
      if (parseInt(bars[j].style.height) > parseInt(bars[j + 1].style.height)) {
        swapBars(bars[j], bars[j + 1]);
      }
      colorBars(bars, [j, j + 1], "#6c63ff");
    }
    colorBars(bars, [bars.length - i - 1], "#10ff80");
  }
  colorBars(bars, [0], "#10ff80");
}

// 🧩 Selection Sort
async function selectionSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 0; i < bars.length; i++) {
    let minIndex = i;
    colorBars(bars, [i], "#ffa500");
    for (let j = i + 1; j < bars.length; j++) {
      comparisons++;
      updateStats();
      colorBars(bars, [j], "#00bfff");
      await sleep(delay);
      if (parseInt(bars[j].style.height) < parseInt(bars[minIndex].style.height)) {
        minIndex = j;
      }
      colorBars(bars, [j], "#6c63ff");
    }
    swapBars(bars[i], bars[minIndex]);
    colorBars(bars, [i], "#10ff80");
  }
}

// 🪄 Insertion Sort
async function insertionSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 1; i < bars.length; i++) {
    let key = parseInt(bars[i].style.height);
    let j = i - 1;
    colorBars(bars, [i], "#ffa500");
    while (j >= 0 && parseInt(bars[j].style.height) > key) {
      comparisons++;
      updateStats();
      bars[j + 1].style.height = bars[j].style.height;
      colorBars(bars, [j, j + 1], "#00bfff");
      await sleep(delay);
      j--;
    }
    bars[j + 1].style.height = `${key}px`;
    colorBars(bars, [i], "#10ff80");
  }
}

// 🧬 Merge Sort
async function mergeSort(l, r) {
  if (l >= r) return;
  const m = Math.floor((l + r) / 2);
  await mergeSort(l, m);
  await mergeSort(m + 1, r);
  await merge(l, m, r);
}

async function merge(l, m, r) {
  const bars = document.querySelectorAll(".bar");
  let left = array.slice(l, m + 1);
  let right = array.slice(m + 1, r + 1);
  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    comparisons++;
    updateStats();
    colorBars(bars, [k], "#00bfff");
    await sleep(delay);
    if (left[i] <= right[j]) array[k] = left[i++];
    else array[k] = right[j++];
    bars[k].style.height = `${array[k]}px`;
    k++;
  }
  while (i < left.length) {
    array[k] = left[i++];
    bars[k].style.height = `${array[k]}px`;
    k++;
    await sleep(delay);
  }
  while (j < right.length) {
    array[k] = right[j++];
    bars[k].style.height = `${array[k]}px`;
    k++;
    await sleep(delay);
  }
}

// ⚡ Quick Sort
async function quickSort(low, high) {
  if (low < high) {
    let pivotIndex = await partition(low, high);
    await quickSort(low, pivotIndex - 1);
    await quickSort(pivotIndex + 1, high);
  }
}

async function partition(low, high) {
  const bars = document.querySelectorAll(".bar");
  let pivot = parseInt(bars[high].style.height);
  colorBars(bars, [high], "#ff4040");
  let i = low - 1;
  for (let j = low; j < high; j++) {
    comparisons++;
    updateStats();
    colorBars(bars, [j], "#00bfff");
    await sleep(delay);
    if (parseInt(bars[j].style.height) < pivot) {
      i++;
      swapBars(bars[i], bars[j]);
    }
    colorBars(bars, [j], "#6c63ff");
  }
  swapBars(bars[i + 1], bars[high]);
  colorBars(bars, [i + 1], "#10ff80");
  return i + 1;
}

// ⛏️ Heap Sort
async function heapSort() {
  const n = array.length;
  const bars = document.querySelectorAll(".bar");

  async function heapify(n, i) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n && array[l] > array[largest]) largest = l;
    if (r < n && array[r] > array[largest]) largest = r;
    comparisons += 2;
    updateStats();

    if (largest != i) {
      [array[i], array[largest]] = [array[largest], array[i]];
      bars[i].style.height = `${array[i]}px`;
      bars[largest].style.height = `${array[largest]}px`;
      swaps++;
      updateStats();
      await sleep(delay);
      await heapify(n, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);
  for (let i = n - 1; i > 0; i--) {
    [array[0], array[i]] = [array[i], array[0]];
    bars[0].style.height = `${array[0]}px`;
    bars[i].style.height = `${array[i]}px`;
    swaps++;
    await sleep(delay);
    await heapify(i, 0);
  }
}

sortBtn.addEventListener("click", async () => {
  setControls(true);
  startTime = performance.now();

  const algorithm = algorithmSelect.value;
  if (algorithm === "bubble") await bubbleSort();
  else if (algorithm === "selection") await selectionSort();
  else if (algorithm === "insertion") await insertionSort();
  else if (algorithm === "merge") await mergeSort(0, array.length - 1);
  else if (algorithm === "quick") await quickSort(0, array.length - 1);
  else if (algorithm === "heap") await heapSort();

  const timeTaken = performance.now() - startTime;
  timeEl.textContent = `${timeTaken.toFixed(2)} ms`;
  document.querySelectorAll(".bar").forEach(b => b.style.background = "#10ff80");
  setControls(false);
});
