function maxArea(height: number[]): number {
    let output = -Infinity
    let i = 0
    let j = height.length - 1

    while (i<j) {
        output = Math.max(output, Math.min(height[i], height[j]) * (j-i))
        console.log(j-i + 1)
        if(height[i] < height[j]) {
            i++
        } else {
            j--
        }
    }

    return output
}
;