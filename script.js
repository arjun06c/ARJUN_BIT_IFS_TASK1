
function calculateResult(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let tamil = Number(document.getElementById("tamil").value);
    let english = Number(document.getElementById("english").value);
    let maths = Number(document.getElementById("maths").value);
    let physics = Number(document.getElementById("physics").value);
    let chemistry = Number(document.getElementById("chemistry").value);

    let total = tamil + english + maths + physics + chemistry;

    let percentage = total / 5;

    let result;

    if (
        tamil >= 35 &&
        english >= 35 &&
        maths >= 35 &&
        physics >= 35 &&
        chemistry >= 35
    ) {
        result = "PASS";
    } else {
        result = "FAIL";
    }

    let grade;

    if (result === "FAIL") {
        grade = "F";
    } else if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "E";
    }

    document.getElementById("result").innerHTML =
        "<h3>Student Name: " + name + "</h3>" +
        "<p>Total Marks: " + total + " / 500</p>" +
        "<p>Percentage: " + percentage.toFixed(2) + "%</p>" +
        "<p>Grade: " + grade + "</p>" +
        "<p>Result: " + result + "</p>";
}

function resetResult() {
    document.getElementById("result").innerHTML = "";
}
