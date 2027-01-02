function characterReplacement(s: string, k: number): number {
    const count = new Map()
    let output = 0

    let j = 0
    const sArr = s.split('')
    let maxFreq = 0
    for (let i = 0; i< s.length; i++) {
        // sort the map acc to the current freq.
        // then, (window length - most-common) -> unique changables < k, then inc window to right, if not then dec wind from left.
        count.set(sArr[i], (count.get(sArr[i]) ?? 0) + 1 )
        maxFreq = Math.max(maxFreq, Math.max(...[...count.values()]))

        // console.log(maxFreq)
        if( (i-j+1) - maxFreq > k) {
            count.set(sArr[j], count.get(sArr[j]) - 1)
            j++
        }
        output = Math.max(output, i-j+1)
    }
    // console.log(count)
    return output
};