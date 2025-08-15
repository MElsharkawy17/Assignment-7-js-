//====================================== 1 ========================================
/*
____________________________(Q1)_____________________________

 Write a program that allow to user enter number then print it
____________________________(Answer-Q1)________________________

 var userNumber = +window.prompt("Enter Number");
console.log(userNumber);

*/



//====================================== 2 ========================================
/*
____________________________(Q2)_____________________________
Write a program that take number from user then print yes 
...if that number can divide by 3 and 4 otherwise print no
____________________________(Answer-Q2)________________________

var number=+window.prompt("Enter Number");
if(number%3===0 && number%4===0){
    console.log("Yes")
}else{
    console.log("No")
}

*/



//====================================== 3 ========================================
/*                                                                                 
____________________________(Q3)_____________________________                      
Write a program that allows the user to insert 2 integers then print the max

____________________________(Answer-Q3)________________________

var num1=parseInt(window.prompt("enter first number"));
var num2=parseInt(window.prompt("enter second number"));
if (num1 > num2) {
    console.log("max num is: " + num1);
} else {
    console.log("max num is: " + num2);
}

*/


//====================================== 4 ========================================
/*
____________________________(Q4)_____________________________
Write a program that allows the user to insert an integer then print negative if it is 
negative number otherwise print positive
____________________________(Answer-Q4)________________________

var number=+window.prompt("Enter a number");
if(number<0){
   console.log(number+"  negative number")    
}else {
   console.log(number+"  positive number ")  
}

*/


//====================================== 5 ========================================
/*
____________________________(Q5)_____________________________
Write a program that take 3 integers from user then print the max element 
and the min element
____________________________(Answer-Q5)________________________

var num1=Number(window.prompt("Enter first number"));
var num2=Number(window.prompt("Enter second number"));
var num3=Number(window.prompt("Enter third number"));

if (num1 > num2&&num1>num3) {
    console.log("Max num is: " + num1+ "<br>");
} else if(num2>num1&&num2>num3){
    console.log("Max num is: " + num2+ "<br>");
}else{
    console.log("Max num is: " + num3+ "<br>")
}

if (num1 < num2&&num1<num3) {
    console.log("Min num is: " + num1);
} else if(num2<num1&&num2<num3){
    console.log("Min num is: " + num2);
}else{
    console.log("Min num is: " + num3)
}
*/


//====================================== 6 ========================================
/*
____________________________(Q6)_____________________________
Write a program that allows the user to insert integer number then 
 check If a number is oven or odd 
____________________________(Answer-Q6)________________________

var number = +window.prompt("Enter Your number");
if(number%2===0){
    console.log("even")
} else{
    console.log("odd")
}
*/


//====================================== 7 ========================================
/*
____________________________(Q7)_____________________________
Write a program that take character from user then if it is vowel chars (a,e,I,o,u) 
then print vowel otherwise print consonant
____________________________(Answer-Q7)________________________

var character=window.prompt("Enter character");
if(character==="a"||character==="e"||character==="i"||character==="o"||character==="u"){
    console.log(" vowel ")
}else{
     console.log("Consonant")
}  
*/

//====================================== 8 ========================================
/*
____________________________(Q8)_____________________________
Write a program that allows user to insert integer then print all numbers between 1 to 
that’s number
____________________________(Answer-Q8)________________________

var number=+window.prompt("Enter Number");
 if (isNaN(number) || number < 1) {
    alert("Please enter a valid positive number");
  } else {
    for (var n = 1; n <= number; n++) {
      console.log(n);
    }
     if (n !== number) {
        console.log(", ");
      }
  }
*/


//====================================== 9 ========================================
/*
____________________________(Q9)_____________________________
Write a program that allows user to insert integer then print a multiplication table up to 12
____________________________(Answer-Q9)________________________

var number=+window.prompt("Enter Number");
for(var n=1;n<=12;n++){
    console.log(number*n +" ")
} 

*/

//====================================== 10 ========================================
/*
____________________________(Q10)_____________________________
Write a program that allows to user to insert number then print all even numbers 
between 1 to this number
____________________________(Answer-Q10)________________________

var number=+window.prompt("Enter Number");
for(var n=1; n <= number; n++){
    if(n%2===0){
        console.log(n+" ")
    }
}  
*/
  
//====================================== 11 ========================================
/*
____________________________(Q11)_____________________________
 Write a program that take two integers then print the power 
____________________________(Answer-Q11)________________________

var num1=+window.prompt("Enter Number");
var num2=+window.prompt("Enter Number");
var output=num1**num2;
console.log(output)
*/


//====================================== 12 ========================================
/*
____________________________(Q12)_____________________________
Write a program to enter marks of five subjects and calculate total,average 
and percentage
____________________________(Answer-Q12)________________________

var mark1 = +window.prompt("Enter mark 1:");
var mark2 = +window.prompt("Enter mark 2:");
var mark3 = +window.prompt("Enter mark 3:");
var mark4 = +window.prompt("Enter mark 4:");
var mark5 = +window.prompt("Enter mark 5:");

var TotalMarks = mark1 + mark2 + mark3 + mark4 + mark5;
var  AverageMarks = TotalMarks / 5;
var Percentage = (TotalMarks / 500) *100;

console.log("Total marks = " + TotalMarks );
console.log("Average marks = " +AverageMarks );
console.log("Percentage = " + Percentage);
*/

