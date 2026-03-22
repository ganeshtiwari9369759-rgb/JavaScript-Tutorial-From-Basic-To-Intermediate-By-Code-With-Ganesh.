// 1 ==> Dom Get() in Js ?


// (i) ==> innerText in js ?
var a;
a = document.getElementById("header").innerText;
console.log(a);


// (ii) ==> innerHTML in js ?
var a;
a = document.getElementById("header").innerHTML;
console.log(a);


// (iii) ==> getAttribute("id") in js ?

var a;
a = document.getElementById("header").getAttribute("id");
console.log(a);


var a;
a = document.getElementById("header").getAttribute("style");
console.log(a);

var a;
a = document.getElementById("header").getAttribute("class");
console.log(a);



// (iv) ==> getAttributeNode("id") in js ?

var a;
a = document.getElementById("header").getAttributeNode("style");
console.log(a);

var a;
a = document.getElementById("header").getAttributeNode("style").value;
console.log(a);



// (v) ==> attributes[1] in js ?

var a;
a = document.getElementById("header").attributes[1];
console.log(a);

var a;
a = document.getElementById("header").attributes[1].value;
console.log(a);

var a;
a = document.getElementById("header").attributes[1].name;
console.log(a);





// 2 ==> Dom Set() in Js ?


// (i) ==> innerText in js ? 

var a;
document.getElementById("header").innerText = "Hello Worlds";
a = document.getElementById("header").innerHTML;
console.log(a);


// (ii) ==> innerHTML in js ? 

var a;
document.getElementById("header").innerHTML = "Hello Worlds";
a = document.getElementById("header").innerHTML;
console.log(a);



// (iii) ==> setAttribute("class","xyz") in js ? 

var a;
document.getElementById("header").setAttribute("class", "xyz");
a = document.getElementById("header").getAttribute("class");
console.log(a);



// (iv) ==> attributes[1] in js ? 

var a;
document.getElementById("header").attributes[1];
a = document.getElementById("header").getAttribute("class");
console.log(a);

var a;
document.getElementById("header").attributes[1].value;
a = document.getElementById("header").getAttribute("class");
console.log(a);


var a;
document.getElementById("header").attributes[1].value = "qwe";
a = document.getElementById("header").getAttribute("class");
console.log(a);



// (v) ==> removeAttribute("style") in js ? 

var a;
document.getElementById("header").removeAttribute("style");
a = document.getElementById("header").getAttribute("class");
console.log(a);

