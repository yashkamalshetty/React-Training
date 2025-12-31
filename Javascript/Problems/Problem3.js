// 3Q) You are given n coin denominations and a target amount. You can use an infinite number of coins from each denomination.
// Find the minimum number of coins required to make the target amount. If it’s not possible, return -1.

// Space Optimized DP: O(Amount)
function minCoinsOptimal(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let coin of coins) {
    for (let t = coin; t <= amount; t++) {
      dp[t] = Math.min(dp[t], 1 + dp[t - coin]);
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(minCoinsOptimal([1, 2, 5], 6));  // 2
console.log(minCoinsOptimal([5, 10], 34));   // -1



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
