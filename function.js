// 1 ==> JavaScripts Functions ?

function hello() {
    document.writeln("Hello Ganesh<br>");
}
hello();

function yahoo() {
    document.writeln("Hello World <br><hr>");
}
yahoo();



// 2 ==> JavaScripts Functions With Parameter ?

function sum(a, b) {
    var add = a + b;
    document.writeln("The Addition Of Two Number is : ", add, "<br><hr>");
}
sum(10, 20);


function fullName(first, last) {
    var totalName = first + " " + last;
    document.writeln("Name : ", totalName, "<br><hr>");
}
fullName("Ganesh", "Tiwari");


// 3 ==> JavaScripts Functions With Parameter and return statements ?

function sum(a, b) {
    var add = a + b;
    return add;
}
var total = sum(10, 20);
document.writeln("The Total Addition is : ", total, "<br><hr>");



// 4 ==> JavaScripts Global And Local Variables ?

// (i) ==> Global Variables in js ?

var a = 10;
function hello() {
    document.writeln("The Global Value is : ", a, "<br>");
}
hello();
document.writeln("The Global Value is : ", a, "<br><hr>");


// (ii) ==> Local Variables in js ?


function hello() {
    var a = 20;
    document.writeln("The Local Value is : ", a, "<br>");
}
hello();

