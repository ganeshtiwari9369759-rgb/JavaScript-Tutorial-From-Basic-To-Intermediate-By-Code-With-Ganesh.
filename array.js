// 1 ==> Array in js ?


var arr = [10, 20, 30, 40, 50];
console.log(arr);
console.log(arr[0]);
console.log(arr[5]);
console.log(arr.length);


// 2 ==> Array in Loops ?

var arr = [10, 20, 30, 40, 50];
for (var a = 0; a <= 4; a++) {
    console.log(arr[a]);
}



// 3 ==> Sum of All Array Items By using the Loops in js ?

var arr = [10, 20, 30, 40, 50];
var sum = 0;
for (var a = 0; a <= 4; a++) {
    console.log(arr[a]);
    sum = sum + arr[a];
}
console.log("The Total Item is : ", sum);


// 4 ==> Create array Methods in js ?

var arr = new Array();
arr[0] = 10;
arr[1] = "Ganesh";
arr[2] = true;
arr[3] = null;
for (var a = 0; a <= 4; a++) {
    console.log(arr[a]);
}



// 5 ==> Get The value Of User By using the array ?

var arr = new Array(3);
for (var g = 0; g < 3; g++) {
    arr[g] = prompt("Enter The Name :");
}
for (var a = 0; a < 3; a++) {
    document.writeln(arr[a], "<br>");
}


// 6 ==> Multidimensional Array in js ?

// (i) ==> 

var arr = [
    ["Ganesh", 21, "Male", "B.Tech"],
    ["Mahesh", 20, "Male", "B.A."],
    ["Ayush", 19, "Male", "12th"],
    ["Anshika", 18, "FeMale", "11th"]
];
document.writeln(arr, "<br><hr>");


// (ii) ==> 

var arr = [
    ["Ganesh", 21, "Male", "B.Tech"],
    ["Mahesh", 20, "Male", "B.A."],
    ["Ayush", 19, "Male", "12th"],
    ["Anshika", 18, "FeMale", "11th"]
];
document.writeln(arr[0][2], "<br><hr>");



// (iii) ==> 

var arr = [
    ["Ganesh", 21, "Male", "B.Tech"],
    ["Mahesh", 20, "Male", "B.A."],
    ["Ayush", 19, "Male", "12th"],
    ["Anshika", 18, "FeMale", "11th"]
];
for (var a = 0; a < 4; a++) {
    document.writeln(arr[a], "<br>");
}
document.writeln("<hr>")



// (iv) ==> 

var arr = [
    ["Ganesh", 21, "Male", "B.Tech"],
    ["Mahesh", 20, "Male", "B.A."],
    ["Ayush", 19, "Male", "12th"],
    ["Anshika", 18, "FeMale", "11th"]
];
for (var a = 0; a < 4; a++) {
    for (var b = 0; b < 4; b++) {
        document.writeln(arr[a][b], " ");
    }
    document.writeln("<br>");
}
document.writeln("<hr>");



// (v) ==> 

var arr = [
    ["Ganesh", 21, "Male", "B.Tech"],
    ["Mahesh", 20, "Male", "B.A."],
    ["Ayush", 19, "Male", "12th"],
    ["Anshika", 18, "FeMale", "11th"]
];
document.writeln("<table border='2px' cellspacing='0' cellpadding='10'>");
for (var a = 0; a < 4; a++) {
    document.writeln("<tr>");
    for (var b = 0; b < 4; b++) {
        document.writeln("<td>", arr[a][b], "</td>");
    }
    document.writeln("</tr>");
}
document.writeln("</table>");
document.writeln("<hr>");





// (vi) ==> 

var arr = [
    ["Ganesh", 21, "Male", "B.Tech", "HTML"],
    ["Mahesh", 20, "Male", "B.A.", "HTML"],
    ["Ayush", 19, "Male", "12th", "HTML"],
    ["Anshika", 18, "FeMale", "11th", "HTML"],
    ["Anjali", 25, "FeMale", "B.Ed", "HTML"]
];
document.writeln("<table border='2px' cellspacing='0' cellpadding='10'>");
for (var a = 0; a < arr.length; a++) {
    document.writeln("<tr>");
    for (var b = 0; b < arr[a].length; b++) {
        document.writeln("<td>", arr[a][b], "</td>");
    }
    document.writeln("</tr>");
}
document.writeln("</table>");
