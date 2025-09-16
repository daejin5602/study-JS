let x = true;
let y = false;

// AND Operation 
console.log(x && y);

// OR Operation
console.log(x || y);

// Not Operation
console.log(!x);

let age = 25;
let isStudent = false;

let isYoungStudent1 = age < 30 && isStudent;
let isYoungStudent2 = age < 30 || isStudent;
let isYoungStudent3 = age < 30 && !isStudent;

console.log("Is the person a young student?", isYoungStudent1);
console.log("Is the person a young student?", isYoungStudent2);
console.log("Is the person a young student?", isYoungStudent3);

