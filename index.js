//Q1
// var userNum = Number(prompt("Enter a Number"));
// console.log(userNum);
//-------------------------------------------------------

//Q2
// var userNum = Number(prompt("Enter a Number"));
// if(userNum % 3 == 0 && userNum % 4 == 0)
// {
//     console.log("Yes");
// }
// else{
//     console.log("No");
// }
//-------------------------------------------------------

//Q3
// var num1 = Number(prompt("Enter Number 1"));
// var num2 = Number(prompt("Enter Number 2"));
// if(num1 > num2)
// {
//     console.log(num1);
// }
// else if(num1 < num2)
// {
//     console.log(num2);
// }
// else{
//     console.log("Equal");
// }
//-------------------------------------------------------

//Q4
// var num = Number(prompt("Enter a Number"));
// if(num < 0){
//     console.log("Negative");
// }
// else if(num > 0)
// {
//     console.log("Positive");
// }
// else{
//     console.log("Zero");
// }
//-------------------------------------------------------

//Q5
// var num1 = Number(prompt("Enter Number1"));
// var num2 = Number(prompt("Enter Number2"));
// var num3 = Number(prompt("Enter Number3"));
// var max;
// var min;
// if(num1 >= num2 && num1 >= num3)
// {
//     max = num1;
//     if(num2 >= num3)
//     {
//         min = num3;
//     }
//     else{
//         min = num2;
//     }
// }
// else if(num2 >= num1 && num2 >= num3)
// {
//     max = num2;
//     if(num1 >= num3)
//     {
//         min = num3;
//     }
//     else{
//         min = num1;
//     }
// }
// else{
//     max = num3;
//     if(num1 >= num2)
//     {
//         min = num2;
//     }
//     else{
//         min = num1;
//     }
// }
// console.log("Max = " + max);
// console.log("Min = " + min);
//-------------------------------------------------------

//Q6
// var num = Number(prompt("Enter a Number"));
// if(num % 2 == 0)
// {
//     console.log("Even");
// }
// else{
//     console.log("Odd");
// }
//-------------------------------------------------------

//Q7
// var userChar = prompt("Enter a Character");
// if(userChar == "a" || userChar == "e" || userChar == "i" || userChar == "o" || userChar == "u" ||
//     userChar == "A" ||userChar == "E" || userChar == "I" || userChar == "O" || userChar == "U")
//     {
//         console.log("Vowel");
//     }
//     else{
//         console.log("Consonant");
//     }
//-------------------------------------------------------

//Q8
// var num = Number(prompt("Enter a Number"));
// for(var i = 1 ; i <= num ; i++)
// {
//     console.log(i);
// }
//-------------------------------------------------------

//Q9
// var num = Number(prompt("Enter a Number"));
// for(var i = 1 ; i <= 12 ; i++)
// {
//     console.log(num * i);
// }
//-------------------------------------------------------

//Q10
// var num = Number(prompt("Enter a Number"));
// for (var i = 1; i <= num; i++) 
// {
//     if (i % 2 == 0)
//     {
//         console.log(i);
//     }
// }
//-------------------------------------------------------

//Q11
// var num1 = Number(prompt("Enter Number 1"));
// var num2 = Number(prompt("Enter Number 2"));
// var power = 1;
// for(var i = 1 ; i <= num2 ; i++)
// {
//     power *= num1; 
// }
// console.log(power);
//-------------------------------------------------------

//Q12
// var mark1 = Number(prompt("Enter Mark Of Subject 1"));
// var mark2 = Number(prompt("Enter Mark Of Subject 2"));
// var mark3 = Number(prompt("Enter Mark Of Subject 3"));
// var mark4 = Number(prompt("Enter Mark Of Subject 4"));
// var mark5 = Number(prompt("Enter Mark Of Subject 5"));
// var totalMarks = mark1 + mark2 + mark3 + mark4 + mark5;
// console.log("Total Marks : " + totalMarks);
// var avg = totalMarks / 5;
// console.log("Average Marks : " + avg);
// var perc = (totalMarks / 500) * 100 ;
// console.log("Percentage : " + perc);
//-------------------------------------------------------

//Q13
// var monthNum = Number(prompt("Enter Month Number"));
// if(monthNum == 1 || monthNum == 3 || monthNum == 5 || monthNum == 7 || monthNum == 8 || monthNum == 10 || monthNum == 12)
// {
//     console.log(31);
// }
// else if(monthNum == 2)
// {
//     console.log(28);
// }
// else{
//     console.log(30);
// }
//-------------------------------------------------------

//Q14
// var mark1 = Number(prompt("Enter Mark Of Subject 1"));
// var mark2 = Number(prompt("Enter Mark Of Subject 2"));
// var mark3 = Number(prompt("Enter Mark Of Subject 3"));
// var mark4 = Number(prompt("Enter Mark Of Subject 4"));
// var mark5 = Number(prompt("Enter Mark Of Subject 5"));
// var totalMarks = mark1 + mark2 + mark3 + mark4 + mark5;
// var perc = (totalMarks / 500) * 100 ;
// console.log("Percentage : " + perc);
// if(perc >= 90)
// {
//     console.log("Grade : A");
// }
// else if(perc >= 80)
// {
//     console.log("Grade : B");
// }
// else if(perc >= 70)
// {
//     console.log("Grade : C");
// }
// else if(perc >= 60)
// {
//     console.log("Grade : D");
// }
// else if(perc >= 40)
// {
//     console.log("Grade : E");
// }
// else{
//     console.log("Grade : F");
// }
//-------------------------------------------------------

//Q15
// var monthNum = Number(prompt("Enter Month Number"));
// switch(monthNum)
// {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         console.log(31);
//         break;
//     case 2:
//         console.log(28);
//         break;
//     default:
//         console.log(30);
// }

//-------------------------------------------------------
//Q16
// var userChar = prompt("Enter a Character");
// switch(userChar){
//     case "a" :
//     case "e" :   
//     case "i" :   
//     case "o" :   
//     case "u" :
//     case "A" :
//     case "E" :   
//     case "I" :   
//     case "O" :   
//     case "U" :
//         console.log("Vowel");
//         break;
//     default : 
//     console.log("Consonant");       
// }
//-------------------------------------------------------

//Q17
// var num1 = Number(prompt("Enter Number 1"));
// var num2 = Number(prompt("Enter Number 2"));
// switch(true)
// {
//     case num1 >= num2:
//         console.log(num1);
//         break;
//     default:
//         console.log(num2);
// }
//-------------------------------------------------------

//Q18
// var num = Number(prompt("Enter a Number"));
// switch(num % 2)
// {
//     case 0:
//         console.log("Even");
//         break;
//     default:
//         console.log("Odd");
// }
//-------------------------------------------------------

//Q19
// var num = Number(prompt("Enter a Number"));
// switch(true)
// {
//     case num > 0:
//         console.log("Positive");
//         break;
//     case num < 0:
//         console.log("Negative");
//         break;
//     default:
//         console.log("Zero");
// }
//-------------------------------------------------------

//Q20
// var num1 = Number(prompt("Enter Number 1"));
// var symbol = prompt("Enter Symbol");
// var num2 = Number(prompt("Enter Number 2"));
// switch(symbol)
// {
//     case "+":
//         console.log(num1 + num2);
//         break;
//     case "-":
//         console.log(num1 - num2);
//         break;
//     case "*":
//         console.log(num1 * num2);
//         break;
//     case "/":
//         console.log(num1 / num2);
//         break;
//     default:
//         console.log(num1 % num2);
// }
//-------------------------------------------------------


