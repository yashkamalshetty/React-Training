// 4Q)Given a board (2D grid of characters) and a string word, check if the word exists in the grid.

function existBrute(board, word) {
  const rows = board.length, cols = board[0].length;

  function dfs(r, c, idx) {
    if (idx === word.length) return true; 
    if (r < 0 || c < 0 || r >= rows || c >= cols) return false;
    if (board[r][c] !== word[idx]) return false;

    const temp = board[r][c];
    board[r][c] = '#'; 

    const found = dfs(r+1, c, idx+1) || 
                  dfs(r-1, c, idx+1) || 
                  dfs(r, c+1, idx+1) || 
                  dfs(r, c-1, idx+1);

    board[r][c] = temp; 
    return found;
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (dfs(i, j, 0)) return true;
    }
  }
  return false;
}

// Test cases
console.log(existBrute([
  ['A','B','C','E'],
  ['S','F','C','S'],
  ['A','D','E','E']
], "ABCCED")); // true

console.log(existBrute([
  ['A','B','C','E'],
  ['S','F','C','S'],
  ['A','D','E','E']
], "ABCB")); // false







// function existOptimal(board, word) {
//   const rows = board.length, cols = board[0].length;

//   const freqBoard = {};
//   for (let r = 0; r < rows; r++) {
//     for (let c = 0; c < cols; c++) {
//       freqBoard[board[r][c]] = (freqBoard[board[r][c]] || 0) + 1;
//     }
//   }
//   for (let ch of word) {
//     if (!freqBoard[ch]) return false;
//     freqBoard[ch]--;
//   }

//   function dfs(r, c, idx) {
//     if (idx === word.length) return true;
//     if (r < 0 || c < 0 || r >= rows || c >= cols) return false;
//     if (board[r][c] !== word[idx]) return false;

//     const temp = board[r][c];
//     board[r][c] = '#'; 

//     const found = dfs(r+1, c, idx+1) ||
//                   dfs(r-1, c, idx+1) ||
//                   dfs(r, c+1, idx+1) ||
//                   dfs(r, c-1, idx+1);

//     board[r][c] = temp; // backtrack
//     return found;
//   }

//   for (let i = 0; i < rows; i++) {
//     for (let j = 0; j < cols; j++) {
//       if (dfs(i, j, 0)) return true;
//     }
//   }
//   return false;
// }

// // Test cases
// console.log(existOptimal([
//   ['A','B','C','E'],
//   ['S','F','C','S'],
//   ['A','D','E','E']
// ], "ABCCED")); // true

// console.log(existOptimal([
//   ['A','B','C','E'],
//   ['S','F','C','S'],
//   ['A','D','E','E']
// ], "ABCB")); // false


