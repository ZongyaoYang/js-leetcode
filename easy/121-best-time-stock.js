/**
 * LeetCode #121: Best Time to Buy and Sell Stock
 * Difficulty: Easy
 *
 * Return the maximum profit from one buy and one
 * later sell.
 *
 * Return 0 if no profitable transaction is possible.
 *
 * Constraints:
 * - 1 <= prices.length <= 100000
 * - 0 <= prices[i] <= 10000
 *
 * Target time complexity: O(n)
 * Target auxiliary space complexity: O(1)
 */

function maxProfit(prices) {
  // Write your solution here.
//   let left = 0;
//   let max = 0;
//   while (left < prices.length - 1) {
//     for (let right = left + 1; right < prices.length; right++) {
//       max = Math.max(prices[right] - prices[left], max);
//     }

//     left++;
//   }
//   return max;

    let max = 0;
    let minPrice = prices[0];

    for (let i = 1; i < prices.length; i ++) {
        minPrice = Math.min(minPrice, prices[i]);
        max = Math.max((prices[i] - minPrice), max);
    }
    return max;
}

// ==============================
// Test cases
// ==============================

const testCases = [
  {
    name: "Basic example",
    prices: [7, 1, 5, 3, 6, 4],
    expected: 5,
  },
  {
    name: "Decreasing prices",
    prices: [7, 6, 4, 3, 1],
    expected: 0,
  },
  {
    name: "Increasing prices",
    prices: [1, 2, 3, 4, 5],
    expected: 4,
  },
  {
    name: "Single day",
    prices: [5],
    expected: 0,
  },
  {
    name: "Same prices",
    prices: [3, 3, 3, 3],
    expected: 0,
  },
  {
    name: "Two days, profit",
    prices: [2, 8],
    expected: 6,
  },
  {
    name: "Two days, loss",
    prices: [8, 2],
    expected: 0,
  },
  {
    name: "Minimum occurs after maximum",
    prices: [3, 8, 1, 2],
    expected: 5,
  },
  {
    name: "Best profit occurs late",
    prices: [5, 6, 1, 10],
    expected: 9,
  },
  {
    name: "Repeated minimum",
    prices: [4, 1, 3, 1, 7],
    expected: 6,
  },
  {
    name: "Zero price",
    prices: [2, 0, 5],
    expected: 5,
  },
  {
    name: "Multiple price swings",
    prices: [9, 2, 6, 1, 4, 8, 3],
    expected: 7,
  },
];

// ==============================
// Test runner
// ==============================

let passed = 0;

testCases.forEach((test, index) => {
  try {
    const actual = maxProfit([...test.prices]);

    if (actual === test.expected) {
      passed++;
      console.log(`PASS ${index + 1}: ${test.name}`);
    } else {
      console.log(`FAIL ${index + 1}: ${test.name}`);
      console.log("  Input:   ", test.prices);
      console.log("  Expected:", test.expected);
      console.log("  Actual:  ", actual);
    }
  } catch (error) {
    console.log(`ERROR ${index + 1}: ${test.name}`);
    console.log(error.message);
  }
});

console.log(`\nPassed ${passed}/${testCases.length} tests`);
