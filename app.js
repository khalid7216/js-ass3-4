let correctPassword = "123"; 
let userPassword = prompt("Apna password likhein:");

if (!userPassword) {
  alert("Please enter your password");
} else if (userPassword === correctPassword) {
  alert("Correct! The password you entered matches the original password.");
} else {
  alert("Incorrect password");
}
