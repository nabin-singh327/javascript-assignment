// 13. Write a function that uses a for loop to count and return the number of digits in a given positive integer.

function countDigits(num) {
  let count = 0;
  for (let i = Math.abs(num); i > 0; i = Math.floor(i / 10)) {
    count++;
  }
  return count;
}

console.log("Number of digits in 12345:", countDigits(12345));
console.log("Number of digits in 999:", countDigits(999));
