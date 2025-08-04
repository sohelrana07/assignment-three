/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here


var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
var email = student["name"].toLowerCase().concat(student["roll"]).concat(".").concat(student["department"].toLowerCase()).concat("@ph.ac.bd");
console.log(email);