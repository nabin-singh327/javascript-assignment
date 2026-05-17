// 15. Write a function that uses a for loop to calculate and return the sum of the squares of the first n natural numbers.

function sumOfSquares(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i * i;
  }
  return sum;
}

console.log("Sum of squares of first 5 numbers:", sumOfSquares(5));
console.log("Sum of squares of first 10 numbers:", sumOfSquares(10));
