const studentName = "Alex";
let score = 83;
function getGrade(s) {
if (s >= 90) {
return "A";
} else if (s >= 80) {
return "B";
} else if (s >= 75) {
return "C";
} else {
return "F";
}
}
console.log("Student:", studentName);
console.log("Score:", score);
function checkStudent(name, score) {
const grade = getGrade(score);
const result = grade == "F" ? "Failing!" : "Passing!";
console.log(
"Student: ", name + ", " + "Score: ", score + " — Grade: ", grade + ". ",
result);
}
checkStudent("Alex", 83);
checkStudent("Sam", 60);
checkStudent("Lee", 95);
checkStudent("Jo", 75);



