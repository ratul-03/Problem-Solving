/*
* Print all the numbers randomly that we see in ludo game
* 1,2,3,4,5,6
*/
function getRandomNumber(min, max) {
   let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
   console.log(`The number will be ${randomNumber}`);
}
getRandomNumber(1, 6);

/*
* Sorting all the names by the first letters
*/
function sortingNamesAlphbetically() {
   const namesOfAClassroom = [
     'Abdullah',
     'Rahim',
     'Karim',
     'Hasan',
     'Farhana',
     'Sumaiya',
     'Nafis',
     'Tanjim',
     'Mizanur',
     'Shamima',
   ];
   let sorting_names_alphabetically = namesOfAClassroom.sort();
   console.log(sorting_names_alphabetically);
}
sortingNamesAlphbetically();

/*
* Sorting their roll numbers in a order
*/
function sortingRollNumbers() {
   const rolls = [1, 4, 5, 3, 2, 6, 7, 9, 8, 10];
   let sorting_rolls = rolls.sort(function (a, b) {
      return a - b;
   });
   console.log(sorting_rolls);
}
sortingRollNumbers();

/*
* Checking the years if it is leap year or not
*/
function leapYear(year) {
   if (year % 100 === 0 || year % 4 === 0 && year % 100 != 0) {
      console.log(`${year} is leap year`);
   }
   else {
      console.log(`${year} is not leap year`);
   }
}
leapYear(2025);

/*
* Counting the vowel in a sentence
*/

function countingVowel(sentence) {
   const vowel = ['a', 'e', 'i', 'o', 'u'];
   // Making the sentence to lower case
   const makingTheSentenceLowerCase = sentence.toLowerCase();
   let count = 0; 
   // Converting the sentence to an array
   const letters = Array.from(sentence);
   // Looping the array and finding the vowel
   letters.forEach(function (value) {
      if (vowel.includes(value)) {
         count++;
      }
   });
   return count;
}
console.log(countingVowel("I love you"));

/*
* Finding the duplicate numbers in an array
*/

function findDuplicateNumber() {
   const array = [1, 2, 3, 4, 5, 2, 6, 3, 7, 8, 4, 9, 10];
   const duplicates = duplicate.filter(function (value, index, array) {
      return array.indexOf(value) !== index;
   });
   console.log(duplicate);
}
