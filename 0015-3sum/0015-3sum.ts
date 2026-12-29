function threeSum(nums: number[]): number[][] {
    const sorted = nums.sort((a,b) => a-b)
    const output = []

    for (let i = 0; i< sorted.length; i++) {
        if( i>0 && sorted[i] === sorted[i-1]) continue

        const target = -1 * sorted[i]
        let k = i + 1
        let j = sorted.length - 1
        while( k < j && k < sorted.length){
            
            const localTarget = sorted[j] + sorted[k]
            if(localTarget < target) {
                k++
            } else if(localTarget > target){
                j--
            } else {
                output.push([sorted[i], sorted[k], sorted[j]])
                // cont the loop
                k++
                j--
                // To avoid duplicates.
                while(k < j && sorted[k] === sorted[k-1]) k++
                while(k < j && sorted[j] === sorted[j+1]) j--
            }
        }
    }

    return output
};