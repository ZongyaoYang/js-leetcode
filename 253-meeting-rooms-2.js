/**
 * LeetCode #253: Meeting Rooms II
 * Difficulty: Medium
 *
 * Given an array of meeting time intervals [start, end],
 * return the minimum number of meeting rooms required.
 *
 * Rules:
 * - Each meeting has start < end.
 * - The input is not necessarily sorted.
 * - If one meeting ends when another starts,
 *   they can use the same room.
 *
 * Target time complexity: O(n log n)
 */

function minMeetingRooms(intervals) {
  // Write your solution here.
  const starts = intervals.map((interval) => interval[0]);
  starts.sort((a, b) => a - b);
  const ends = intervals.map((interval) => interval[1]);
  ends.sort((a, b) => a - b);

  let s = 0;
  let e = 0;

  let rooms = 0;
  let maxRooms = 0;

  while (s < starts.length) {
    if (starts[s] < ends[e]) {
      rooms++;
      s++;
    } else {
      rooms--;
      e++;
    }

    maxRooms = Math.max(maxRooms, rooms);
  }

  return maxRooms;
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic overlap",
    intervals: [
      [0, 30],
      [5, 10],
      [15, 20],
    ],
    expected: 2,
  },
  {
    name: "No overlap, unsorted",
    intervals: [
      [7, 10],
      [2, 4],
    ],
    expected: 1,
  },
  {
    name: "Single meeting",
    intervals: [[1, 5]],
    expected: 1,
  },
  {
    name: "All overlap",
    intervals: [
      [1, 10],
      [2, 8],
      [3, 6],
    ],
    expected: 3,
  },
  {
    name: "Touching endpoints",
    intervals: [
      [1, 5],
      [5, 10],
    ],
    expected: 1,
  },
  {
    name: "Identical meetings",
    intervals: [
      [1, 5],
      [1, 5],
      [1, 5],
    ],
    expected: 3,
  },
  {
    name: "Same starting time",
    intervals: [
      [1, 3],
      [1, 5],
      [1, 7],
    ],
    expected: 3,
  },
  {
    name: "Same ending time",
    intervals: [
      [1, 8],
      [2, 8],
      [3, 8],
    ],
    expected: 3,
  },
  {
    name: "Chain overlap",
    intervals: [
      [1, 4],
      [3, 6],
      [5, 8],
      [7, 10],
    ],
    expected: 2,
  },
  {
    name: "Reuse rooms",
    intervals: [
      [1, 4],
      [2, 5],
      [4, 7],
      [5, 8],
    ],
    expected: 2,
  },
  {
    name: "Unsorted nested meetings",
    intervals: [
      [6, 9],
      [2, 5],
      [1, 10],
      [3, 4],
    ],
    expected: 3,
  },
  {
    name: "Multiple simultaneous starts and ends",
    intervals: [
      [1, 5],
      [2, 5],
      [5, 8],
      [5, 9],
    ],
    expected: 2,
  },
  {
    name: "Peak occurs late",
    intervals: [
      [1, 2],
      [3, 4],
      [5, 10],
      [6, 9],
      [7, 8],
    ],
    expected: 3,
  },
  {
    name: "Empty input (extra robustness test)",
    intervals: [],
    expected: 0,
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

testCases.forEach((test, index) => {
  try {
    const intervals = test.intervals.map((interval) => [...interval]);

    const actual = minMeetingRooms(intervals);

    if (actual === test.expected) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:   ", test.intervals);
      console.log("  Expected:", test.expected);
      console.log("  Actual:  ", actual);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log("  ", error.message);
  }
});

console.log(`\nPassed ${passed}/${testCases.length} tests`);
