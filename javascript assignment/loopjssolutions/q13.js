// 13. Sum of First 5 Odd Numbers: Use a loop to calculate the sum of the first 5 odd numbers (1, 3, 5, 7, 9).

let sum1 = 0;
for (let i = 1; i <= 5; i++) {
  sum1 += (2 * i - 1);
}
console.log("Sum of first 5 odd numbers:", sum1);
