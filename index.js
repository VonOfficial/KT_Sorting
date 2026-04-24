// Пузырь
function bubbleSort(arr) {
  let a = [...arr];

  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        let temp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = temp;
      }
    }
  }

  return a;
}

// Быстрая сортировка
function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  let pivot = arr[Math.floor(arr.length / 2)];
  let left = [];
  let middle = [];
  let right = [];

  for (let num of arr) {
    if (num < pivot) {
      left.push(num);
    } else if (num > pivot) {
      right.push(num);
    } else {
      middle.push(num);
    }
  }

  return [...quickSort(left), ...middle, ...quickSort(right)];
}

function generateBestCase(size) {
  let arr = [];

  for (let i = 0; i < size; i++) {
    arr.push(i);
  }

  return arr;
}

function generateAverageCase(size) {
  let arr = [];

  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * size));
  }

  return arr;
}

function generateWorstCase(size) {
  let arr = [];

  for (let i = size; i > 0; i--) {
    arr.push(i);
  }

  return arr;
}

function measureTime(sortFunction, arr) {
  let start = performance.now();

  sortFunction(arr);

  let end = performance.now();

  return end - start;
}

function runTests() {
  let sizes = [100, 1000, 5000, 10000];

  for (let size of sizes) {
    let cases = [
      ["Лучший", generateBestCase(size)],
      ["Средний", generateAverageCase(size)],
      ["Худший", generateWorstCase(size)],
    ];

    for (let testCase of cases) {
      let caseName = testCase[0];
      let arr = testCase[1];

      let bubbleTime = measureTime(bubbleSort, arr);
      let quickTime = measureTime(quickSort, arr);

      console.log(
        `${size} | ${caseName} | ${bubbleTime.toFixed(4)} мс | ${quickTime.toFixed(4)} мс`,
      );
    }
  }
}

runTests();
