
function calculateAge() {

    let birthYear = Number(prompt("Enter your birth year:"));

    let age = 2026 - birthYear;

    document.getElementById("result").innerHTML =
        "Your Age is: " + age;
}
