export function meanAbsoluteError(yTrue: number[], yPred: number[]) {
    const n = yTrue.length
    if (n === 0) return NaN
    let s = 0
    for (let i = 0; i < n; i++) s += Math.abs(yTrue[i] - yPred[i])
    return s / n
}
export function rmse(yTrue: number[], yPred: number[]) {
    const n = yTrue.length
    if (n === 0) return NaN
    let s = 0
    for (let i = 0; i < n; i++) {
        const d = yTrue[i] - yPred[i]
        s += d * d
    }
    return Math.sqrt(s / n)
}