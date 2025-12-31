// 7Q) We are given multiple sentences. We must:
// Break them into words.
// Normalize → convert to lowercase and remove punctuation (.,!?).
// Count unique words across all sentences.
// Print total count and sorted list of unique words.




function getUniqueWords(sentences) {
  let set = new Set();

  for (let s of sentences) {
    let words = s.split(/\s+/);
    for (let w of words) {
      let clean = w.replace(/[.,!?]/g, "").toLowerCase();
      if (clean) set.add(clean);
    }
  }

  let unique = Array.from(set).sort();
  return unique.length + "\n" + unique.join("\n");
}



// function getUniqueWords(sentences) {
//   let uniqueSet = new Set();

//   for (let sentence of sentences) {
//     let tokens = sentence.split(" ");
//     for (let token of tokens) {
//       let clean = "";
//       for (let ch of token.toLowerCase()) {
//         if (ch >= "a" && ch <= "z") { 
//           clean += ch;
//         }
//       }
//       if (clean.length > 0) {
//         uniqueSet.add(clean);
//       }
//     }
//   }

//   return Array.from(uniqueSet).sort();
// }