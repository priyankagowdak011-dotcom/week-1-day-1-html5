// ==========================================
// WEEK 1 DAY 3 - JAVASCRIPT ES6+ BASICS
// ==========================================

// 1. Arrow function

const internName = "Priyanka";

const greet = (name) => {
    return `Hello, ${name}! Welcome to JavaScript ES6+.`;
};

// 2. ES6+ function refactoring

const add = (firstNumber, secondNumber) => firstNumber + secondNumber;

// 3. Student dataset

const students = [
    { name: "Priya", marks: 85 },
    { name: "Rahul", marks: 72 },
    { name: "Anu", marks: 45 },
    { name: "Kiran", marks: 92 }
];

// 4. filter() - find students who passed

const passedStudents = students.filter(
    (student) => student.marks >= 40
);

// 5. map() - get student names

const studentNames = students.map(
    (student) => student.name
);

// 6. reduce() - calculate total marks

const totalMarks = students.reduce(
    (total, student) => total + student.marks,
    0
);

// 7. Object destructuring

const student = {
    name: "Priyanka",
    course: "BCA",
    college: "NMKRV"
};

const { name, course, college } = student;

// 8. Array destructuring

const colors = ["Red", "Blue", "Green"];

const [firstColor, secondColor, thirdColor] = colors;

// 9. Interactive component using event listener

const button = document.getElementById("greetButton");
const message = document.getElementById("message");

button.addEventListener("click", () => {
    message.textContent = greet(internName);
});