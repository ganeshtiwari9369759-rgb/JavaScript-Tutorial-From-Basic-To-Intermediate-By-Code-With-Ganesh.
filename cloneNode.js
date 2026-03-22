// 1 ==> Javascripts Dom cloneNode() ?

var a = document.getElementById("list1").children[1];
var b = a.cloneNode(true);
console.log(b);
document.getElementById("list2").appendChild(b);

