// 1 ==> Number() in js ?

// (i) ==> 

var a = "99";
var b = Number(a);
console.log(b + 20);



// (ii) ==> 

var a = true;
var b = Number(a);
console.log(b);


// (iii) ==> 

var a = false;
var b = Number(a);
console.log(b);


// (iv) ==> 

var a = "99 88";
var b = Number(a);
console.log(b);



// 2 ==> parseInt() in js ?


// (i) ==> 

var a = "99 88";
var b = parseInt(a);
console.log(b);


// (ii) ==> 

var a = "10.80";
var b = parseInt(a);
console.log(b);


// (iii) ==> 

var a = "99 years";
var b = parseInt(a);
console.log(b);


// (iv) ==> 

var a = "He Was 100";
var b = parseInt(a);
console.log(b);



// 3 ==> parseFloat() in js ?


// (i) ==> 

var a = "99 88";
var b = parseFloat(a);
console.log(b);


// (ii) ==> 

var a = "10.80";
var b = parseFloat(a);
console.log(b);


// (iii) ==> 

var a = "99 years";
var b = parseFloat(a);
console.log(b);


// (iv) ==> 

var a = "He Was 100";
var b = parseFloat(a);
console.log(b);


// 4 ==> Number.isFinite() in js ?

// (i) ==>

var a = 100;
var b = Number.isFinite(a);
console.log(b);



// (ii) ==>

var a = "100";
var b = Number.isFinite(a);
console.log(b);


// (iii) ==>

var a = -100;
var b = Number.isFinite(a);
console.log(b);



// (iv) ==>

var a = Infinity;
var b = Number.isFinite(a);
console.log(b);



// 5 ==> Number.isInteger() in js ?

// (i) ==>

var a = 100;
var b = Number.isInteger(a);
console.log(b);



// (ii) ==>

var a = "100";
var b = Number.isInteger(a);
console.log(b);


// (iii) ==>

var a = -100;
var b = Number.isInteger(a);
console.log(b);



// (iv) ==>

var a = Infinity;
var b = Number.isInteger(a);
console.log(b);



// 6 ==> toFixed() in js ?

var a = 5.56789;
var b = a.toFixed(2);
console.log(b);



// 7 ==> toPrecision() in js ?

var a = 5.56789;
var b = a.toPrecision(2);
console.log(b);


