// 1 ==> JavaScripts classList.add() ?

document.getElementById("header").addEventListener("click", abc);
function abc() {
    document.getElementById("header").classList.add("xyz", "efg");
    var a = document.getElementById("header").classList;
    console.log(a);
}


// 2 ==> JavaScripts classList.remove() ?

document.getElementById("header").addEventListener("click", abc);
function abc() {
    document.getElementById("header").classList.remove("xyz");
    var a = document.getElementById("header").classList;
    console.log(a);
}



// 3 ==> JavaScripts classList.length ?

document.getElementById("header").addEventListener("click", abc);
function abc() {
    var a = document.getElementById("header").classList.length;
    console.log(a);
}


// 4 ==> JavaScripts classList.toggle() ?

document.getElementById("header").addEventListener("click", abc);
function abc() {
    document.getElementById("header").classList.toggle("xyz");
    var a = document.getElementById("header").classList;
    console.log(a);
}



// 5 ==> JavaScripts classList.item() ?

document.getElementById("header").addEventListener("click", abc);
function abc() {
    var a = document.getElementById("header").classList.item(1);
    console.log(a);
}


// 6 ==> JavaScripts classList.contains() ?

document.getElementById("header").addEventListener("click", abc);
function abc() {
    var a = document.getElementById("header").classList.contains("xyz");
    console.log(a);
}
