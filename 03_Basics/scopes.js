// Why let, const, var are present

if(true){
    let a = 10;
    const b = 20;
    var c = 30;
}

// Now when we try to print these elements outside the if block,
// The let and const will eventually follow the scope boundary but var will get printed because it doesn't follow scope

console.log(c);     //30


// Different ways of writing function 

console.log(addOne(5)); // it prints the result even if it is written above the function i.e before the function initialization
function addOne(num){
    return num + 1;
}

// But if we try to do the same by storing the function into a variable it gives an error

console.log(addTwo(3));     // ReferenceError: Cannot access 'addTwo' before initialization
const addTwo = function(num){
    return num + 2;
}       // This is called hoisting