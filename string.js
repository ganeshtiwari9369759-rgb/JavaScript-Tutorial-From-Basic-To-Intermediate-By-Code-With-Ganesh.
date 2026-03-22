// 1 ==> 

var str = "JavaScript is a Great Language";
var a = str.length;
console.log(a);


// 2 ==> 

var str = "JavaScript is a Great Language";
var a = str.toLowerCase();
console.log(a);


// 3 ==> 

var str = "JavaScript is a Great Language";
var a = str.toUpperCase();
console.log(a);


// 4 ==> 

var str = "JavaScript is a Great Language";
var a = str.includes("is");
console.log(a);


// 5 ==> 

var str = "JavaScript is a Great Language";
var a = str.startsWith("JavaScript");
console.log(a);



// 6 ==> 

var str = "JavaScript is a Great Language";
var a = str.endsWith("Language");
console.log(a);


// 7 ==> 

var str = "JavaScript is a Great Language";
var a = str.search("JavaScript");
console.log(a);


// 8 ==> 

var str = "JavaScript is a Great is Language";
var a = str.match(/is/g);
console.log(a);


// 9 ==> 

var str = "JavaScript is a Great is Language";
var a = str.indexOf("is");
console.log(a);


// 10 ==> 

var str = "JavaScript is a Great is Language";
var a = str.lastIndexOf("is");
console.log(a);


// 11 ==> 

var str = "JavaScript is a Great is Language";
var a = str.replace("is", "are");
console.log(a);


// 12 ==> 

var str = "    JavaScript is a Great is Language    ";
var a = str.trim();
console.log(a);


// 13 ==> 

var str = "JavaScript is a Great is Language";
var a = str.charAt(3);
console.log(a);



// 14 ==> 

var str = "JavaScript is a Great is Language";
var a = str.charCodeAt(3);
console.log(a);


// 15 ==> 


var a = String.fromCharCode(97);
console.log(a);



// 16 ==> 

var str = "JavaScript is a Great Language ";
var str2 = "PHP is also a Great Language";
var a = str.concat(str2);
console.log(a);


// 17 ==> 

var str = "JavaScript is a Great is Language";
var a = str.split(" ");
console.log(a);



// 18 ==> 

var str = "JavaScript is a Great is Language ";
var a = str.repeat(2);
console.log(a);


// 19 ==> 

var str = "JavaScript is a Great is Language";
var a = str.slice(0,6);
console.log(a);


// 20 ==> 

var str = "JavaScript is a Great is Language";
var a = str.substr(2);
console.log(a);


// 21 ==> 

var str = "JavaScript is a Great is Language";
var a = str.substring(3,5);
console.log(a);


// 22 ==> 

var str =50;
var a = str.toString();
console.log(a+20);


// 23 ==> 

var str = "JavaScript is a Great is Language";
var a = str.valueOf();
console.log(a);