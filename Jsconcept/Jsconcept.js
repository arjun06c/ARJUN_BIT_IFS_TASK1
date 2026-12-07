
const college = "Bannari Amman Institute of Technology";

let students = [
    { name: "Arjun", age: 21, mark: 85, department: "CT" },
    { name: "Ravi", age: 22, mark: 72, department: "IT" },
    { name: "Priya", age: 20, mark: 92, department: "CSE" },
    { name: "Kumar", age: 21, mark: 30, department: "CT" }
];


// 1. Variables, Data Types and Operators

function showBasicConcepts() {

    let name = "Arjun";
    let age = 21;
    let passed = true;
    let marks;
    let address = null;

    let a = 20;
    let b = 10;

    document.getElementById("result").innerHTML =
        "College: " + college + "<br>" +
        "Name: " + name + "<br>" +
        "Age: " + age + "<br>" +
        "Passed: " + passed + "<br>" +
        "Marks: " + marks + "<br>" +
        "Address: " + address + "<br>" +
        "Name Type: " + typeof name + "<br>" +
        "Age Type: " + typeof age + "<br>" +
        "Addition: " + (a + b) + "<br>" +
        "Subtraction: " + (a - b) + "<br>" +
        "Multiplication: " + (a * b) + "<br>" +
        "Division: " + (a / b) + "<br>" +
        "Greater Than: " + (a > b) + "<br>" +
        "Logical AND: " + (a > 0 && b > 0);
}


// 2. Add Student Using Objects and Arrays

function addStudent() {

    let name = document.getElementById("name").value.trim();
    let ageValue = document.getElementById("age").value;
    let markValue = document.getElementById("mark").value;
    let department = document.getElementById("department").value;

    if (name === "" || ageValue === "" ||
        markValue === "" || department === "") {

        document.getElementById("result").textContent =
            "Please fill all details";

        return;
    }

    let age = Number(ageValue);
    let mark = Number(markValue);

    if (age <= 0 || mark < 0 || mark > 100) {

        document.getElementById("result").textContent =
            "Enter valid age and marks";

        return;
    }

    let student = {
        name: name,
        age: age,
        mark: mark,
        department: department
    };

    students.push(student);

    document.getElementById("result").textContent =
        "Student added successfully";
}


// 3. Conditional Statements (if/else)

function checkResult(mark) {

    if (mark >= 35) {
        return "PASS";
    } else {
        return "FAIL";
    }
}


// 4. Switch Statement

function getGrade(mark) {

    let grade;

    if (mark >= 90) {
        grade = "A+";
    } else if (mark >= 80) {
        grade = "A";
    } else if (mark >= 70) {
        grade = "B";
    } else if (mark >= 60) {
        grade = "C";
    } else if (mark >= 35) {
        grade = "D";
    } else {
        grade = "F";
    }

    switch (grade) {

        case "A+":
            return "Excellent (A+)";

        case "A":
            return "Very Good (A)";

        case "B":
            return "Good (B)";

        case "C":
            return "Average (C)";

        case "D":
            return "Pass (D)";

        default:
            return "Fail (F)";
    }
}


// 5. Loops and Functions

function showStudents() {

    let output = "<h3>All Students</h3>";

    for (let i = 0; i < students.length; i++) {

        let student = students[i];

        output +=
            "Name: " + student.name +
            ", Age: " + student.age +
            ", Mark: " + student.mark +
            ", Department: " + student.department +
            "<br>";
    }

    document.getElementById("result").innerHTML = output;
}


// 6. Filter Method

function showPassed() {

    let passedStudents = students.filter(function(student) {
        return student.mark >= 35;
    });

    let output = "<h3>Passed Students</h3>";

    passedStudents.forEach(function(student) {
        output += student.name + " - " + student.mark + "<br>";
    });

    document.getElementById("result").innerHTML = output;
}


function showFailed() {

    let failedStudents = students.filter(function(student) {
        return student.mark < 35;
    });

    let output = "<h3>Failed Students</h3>";

    failedStudents.forEach(function(student) {
        output += student.name + " - " + student.mark + "<br>";
    });

    document.getElementById("result").innerHTML = output;
}


// 7. Map Method

function showGrades() {

    let grades = students.map(function(student) {

        return {
            name: student.name,
            grade: getGrade(student.mark)
        };
    });

    let output = "<h3>Student Grades</h3>";

    grades.forEach(function(student) {
        output += student.name + " - " + student.grade + "<br>";
    });

    document.getElementById("result").innerHTML = output;
}


// 8. Reduce Method

function showTotal() {

    let total = students.reduce(function(sum, student) {
        return sum + student.mark;
    }, 0);

    document.getElementById("result").innerHTML =
        "Total Marks of All Students: " + total;
}


function showAverage() {

    let total = students.reduce(function(sum, student) {
        return sum + student.mark;
    }, 0);

    let average = total / students.length;

    document.getElementById("result").innerHTML =
        "Average Marks: " + average.toFixed(2);
}


// 9. For...of Loop and Array Methods

function showDepartment() {

    let departments = students.map(function(student) {
        return student.department;
    });

    let uniqueDepartments = [...new Set(departments)];

    let output = "<h3>Departments</h3>";

    for (let department of uniqueDepartments) {

        let count = students.filter(function(student) {
            return student.department === department;
        }).length;

        output += department + " - " + count + " Students<br>";
    }

    document.getElementById("result").innerHTML = output;
}


// 10. Basic ES6 Concepts

function showES6() {

    const student = {
        name: "Arjun",
        age: 21,
        department: "CT"
    };

    let { name, age, department } = student;

    const welcome = (name) => `Welcome ${name}`;

    let oldStudents = ["Ravi", "Priya"];

    let newStudents = [...oldStudents, "Kumar"];

    function displayName(name = "Student") {
        return `Hello ${name}`;
    }

    document.getElementById("result").innerHTML =
        welcome(name) + "<br>" +
        "Name: " + name + "<br>" +
        "Age: " + age + "<br>" +
        "Department: " + department + "<br>" +
        "Arrow Function: " + displayName(name) + "<br>" +
        "Spread Operator: " + newStudents.join(", ");
}
