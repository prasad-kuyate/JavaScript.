const today = Temporal.Now.plainDateISO();
console.log(today.toString());  // 2026-12-31   YYYY-MM-DD format

// javascript months start from 0

const today_ = new Date();
console.log(today_.getDate());  //31

const date = new Date();
console.log(date.toLocaleDateString('en-IN'));  // 31/12/2026

console.log(
    date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    })
);      // 31 December 2026
