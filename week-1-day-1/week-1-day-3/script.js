
// ==========================================
// WEEK 1 DAY 3 - JAVASCRIPT ES6+ BASICS
// ==========================================

// 1. var, let and const

var internAge = 21;
const internName = "Priyanka";
let marks = 85;

console.log("Age:", internAge);
console.log("Name:", internName);
console.log("Marks:", marks);

// 2. Arrow function

const greet = (name) => {
    return `Hello, ${name}! Welcome to JavaScript ES6+.`;
};

console.log(greet(internName));

// 3. ES5 to ES6+ refactoring

// ES5
// var add = function(a, b) {
//     return a + b;
// };

// ES6+
const add = (a, b) => a + b;

console.log("Addition:", add(10, 20));

// 4. Dataset

const students = [
    { name: "Priya", marks: 85 },
    { name: "Rahul", marks: 72 },
    { name: "Anu", marks: 45 },
    { name: "Kiran", marks: 92 }
];

// 5. filter() - find students who passed

const passedStudents = students.filter(
    (student) => student.marks >= 40
);

console.log("Passed Students:", passedStudents);

// 6. map() - get student names

const studentNames = students.map(
    (student) => student.name
);

console.log("Student Names:", studentNames);

// 7. reduce() - calculate total marks

const totalMarks = students.reduce(
    (total, student) => total + student.marks,
    0
);

console.log("Total Marks:", totalMarks);

// 8. Object destructuring

const student = {
    name: "Priyanka",
    course: "BCA",
    college: "NMKRV"
};

const { name, course, college } = student;

console.log(`Name: ${name}`);
console.log(`Course: ${course}`);
console.log(`College: ${college}`);

// 9. Array destructuring

const colors = ["Red", "Blue", "Green"];

const [firstColor, secondColor, thirdColor] = colors;

console.log(firstColor, secondColor, thirdColor);

// 10. Interactive component using event listener

const button = document.getElementById("greetButton");
const message = document.getElementById("message");

button.addEventListener("click", () => {
    message.textContent = `Hello ${internName}! You clicked the button.`;
});
