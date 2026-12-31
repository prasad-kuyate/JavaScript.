const score = 400;
console.log(score);     // 400

const balance = new Number(100);
console.log(balance);   // [Number: 100]    // it explicitly specifies that it is a number

console.log(balance.toString().length);   // 3
console.log(balance.toFixed(2));    // 100.00   this gives us values upto fixed 2 decimal points 

const otherNum = 123.8977

console.log(otherNum.toPrecision(3));   // 124  it gives precise value upto 3 places counting from before decimal

const hundreds = 1000000
console.log(hundreds.toLocaleString('en-IN'));  // 10,00,000

// ****************** Maths *********************

console.log(Math.abs(-4));  //4
console.log(Math.round(4.6));   //5
console.log(Math.floor(4.9));   //4
console.log(Math.ceil(4.2));    //5

console.log(Math.random()); // gives value between 0 and 1
console.log((Math.random() * 10) + 1);    // value between 1 and 10

// For values between a range i.e min and max 

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) + min)  // +1 to avoid 0 case and min to get atleast minimum value and more than that

