function topKFrequent(nums: number[], k: number): number[] {
    const count = new Map()
    for(let n of nums ){
        count.set(n, (count.get(n) ?? 0) + 1)
    }
    const freqWise: number[][] = Array.from({length: nums.length + 1}, () => [])
    
    for (const [n,freq] of count){
        // console.log(n, freq)
        freqWise[freq].push(n)
    }
    // console.log({freqWise})
    const output = []
    for(let i = nums.length; i >0 && output.length < k; i--){
        for(const b of freqWise[i]){
            output.push(b)
            if (output.length === k) break;
        }
    }

    // console.log({output})
    return output
    // TC: O(n)
    // SC: O(n)
};