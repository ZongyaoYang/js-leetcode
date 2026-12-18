/**
 * LeetCode #1732: Find the Highest Altitude
 * Difficulty: Easy
 *
 * The biker starts at altitude 0.
 * Each gain[i] represents a change in altitude.
 *
 * Return the highest altitude reached,
 * including the starting point.
 *
 * Constraints:
 * - 1 <= gain.length <= 100
 * - -100 <= gain[i] <= 100
 *
 * Target time complexity: O(n)
 * Target space complexity: O(1)
 */

function largestAltitude(gain) {
    // Write your solution here.
    let highest = 0;
    let current = 0;
    gain.forEach(g => {
        current += g;
        highest = Math.max(highest, current);
    })

    return highest;
}


// ==============================
// Test cases
// ==============================

const testCases = [
    {
        name: "Basic example",
        gain: [-5, 1, 5, 0, -7],
        expected: 1
    },
    {
        name: "Starting point is highest",
        gain: [-4, -3, -2, -1, 4, 3, 2],
        expected: 0
    },
    {
        name: "All positive",
        gain: [1, 2, 3],
        expected: 6
    },
    {
        name: "All negative",
        gain: [-1, -2, -3],
        expected: 0
    },
    {
        name: "All zeros",
        gain: [0, 0, 0],
        expected: 0
    },
    {
        name: "Single positive",
        gain: [5],
        expected: 5
    },
    {
        name: "Single negative",
        gain: [-5],
        expected: 0
    },
    {
        name: "Peak in middle",
        gain: [3, 4, -10, 2],
        expected: 7
    },
    {
        name: "Repeated peak",
        gain: [5, -2, 2, -5],
        expected: 5
    },
    {
        name: "Recover from negative",
        gain: [-10, 4, 8],
        expected: 2
    },
    {
        name: "Alternating gains",
        gain: [2, -1, 2, -1, 2],
        expected: 4
    },
    {
        name: "Boundary values",
        gain: [100, 100, -100],
        expected: 200
    }
];


// ==============================
// Test runner
// ==============================

let passed = 0;

for (const [index, test] of testCases.entries()) {
    try {
        const actual = largestAltitude([...test.gain]);

        if (actual === test.expected) {
            passed++;
            console.log(`PASS ${index + 1}: ${test.name}`);
        } else {
            console.log(`FAIL ${index + 1}: ${test.name}`);
            console.log("  Input:   ", test.gain);
            console.log("  Expected:", test.expected);
            console.log("  Actual:  ", actual);
        }
    } catch (error) {
        console.log(`ERROR ${index + 1}: ${test.name}`);
        console.log(error.message);
    }
}

console.log(`\nPassed ${passed}/${testCases.length} tests`);