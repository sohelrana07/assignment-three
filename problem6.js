/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here


var experience = 30;
var startingSalary = 45000;

for (let i = 1; i <= experience; i++){
    // salary increment every year 5%
    var increment = startingSalary * 5 / 100;
    startingSalary = startingSalary + increment;
}

console.log(startingSalary.toFixed(2));