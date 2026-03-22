// 1 ==> JavaScripts Objects

var a = {
    name: "Ganesh",
    age: 21,
    state: "U.P"
};
console.log(a);
console.log(a.name);
console.log(a.age);
console.log(a.state);


// 2 ==> JavaScripts Array Inside  The Objects

var a = {
    name: "Ganesh",
    age: 21,
    state: "U.P",
    fav: ["Dhoom", "Sholey", "Hum"]
};
console.log(a);
console.log(a.name);
console.log(a.age);
console.log(a.state);
console.log(a.fav);
console.log(a.fav[0]);
console.log(a.fav[1]);
console.log(a.fav[2]);



// 3 ==> JavaScripts Functions Inside  The Objects

var a = {
    name: "Ganesh",
    age: 21,
    state: "U.P",
    fav: ["Dhoom", "Sholey", "Hum"],
    salary: function () {
        return 25000;
    },
    fullName: function () {
        return this.name;
    },
};
console.log(a);
console.log(a.name);
console.log(a.age);
console.log(a.state);
console.log(a.fav);
console.log(a.fav[0]);
console.log(a.fav[1]);
console.log(a.fav[2]);
console.log(a.salary());
console.log(a.fullName());



// 4 ==> JavaScripts Objects Inside  The Objects

var a = {
    name: "Ganesh",
    age: 21,
    state: "U.P",
    fav: ["Dhoom", "Sholey", "Hum"],
    salary: function () {
        return 25000;
    },
    fullName: function () {
        return this.name;
    },
    living: {
        'city': "Banda",
        'State': "U.P"
    }
};
console.log(a);
console.log(a.name);
console.log(a.age);
console.log(a.state);
console.log(a.fav);
console.log(a.fav[0]);
console.log(a.fav[1]);
console.log(a.fav[2]);
console.log(a.salary());
console.log(a.fullName());
console.log(a.living);
console.log(a.living.city);
console.log(a.living.State);



// 5 ==> JavaScripts Create a new objects methods - II 

var a = new Object();
a.name = "Ganesh";
a.age = 21;
console.log(a);
console.log(a.name);
console.log(a.age);




// 6 ==> JavaScripts Array Of Objects ?

var a = [
    {
        name: "Ganesh",
        age: 21,
        state: "U.P"
    },
    {
        name: "Mahesh",
        age: 20,
        state: "U.P"
    },
    {
        name: "Ayush",
        age: 19,
        state: "U.P"
    }

];
console.log(a);
for (var b = 0; b < a.length; b++) {
    console.log(a[b]);
    console.log(a[b].name);
    console.log(a[b].age);
    console.log(a[b].state);
}



// 7 ==> JavaScripts Const Variables with array and objects ?

// (i) ==>
const x = 10;
console.log(x);


// // (ii) ==>
// const y=10;
// y=20
// console.log(y);


// (iii) ==>
const y = [10, 20, 30];
console.log(y);



// (iii) ==>
// const z = [10, 20, 30];
// z = [40, 50, 60]
// console.log(z);


// (iv) ==>
const z = [10, 20, 30];
z[0] = "Ganesh";
z[1] = 21;
z[2] = true;
console.log(z);



// (v) ==>
const c = { name: "Ganesh", age: 21 };
console.log(c);


// (vi) ==>
// const d = {name:"Ganesh",age:21};
// d={name:"Mahesh",age:20}
// console.log(c);


// (vii) ==>
const d = { name: "Ganesh", age: 21 };
d.name = "Mahesh";
d.age = 20
console.log(d);



// 8 ==> JavaScripts For in Loop ?

var obj = {
    name: "Ganesh",
    age: 21,
    state: "U.P"
};
for (var i in obj) {
    console.log(obj[i]);
    console.log(i + ":" + obj[i]);
}



// 9 ==> Object Methods : map() in js ?

// (i) ==>

var ages = [
    { name: "Ganesh", age: 21 },
    { name: "Mahesh", age: 20 },
    { name: "Ayush", age: 19 }
];
var b = ages.map(check);
console.log(b);
function check(x) {
    return x.name + " " + x.age;
}