//====================================== 13 ========================================
/*
____________________________(Q13)_____________________________
Write a program to input month number and print number of days in that 
month. 
____________________________(Answer-Q13)________________________

var month = +window.prompt("Enter month number");

if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
    console.log(" 31 days");
} else if (month === 4 || month === 6 || month === 9 || month === 11) {
    console.log(" 30 days");
} else if (month === 2) {
    console.log(" 28 days");
} else {
    console.log("Invalid month number. Please enter a number from 1 to 12");
}

*/


//====================================== 14 ========================================
/*
____________________________(Q14)_____________________________
Write a program to input marks of five subjects 
Physics, Chemistry, Biology, Mathematics and Computer 
, Find percentage and grade  
____________________________(Answer-Q14)________________________

var physics = +window.prompt("Enter Physics marks:");
var chemistry = +window.prompt("Enter Chemistry marks:");
var biology = +window.prompt("Enter Biology marks:");
var math = +window.prompt("Enter Mathematics marks:");
var computer = +window.prompt("Enter Computer marks:");
var yourMarks = physics + chemistry + biology + math + computer;
var percentage = (yourMarks / 500) * 100;
console.log("percentage is:"+ percentage.toFixed(2)+ "<br>")

if(yourMarks >= 90){
    console.log("Grad A")
}else if(yourMarks >= 80){
     console.log("Grad B")
}else if(yourMarks >= 70){
     console.log("Grad C")
}else if(yourMarks >= 60){
     console.log("Grad D")
}else if(yourMarks >= 40){
     console.log("Grad E")
}
else if(yourMarks <40){
     console.log("Grad F")
}
*/



//====================================== 15 ========================================
/*
____________________________(Q15)_____________________________
Write a program to print total number of days in month  (switch case)
____________________________(Answer-Q15)________________________

var month=+window.prompt("Enter num of month");
switch(month){
 case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        days = 31;
        break;

case 4: case 6: case 9: case 11:
        days = 30;
        break;
case 2:
        days = 28;
        break;
}
console.log("Days Month: " +days)
*/


//====================================== 16 ========================================
/*
____________________________(Q16)_____________________________
Write a program to check whether an alphabet is vowel or consonant  (switch case)
____________________________(Answer-Q16)________________________
var character=window.prompt("Enter character");
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
 console.log( "vowel");
        break;
 default:
        console.log("consonant");
}
*/


//====================================== 17 ========================================
/*
____________________________(Q17)_____________________________
Write a program to find maximum between two numbers    (switch case)
____________________________(Answer-Q17)________________________

var number1=window.prompt("Enter number1")
var number2=window.prompt("Enter number2")
var result;

if (number1 > number2) {
  result = 'number1';
} else if (number2 > number1) {
  result = 'number2';
} else {
  result = 'equal';
}

switch(result) {
  case 'number1':
    console.log("Maximum is: " + number1);
    break;
  case 'number2':
    console.log("Maximum is: " + number2);
    break;
  case 'equal':
    console.log("Both numberbers are equal: " + number1);
    break;
}
*/


//====================================== 18 ========================================
/*
____________________________(Q18)_____________________________
Write a program to check whether a number is even or odd (switch case)
____________________________(Answer-Q18)________________________

var num=+window.prompt("Enter Number");
switch(num%2){
  case 0:
     console.log("even" );
    break;
    case 1:
      console.log("odd")
      break;
}
*/


//====================================== 19 ========================================
/*
____________________________(Q19)_____________________________
 Write a program to check whether a number is positive or negative or zero (switch case)
____________________________(Answer-Q19)________________________

var number= parseFloat(window.prompt("Enter Number"));

var typeOfNumber;
if (number > 0) {
  typeOfNumber = "positive";
} else if (number < 0) {
  typeOfNumber = "negative";
} else {
 typeOfNumber = "zero";
}

switch (typeOfNumber) {
  case "positive":
   console.log("positive");
    break;
  case "negative":
   console.log("negative");
    break;
  case "zero":
   console.log("zero");
    break;
}
*/

//====================================== 20 ========================================
/*
____________________________(Q20)_____________________________
Write a program to create Simple Calculator (switch case)
____________________________(Answer-Q20)________________________

var number1 = parseFloat(window.prompt("Enter first number"));
var operator = prompt("Enter operator(+ -  *  /):");
var number2 = parseFloat(window.prompt("Enter second number"));

var result;

switch (operator) {
  case "+":
    result = number1 + number2;
    break;
  case "-":
    result = number1 - number2;
    break;
  case "*":
    result = number1 * number2;
    break;
  case "/":
    if (number2 !== 0) {
      result = number1 / number2;
    } else {
      result = "error!! can not divide on 0";
    }
    break;
  default:
    result = "please put numbers";
}

console.log("result: " + result);

*/

