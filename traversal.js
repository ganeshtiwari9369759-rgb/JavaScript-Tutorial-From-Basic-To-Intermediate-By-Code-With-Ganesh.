// 1 ==> JavaScripts Dom parentElement And parentNode Method ?

// (i) ==>

var a = document.getElementById("inner").parentElement;
console.log(a);


// (ii) ==>

var a = document.getElementById("outer").parentElement;
console.log(a);


// (iii) ==>

var a = document.body.parentElement;
console.log(a);


// (iv) ==>

// var a = document.getElementById("lang").parentElement;
// console.log(a);


// (v) ==>

document.getElementById("lang").parentNode.style.background = "red";
var a = document.getElementById("lang").parentNode;
console.log(a);





// 2 ==> JavaScripts Dom Children And childNodes Method ?

// (i) ==> 

var a = document.getElementById("outer").children;
console.log(a);


// (ii) ==> 

var a = document.getElementById("outer").children[1];
console.log(a);


// (iii) ==> 

var a = document.getElementById("outer").childNodes;
console.log(a);


// (iv) ==> 

var a = document.getElementById("inner").childNodes[1];
console.log(a);





// 3 ==> JavaScripts Dom firstChild And lastChild Method ?

// (i) ==> 

var a = document.getElementById("inner").firstElementChild;
console.log(a);


// (ii) ==> 

var a = document.getElementById("inner").lastElementChild;
console.log(a);

// (iii) ==> 

var a = document.getElementById("inner").firstChild;
console.log(a);


// (iv) ==> 

var a = document.getElementById("inner").lastChild;
console.log(a);





// 4 ==> JavaScripts Dom nextSibling And previousSibling Method ?

// (i) ==> 

var a = document.getElementById("c").nextElementSibling;
console.log(a);


// (ii) ==> 

var a = document.getElementById("c").previousElementSibling;
console.log(a);

// (iii) ==> 

var a = document.getElementById("c").nextSibling;
console.log(a);


// (iv) ==> 

var a = document.getElementById("c").previousSibling;
console.log(a);



