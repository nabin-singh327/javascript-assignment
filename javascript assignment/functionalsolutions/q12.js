// 12. Write a function that uses a for loop to print the first 10 numbers in the Fibonacci sequence.

function printFibonacci() {
  let a = 0, b = 1;
  console.log(a);
  console.log(b);
  
  for (let i = 2; i < 10; i++) {
    let c = a + b;
    console.log(c);
    a = b;
    b = c;
  }
}

printFibonacci();
