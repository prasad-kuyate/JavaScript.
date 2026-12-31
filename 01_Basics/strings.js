const name = "Prasad";
const repoCount = 5;

console.log(`Hello my name is ${name} and my repoCount is ${repoCount}.`);
// This is called as string Interpolation

const gameName = new String('Prasad');

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));

const newString = gameName.substring(0,4);  
console.log(newString);     // Pras

const anotherString = gameName.slice(-8, 4);
console.log(anotherString);   // ite  // it will start from last char because of negative starting point

const newStringOne = "    Prasad    ";
console.log(newStringOne.trim());   // it removes the leading and forward whiteSpaces

const url = "https://prasad.com/prasad%20kuyate";
console.log(url.replace('%20', '-'));   // it will replace it with given character

console.log(url.includes('prasad'));

const myName = new String("prasad-kuyate-is-genius");
// Now to put this in array seperated by the '-'
console.log(myName.split('-')); //.split(seperator,limit)  => ['prasad', 'kuyate', 'is', 'genius']


