class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const answer = [];

        let i = 0,
            n = numbers.length,
            j = n - 1;
        while (i < n && j < n) {
            const sum = numbers[i] + numbers[j];
            if (sum === target) {
                return [i + 1, j + 1];
            } else if (sum < target) {
                i++;
            } else {
                j--;
            }
        }

        return -1;
    }
}
