function threeSum(nums: number[]): number[][] {
    const sorted = nums.sort((a,b) => a-b)
    const output = []

    for (let i = 0; i< sorted.length; i++){
        if (i >0 && nums[i] == nums[i-1]) continue

        let k = i + 1
        let j = sorted.length - 1
        const remaining = -1 * nums[i]

        while( k < j) {
            const cur = nums[j] + nums[k]
            if(cur < remaining) {
                k++
            } else if(cur > remaining) {
                j--
            } else {
                output.push([nums[i], nums[k], nums[j]])
                k++
                j--
                while (k < j && nums[k] === nums[k-1]) k++
                while (k < j && nums[j] === nums[j+1]) j--
            }
        }
    }

    return output
    // TC: O(n^2)
};