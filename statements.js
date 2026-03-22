// 1 ==> If Statements in js ?

var a = 10;
if (a == 10) {
    console.log("Good Morning");
}


// 2 ==> If Else Statements in js ?

var a = 10;
if (a == 20) {
    console.log("Good Morning");
}
else {
    console.log("Good Noon");
}



// 3 ==> If Else If Statements in js ?

var a = 10;
if (a == 20) {
    console.log("Good Morning");
}
else if (a == 10) {
    console.log("Good Night");
}
else {
    console.log("Good Noon");
}



// 4 ==> Switch Statements in js ?

var day = 9;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Days Of weeks");
}


// 5 ==> Ternary Statements in js ?

var a = 100;
var b = (a === 100) ? "Good Morning" : "Good Night";
console.log("The Value is : ", b);