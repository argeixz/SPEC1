let studentName = "Argelyn";
let age = 18; 
let course = "ACT-SD";

//Template Literal
alert("Hello" + studentName +"| You are " + age + "years old. You are a" + course + " student'");
//Backtick Literal
alert(`Hello ${studentName}! You are ${age} years old. You are ${course} student.`);
alert(`Helllo ${studentName.toUpperCase()}`);

//if-else
let grade = 80;
if (grade >= 80){
    alert("Passed");
}
else {
    alert("Failed");
}
//Ternary Operator
let grade = 80;
(grade >= 80) ? alert("Passed"):
(grade <= 79 && grade >= 75) ? alert("Barely Passed"):
alert("Failed");