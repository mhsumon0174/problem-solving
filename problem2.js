// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function countVowels(string) {
  const strArray = string.split("");
  let count = 0;

  for (let i = 0; i < strArray.length; i++) {
    if (
      strArray[i].toLowerCase() === "a" ||
      strArray[i].toLowerCase() === "e" ||
      strArray[i].toLowerCase() === "i" ||
      strArray[i].toLowerCase() === "o" ||
      strArray[i].toLowerCase() === "u"
    ) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("mosaddek"));
