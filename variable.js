/* writing content on the empty element
using JavaScript
 */


document.getElementById('myH1').textContent = 'Hello there, its Kevin and you are welcomed to learn a log';
document.getElementById('myP').textContent = 'This is a paragraph and we hope many things shall come once we strive to it .';

/* Variables
Variable meaning in JavaScript Container that's stores a value.
variable behaves as if it were value it contains.

    There are two steps to create a variable
    1. Declaration  let x;
    2. Assignment   x = 100;

 */

let x; // Declaration
x = 100; // assignment in this case x value of 100
console.log(x);

/* Data Types in JavaScript
    1. Number
 */

let age = 30;
let price = 10.99;


console.log(`You are ${age} years old.`);
console.log(`The price of the bread is $${price}.`);
console.log(typeof(price));// All the above are numbers in data types numbers



/* Strings
 A strings is series of characters and can include numbers but can not be included in mathematics calculations.
 */

let firstName = "John"; // String
let favoriteHobby = "Swimming";
let email = "john123@gmail.com";



console.log(typeof(firstName)); // As shown on console using typeof
console.log(firstName)
console.log(`You are named ${firstName} as your grandfather whom will be happy!.`); // ${} is a placeholder for the variable created
console.log(`Come on we realized what you like ${favoriteHobby} on a Sunny Days`);
console.log(`If you'd like to reach using email, info is ${email} where you can contact me!`)

/* Booleans
-Are ether true or false

 */

let online = false;
let isForSale = false;
let isStock = false;

console.log(typeof(online));
console.log(`You're online: ${online}`);
console.log(`Is the car for sale ${isForSale}`);
console.log(`Is there a new added stock ${isStock}`);


fullName = "Kevin Wang'ombe";
age = 30;
isStudent = false;

document.getElementById('p1').textContent = `Your name is ${fullName}!`;
document.getElementById('p2').textContent = `You are ${age} years old.`;
document.getElementById('p3').textContent = `Are you a student? ${isStudent}`;


