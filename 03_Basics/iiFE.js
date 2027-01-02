// Immediately Invoked Function Expression (IIFE)

// iiFE are the functions which execute immediately.
// There's pollution of global scope and to avoid that we use iiFE.

( function chai() {     // this is named iiFE because the function has a name
    console.log('DB Connected');

})();

// unnamed iiFE with parameter passed
( (name) => {
    console.log(`DB connected to ${name}`);
}) ("MYSQL");
