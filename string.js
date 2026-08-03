const str = "javascript";

function charecterCount(str) {
  const count = {};

  for (const char of str) {
    if (count[char]) {
      count[char]++;
    } else {
      count[char] = 1;
    }
  }

  return count;
}

console.log(charecterCount(str));
