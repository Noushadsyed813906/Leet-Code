/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function(haystack, needle) {
    let result = haystack.indexOf(needle);
    return result;
};

console.log(strStr("sadbutsad", "sad"));
console.log(strStr("leetcode", "leeto"));