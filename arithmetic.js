let student = 30; /* student is the variable number of total student without change number */
students = student + 1; /* students is the variable of adding one student */
studen = student -1; /* This variable for studen and I have written it that way because I'm subtracting the value of total student before change which is (30 -1) which will be 29 */
studensMultlipication = student * 2;
studentsDivision = student / 2; //Division
studentsExponents = student ** 2; //Exponents
studentsModules  = student % 7; //Gives you remainder



console.log(student); // Output for student
console.log(students); //output for students
console.log(studen); // Output for studen
console.log(studensMultlipication); // Multiplication
console.log(studentsDivision); //Division
console.log(studentsExponents);// Exponents
console.log(studentsModules); // Modules operator



document.getElementById('students-count').textContent = `Total amount of students present are ${student}.`;
document.getElementById('students-count1').textContent = `The number of students present are ${students}, by adding one.`

document.getElementById('students-count2').textContent = `The number of students present after subtracting one from the first total 30-1 is equal ${studen}.`;


/* Shorthand of using Argument assignment operators

ARGUMENT ASSIGNMENT OPERATORS
 */

 student += 1; // addition
 student -= 1; // Subtraction
 student *= 2; //Multiplication
 student **= 2; // exponents
 student %= 2; //Exponents or give remainder

//student ++; // Increment operator
//student --; // Decrement operator;
console.log(student);

/* Operator precedence
        1. Parenthesis
        2. Exponents
        3. multiplication and division and module.
        4. addition and subtraction.
 */

let results = 1 + 2 * 3 + 4 ** 3;
// exponents first 4 ** 3 = 64;
//multiplication 2 * 3 = 6; // Equation is 1 + 6 + 64;
// Answer is 71
console.log(results);