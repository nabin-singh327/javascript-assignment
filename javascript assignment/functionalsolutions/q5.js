// 5. Write a function that uses a for loop to calculate and return the factorial of a given number n.

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log("Factorial of 5:", factorial(5));
console.log("Factorial of 6:", factorial(6));
