// 1Q) You are given a string s. You need to form the shortest palindrome by adding characters only in front of the string. 
// Return the shortest palindrome string.

function shortestPalindrome(s){
    for (let i = s.length; i >= 0; i--) {
        let prefix = s.substring(0, i);
        let reversed = prefix.split('').reverse().join('');
        if (prefix === reversed) {
            let suffix = s.substring(i);
            let toAdd = suffix.split('').reverse().join('');
            return toAdd + s;
        }
    }
    return s;
}

console.log(shortestPalindrome('aacecaaa')); 
console.log(shortestPalindrome('abcd')); 
console.log(shortestPalindrome("aba"));



// // Optimal: O(N) time using KMP
// function shortestPalindromeOptimal(s) {
//   const rev = s.split('').reverse().join('');
//   const combined = s + "#" + rev;

//   // Build LPS (Longest Prefix Suffix) array
//   const lps = new Array(combined.length).fill(0);
//   for (let i = 1; i < combined.length; i++) {
//     let len = lps[i - 1];
//     while (len > 0 && combined[i] !== combined[len]) {
//       len = lps[len - 1];
//     }
//     if (combined[i] === combined[len]) len++;
//     lps[i] = len;
//   }

//   // Longest palindromic prefix length
//   const longestPalPrefix = lps[combined.length - 1];
//   const suffix = s.substring(longestPalPrefix);
//   const toAdd = suffix.split('').reverse().join('');
//   return toAdd + s;
// }

// // Test cases
// console.log(shortestPalindromeOptimal("aacecaaa")); // "aaacecaaa"
// console.log(shortestPalindromeOptimal("abcd"));     // "dcbabcd"
// console.log(shortestPalindromeOptimal("aba"));      // "aba"





// var shortestPalindrome = function(s) {
//     let n = s.length;
//     let i = 0, j = n - 1;

//     while (j >= 0) {
//         if (s[i] === s[j]) {
//             i++;
//         }
//         j--;
//     }

//     if (i === n) return s;
//     let suffix = s.substring(i);
//     let reversed = suffix.split('').reverse().join('');
//     return reversed + shortestPalindrome(s.substring(0, i)) + suffix;
// };
