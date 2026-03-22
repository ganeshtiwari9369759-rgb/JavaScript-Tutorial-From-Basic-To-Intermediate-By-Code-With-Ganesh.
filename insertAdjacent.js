// 1 ==> JavaScripts DOM insertAdjacentElement Methods ?

var a = document.createElement("h2");
var b = document.createTextNode("Hello Ganesh");
a.appendChild(b);
var c = document.getElementById("test");
c.insertAdjacentElement("beforebegin", a);
c.insertAdjacentElement("afterbegin", a);
c.insertAdjacentElement("beforeend", a);
c.insertAdjacentElement("afterend", a);



// 2 ==> JavaScripts DOM insertAdjacentHTML Methods ?


var a = document.getElementById("test");
var b = "<h2>This is a Heading in Html</h2>";
a.insertAdjacentHTML("beforebegin", b);
a.insertAdjacentHTML("afterbegin", b);
a.insertAdjacentHTML("beforeend", b);
a.insertAdjacentHTML("afterend", b);



// 3 ==> JavaScripts DOM insertAdjacentText Methods ?


var a = document.getElementById("test");
var b = "This is a Heading in Html";
a.insertAdjacentText("beforebegin", b);
a.insertAdjacentText("afterbegin", b);
a.insertAdjacentText("beforeend", b);
a.insertAdjacentText("afterend", b);