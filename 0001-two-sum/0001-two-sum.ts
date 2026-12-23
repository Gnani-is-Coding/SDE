function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>()
    for (let i in nums){
        const res = target - nums[i]
        if(seen.get(res) !== undefined){ // to avoid index 0.
            return [Number(i), Number(seen.get(res))]
        }
        seen.set(nums[i], Number(i))
    }
    return []
};