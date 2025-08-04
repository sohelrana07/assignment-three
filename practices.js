// Practice--01
const names = 'mehedi';
const first = names[0].toUpperCase();
const second = names.slice(1);
// console.log(first + second);
// console.log(first.concat(second));

// Practice--02
var person = {
    firstName: 'Mehedi',
    lastName: 'beean',
    employeeId: 101,
    depertmentCode: 'HR',
    companyName: 'Alphacorp'
}

var lastThreech = person.lastName.slice(0, 3).toLowerCase();
var result = lastThreech + person.employeeId + '@' + person.companyName.toLowerCase() + '.com';
// console.log(result);




// problem 01------solved update kora lagbe....



/** Problem -01 ( Divide the Asset ) */
// var area = 800;
//write your code here

// var area = 2060;
// var total = area / 2;
// console.log(total);




// problem 02--------soleved----update kora lagbe..
// var money = 8888;
// if (money >= 25000){
//     console.log('Laptop');
// }
// else if (money >= 10000) {
//     console.log('Cycle');
// }
// else{
//     console.log('Chocolate');
// }


// problem 03------------s
// var lastDay = 6;
// for (let i = 1; i <= lastDay; i++){
//     if (i % 3 === 0){
//         console.log(i+' - medicine');
//     }
//     else{
//         console.log(i+' - rest');
//     }
// }


// problem 04_______
/** Problem 04 - (Delete / Store) */
// var fileName= "pdfData.jpg";
//write your code here

// var fileName= "pdfData.jpg";
// if (fileName[0] === '#'){
//     console.log('Store');
// } else if ((fileName.lastIndexOf('.pdf')) || (fileName.lastIndexOf('.docx'))) {
//     console.log('Store');
// } else {
//     console.log('Delete');
// }


// var fileName= "slipdf.txt";

// if (fileName[0] === '#') {
//     console.log('Store');
// } else if ((fileName.includes(".pdf")) || (fileName.includes(".docx"))){
//     console.log('Store');
// } else {
//     console.log('Delete');
// }


// var fileName= "slipdf.txt";

// if ((fileName[0] === '#') || (fileName.includes(".pdf")) || (fileName.includes(".docx"))) {
//     console.log('Store');
// } else {
//     console.log('Delete');
// }

let text = "Hello .planet earth, you are a great planet.";
// console.log(text.lastIndexOf(".planet"));

var fileName= "data.docx"; 

// if (fileName.lastIndexOf('.pdf') || (fileName.lastIndexOf('.docx'))) {
//     console.log('Store');
// } else{
//     console.log('Delete');
// }

var namec = fileName.lastIndexOf('pdf') || fileName.lastIndexOf('docx');
// console.log(namec);

// if (namec === -1){
//     console.log('Delete');
// } else{
//     console.log('Store');
// }


// var fileName= "result.pdf"; 

// // console.log(fileName.lastIndexOf('.pdf'));

// if ((fileName.lastIndexOf('.pdf') === -1) || (fileName.lastIndexOf('.docx') === -1)){
//     console.log('Delete');
// } else{
//     console.log('Store');
//     }


// var fileName= "#slipdf.txt"; 

// if (fileName[0] === "#"){
//     console.log('Store');
// } else if ((fileName.endsWith('.pdf')) || (fileName.endsWith('.docx'))) {
//     console.log('Store');
// } else {
//     console.log('Delete');
// }



// var fileName= "result.pdf.jpg"; 
// var hakaw = fileName.split();
// console.log(hakaw);
// if ((hakaw.lastIndexOf('.pdf')) || (hakaw.lastIndexOf('.docx'))){
//     console.log('Store');
// } else {
//     console.log('Delete');
// }





// /** Problem 05 - ( PH Email Generator )  */
// var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
// //write your code here

// var student= { name: "mewo" , roll: 96 ,department: "cse" };

// var email = student['name'].toLowerCase().concat(student['roll']).concat('.').concat(student['department'].toLowerCase()).concat('@ph.ac.bd');
// console.log(email);





/** Problem 06 :  (Current Salary )  */
// var experience = 30;
// var startingSalary = 45000;
// //write your code here

var experience = 40;
var startingSalary = 30000;

for (let i = 1; i <= experience; i++){
    var rate = startingSalary * 5 / 100;
    startingSalary = startingSalary + rate;
}

 console.log(startingSalary.toFixed(2));
