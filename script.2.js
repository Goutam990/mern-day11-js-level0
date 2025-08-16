
// Default value undefined
/*
console.log(IamCalledBefore_dec)
var IamCalledBefore_dec = 10;     
*/


// var case - re-declartion possible -- more flexible in terms of re-declaraion/ updation
/*
var phla = 1;
var phla = 2;
console.log(phla)
*/

//var case - redeclare + updation both possiblevar x = 1 
/* 
var y = 20
	 y = 30
	console.log(y)
*/

// let case - re-declaratin not possible -- more strict
/*
let dusra = 3
let dusra = 4
console.log(dusra)
*/

//let case - update kr skte h same varible ko but redeclare nhi 
/*
let x = 10;
console.log(x)
x = 90
console.log(x)
*/

//const case - variable declartion + immediate initialization is must 
/*
const x = 20
console.log(x)
*/

// (var + let ) CASE : Not necessary immediate initilization
/*
var a
let b
a = 200
console.log(a);
b = 300
console.log(b)
*/

//typeof()
/*
typeof() -- usefull in 1)variable type cheaking 2)validation-chk input type nd prevent bugs

let name = "Goutam"
console.log(typeof(name));
*/


// boolean value
/*
x = true
console.log(typeof (x)) 
*/


// type coersion -- to perform some operation .one d.t converts to another d.t in js
/*
let n1 = 2
let n2 = "2"
console.log(n1 + n2)
*/
