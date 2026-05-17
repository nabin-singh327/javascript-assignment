// 20. Leap Year Check: Write an `if-else` statement to check if a given year is a leap year. Print "Leap year" 
// if true, otherwise "Not a leap year." 
let year = 2025; // You can change this value to test with different years

  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Leap year");
  } else {
    console.log("Not a leap year");
  }