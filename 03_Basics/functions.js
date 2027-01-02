function sayMyName(){
    console.log("Prasad");
}

sayMyName;  // This is reference to the function
sayMyName();    // This is function call or execution

function add(num1, num2){       // These are function Parameters
    console.log(num1 + num2);
}

add(3,4);   // These are arguments

function logInUser(username = "Sam"){       // if no value is passed sam will be considered as a default value
    if(!username){
        console.log("Please enter your username");
        return;
    }
    return `${username} just logged in` 
}

console.log(logInUser("Prasad"));   // This passed value will override the default value

// While we encounter a shopping cart application, we don't know how many arguments will be passed
// for this we use the rest operator i.e '...'
function calculatePrice(...num){
    return num;
}

console.log(calculatePrice(200, 300, 4000, 444));   // [ 200, 300, 4000, 444 ] we get an array as an output

// When we give 2 parameters and rest is for rest operator i.e ... then

function test(val1, val2, ...nums){
    return nums;
}

console.log(test(200, 300, 777, 888));      // [777, 888]   // the remaining values are passed to val1 and val2

// Passing objects to function

const user = {
    name: "Prasad",
    price: 299
}

function handleObject(anyobject){   // because we don't know which object will be passed
    console.log(`Username is ${anyobject.name} and price is ${anyobject.price}`);   // we've to specify parameterName.key
}

handleObject(user);     // Pass the object as argument while calling the function


// Passing array to the function

const myArray = [100, 200, 300, 400];

function returnSecondElement(getElement){
    return getElement[3];       // Parameter is important over here
}

console.log(returnSecondElement(myArray));      //Pass the array as an argument over here
