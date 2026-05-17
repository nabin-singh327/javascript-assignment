// 43. Work Hours Check: Write an `if-else` statement to check if the current time is during work hours (9 
// AM to 5 PM). Print "Working hours" if true, otherwise "Off hours." 

let currentTime = 14; // You can change this value to test with different times (0-23 format)

if (currentTime >= 9 && currentTime < 17) {
  console.log("Working hours");
} else {
  console.log("Off hours");
}
