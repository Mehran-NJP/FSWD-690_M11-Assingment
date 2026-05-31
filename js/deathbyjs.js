"use strict";

// STEP 1
function alphabetizeString(text) {
    return text.split("").sort().join("");
}
console.log(alphabetizeString("webmaster")); // abeemrstw


// STEP 2
function capitalizeWords(text) {
    return text
        .split(" ")
        .map(function (word) {
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join(" ");
}
console.log(capitalizeWords("the quick brown fox")); // The Quick Brown Fox


// STEP 3
function countVowels(text) {
    const matches = text.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
}
console.log(countVowels("The quick brown fox")); // 5


// STEP 4
function generateId(length) {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";

    for (let i = 0; i < length; i += 1) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
    }

    return result;
}
console.log(generateId(8));


// STEP 5
function longestCountryName(countries) {
    let longest = "";

    for (let i = 0; i < countries.length; i += 1) {
        if (countries[i].length > longest.length) {
            longest = countries[i];
        }
    }

    return longest;
}
console.log(longestCountryName(["Australia", "Germany", "United States of America"]));