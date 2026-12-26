function productExceptSelf(nums: number[]): number[] {
    const n = nums.length
    const leftPrefixProd = new Array(n).fill(1)
    for(let i = 1; i<n; i++) {
        leftPrefixProd[i] = nums[i-1] * leftPrefixProd[i-1] 
    }
    let rightProd = 1
    const output = new Array(n).fill(1)
    for(let i = n-1; i>=0; i--) {
        output[i] = leftPrefixProd[i] * rightProd
        rightProd *= nums[i] 
    }
    console.log(leftPrefixProd)
    return output
};