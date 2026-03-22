// 1 ==> DOM Styling in js ?

// (i) ==>

var a;
a = document.querySelector("#header").style.border;
console.log(a);

// (ii) ==>

var a;
a = document.querySelector("#header").style.color;
console.log(a);


// (iii) ==>

var a;
document.querySelector("#header").style.backgroundColor = "green";
a = document.querySelector("#header").style.color;
console.log(a);


// (iv) ==>

var a;
document.querySelector("#header").className = "abc xyz";
a = document.querySelector("#header").className;
console.log(a);



// (v) ==>

var a;
document.querySelector("#header").classList = "abc xyz efg";
a = document.querySelector("#header").className;
console.log(a);


// (vi) ==>

var a;
document.querySelector("#header").classList = "abc xyz efg";
a = document.querySelector("#header").classList;
console.log(a);



// (vii) ==>

var a;
document.querySelector("#header").classList.add("xyz", "efg");
a = document.querySelector("#header").classList;
console.log(a);


// (viii) ==>

var a;
document.querySelector("#header").classList.remove("xyz", "abc");
a = document.querySelector("#header").classList;
console.log(a);