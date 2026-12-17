/**
 * LeetCode #347 - Top K Frequent Elements
 *
 * Difficulty: Medium
 * Topics: Hash Map, Heap, Bucket Sort
 *
 * PROBLEM:
 * Given an integer array nums and an integer k,
 * return the k most frequently occurring elements.
 *
 * You may return the answer in any order.
 *
 * EXAMPLE 1:
 * Input: nums = [1, 1, 1, 2, 2, 3], k = 2
 * Output: [1, 2]
 *
 * Explanation:
 * 1 appears 3 times.
 * 2 appears 2 times.
 * 3 appears 1 time.
 * The two most frequent elements are 1 and 2.
 *
 * EXAMPLE 2:
 * Input: nums = [1], k = 1
 * Output: [1]
 *
 * EXAMPLE 3:
 * Input: nums = [4, 4, 4, 5, 5, 6, 7], k = 2
 * Output: [4, 5]
 *
 * CONSTRAINTS:
 * - 1 <= nums.length <= 100000
 * - -10000 <= nums[i] <= 10000
 * - k is between 1 and the number of unique elements.
 * - The answer is guaranteed to be unique.
 *
 * FOLLOW-UP:
 * Your algorithm's time complexity must be
 * better than O(n log n).
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function topKFrequent(nums, k) {
  // Write your solution here.
  const freqs = new Map();

  nums.forEach((num) => {
    freqs.set(num, (freqs.get(num) || 0) + 1);
  });

  const buckets = Array.from({ length: nums.length + 1 }, () => []);

  for (const [num, freq] of freqs) {
    buckets[freq].push(num);
  }

  const res = [];

  for (let i = buckets.length - 1; i >= 0; i--) {
    for (const num of buckets[i]) {
      res.push(num);
    }

    if (res.length === k) {
      return res;
    }
  }
}

// ==========================================
// TEST CASES
// ==========================================

const testCases = [
  {
    nums: [1, 1, 1, 2, 2, 3],
    k: 2,
    expected: [1, 2],
  },
  {
    nums: [1],
    k: 1,
    expected: [1],
  },
  {
    nums: [4, 4, 4, 5, 5, 6, 7],
    k: 2,
    expected: [4, 5],
  },
  {
    nums: [1, 2, 3, 4, 4, 4],
    k: 1,
    expected: [4],
  },
  {
    nums: [-1, -1, -1, -2, -2, -3],
    k: 2,
    expected: [-1, -2],
  },
  {
    nums: [0, 0, 0, 1, 1, 2],
    k: 2,
    expected: [0, 1],
  },
  {
    nums: [5, 5, 5, 5, 5],
    k: 1,
    expected: [5],
  },
  {
    nums: [1, 2, 3, 4, 5],
    k: 5,
    expected: [1, 2, 3, 4, 5],
  },
  {
    nums: [3, 3, 2, 2, 1, 4],
    k: 2,
    expected: [3, 2],
  },
  {
    nums: [
      101, 101, 101, 101, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 103,
      104, 104, 104, 105, 105, 106, 107,
    ],
    k: 5,
    expected: [101, 102, 103, 104, 105],
  },
];

// ==========================================
// TEST RUNNER (DO NOT MODIFY)
// ==========================================

// The order of the returned elements does not matter.
function normalize(arr) {
  return JSON.stringify([...arr].sort((a, b) => a - b));
}

let passed = 0;

testCases.forEach(({ nums, k, expected }, index) => {
  try {
    const actual = topKFrequent([...nums], k);

    const isPassed =
      Array.isArray(actual) && normalize(actual) === normalize(expected);

    if (isPassed) {
      passed++;
      console.log(`PASS - Test ${index + 1}`);
    } else {
      console.log(`FAIL - Test ${index + 1}`);
      console.log("  Input:   ", JSON.stringify(nums));
      console.log("  k:       ", k);
      console.log("  Expected:", JSON.stringify(expected));
      console.log("  Actual:  ", JSON.stringify(actual));
    }
  } catch (error) {
    console.log(`ERROR - Test ${index + 1}`);
    console.log("  Input:", JSON.stringify(nums));
    console.log("  k:", k);
    console.log("  Error:", error.message);
  }
});

console.log("\n==========================================");
console.log(`Result: ${passed}/${testCases.length} tests passed`);
console.log("==========================================");
