function lengthOfLongestSubstring(s: string): number {
    let j = 0
    let seen = new Map()
    let output = 0
    const sArr = s.split('')
    if(sArr.length === 1 || sArr.length === 0) return sArr.length

    for (var i = 0; i< sArr.length; i++) {
        if(seen.has(sArr[i])) {
            output = Math.max(output, i-j)
            j = seen.get(sArr[i]) >= j ? seen.get(sArr[i]) + 1: j
        } 
        seen.set(sArr[i],i)    
    }
    output = Math.max(output, i-j)
    return output
};