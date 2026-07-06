let num = prompt("Enter a number:");
num = Number(num); // convert string to number

if (num % 2 === 0) {
  console.log(num + " is Even");
} else {
  console.log(num + " is Odd");
}

//ReferenceError: prompt is not defined because prompt() is a browser function. It works in a web browser but does not exist in Node.js
