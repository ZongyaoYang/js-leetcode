/**
 * LeetCode #724: Find Pivot Index
 * Difficulty: Easy
 *
 * Return the leftmost index where the sum of elements
 * strictly to its left equals the sum of elements
 * strictly to its right.
 *
 * Return -1 if no such index exists.
 * An empty side has sum 0.
 *
 * Constraints:
 * - 1 <= nums.length <= 10000
 * - -1000 <= nums[i] <= 1000
 *
 * Target time complexity: O(n)
 * Target auxiliary space complexity: O(1)
 */

function pivotIndex(nums) {
  // Write your solution here.

  let left = 0;
  const sum = nums.reduce((acc, curr) => acc + curr, 0);

  for (let i = 0; i < nums.length; i++) {
    const right = sum - left - nums[i];

    if (left === right) {
      return i;
    }
    left += nums[i];
  }
  return -1;
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic example",
    nums: [1, 7, 3, 6, 5, 6],
    expected: 3,
  },
  {
    name: "No pivot",
    nums: [1, 2, 3],
    expected: -1,
  },
  {
    name: "Pivot at first index",
    nums: [2, 1, -1],
    expected: 0,
  },
  {
    name: "Pivot at last index",
    nums: [-1, 1, 2],
    expected: 2,
  },
  {
    name: "Single element",
    nums: [5],
    expected: 0,
  },
  {
    name: "All zeros",
    nums: [0, 0, 0],
    expected: 0,
  },
  {
    name: "Negative numbers",
    nums: [-1, -2, -3, -2, -1],
    expected: 2,
  },
  {
    name: "Multiple pivots",
    nums: [1, -1, 1, -1, 1],
    expected: 0,
  },
  {
    name: "Equal positive values",
    nums: [2, 2, 2],
    expected: 1,
  },
  {
    name: "Even length, no pivot",
    nums: [2, 2, 2, 2],
    expected: -1,
  },
  {
    name: "Two elements",
    nums: [0, 5],
    expected: 1,
  },
  {
    name: "Mixed values",
    nums: [4, -2, 8, 1, 1],
    expected: 2,
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

testCases.forEach((test, index) => {
  try {
    const actual = pivotIndex([...test.nums]);

    if (actual === test.expected) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:   ", test.nums);
      console.log("  Expected:", test.expected);
      console.log("  Actual:  ", actual);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log(error.message);
  }
});

console.log(`\nPassed ${passed}/${testCases.length} tests`);
