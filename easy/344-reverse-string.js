/**
 * LeetCode #344: Reverse String
 * Difficulty: Easy
 *
 * Reverse the character array s in place.
 * No return value is required.
 *
 * Practice without using the built-in reverse() method.
 *
 * Target time complexity: O(n)
 * Target auxiliary space complexity: O(1)
 */

function reverseString(s) {
  // Write your solution here.
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic example",
    s: ["h", "e", "l", "l", "o"],
    expected: ["o", "l", "l", "e", "h"],
  },
  {
    name: "Even length",
    s: ["H", "a", "n", "n", "a", "h"],
    expected: ["h", "a", "n", "n", "a", "H"],
  },
  {
    name: "Single character",
    s: ["a"],
    expected: ["a"],
  },
  {
    name: "Two characters",
    s: ["a", "b"],
    expected: ["b", "a"],
  },
  {
    name: "Identical characters",
    s: ["x", "x", "x"],
    expected: ["x", "x", "x"],
  },
  {
    name: "Odd length",
    s: ["a", "b", "c"],
    expected: ["c", "b", "a"],
  },
  {
    name: "Palindrome",
    s: ["r", "a", "d", "a", "r"],
    expected: ["r", "a", "d", "a", "r"],
  },
  {
    name: "Mixed case",
    s: ["A", "b", "C"],
    expected: ["C", "b", "A"],
  },
  {
    name: "Numbers",
    s: ["1", "2", "3", "4"],
    expected: ["4", "3", "2", "1"],
  },
  {
    name: "Punctuation",
    s: ["!", "?", "."],
    expected: [".", "?", "!"],
  },
  {
    name: "Spaces",
    s: ["a", " ", "b", " "],
    expected: [" ", "b", " ", "a"],
  },
  {
    name: "Repeated characters",
    s: ["a", "a", "b", "c", "c"],
    expected: ["c", "c", "b", "a", "a"],
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

for (const [index, test] of testCases.entries()) {
  const s = [...test.s];

  try {
    reverseString(s);

    if (JSON.stringify(s) === JSON.stringify(test.expected)) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:", test.s);
      console.log("  Expected:", test.expected);
      console.log("  Actual:", s);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log(error.message);
  }
}

console.log(`\nPassed ${passed}/${testCases.length} tests`);
