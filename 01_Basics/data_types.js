// There are 2 types of Datatypes
// 1.Primitive  2.Reference (Non Primitive)

// Primitive : String, Number, Boolean, Symbol, bigInt

// Reference : Array, Objects, Functions

// JavaScript is a dynamically typed language i.e the type of variable is decided at runtime
// e.g : const name = "Prasad" or const number = 2020. We can do it anyways

// Typeof null is object

// Primitive datatypes use Stack Memory
// Non Primitive datatypes use Heap Memory

// in stack we get the copy of the original varible, changes will be done to the copy
// in heap we get reference to the variable, changes will be done to the original value

// When we do changes in stack memory,
// e.g : 
let name = "Prasad";
let name2 = name;

console.log(name);
console.log(name2);

// now change the value of 2nd variable
name2 = "Hitesh";

console.log(name2);
console.log(name);

// The first variable's value remains as it is, because it is stored in stack
// therefore changes are made into the copy of the variable not the original variable.

// In heap memory, the changes are made into original variable

let userOne = {
    name: "Prasad",
    email: "user@gmail.com"
}

console.log(userOne.email);

// Now let's create another variable and give it the values of userOne
let userTwo = userOne;

// Now if we make changes in the userTwo, it will change the value of userOne as well because the changes are made into the original variable
userTwo.email = "prasad@gmail.com";

console.log(userOne.email);     // prasad@gmail.com
console.log(userTwo.email);    // prasad@gmail.com
