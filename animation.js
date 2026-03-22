// 1 ==> JavaScripts Animation Methods ?


// (i) ==> JavaScripts setInterval() And clearInterval() ?

var a = 0;
var b = setInterval(Anim, 500);
function Anim() {
    a = a + 10;
    if (a == 200) {
        clearInterval(b);
    }
    else {
        var c = document.getElementById("test");
        c.style.marginLeft = a + "px";
        c.style.width = a + "px";
    }
}



// 2 ==> JavaScripts One Time Animation Methods ?


// (i) ==> JavaScripts setTimeout() And clearTimeout() ?

var a = setTimeout(Anim, 5000)
function Anim() {
    var b = document.getElementById("test");
    b.style.width = "500px";
}
function stopAnimation() {
    clearTimeout(a);
}
