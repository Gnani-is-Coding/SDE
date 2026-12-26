function productExceptSelf(nums: number[]): number[] {
    const n = nums.length
    const output = new Array(n).fill(1)
    // const leftPrefixProd = new Array(n).fill(1)
    for(let i = 1; i<n; i++) {
        output[i] = nums[i-1] * output[i-1] 
    }

    let rightProd = 1
    for(let i = n-1; i>=0; i--) {
        output[i] = output[i] * rightProd
        rightProd *= nums[i]
    }
    return output
    // TC: O(n)
    // SC: O(n)
    // SC: O(1)
};