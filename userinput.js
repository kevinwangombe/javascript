/* How to accept user input
    1. Easy way = window prompt
    2. Professional way = HTML textbox
 */


// Easy way
// let username;

// username = window.prompt("What is your username? ");
// console.log(username);

let username;

document.getElementById('mySubmit').onclick = function(){
  username = document.getElementById('myText').value;// stores the input value on username and submit to the console
  document.getElementById('h1c').textContent= `hello ${username}`; // Changes h1 text to username input
  console.log(username)
}