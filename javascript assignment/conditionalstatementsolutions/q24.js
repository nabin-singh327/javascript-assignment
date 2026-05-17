// 24. Prime Check: Write an `if-else` statement to check if a number is greater than 1 and divisible only by 
// 1 and itself. Print "Prime" if true, otherwise "Not prime." 
let number4 = 1; // You can change this value to test with different numbers

if (number4 > 1) {
  let isPrime = true;
  for (let i = 2; i < number4; i++) {
    if (number4 % i === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime) {
    console.log("Prime");
  } else {
    console.log("Not prime");
  }
} else {
  console.log("Not prime");
}