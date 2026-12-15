/**
 * @param {number} n
 * @return {number}
 */
var removeZeros = function(n) {
    let result=String(n).split("0").join("")
    return Number(result)
};