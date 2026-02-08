// Request the name of the visitor
const visitorName = prompt("Please enter your name:");

// Create an alert to welcome the visitor
alert("Welcome to my site, " + visitorName + "!");

// Use the name to personalize the page
if (visitorName) {
    document.getElementById("welcome-heading").innerText = "Welcome, " + visitorName + "!";
}