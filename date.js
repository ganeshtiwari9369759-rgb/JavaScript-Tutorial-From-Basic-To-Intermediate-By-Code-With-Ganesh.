// 1 ==> Date Get() in js ?

// (i) ==> 

var a = new Date();
document.writeln(a, "<br><hr>");


// (ii) ==> 

var a = new Date();
document.writeln(a.toDateString(), "<br><hr>");


// (iii) ==> 

var a = new Date();
document.writeln(a.getDate(), "<br><hr>");


// (iv) ==> 

var a = new Date();
document.writeln(a.getFullYear(), "<br><hr>");


// (v) ==> 

var a = new Date();
document.writeln(a.getMonth(), "<br><hr>");


// (vi) ==> 

var a = new Date();
document.writeln(a.getDay(), "<br><hr>");


// (vii) ==> 

var a = new Date();
document.writeln(a.getHours(), "<br><hr>");



// (viii) ==> 

var a = new Date();
document.writeln(a.getMinutes(), "<br><hr>");




// (ix) ==> 

var a = new Date();
document.writeln(a.getSeconds(), "<br><hr>");


// (x) ==> 

var a = new Date();
document.writeln(a.getMilliseconds(), "<br><hr>");




// 2 ==> Date set() in js ?

// (i) ==> 

var a = new Date();
a.setDate(20);
document.writeln(a, "<br><hr>");



// (ii) ==> 

var a = new Date();
a.setFullYear(2026);
document.writeln(a, "<br><hr>");


// (iii) ==> 

var a = new Date();
a.setMonth(2);
document.writeln(a, "<br><hr>");


// (iv) ==> 

var a = new Date();
a.setHours(20);
document.writeln(a, "<br><hr>");


// (v) ==> 

var a = new Date();
a.setMinutes(20);
document.writeln(a, "<br><hr>");


// (vi) ==> 

var a = new Date();
a.setSeconds(20);
document.writeln(a, "<br><hr>");



// (vii) ==> 

var a = new Date();
a.setMilliseconds(20);
document.writeln(a, "<br><hr>");


// (viii) ==> Wap To Print The Real Time Example By using The Date in js ?

var a = new Date();
document.writeln(a.getDate() + "/" + a.getMonth() + "/" + a.getFullYear());