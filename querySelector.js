// 1 ==> Dom querySelector() in js ?


// (i) ==>

var a;
document.querySelector("#header");
a = document.querySelector(".list");
console.log(a);

// (ii) ==>

var a;
document.querySelector("#header").innerHTML = "<h1>Hello World</h1>";
a = document.querySelector(".list");
console.log(a);




// 2 ==> Dom querySelectorAll() in js ?


// (i) ==>

var a;
document.querySelector("#header");
a = document.querySelectorAll(".list");
console.log(a);

// (ii) ==>

var a;
document.querySelector("#header").innerHTML = "<h1>Hello World</h1>";
a = document.querySelectorAll(".list")[1].innerHTML;
console.log(a);