/**
 * LeetCode #49 - Group Anagrams
 *
 * Difficulty: Medium
 * Topics: Hash Map, String, Sorting
 *
 * PROBLEM:
 * Given an array of strings strs, group the anagrams together.
 * You can return the answer in any order.
 *
 * An anagram is a word formed by rearranging the letters
 * of another word, using all the original letters exactly once.
 *
 * EXAMPLE 1:
 * Input: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
 * Output: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
 *
 * EXAMPLE 2:
 * Input: strs = [""]
 * Output: [[""]]
 *
 * EXAMPLE 3:
 * Input: strs = ["a"]
 * Output: [["a"]]
 *
 * CONSTRAINTS:
 * - 1 <= strs.length <= 10000
 * - 0 <= strs[i].length <= 100
 * - strs[i] consists of lowercase English letters.
 */

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs) {
  // Write your solution here.
  const groups = new Map();
  strs.forEach((str) => {
    const sortedStr = str.split("").sort().join("");
    if (!groups.has(sortedStr)) {
      groups.set(sortedStr, []);
    }
    groups.get(sortedStr).push(str);
  });

  return [...groups.values()];
}

// ==========================================
// TEST CASES
// ==========================================

const testCases = [
  {
    input: ["eat", "tea", "tan", "ate", "nat", "bat"],
    expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
  },
  {
    input: [""],
    expected: [[""]],
  },
  {
    input: ["a"],
    expected: [["a"]],
  },
  {
    input: ["abc", "bca", "cab"],
    expected: [["abc", "bca", "cab"]],
  },
  {
    input: ["abc", "abb", "bab"],
    expected: [["abc"], ["abb", "bab"]],
  },
  {
    input: ["a", "a", "a"],
    expected: [["a", "a", "a"]],
  },
  {
    input: ["ab", "aab", "ba"],
    expected: [["ab", "ba"], ["aab"]],
  },
  {
    input: ["abc", "def", "ghi"],
    expected: [["abc"], ["def"], ["ghi"]],
  },
  {
    input: ["", "", "a", "b"],
    expected: [["", ""], ["a"], ["b"]],
  },
  {
    input: ["listen", "silent", "enlist", "hello", "olleh", "world"],
    expected: [["listen", "silent", "enlist"], ["hello", "olleh"], ["world"]],
  },
];

// ==========================================
// TEST RUNNER (DO NOT MODIFY)
// ==========================================

// Normalize the output so that the ordering of
// groups and strings does not affect test results.
function normalize(groups) {
  return JSON.stringify(
    groups.map((group) => JSON.stringify([...group].sort())).sort(),
  );
}

let passed = 0;

testCases.forEach(({ input, expected }, index) => {
  try {
    const actual = groupAnagrams([...input]);

    const isPassed =
      Array.isArray(actual) &&
      actual.every((group) => Array.isArray(group)) &&
      normalize(actual) === normalize(expected);

    if (isPassed) {
      passed++;
      console.log(`PASS - Test ${index + 1}`);
    } else {
      console.log(`FAIL - Test ${index + 1}`);
      console.log("  Input:   ", JSON.stringify(input));
      console.log("  Expected:", JSON.stringify(expected));
      console.log("  Actual:  ", JSON.stringify(actual));
    }
  } catch (error) {
    console.log(`ERROR - Test ${index + 1}`);
    console.log("  Input:", JSON.stringify(input));
    console.log("  Error:", error.message);
  }
});

console.log("\n==========================================");
console.log(`Result: ${passed}/${testCases.length} tests passed`);
console.log("==========================================");
