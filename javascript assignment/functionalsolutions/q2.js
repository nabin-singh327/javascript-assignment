// 2. Write a function that uses a for loop to calculate and return the sum of the first n natural numbers.

function sumOfNNumbers(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

console.log("Sum of first 10 numbers:", sumOfNNumbers(10));
console.log("Sum of first 5 numbers:", sumOfNNumbers(5));
