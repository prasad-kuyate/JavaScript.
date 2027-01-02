const user = {
    username: "Prasad",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username}, Welcome to the website`);
        // 'this' refers to current context i.e we are inside the current object right now, therefore 'this' refers to the current object
    }
}

user.welcomeMessage();  // Prasad, Welcome to the website

// Now suppose we change the username over here therefore the context will also be changed
user.username = "Sam";
user.welcomeMessage();  // Sam welcome to the website

// We know 'this' refers to the current context
// So if we do console.log(this) inside the object, it will give us the whole object 
// WHEREas, If we do console.log(this) outside the object and in the global enviornment then it prints '{}' .
// This is only in the 'Node' enviornment whereas in the browser console if we do the same then
// We get the 'Window' object as an output.
// THis is because : Earlier what used to happen, The engine required to execute JavaScript was only found inside the Browser,
// But now, in ES6 (2015) we have different execution engines like Node, Dino. These engines gives us empty object as an output but browsers still give Window object for 'this' which is helpful in DOM.


// We cannot access 'this' in functions like we do in objects
function hello(){
    let username = "Prasad";
    console.log(this);     // Undefined
}
hello();

// 2nd method of declaring a function
const name = function (){
    let username = "Prasad";
    console.log(this);     // Undefined
}
name();

// Arrow function
const brother = () => {
     let username = "Prasad";
    console.log(this);     // Undefined
}

brother();

const add = (num1, num2) => {
    return num1 + num2;     // This is explicit return i.e we've to explicitly use return
}

console.log(add(3, 4));

// Other methods for using Arrow function

// 1. Implicit return
const subtract = (num1, num2) => num1 - num2; 
console.log(subtract(5, 3));

// 2. Use paranthesis instead of curly braces to avoid return keyword
const multiply = (num1, num2) => (num1 * num2);
console.log(multiply(5, 5));

// These parenthesis are used when we have to access the objects
const obj = () => ({name: "Prasad"});
console.log(obj());     // { name: 'Prasad' }
