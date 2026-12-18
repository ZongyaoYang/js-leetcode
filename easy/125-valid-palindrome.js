/**
 * LeetCode #125: Valid Palindrome
 * Difficulty: Easy
 *
 * Ignore case and non-alphanumeric characters.
 * Return true if the string reads the same
 * forward and backward.
 */

function isPalindrome(s) {
  // Write your solution here.
  //   const normalized_arr = s
  //     .toLowerCase()
  //     .split("")
  //     .filter((char) => {
  //       return (char >= "a" && char <= "z") || (char >= "0" && char <= "9");
  //     });

  //   for (let i = 0; i < Math.floor(normalized_arr.length / 2); i++) {
  //     const j = normalized_arr.length - 1 - i;
  //     if (normalized_arr[i] !== normalized_arr[j]) {
  //       return false;
  //     }
  //   }

  //   return true;

  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (!isNormalizeChar(s[left])) {
      left++;
      continue;
    }

    if (!isNormalizeChar(s[right])) {
      right--;
      continue;
    }

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

function isNormalizeChar(char) {
  return (
    (char >= "a" && char <= "z") ||
    (char >= "A" && char <= "Z") ||
    (char >= "0" && char <= "9")
  );
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic example",
    s: "A man, a plan, a canal: Panama",
    expected: true,
  },
  {
    name: "Not a palindrome",
    s: "race a car",
    expected: false,
  },
  {
    name: "Only spaces",
    s: " ",
    expected: true,
  },
  {
    name: "Single letter",
    s: "a",
    expected: true,
  },
  {
    name: "Even length",
    s: "abba",
    expected: true,
  },
  {
    name: "Odd length",
    s: "racecar",
    expected: true,
  },
  {
    name: "Mixed case",
    s: "AbBa",
    expected: true,
  },
  {
    name: "Only punctuation",
    s: "!@#$",
    expected: true,
  },
  {
    name: "Numbers",
    s: "12321",
    expected: true,
  },
  {
    name: "Letter and number",
    s: "0P",
    expected: false,
  },
  {
    name: "Mixed alphanumeric",
    s: "A1, b, 1a",
    expected: true,
  },
  {
    name: "Different middle characters",
    s: "abca",
    expected: false,
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

for (const [index, test] of testCases.entries()) {
  try {
    const actual = isPalindrome(test.s);

    if (actual === test.expected) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:", JSON.stringify(test.s));
      console.log("  Expected:", test.expected);
      console.log("  Actual:", actual);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log(error.message);
  }
}

console.log(`\nPassed ${passed}/${testCases.length} tests`);
