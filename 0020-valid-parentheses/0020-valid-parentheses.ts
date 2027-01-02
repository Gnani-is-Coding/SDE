function isValid(s: string): boolean {
    const dict = new Map([
        ['(',')'],
        ['{','}'],
        ['[',']'],
        [')','('],
        ['}','{'],
        [']','['],
    ])
    const stack =[]
    for(let i of s){
        // console.log(stack[stack.length - 1], dict.get(i))
        const stackLastEl = stack[stack.length - 1]
        const isOpen = ['(', '{', '[']?.includes(stackLastEl)
        if( isOpen && stackLastEl === dict.get(i)) {
            stack.pop()
        }
        else {
            stack.push(i) 
        }
    }

    // console.log(stack)
    return !Boolean(stack.length)
};