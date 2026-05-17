// 18. Write a function that uses a for loop to print the first 10 even numbers.

function printFirstTenEvenNumbers() {
  let count = 0;
  for (let i = 1; count < 10; i++) {
    if (i % 2 === 0) {
      console.log(i);
      count++;
    }
  }
}

printFirstTenEvenNumbers();
