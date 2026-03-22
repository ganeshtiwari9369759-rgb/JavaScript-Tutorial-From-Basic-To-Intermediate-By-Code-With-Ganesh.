// 1 ==> JavaScripts isEqualNode() ?

var a = document.getElementById("list-1").firstElementChild;
var b = document.getElementById("list-2").firstElementChild;
var c = a.isEqualNode(b);
console.log(c);



// 2 ==> JavaScripts isEqualNode() ?

var a = document.getElementById("list-1").firstElementChild;
var b = document.getElementById("list-2").children[0];
var c = a.isEqualNode(b);
console.log(c);



// 3 ==> JavaScripts isEqualNode() ?

var a = document.getElementById("list-1").firstElementChild;
var b = document.getElementById("list-2").children[1];
var c = a.isEqualNode(b);
console.log(c);