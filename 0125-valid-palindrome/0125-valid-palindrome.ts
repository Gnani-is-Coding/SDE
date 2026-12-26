function isPalindrome(s: string): boolean {
    const cleanString = s.replace(/[^a-zA-Z0-9]/g,'').toLowerCase()
    
    let i = 0
    let j = cleanString.length - 1
    while(i<j) {
        if(cleanString[i] === cleanString[j]) {
            i++
            j--
        } else {
            return false
        }
    }

    return true
    // TC: O(n)
    // SC O(n)
};