function isAnagram(s: string, t: string): boolean {
    // freq counting method
    // Sorting and compare each of the elements.
    if (s.length !== t.length) return false
    console.log(s, t)
    const a = s.split('').sort().join('')
    const b = t.split('').sort().join('')
    console.log(a,b)  
    for (let i = 0; i < a.length; i++){
        if(a[i] !== b[i]) return false
    }
    return true

};