function maxProfit(prices: number[]): number {
    let minPrefix = Infinity
    let profit = 0

    for( let i=0; i<prices.length; i++) {
        minPrefix = Math.min(prices[i], minPrefix)
        profit = Math.max(profit, prices[i] - minPrefix)
    }
    // console.log(minPrefix)
    return profit
    //T.C: O(n)
    // S.C: O(1)
};