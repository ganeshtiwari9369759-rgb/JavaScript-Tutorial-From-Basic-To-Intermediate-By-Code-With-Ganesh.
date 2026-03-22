// 1 ==> JavaScripts Dom replaceChild() ?

var a = document.createElement("li");
var b = document.createTextNode("Ganna");
a.appendChild(b);
var c = document.getElementById("list");
var d = c.children[0];
c.replaceChild(a, d);



// 2 ==> JavaScripts Dom removeChild() ?

var a = document.getElementById("list");
var b = a.children[1];
a.removeChild(b);