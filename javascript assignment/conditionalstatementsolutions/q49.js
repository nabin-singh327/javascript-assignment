// 49. Check Square Number: Write an `if-else` statement to check if a number is a perfect square. Print 
// "Perfect square" if true, otherwise "Not a perfect square." 

let numberToCheck = 16; // You can change this value to test with different numbers

if (Math.sqrt(numberToCheck) === Math.floor(Math.sqrt(numberToCheck))) {
  console.log("Perfect square");
} else {
  console.log("Not a perfect square");
}
