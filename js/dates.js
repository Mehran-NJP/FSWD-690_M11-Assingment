"use strict";

// STEP 1
/*
const monthInput = parseInt(prompt("Enter a month number (1-12):"), 10);
const yearInput = parseInt(prompt("Enter a year:"), 10);
const daysInMonth = new Date(yearInput, monthInput, 0).getDate();
console.log(daysInMonth);
*/


// STEP 2
/*
const dateInput = prompt("Enter a date (example: 2026-05-30):");
const dateObject = new Date(dateInput);
const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
console.log(monthNames[dateObject.getMonth()]);
*/


// STEP 3
/*
const weekendInput = prompt("Enter a date (example: 2026-05-30):");
const weekendDate = new Date(weekendInput);
const dayNumber = weekendDate.getDay();
console.log(dayNumber === 0 || dayNumber === 6);
*/


// STEP 4
/*
const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);

const dayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

console.log(dayNames[yesterday.getDay()]);
*/


// STEP 5
/*
const currentDate = new Date();
const currentDayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

console.log(currentDayNames[currentDate.getDay()].charAt(0));
*/