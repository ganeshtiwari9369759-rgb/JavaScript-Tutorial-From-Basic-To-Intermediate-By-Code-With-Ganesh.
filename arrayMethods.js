// 1 ==> Array Methods :  Modify() & Delete() in js ?

// (i) ==>

var a = [10, 20, 30, 40, 50];
a[2] = "Ganesh";
console.log(a);


// (ii) ==>

var a = [10, 20, 30, 40, 50];
delete a[1];
console.log(a);
console.log(a[1]);



// 2 ==> Array Methods : sort() & reverse() in js ?

// (i) ==>

var a = [10, 90, 50, 60, 20, 30, 70];
a.sort();
console.log(a);


// (ii) ==>

var a = [100, 90, 50, 60, 20, 30, 70];
a.reverse();
console.log(a);



// 3 ==> Array Methods : pop() & push() in js ?

// (i) ==>

var a = [10, 90, 50, 60, 20, 30, 70];
a.pop();
console.log(a);


// (ii) ==>

var a = [100, 90, 50, 60, 20, 30, 70];
a.push(80);
console.log(a);



// 4 ==> Array Methods : shift() & unshift() in js ?

// (i) ==>

var a = [10, 90, 50, 60, 20, 30, 70];
a.shift();
console.log(a);


// (ii) ==>

var a = [100, 90, 50, 60, 20, 30, 70];
a.unshift(5);
console.log(a);



// 5 ==> Array Methods : concat() & join() in js ?

// (i) ==>

var a = [1, 2, 3, 4];
var b = [5, 6, 7, 8]
var c = a.concat(b);
console.log(c);


// (ii) ==>

var a = [1, 2, 3, 4];
var b = [5, 6, 7, 8]
var c = a.concat(b);
var d = c.join(" - ");
console.log(d);



// 6 ==> Array Methods : slice() & splice() in js ?

// (i) ==>

var a = [10, 90, 50, 60, 20, 30, 70];
var b = a.slice(1, 5);
console.log(b);


// (ii) ==>

var a = [100, 90, 50, 60, 20, 30, 70];
var b = a.splice(2, 0, 95, 66);
console.log(b);



// 7 ==> Array Methods : isArray()  in js ?

// (i) ==>

var a = [10, 90, 50, 60, 20, 30, 70];
var b = Array.isArray(a);
console.log(b);


// (ii) ==>

var a = "Ganesh";
var b = Array.isArray(a);
console.log(b);



// (iii) ==>

var a = 10;
var b = Array.isArray(a);
console.log(b);


// (iv) ==>

var a = 10;
if (Array.isArray(a)) {
    console.log("This is an Array");
}
else {
    console.log("This is not an Array");

}


// (v) ==>

var a = "Ganesh";
if (Array.isArray(a)) {
    console.log("This is an Array");
}
else {
    console.log("This is not an Array");

}


// (vi) ==>

var a = ["Ganesh", "Ayush"];
if (Array.isArray(a)) {
    console.log("This is an Array");
}
else {
    console.log("This is not an Array");

}



// 8 ==> Array Methods : indexOf() & lastIndexOf() in js ?

// (i) ==>

var a = [10, 20, 30, 20];
var b = a.indexOf(20);
console.log(b);
var b = a.indexOf(20, 2);
console.log(b);

// (ii) ==>

var a = [10, 20, 30, 20, 40];
var b = a.lastIndexOf(20);
console.log(b);
var b = a.lastIndexOf(20, 2);
console.log(b);



// 9 ==> Array Methods : includes() in js ?

// (i) ==>

var a = [10, 90, 50, 60, 20, 30, 70];
var b = a.includes(50);
console.log(b);



// 10 ==> Array Methods : some() & every() in js ?

// (i) ==>

var ages = [10, 13, 18, 20];
var b = ages.some(check);
console.log(b);
function check(age) {
    return age >= 18;
}


// (ii) ==>

var ages = [20, 25, 30, 35];
var b = ages.every(check);
console.log(b);
function check(age) {
    return age >= 18;
}




// 11 ==> Array Methods : find() & findIndex() in js ?

// (i) ==>

var ages = [10, 13, 18, 20];
var b = ages.find(check);
console.log(b);
function check(age) {
    return age >= 18;
}


// (ii) ==>

var ages = [20, 25, 30, 35];
var b = ages.findIndex(check);
console.log(b);
function check(age) {
    return age >= 18;
}



// 12 ==> Array Methods : filter() in js ?

// (i) ==>

var ages = [10, 13, 18, 20];
var b = ages.filter(check);
console.log(b);
function check(age) {
    return age >= 18;
}



// 13 ==> Array Methods : toString() , valueOf() & fill() in js ?

// (i) ==>

var a = ["Ganesh", "Ayush"];
a.toString();
console.log(a);


// (ii) ==>

var a = ["Ganesh", "Ayush"];
a.valueOf();
console.log(a);


// (iii) ==>

var a = ["Ganesh", "Ayush"];
a.fill("Ram");
console.log(a);



// 14 ==> Array Methods : forEach() in js ?

var a = [10, 20, 30, 40, 50];
a.forEach(function (value, index) {
    console.log(index, " : ", value);
});



// 15 ==> Array Methods : map() in js ?

// (i) ==>

var ages = [10, 13, 18, 20];
var b = ages.map(check);
console.log(b);
function check(x) {
    return x * 10;
}