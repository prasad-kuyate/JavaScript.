const arr = [1, 2, 3, 4, 5];

// Array methods

arr.push(6);
arr.pop();


arr.unshift(9); // adds element at the start
arr.shift();    // removes the first element

console.log(arr.includes(9));

const newArr = arr.join();  // copies the array elements and converts it into string

console.log(arr);
console.log(newArr);
console.log(typeof newArr);  // => string


// slice, splice

console.log("A ", arr);     // A [1,2,3,4,5]

const myNewArr1 = arr.slice(1, 3);      // start from 1st index and doesn't include 3 

console.log(myNewArr1);     // [2,3]


console.log("B ", arr);     // B [1,2,3,4,5]

const myNewArr2 = arr.splice(1, 3);     // includes 3 as well but the main difference is, it removes the spliced elements from the original array as well

console.log("C ", arr);     // [1,5]
console.log(myNewArr2);     // [2,3,4]


// ************** More Concepts *******************

const marvel_heroes = ["thor", "iron", "spider"];

const dc_heroes = ["superman", "flash", "batman"];

marvel_heroes.push(dc_heroes);

console.log(marvel_heroes);     // outputs array within array : [ 'thor', 'iron', 'spider', [ 'superman', 'flash', 'batman' ] ]

const allHeroes = marvel_heroes.concat(dc_heroes);
console.log(allHeroes);     // gives merged array       [ 'thor', 'iron', 'spider', 'superman', 'flash', 'batman' ]\

// We can also merge the arrays using spread operator.  
const all_new_heroes = [...marvel_heroes, ...dc_heroes];    
// it gives the same output as concat. the spread operator ... separates each item of the array and merges them into single

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]   // nested array

const real_another_array = another_array.flat(Infinity);    // gives the nested array into one single array
console.log(real_another_array);


// Converting a string/number into array
console.log(Array.isArray("Prasad"));   // false
console.log(Array.from("Prasad"));      // [ 'P', 'r', 'a', 's', 'a', 'd' ]

console.log(Array.from({name: "Prasad"}));  // outputs an empty array

// creating an array from multiple of elements
let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));      // [100, 200, 300]



 


