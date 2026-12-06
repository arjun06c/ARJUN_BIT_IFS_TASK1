
function calculateResult(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let tamil = Number(document.getElementById("subject1").value);
    let english = Number(document.getElementById("subject2").value);
    let maths = Number(document.getElementById("subject3").value);
    let physics = Number(document.getElementById("subject4").value);
    let chemistry = Number(document.getElementById("subject5").value);


    if (
        name === "" ||
        document.getElementById("subject1").value === "" ||
        document.getElementById("subject2").value === "" ||
        document.getElementById("subject3").value === "" ||
        document.getElementById("subject4").value === "" ||
        document.getElementById("subject5").value === ""
    ) {
        alert("Please fill all the fields");
        return;
    }


    if (
        tamil < 0 || tamil > 100 ||
        english < 0 || english > 100 ||
        maths < 0 || maths > 100 ||
        physics < 0 || physics > 100 ||
        chemistry < 0 || chemistry > 100
    ) {
        alert("Please enter marks between 0 and 100");
        return;
    }


    let total = tamil + english + maths + physics + chemistry;


    let percentage = total / 5;


    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else if (percentage >= 35) {
        grade = "E";
    }
    else {
        grade = "F";
    }


    let result;

    if (
        tamil >= 35 &&
        english >= 35 &&
        maths >= 35 &&
        physics >= 35 &&
        chemistry >= 35
    ) {
        result = "PASS";
    }
    else {
        result = "FAIL";
        grade = "F";
    }


    document.getElementById("result-content").innerHTML =

        "<h3 class='student-name'>Student: " + name + "</h3>" +

        "<div class='stats'>" +

            "<div class='stat-box'>" +
                "<p>Total Marks</p>" +
                "<h3>" + total + "/500</h3>" +
            "</div>" +

            "<div class='stat-box'>" +
                "<p>Percentage</p>" +
                "<h3>" + percentage.toFixed(2) + "%</h3>" +
            "</div>" +

            "<div class='stat-box'>" +
                "<p>Grade</p>" +
                "<h3>" + grade + "</h3>" +
            "</div>" +

            "<div class='stat-box'>" +
                "<p>Subjects</p>" +
                "<h3>5/5</h3>" +
            "</div>" +

        "</div>" +

        `<div class="status ${result === "PASS" ? "pass" : "fail"}">
           <h2>${result}</h2>
         <p>Student academic result</p>
        </div>`+

        "<div class='subject-details'>" +

            "<h3>Subject-wise Marks</h3>" +

            "<div class='subject-row'><span>Tamil</span><span>" + tamil + "/100</span></div>" +

            "<div class='subject-row'><span>English</span><span>" + english + "/100</span></div>" +

            "<div class='subject-row'><span>Maths</span><span>" + maths + "/100</span></div>" +

            "<div class='subject-row'><span>Physics</span><span>" + physics + "/100</span></div>" +

            "<div class='subject-row'><span>Chemistry</span><span>" + chemistry + "/100</span></div>" +

        "</div>";

}


function resetResult() {

    document.getElementById("result-content").innerHTML =

        "<div class='empty-state'>" +

            "<div class='empty-icon'>📝</div>" +

            "<h3>No Result Yet</h3>" +

            "<p>Enter student details to view the result.</p>" +

        "</div>";

}
