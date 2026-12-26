function longestConsecutive(nums: number[]): number {
    let output = 0
    // const hash = new Map()
    // for (let i =0; i<nums.length; i++) {
    //     hash.set(nums[i], (hash.get(nums[i]) ?? 0) + 1)
    // }

    // for (let i =0; i<nums.length; i++) {
    //     if(hash.get(nums[i] + 1)) {
    //         let count = 1
    //         let j = nums[i]
    //         while (hash.get(j+1)) {
    //             count++
    //             j++
    //         }
    //         output = Math.max(count, output)
    //     }
    // }
    // return output
    // TC: O(n^2)
    // SC: O(n)

    // Optimised One:
    
    const numSet = new Set(nums)
    for (const i of numSet) {
        if(!numSet.has(i-1)){
            let count = 1
            let j = i
            while (numSet.has(j+1)) {
                count++
                j++
            }
            output = Math.max(count, output)
        }
    }
    return output
};