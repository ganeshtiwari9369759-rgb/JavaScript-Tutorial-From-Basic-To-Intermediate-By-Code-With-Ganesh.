// 1 ==> JavaScripts DOM appendMethods ?

// (i) ==> JavaScripts Dom appendChild() ?

var a = document.createElement("h2");
var b = document.createTextNode("This is a heading");
a.appendChild(b);
console.log(a);


// (ii) ==> JavaScripts Dom appendChild() ?

var a = document.createElement("h2");
var b = document.createTextNode("This is a heading");
a.appendChild(b);
console.log(a);
document.getElementById("test").appendChild(a);



// (iii) ==> JavaScripts Dom appendChild() ?

var a = document.createElement("h2");
var b = document.createTextNode("This is a heading");
var c = document.createComment("This is a comment");
a.appendChild(b);
document.getElementById("test").appendChild(a);
document.getElementById("test").appendChild(c);
console.log(a);



// (iv) ==> JavaScripts Dom appendChild() ?

var a = document.createElement("h2");
var b = document.createTextNode("This is a heading");
a.appendChild(b);
var c = document.getElementById("test");
c.insertBefore(a, c.childNodes[0]);

