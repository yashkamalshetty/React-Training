// 2Q)Given a string s, find the length of the longest substring without repeating characters.

function lengthOfLongestSubstring(s) {
    const stringLength = s.length;
    if (stringLength <= 1) return stringLength;

    let l = 0;
    let set = new Set();
    let max = 0;

    for (let r = 0; r < stringLength; r++) {
        while (set.has(s[r])) {
            set.delete(s[l]);
            l++;
        }
        set.add(s[r]);
        max = Math.max(max, r - l + 1);
    }
    return max;
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(lengthOfLongestSubstring("bbbbb"));    // 1
console.log(lengthOfLongestSubstring("pwwkew"));   // 3
console.log(lengthOfLongestSubstring(""));         // 0