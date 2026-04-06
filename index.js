///A-1///
let str = "123";
let num = Number(str); 
let result = num + 7;  
console.log(result);
///A-2///
let input = 0;

if (Boolean(input) === false) {
  console.log("Invalid");
}
///A-3///
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; 
  }
  console.log(i);
}
///A-4///
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => {
  return num % 2 === 0; 
});
console.log(evenNumbers);
///A-5///
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const mergedArray = [...array1, ...array2];
console.log(mergedArray);
///A-6///
let dayNumber = 2;
let dayName;
switch (dayNumber) {
  case 1:
    dayName = "Sunday";
    break;
  case 2:
    dayName = "Monday";
    break;
  case 3:
    dayName = "Tuesday";
    break;
  case 4:
    dayName = "Wednesday";
    break;
  case 5:
    dayName = "Thursday";
    break;
  case 6:
    dayName = "Friday";
    break;
  case 7:
    dayName = "Saturday";
    break;
  default:
    dayName = "Invalid Day";
}
console.log(dayName);
///A-7///
const strings = ["a", "ab", "abc"];
const lengths = strings.map(str => {
  return str.length; 
});
console.log(lengths);
///A-8///
const checkDivisibility = (num) => 
  (num % 3 === 0 && num % 5 === 0) ? "Divisible by both" : "Not divisible by both";
///A-9///
const square = (num) => num * num;
console.log(square(5)); // Output: 25
///A-10///
const person1 = { name: 'John', age: 25 };
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
console.log(formatPerson(person));
///A-11///
function sumAll(...args) {
  return args.reduce((accumulator, current) => accumulator + current, 0);
}
console.log(sumAll(1, 2, 3, 4, 5)); 
console.log(sumAll(10, 20));       
///A-12///
async function runTask() {
  console.log("Starting...");
  const message = await delaySuccess();
  console.log(message); 
}
runTask();
///A-13///
function findLargest(arr) {
  let max = arr[0]; 
  
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i]; 
    }
  }
  return max;
}
///A-14///
const person2 = { name: "John", age: 30 };

function getKeys(obj) {
  return Object.keys(obj);
}

console.log(getKeys(person));
///A-15///
const sentence = "The quick brown fox";
function splitIntoWords(str) {
  return str.split(" ");
}
console.log(splitIntoWords(sentence));
///B-1///

//forEach() is a higher-order function that is built into the Array prototype. It takes a callback function and executes it for every element.
//for...of is a standard loop statement introduced in ES6. it works on any iterable object (Arrays, Strings, Maps, Sets).

///B-2///

//Hoisting is a behavior where the JavaScript engine moves declarations (variables and functions) to the top of their containing scope during the compile phase, before any code is actually executed.
//The Temporal Dead Zone is the specific period between the start of a block (or scope) and the moment a variable declared with let or const is initialized.

///B-3///

//The == operator performs type coercion.
//The === operator does not perform type coercion. For a comparison to return true, both the Value and the Data Type must be identical.
