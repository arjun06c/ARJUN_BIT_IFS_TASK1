
class Student {

    constructor(name, tamil, english, maths, physics, chemistry) {
        this.name = name;
        this.tamil = tamil;
        this.english = english;
        this.maths = maths;
        this.physics = physics;
        this.chemistry = chemistry;
    }
}

class Result {

    constructor(student) {
        this.student = student;
    }

    getTotal() {
        return this.student.tamil + this.student.english +
               this.student.maths + this.student.physics +
               this.student.chemistry;
    }

    getPercentage() {
        return this.getTotal() / 5;
    }

    getStatus() {

        if (
            this.student.tamil >= 35 &&
            this.student.english >= 35 &&
            this.student.maths >= 35 &&
            this.student.physics >= 35 &&
            this.student.chemistry >= 35
        ) {
            return "PASS";
        }

        return "FAIL";
    }

    getGrade() {

        let percentage = this.getPercentage();

        if (this.getStatus() === "FAIL") {
            return "F";
        } else if (percentage >= 90) {
            return "A+";
        } else if (percentage >= 80) {
            return "A";
        } else if (percentage >= 70) {
            return "B";
        } else if (percentage >= 60) {
            return "C";
        } else if (percentage >= 50) {
            return "D";
        } else {
            return "E";
        }
    }

    display() {

        document.getElementById("result").innerHTML =
            "<h3>Student Name: " + this.student.name + "</h3>" +
            "<p>Total Marks: " + this.getTotal() + " / 500</p>" +
            "<p>Percentage: " + this.getPercentage().toFixed(2) + "%</p>" +
            "<p>Grade: " + this.getGrade() + "</p>" +
            "<p>Result: " + this.getStatus() + "</p>";
    }
}

function calculateResult(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let tamil = Number(document.getElementById("tamil").value);
    let english = Number(document.getElementById("english").value);
    let maths = Number(document.getElementById("maths").value);
    let physics = Number(document.getElementById("physics").value);
    let chemistry = Number(document.getElementById("chemistry").value);

    let student = new Student(name, tamil, english, maths, physics, chemistry);

    let result = new Result(student);

    result.display();
}

function resetResult() {
    document.getElementById("result").innerHTML = "";
}
