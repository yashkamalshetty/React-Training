// //1Q)
// function shortestPalindrome(s){
//     for (let i = s.length; i >= 0; i--) {
//     let prefix = s.substring(0, i);
//     console.log("Prefix",prefix);
//     let reversed = prefix.split('').reverse().join('');
//     if (prefix === reversed) {
//       let suffix = s.substring(i);
//       console.log("Suffix",suffix,i);
//       let toAdd = suffix.split('').reverse().join('');
//       return toAdd + s;
//     }
//   }
// }

// console.log(shortestPalindrome('aacecaaa')); 
// console.log(shortestPalindrome('abcd')); 
// console.log(shortestPalindrome("aba"));




// //2Q)
// function getGreeting(timeStr) {
//     timeStr = timeStr.trim().toUpperCase();
//     const [hourStr, period] = timeStr.split(' ');
//     let hour = parseInt(hourStr, 10);
//     if (period === 'PM' && hour !== 12) {
//         hour += 12;
//     } else if (period === 'AM' && hour === 12) {
//         hour = 0;
//     }

//     if (hour >= 5 && hour < 12) {
//         return 'Good morning';
//     } else if (hour >= 12 && hour < 17) {
//         return 'Good afternoon';
//     } else if (hour >= 17 && hour < 21) {
//         return 'Good evening';
//     } else {
//         return 'Good night';
//     }
// }


// console.log(getGreeting("7 A.M")); 
// console.log(getGreeting("1 P.M"));  
// console.log(getGreeting("6 P.M"));  
// console.log(getGreeting("10 P.M")); 

// //3Q)

// function lengthOfLongestSubstring(s) {
//     let left = 0;
//     let right = 0;
//     let maxi = 0;
//     const charSet = new Set();

//     while (right < s.length) {
//         const currentChar = s[right];
//         while (charSet.has(currentChar)) {
//             charSet.delete(s[left]);
//             left++;
//         }
//         charSet.add(currentChar);
//         maxi = Math.max(maxi, right - left + 1);
//         right++;
//     }
//     return maxi;
// }

// console.log(lengthOfLongestSubstring("abcabcbb")); // 3
// console.log(lengthOfLongestSubstring("bbbbb"));    // 1
// console.log(lengthOfLongestSubstring("pwwkew"));   // 3
// console.log(lengthOfLongestSubstring(""));         // 0


//4Q) Min Coins to Make Amount

// function minCoinsToMakeAmount(coins, amount) {
//     function helper(remaining) {
//         if (remaining === 0) return 0;
//         if (remaining < 0) return Infinity;

//         let minCoins = Infinity;
//         for (let coin of coins) {
//             minCoins = Math.min(minCoins, 1 + helper(remaining - coin));
//         }
//         return minCoins;
//     }

//     const result = helper(amount);
//     return result === Infinity ? -1 : result;
// }

// console.log(minCoinsToMakeAmount([1,2,5], 22));


//5Q) Word Search

function exist(board, word) {
    const rows = board.length;
    const cols = board[0].length;

    function backtrack(r, c, fix) {
        if  (fix === word.length) return true;
        if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word [fix]) {
            return false;
        }

        const temp = board[r][c];
        board[r][c] = '#';

        const found = backtrack(r + 1, c, fix + 1) ||
                      backtrack(r - 1, c, fix + 1) ||
                      backtrack(r, c + 1, fix + 1) ||
                      backtrack(r, c - 1, fix + 1);

        board[r][c] = temp; 

        return found;
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (backtrack(i, j, 0)) {
                return true;
            }
        }
    }

    return false;
}


console.log(exist([['a','b','c','e'],
    ['s','f','c','s'],
    ['a','d','e','e']],'abcced'
))

console.log(exist([
  ['A','B','C','E'],
  ['S','F','C','S'],
  ['A','D','E','E']
], "ABCB"));


function workout(time){
    let [hour, period] = time.trim().split(' ');
    let hr = parseInt(hour, 10);
    if (period === 'PM' && hr !== 12) {
        hr += 12;
    } else if (period === 'AM' && hr === 12) {
        hr += 0;
    }
    if(hr >= 5 && hr < 9)
        return 'cardio session';
    else if(hr >=9 && hr < 12)
        return "strength training";
    else if(hr >= 12 && hr < 17)
        return "yoga and flexibility";
    else if(hr >= 17 && hr < 20)
        return "high intensity interval training";
    else
        return "light stretching and cool down";
}

console.log(workout("06:30 A.M"));
console.log(workout("10:15 AM"));
console.log(workout("03:00 PM"));
console.log(workout("05:45 PM"));
console.log(workout("09:10 PM"));