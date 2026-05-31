"use strict";

// STEP 1
/*
const userName = prompt("Enter your name:");
alert(`Your name has ${userName.length} characters.`);
*/


// STEP 2
/*
const nameValue = prompt("Enter your name:");
const charPosition = parseInt(prompt("Enter a number to find the character position:"), 10);
alert(`The character at position ${charPosition} is "${nameValue.charAt(charPosition - 1)}".`);
*/


// STEP 3
/*
const firstName = prompt("Enter your first name:");
const lastName = prompt("Enter your last name:");
alert("Your name is: " + firstName.concat(" ", lastName));
*/


// STEP 4
/*
const sentenceOne = "The quick brown fox jumps over the lazy dog";
alert(sentenceOne.indexOf("fox"));
*/


// STEP 5
/*
const sentenceTwo = "The quick brown fox jumps over the lazy fox";
alert(sentenceTwo.lastIndexOf("fox"));
*/


// STEP 6
/*
const sentenceThree = "The quick brown fox jumped over the lazy dog";
const fullName = prompt("Enter your full name:");
alert(sentenceThree.replace("the lazy dog", fullName));
*/


// STEP 7
/*
const sentenceFour = "The quick brown fox jumps over the lazy dog";
const searchWord = prompt("Enter a word:");
alert(sentenceFour.search(searchWord));
*/


// STEP 8
/*
const old_string = "The quick brown fox jumps over the lazy dog";
const startIndex = old_string.indexOf("the lazy dog");
const new_string = old_string.slice(startIndex);
alert(new_string.toUpperCase());
*/


// STEP 9
/*
const spacedText = " THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG          ";
alert(spacedText.trim().toLowerCase());
*/


// STEP 10
/*
const lowerSentence = "the quick brown fox jumps over the lazy dog";
const correctedSentence = lowerSentence.charAt(0).toUpperCase() + lowerSentence.slice(1);
alert(correctedSentence);
*/