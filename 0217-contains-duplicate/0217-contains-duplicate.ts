function containsDuplicate(nums: number[]): boolean {
    const hashMap = new Map()
    for (let i in nums){
        if(hashMap.get(nums[i])) {
            return true
        }
        hashMap.set(nums[i], i)
    }
    return false
};