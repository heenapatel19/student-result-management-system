function calculateResult() {

    let name = document.getElementById("name").value;
    let s1 = document.getElementById("sub1").value;
    let s2 = document.getElementById("sub2").value;
    let s3 = document.getElementById("sub3").value;
    let s4 = document.getElementById("sub4").value;
    let s5 = document.getElementById("sub5").value;

    // Check if fields are empty
    if(name === "" || s1 === "" || s2 === "" || s3 === "" || s4 === "" || s5 === "") {
        alert("Please fill all fields!");
        return;
    }

    s1 = parseInt(s1);
    s2 = parseInt(s2);
    s3 = parseInt(s3);
    s4 = parseInt(s4);
    s5 = parseInt(s5);

    // Check marks range
    if(s1>100 || s2>100 || s3>100 || s4>100 || s5>100) {
        alert("Marks should not be more than 100");
        return;
    }

    let total = s1 + s2 + s3 + s4 + s5;
    let percentage = total / 5;
    let grade = "";

    if(percentage >= 90) {
        grade = "A+";
    }
    else if(percentage >= 75) {
        grade = "A";
    }
    else if(percentage >= 60) {
        grade = "B";
    }
    else if(percentage >= 50) {
        grade = "C";
    }
    else {
        grade = "Fail";
    }

    document.getElementById("result").innerHTML =
        "Student Name: " + name + "<br>" +
        "Total Marks: " + total + "<br>" +
        "Percentage: " + percentage.toFixed(2) + "%" + "<br>" +
        "Grade: " + grade;
}

function resetForm() {
    document.getElementById("result").innerHTML = "";
}