/**
 * LeetCode #283: Move Zeroes
 * Difficulty: Easy
 *
 * Move all zeros to the end of the array while
 * maintaining the relative order of non-zero elements.
 *
 * Modify the original array in place.
 * Do not create another array to store the result.
 * No return value is required.
 *
 * Constraints:
 * - 1 <= nums.length <= 10000
 * - -2^31 <= nums[i] <= 2^31 - 1
 *
 * Target time complexity: O(n)
 * Target auxiliary space complexity: O(1)
 */

function moveZeroes(nums) {
    // Write your solution here.
    let write = 0;

    for (let read = 0; read < nums.length; read ++) {
        if (nums[read] !== 0) {
            nums[write] = nums[read];
            write ++;
        }
    }

    while(write < nums.length) {
        nums[write] = 0;
        write ++;
    }

}


// ==============================
// Test cases
// ==============================

const testCases = [
    {
        name: "Basic example",
        nums: [0, 1, 0, 3, 12],
        expected: [1, 3, 12, 0, 0]
    },
    {
        name: "Single zero",
        nums: [0],
        expected: [0]
    },
    {
        name: "Single nonzero",
        nums: [5],
        expected: [5]
    },
    {
        name: "All zeros",
        nums: [0, 0, 0],
        expected: [0, 0, 0]
    },
    {
        name: "No zeros",
        nums: [3, 1, 2],
        expected: [3, 1, 2]
    },
    {
        name: "Zeros at beginning",
        nums: [0, 0, 4, 2],
        expected: [4, 2, 0, 0]
    },
    {
        name: "Zeros at end",
        nums: [4, 2, 0, 0],
        expected: [4, 2, 0, 0]
    },
    {
        name: "Alternating zeros",
        nums: [0, 4, 0, 2, 0, 1],
        expected: [4, 2, 1, 0, 0, 0]
    },
    {
        name: "Negative numbers",
        nums: [0, -3, 0, -1, 2],
        expected: [-3, -1, 2, 0, 0]
    },
    {
        name: "Duplicate values",
        nums: [2, 0, 2, 0, 2],
        expected: [2, 2, 2, 0, 0]
    },
    {
        name: "One zero in middle",
        nums: [5, 0, 4, 3],
        expected: [5, 4, 3, 0]
    },
    {
        name: "Preserve original order",
        nums: [0, 9, 3, 0, 7, 1],
        expected: [9, 3, 7, 1, 0, 0]
    }
];


// ==============================
// Test runner
// ==============================

let passed = 0;

for (const [index, test] of testCases.entries()) {
    const nums = [...test.nums];

    try {
        moveZeroes(nums);

        if (
            JSON.stringify(nums) ===
            JSON.stringify(test.expected)
        ) {
            passed++;
            console.log(`PASS ${index + 1}: ${test.name}`);
        } else {
            console.log(`FAIL ${index + 1}: ${test.name}`);
            console.log("  Input:   ", test.nums);
            console.log("  Expected:", test.expected);
            console.log("  Actual:  ", nums);
        }
    } catch (error) {
        console.log(`ERROR ${index + 1}: ${test.name}`);
        console.log(error.message);
    }
}

console.log(`\nPassed ${passed}/${testCases.length} tests`);