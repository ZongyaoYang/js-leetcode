/**
 * LeetCode #977: Squares of a Sorted Array
 * Difficulty: Easy
 *
 * Given a sorted integer array, return its squares
 * in sorted order.
 *
 * Follow-up: solve in O(n) time without sort().
 */

function sortedSquares(nums) {
  // Write your solution here.
  //   const squares = nums.map((num) => num * num);
  //   squares.sort((a, b) => a - b);

  //   return squares;
  let left = 0;
  let right = nums.length - 1;
  let write = nums.length - 1;

  const res = [];

  while (left <= right) {
    const leftSquare = nums[left] * nums[left];
    const rightSquare = nums[right] * nums[right];

    if (leftSquare > rightSquare) {
      res[write] = leftSquare;
      left++;
    } else {
      res[write] = rightSquare;
      right--;
    }
    write--;
  }
  return res;
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic example",
    nums: [-4, -1, 0, 3, 10],
    expected: [0, 1, 9, 16, 100],
  },
  {
    name: "Mixed signs",
    nums: [-7, -3, 2, 3, 11],
    expected: [4, 9, 9, 49, 121],
  },
  {
    name: "All negative",
    nums: [-5, -4, -3, -2, -1],
    expected: [1, 4, 9, 16, 25],
  },
  {
    name: "All positive",
    nums: [1, 2, 3, 4],
    expected: [1, 4, 9, 16],
  },
  {
    name: "Single negative",
    nums: [-5],
    expected: [25],
  },
  {
    name: "Single positive",
    nums: [5],
    expected: [25],
  },
  {
    name: "Single zero",
    nums: [0],
    expected: [0],
  },
  {
    name: "All zeros",
    nums: [0, 0, 0],
    expected: [0, 0, 0],
  },
  {
    name: "Equal absolute values",
    nums: [-3, -2, 2, 3],
    expected: [4, 4, 9, 9],
  },
  {
    name: "Duplicates",
    nums: [-2, -2, 0, 1, 1],
    expected: [0, 1, 1, 4, 4],
  },
  {
    name: "Largest square on left",
    nums: [-10, -2, 1, 3],
    expected: [1, 4, 9, 100],
  },
  {
    name: "Boundary values",
    nums: [-10000, 0, 10000],
    expected: [0, 100000000, 100000000],
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

for (const [index, test] of testCases.entries()) {
  try {
    const actual = sortedSquares([...test.nums]);

    if (JSON.stringify(actual) === JSON.stringify(test.expected)) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:", test.nums);
      console.log("  Expected:", test.expected);
      console.log("  Actual:", actual);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log(error.message);
  }
}

console.log(`\nPassed ${passed}/${testCases.length} tests`);
