// 1 ==> JavaScripts Window Open() ?


// (i) ==>

function openWindow() {
    window.open("https://google.com", "_target");
}

// (ii) ==>

function openWindow() {
    window.open("https://google.com", "_parent");
}

// (iii) ==>

function openWindow() {
    window.open("https://google.com", "", "height=200px,width=500px,left=100px,top=200px");
}


// 2 ==> JavaScripts Window close() ?

var myWindow;
function openWindow() {
    myWindow = window.open("https://google.com", "", "width=500px,height=200px,left=100px,top=200px");
}
function closeWindow() {
    myWindow.close();
}
