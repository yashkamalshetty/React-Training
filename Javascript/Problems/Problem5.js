// 5Q) Alex is building a Smart Fitness Assistant that suggests a workout type based on the current time (in 12-hour format with AM/PM).
// Workout rules:
// 05:00 AM – 09:00 AM → "cardio session"
// 09:00 AM – 12:00 PM → "strength training"
// 12:00 PM – 05:00 PM → "yoga and flexibility"
// 05:00 PM – 08:00 PM → "high-intensity interval training"
// After 08:00 PM → "light stretching and cool down" 


function workoutReminderBrute(timeStr) {

  const [time, meridian] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (meridian === "PM" && hours !== 12) hours += 12;
  if (meridian === "AM" && hours === 12) hours = 0;

  const totalMinutes = hours * 60 + minutes;

  if (totalMinutes >= 5*60 && totalMinutes < 9*60) {
    return "cardio session";
  } else if (totalMinutes >= 9*60 && totalMinutes < 12*60) {
    return "strength training";
  } else if (totalMinutes >= 12*60 && totalMinutes < 17*60) {
    return "yoga and flexibility";
  } else if (totalMinutes >= 17*60 && totalMinutes < 20*60) {
    return "high-intensity interval training";
  } else {
    return "light stretching and cool down";
  }
}

// Tests
console.log(workoutReminderBrute("06:30 AM")); // cardio session
console.log(workoutReminderBrute("10:15 AM")); // strength training
console.log(workoutReminderBrute("03:00 PM")); // yoga and flexibility
console.log(workoutReminderBrute("05:45 PM")); // high-intensity interval training
console.log(workoutReminderBrute("09:10 PM")); // light stretching and cool down






// function workoutReminderOptimal(timeStr) {
//   const [time, meridian] = timeStr.split(" ");
//   let [hours, minutes] = time.split(":").map(Number);

//   if (meridian === "PM" && hours !== 12) hours += 12;
//   if (meridian === "AM" && hours === 12) hours = 0;

//   const totalMinutes = hours * 60 + minutes;

//   const rules = [
//     { start: 5*60, end: 9*60, msg: "cardio session" },
//     { start: 9*60, end: 12*60, msg: "strength training" },
//     { start: 12*60, end: 17*60, msg: "yoga and flexibility" },
//     { start: 17*60, end: 20*60, msg: "high-intensity interval training" },
//     { start: 20*60, end: 24*60 + 60, msg: "light stretching and cool down" } 
//   ];

//   for (let rule of rules) {
//     if (totalMinutes >= rule.start && totalMinutes < rule.end) {
//       return rule.msg;
//     }
//   }
//   return "light stretching and cool down";
// }

// // Tests
// console.log(workoutReminderOptimal("06:30 AM")); // cardio session
// console.log(workoutReminderOptimal("10:15 AM")); // strength training
// console.log(workoutReminderOptimal("03:00 PM")); // yoga and flexibility
// console.log(workoutReminderOptimal("05:45 PM")); // high-intensity interval training
// console.log(workoutReminderOptimal("09:10 PM")); // light stretching and cool down

