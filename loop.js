// 1 ==> While Loop in js ?


var n = 10;
var i = 1;
while (i <= n) {
    console.log(i);
    i++;
}


// 2 ==> Do-While Loop in js ?

var n = 10;
var i = 1;
do {
    console.log(i);
    i++;
}
while (i <= n);



// 3 ==> For Loop in js ?


var n = 10;
for (var i = 1; i <= n; i++) {
    console.log(i);
}


// 4 ==> Break And Continue Statements in js ?


// (i) ==> Break Statements in js ?

var n = 10;
for (var i = 1; i <= n; i++) {
    if (i == 3) {
        console.log("Hey");
        break;
    }
    console.log(i);
}


// (ii) ==> Continue Statements in js ?

var n = 10;
for (var i = 1; i <= n; i++) {
    if (i == 3) {
        console.log("Hey");
        continue;
    }
    console.log(i);
}