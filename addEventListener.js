// 1 ==> JavaScripts addEventListener ?

document.getElementById("header").onclick = abc;
function abc() {
    document.getElementById("header").style.background = "green";
}



// 2 ==> JavaScripts addEventListener ?

document.getElementById("header").addEventListener("click", abc);
function abc() {
    document.getElementById("header").style.background = "red";
}


// 3 ==> JavaScripts addEventListener ?

document.getElementById("header").addEventListener("mouseenter", abc);
function abc() {
    document.getElementById("header").style.background = "blue";
}


// 4 ==> JavaScripts addEventListener ?

document.getElementById("header").addEventListener("mouseenter", abc);
document.getElementById("header").addEventListener("click", function () {
    document.getElementById("header").style.border = "5px solid black";

});

function abc() {
    document.getElementById("header").style.background = "blue";
    document.getElementById("header").style.color = "white";
}



// 5 ==> JavaScripts addEventListener ?

document.getElementById("header").addEventListener("click", abc);
document.getElementById("header").addEventListener("click", function () {
    document.getElementById("header").style.border = "10px solid black";

});

function abc() {
    document.getElementById("header").style.background = "green";
    document.getElementById("header").style.color = "red";
}


// 6 ==> JavaScripts addEventListener  ?

document.getElementById("header").addEventListener("click", function () {
    this.style.border = "10px solid black";

});




// 7 ==> JavaScripts addEventListener  useCapture(true,false) ?

document.querySelector("#inner").addEventListener("click", function () {
    alert("Hello I am an Inner Div");
}, false);
document.querySelector("#outer").addEventListener("click", function () {
    alert("Hello I am an outer Div");
}, true);



// 8 ==> JavaScripts addEventListener ?

document.getElementById("header").addEventListener("mouseleave", abc);
document.getElementById("header").addEventListener("click", xyz);

function abc() {
    document.getElementById("header").style.background = "yellow";

}
function xyz() {
    document.getElementById("header").removeEventListener("mouseleave", abc);

}
