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

//Index
let index = 0
//While
while(index < 5){
    alert("Good day!);
          index++;
}
//Do-While
do{
    alert("Good day!");
    index++;
}while(index < 10);

//Break
do{
    index ++;
    if(index === 5)
        break;

    alert("Hello " + index);
}while(index < 10);
//Continue
do{
    index ++;
    if(index === 5)
        continue;

    alert("Hello " + index);
}while(index < 10);
