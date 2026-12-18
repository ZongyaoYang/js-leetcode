/**
 * LeetCode #27: Remove Element
 * Difficulty: Easy
 *
 * Remove all occurrences of val from nums in place.
 *
 * Return k, the number of remaining elements.
 * The first k elements must contain all valid values.
 * Their order may change.
 * Elements beyond index k - 1 do not matter.
 *
 * Target time complexity: O(n)
 * Target auxiliary space complexity: O(1)
 */

function removeElement(nums, val) {
  // Write your solution here.
  let write = 0;
  let k = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== val) {
      nums[write] = nums[read];
      k++;
      write++;
    }
  }

  while (write < nums.length) {
    nums[write] = "_";
    write++;
  }
  return k;
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic example",
    nums: [3, 2, 2, 3],
    val: 3,
    expected: [2, 2],
  },
  {
    name: "Mixed values",
    nums: [0, 1, 2, 2, 3, 0, 4, 2],
    val: 2,
    expected: [0, 1, 3, 0, 4],
  },
  {
    name: "All removed",
    nums: [5, 5, 5],
    val: 5,
    expected: [],
  },
  {
    name: "No matches",
    nums: [1, 2, 3],
    val: 4,
    expected: [1, 2, 3],
  },
  {
    name: "Empty array",
    nums: [],
    val: 0,
    expected: [],
  },
  {
    name: "Single match",
    nums: [1],
    val: 1,
    expected: [],
  },
  {
    name: "Single nonmatch",
    nums: [1],
    val: 2,
    expected: [1],
  },
  {
    name: "Remove zero",
    nums: [0, 1, 0, 3],
    val: 0,
    expected: [1, 3],
  },
  {
    name: "Matches at beginning",
    nums: [2, 2, 4, 3],
    val: 2,
    expected: [4, 3],
  },
  {
    name: "Matches at end",
    nums: [4, 3, 2, 2],
    val: 2,
    expected: [4, 3],
  },
  {
    name: "Alternating matches",
    nums: [1, 2, 1, 3, 1, 4],
    val: 1,
    expected: [2, 3, 4],
  },
  {
    name: "Keep duplicates",
    nums: [4, 2, 4, 2, 4],
    val: 2,
    expected: [4, 4, 4],
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

for (const [index, test] of testCases.entries()) {
  const nums = [...test.nums];

  try {
    const k = removeElement(nums, test.val);

    const actual = nums.slice(0, k).sort((a, b) => a - b);

    const expected = [...test.expected].sort((a, b) => a - b);

    if (
      k === expected.length &&
      JSON.stringify(actual) === JSON.stringify(expected)
    ) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:", test.nums);
      console.log("  Value:", test.val);
      console.log("  Expected k:", expected.length);
      console.log("  Actual k:", k);
      console.log("  Expected elements:", expected);
      console.log("  Modified array:", nums);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log(error.message);
  }
}

console.log(`\nPassed ${passed}/${testCases.length} tests`);
