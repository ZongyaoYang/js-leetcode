
/**
 * LeetCode #56 - Merge Intervals
 *
 * Difficulty: Medium
 * Topics: Array, Sorting, Intervals
 *
 * PROBLEM:
 * Given an array of intervals where
 * intervals[i] = [start_i, end_i],
 * merge all overlapping intervals and return an array
 * of non-overlapping intervals that covers all the
 * intervals in the input.
 *
 * EXAMPLE 1:
 * Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
 * Output: [[1,6],[8,10],[15,18]]
 *
 * Explanation:
 * Intervals [1,3] and [2,6] overlap,
 * so merge them into [1,6].
 *
 * EXAMPLE 2:
 * Input: intervals = [[1,4],[4,5]]
 * Output: [[1,5]]
 *
 * Explanation:
 * Intervals that touch at their endpoints
 * are also considered overlapping.
 *
 * EXAMPLE 3:
 * Input: intervals = [[1,10],[2,3],[4,5]]
 * Output: [[1,10]]
 *
 * Explanation:
 * [2,3] and [4,5] are completely contained in [1,10].
 *
 * CONSTRAINTS:
 * - 1 <= intervals.length <= 10000
 * - intervals[i].length === 2
 * - 0 <= start_i <= end_i <= 10000
 */


/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
    // Write your solution here.
    intervals.sort((a, b) => a[0] - b[0]);

    const res = [intervals[0]];

    for (let i = 1; i < intervals.length; i ++) {
        const current = res[res.length - 1];
        const next = intervals[i];

        if (next[0] <= current[1]) {
            current[1] = Math.max(current[1], next[1]);
        } else {
            res.push(next);
        }
    }
    return res;

}


// ==========================================
// TEST CASES
// ==========================================

const testCases = [
    {
        // Basic overlapping intervals
        input: [[1,3],[2,6],[8,10],[15,18]],
        expected: [[1,6],[8,10],[15,18]]
    },
    {
        // Touching endpoints
        input: [[1,4],[4,5]],
        expected: [[1,5]]
    },
    {
        // Single interval
        input: [[1,5]],
        expected: [[1,5]]
    },
    {
        // No overlapping intervals
        input: [[1,2],[3,4],[5,6]],
        expected: [[1,2],[3,4],[5,6]]
    },
    {
        // All intervals overlap
        input: [[1,4],[2,5],[3,6]],
        expected: [[1,6]]
    },
    {
        // Completely contained intervals
        input: [[1,10],[2,3],[4,5]],
        expected: [[1,10]]
    },
    {
        // Unsorted input
        input: [[8,10],[1,3],[15,18],[2,6]],
        expected: [[1,6],[8,10],[15,18]]
    },
    {
        // Duplicate intervals
        input: [[1,3],[1,3],[1,3]],
        expected: [[1,3]]
    },
    {
        // Zero-length intervals
        input: [[1,1],[2,2],[3,3]],
        expected: [[1,1],[2,2],[3,3]]
    },
    {
        // Chain of overlapping intervals
        input: [[1,3],[2,5],[4,7],[6,9]],
        expected: [[1,9]]
    },
    {
        // Same starting point
        input: [[1,4],[1,5],[1,2]],
        expected: [[1,5]]
    },
    {
        // Advertising campaign time ranges
        input: [[9,12],[11,14],[15,17],[16,20],[22,23]],
        expected: [[9,14],[15,20],[22,23]]
    }
];


// ==========================================
// TEST RUNNER (DO NOT MODIFY)
// ==========================================

function normalize(intervals) {
    return JSON.stringify(
        intervals
            .map(interval => [...interval])
            .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    );
}

let passed = 0;

testCases.forEach(({ input, expected }, index) => {
    try {
        // Deep copy to protect the original test input
        const actual = merge(input.map(interval => [...interval]));

        const isPassed =
            Array.isArray(actual) &&
            actual.every(interval =>
                Array.isArray(interval) && interval.length === 2
            ) &&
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
