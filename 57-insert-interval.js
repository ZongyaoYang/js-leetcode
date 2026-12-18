/**
 * LeetCode #57: Insert Interval
 *
 * Given an array of non-overlapping intervals sorted
 * by their starting points, insert newInterval into
 * intervals and merge any overlapping intervals.
 *
 * Return the resulting non-overlapping intervals
 * sorted by their starting points.
 *
 * Constraints:
 * - 0 <= intervals.length <= 10^4
 * - Each interval contains [start, end]
 * - start <= end
 * - intervals is sorted by start
 * - intervals do not overlap
 *
 * Target time complexity: O(n)
 */

function insert(intervals, newInterval) {
  // Write your solution here.

  //   intervals.push(newInterval);
  //   intervals.sort((a, b) => a[0] - b[0]);

  //   const res = [intervals[0]];
  //   for (let i = 1; i < intervals.length; i++) {
  //     const current = res[res.length - 1];
  //     const next = intervals[i];
  //     if (next[0] <= current[1]) {
  //       current[1] = Math.max(next[1], current[1]);
  //     } else {
  //       res.push(next);
  //     }
  //   }

  //   return res;
  let i = 0;
  const res = [];
  while (i < intervals.length && intervals[i][1] < newInterval[0]) {
    res.push(intervals[i]);
    i++;
  }

  while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(intervals[i][0], newInterval[0]);
    newInterval[1] = Math.max(intervals[i][1], newInterval[1]);
    i++;
  }

  res.push(newInterval);

  while (i < intervals.length && newInterval[1] < intervals[i][0]) {
    res.push(intervals[i]);
    i++;
  }

  return res;
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic overlap",
    intervals: [
      [1, 3],
      [6, 9],
    ],
    newInterval: [2, 5],
    expected: [
      [1, 5],
      [6, 9],
    ],
  },
  {
    name: "Merge multiple intervals",
    intervals: [
      [1, 2],
      [3, 5],
      [6, 7],
      [8, 10],
      [12, 16],
    ],
    newInterval: [4, 8],
    expected: [
      [1, 2],
      [3, 10],
      [12, 16],
    ],
  },
  {
    name: "Empty input",
    intervals: [],
    newInterval: [4, 8],
    expected: [[4, 8]],
  },
  {
    name: "Insert before all intervals",
    intervals: [
      [5, 7],
      [9, 12],
    ],
    newInterval: [1, 3],
    expected: [
      [1, 3],
      [5, 7],
      [9, 12],
    ],
  },
  {
    name: "Insert after all intervals",
    intervals: [
      [1, 3],
      [5, 7],
    ],
    newInterval: [9, 12],
    expected: [
      [1, 3],
      [5, 7],
      [9, 12],
    ],
  },
  {
    name: "Insert without overlap",
    intervals: [
      [1, 3],
      [8, 10],
    ],
    newInterval: [4, 6],
    expected: [
      [1, 3],
      [4, 6],
      [8, 10],
    ],
  },
  {
    name: "New interval completely contained",
    intervals: [[1, 10]],
    newInterval: [3, 5],
    expected: [[1, 10]],
  },
  {
    name: "New interval contains all intervals",
    intervals: [
      [2, 3],
      [5, 7],
      [9, 10],
    ],
    newInterval: [1, 12],
    expected: [[1, 12]],
  },
  {
    name: "Touching endpoints",
    intervals: [
      [1, 3],
      [6, 9],
    ],
    newInterval: [3, 6],
    expected: [[1, 9]],
  },
  {
    name: "Identical interval",
    intervals: [[1, 5]],
    newInterval: [1, 5],
    expected: [[1, 5]],
  },
  {
    name: "Zero-length interval",
    intervals: [
      [1, 3],
      [5, 7],
    ],
    newInterval: [4, 4],
    expected: [
      [1, 3],
      [4, 4],
      [5, 7],
    ],
  },
  {
    name: "Campaign scheduling",
    intervals: [
      [9, 11],
      [13, 15],
      [17, 19],
    ],
    newInterval: [10, 14],
    expected: [
      [9, 15],
      [17, 19],
    ],
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

testCases.forEach((test, index) => {
  try {
    const intervals = test.intervals.map((interval) => [...interval]);

    const newInterval = [...test.newInterval];

    const actual = insert(intervals, newInterval);

    const success = JSON.stringify(actual) === JSON.stringify(test.expected);

    if (success) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:   ", test.intervals);
      console.log("  Insert:  ", test.newInterval);
      console.log("  Expected:", test.expected);
      console.log("  Actual:  ", actual);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log(" ", error.message);
  }
});

console.log(`\nPassed ${passed}/${testCases.length} tests`);
