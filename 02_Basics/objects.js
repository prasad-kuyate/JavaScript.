// when we create objects using constructors it creates singleton. eg : Object.create
// when we create objects using literals it creates singleton (we are creating this)

// Object Literals

const mySym = Symbol("key1");

const JsUser = {
    name: "Prasad",
    "full name" : "Prasad Kiran Kuyate",    // cannot be accesed using JsUser.fullname
    age: 22,
    location: "Nashik",
    isLoggedIn: false,
    lastLoggedInDays: ["Monday", "Tuesday"],
    [mySym]: "mykey1"
}

console.log(JsUser.name);

console.log(JsUser["full name"]);

console.log(JsUser[mySym]);

// To change values
JsUser.location = "Mumbai";

// To lock the object so that no values can be changed
// Object.freeze(JsUser);

// Function in objects
JsUser.greeting = function(){
    console.log("Hello JS user");
}

JsUser.greetingTwo = function(){
    console.log(`Hello JS User, this is ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

// Singleton object
const tinderUsers = new Object()

// non Singleton object
const tinderUser = {};

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        firstName: "Prasad",
        lastName: "Kuyate"
    }
}

console.log(regularUser.fullname.firstName);

// Combining objects

const obj1 = {
    1: "a",
    2: "b"
}

const obj2 = {
    3: "a",
    4: "b"
}

const oobj3 = Object.assign({}, obj1, obj2); // {} is target and obj1,obj2 are source
console.log(oobj3);

// We can use the spread operator as well
const obj3 = {...obj1, ...obj2};
console.log(obj3);

// To get all the keys of the object
console.log(Object.keys(regularUser));      // returns the output in array format so that we can access the values using array operations
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));    // every key value pair is converted in array for output

// To check whether the following property exists in the object
console.log(tinderUser.hasOwnProperty('isLoggedIn'));

// Destructuring objects
const course = {
    courseName: "JS",
    courseInstructor: "Hitesh",
    fees: 100
}

// regular method
console.log(course.courseInstructor);

// Destructuring
const {courseInstructor} = course;      // {which property} = which object

console.log(courseInstructor);

// Now to destructure
const {courseInstructor: instructor} = course;
console.log(instructor);



