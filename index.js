// console.log();

var birthYear = prompt("Enter your Birth Year (e.g. 2000):");
var currentYear = new Date().getFullYear();

var age = currentYear - Number(birthYear);

alert("Your Age is: " + age + " years");