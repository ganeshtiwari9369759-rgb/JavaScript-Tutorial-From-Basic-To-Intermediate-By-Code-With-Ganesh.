// 1 ==> JavaScripts onCut,onCopy,onPaste With Input Box?

var target = document.querySelector("#myInput");
target.addEventListener("copy", function () {
    console.clear();
    console.log("You Copied Text. ");
    target.style.backgroundColor = "red"

});
target.addEventListener("cut", function () {
    console.clear();
    console.log("You Cutt Text. ");
    target.style.backgroundColor = "green"

});
target.addEventListener("paste", function () {
    console.clear();
    console.log("You Pasted Text. ");
    target.style.backgroundColor = "yellow"

});




// 2 ==> JavaScripts onCut,onCopy,onPaste With Div Box ?

var box = document.querySelector("#box");
function copyFunction() {
    box.style.backgroundColor = "green";
    box.style.color = "yellow";
}