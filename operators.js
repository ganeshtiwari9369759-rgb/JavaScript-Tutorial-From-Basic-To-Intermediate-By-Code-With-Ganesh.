// 1 ==> Arithmatic operators ?

var a = Number(prompt("Enter The Number of a :"));
var b = Number(prompt("Enter The Number of b :"));
var add = a + b;
document.writeln("The Addition Of two Number is : ", add, "<br>");
var sub = a - b;
document.writeln("The Substraction Of two Number is : ", sub, "<br>");
var multi = a * b;
document.writeln("The Multiplication Of two Number is : ", multi, "<br>");
var div = a / b;
document.writeln("The Division Of two Number is : ", div, "<br>");
var mod = a % b;
document.writeln("The Modulation Of two Number is : ", mod, "<br>");
var exp = a ** b;
document.writeln("The Exponentiation Of two Number is : ", exp, "<br>");
document.writeln("The Increment is : ", a++, "<br>");
document.writeln("The Decrement is : ", a--, "<br>");
document.writeln("<hr>");

// 2 ==> Assignments operators ?

var a = Number(prompt("Enter The Number of a :"));
document.writeln("The Assignments operators are : ", a, "<br>");
var a = a + 10;
document.writeln("The Assignments operators are : ", a, "<br>");
var a = a - 10;
document.writeln("The Assignments operators are : ", a, "<br>");
var a = a * 10;
document.writeln("The Assignments operators are : ", a, "<br>");
var a = a / 10;
document.writeln("The Assignments operators are : ", a, "<br>");
var a = a % 10;
document.writeln("The Assignments operators are : ", a, "<br>");
var a = a ** 10;
document.writeln("The Assignments operators are : ", a, "<br>");
document.writeln("<hr>");



// 3 ==> Comparison operators ?

var a = Number(prompt("Enter The Number of a :"));
var b = Number(prompt("Enter The Number of b :"));
document.writeln("The Comparison operators are : ", a == b, "<br>");
document.writeln("The Comparison operators are : ", a === b, "<br>");
document.writeln("The Comparison operators are : ", a != b, "<br>");
document.writeln("The Comparison operators are : ", a !== b, "<br>");
document.writeln("The Comparison operators are : ", a > b, "<br>");
document.writeln("The Comparison operators are : ", a < b, "<br>");
document.writeln("The Comparison operators are : ", a >= b, "<br>");
document.writeln("The Comparison operators are : ", a <= b, "<br>");
document.writeln("<hr>");


// 4 ==> Logical operators ?

var a = Number(prompt("Enter The Number of a :"));
var b = Number(prompt("Enter The Number of b :"));
document.writeln("The Logical operators are : ", a === b && b === a, "<br>");
document.writeln("The Logical operators are : ", a === b || b === a, "<br>");
document.writeln("The Logical operators are : ", !(a === b && b === a), "<br>");
document.writeln("<hr>");