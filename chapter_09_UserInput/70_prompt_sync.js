const prompt = require("prompt-sync")();

let num = Number(prompt("Enter a number: "));

if (num % 2 === 0) {
  console.log(num + " is Even");
} else {
  console.log(num + " is Odd");
}

//Error: Cannot find module 'prompt-sync'  means that the prompt-sync package is not installed in your project.Solution 1: Install prompt-sync (Recommended)
//Open the terminal in your project folder and run:
//npm init -y
//Then install prompt-sync:
//npm install prompt-sync
