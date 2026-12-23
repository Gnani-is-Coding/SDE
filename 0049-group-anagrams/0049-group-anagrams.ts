function groupAnagrams(strs: string[]): string[][] {
    const hash = new Map<string, string[]>()
    for ( let s of strs) {
        const key = s.split('').sort().join('')
        const curGrp = hash.get(key)
        if(curGrp){
            curGrp.push(s)
        } else {
            hash.set(key, [s])
        }
        
    }
    console.log(hash)
    return Array.from(hash.values())
};