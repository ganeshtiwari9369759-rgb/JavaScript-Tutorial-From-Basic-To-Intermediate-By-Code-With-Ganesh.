// 1 ==> JavaScripts Key Events ?

var a = document.querySelector("#box");
a.addEventListener("click", function (e) {
    console.clear();
    var ctrl = e.ctrlKey;
    if (ctrl) {
        console.log("You Pressed Control Key");
    }
    else {
        console.log("You Are Not Pressed Control Key");
    }
    var shift = e.shiftKey;
    if (shift) {
        console.log("You Pressed Shift Key");
    }
    else {
        console.log("You Are Not Pressed Shift Key");
    }
    var meta = e.metaKey;
    if (meta) {
        console.log("You Pressed meta Key");
    }
    else {
        console.log("You Are Not Pressed meta Key");
    }
    var alt = e.altKey;
    if (alt) {
        console.log("You Pressed alt Key");
    }
    else {
        console.log("You Are Not Pressed alt Key");
    }
});


// 2 ==> JavaScripts Key events using the switch case ?


var a = document.querySelector("#box");
a.addEventListener("click", function (e) {
    console.clear();
    var k;
    switch (true) {
        case e.metaKey:
            k = "MetaKey";
            break;
        case e.altKey:
            k = "AltKey";
            break;
        case e.shiftKey:
            k = "ShiftKey";
            break;
        case e.ctrlKey:
            k = "CtrlKey";
            break;
        default:
            k = "No Key Pressed";
            break;
    }
    console.log(k);
});