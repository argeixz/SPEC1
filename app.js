const courseof = document.getElementById("course");
const nameof = document.getElementById("namein");
const button = document.getElementById("submit");
const greet = document.getElementById("greetings");

function greetUser(){
    greet.textContent = "Welcome, " + namein.value;
}
function userCourse(){
    courseof.textContent = "Your Course, " + courseof.value + "student" + "!";
}
button.addEventListener("click", greetUser);
button.addEventListener("mouseenter", greetUser);
