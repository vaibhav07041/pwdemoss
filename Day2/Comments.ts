// console.log("Welcome"); // semi colon (;) is not mandatory in TypeScript & JavaScript.
// console.log("Welcome"); // shortcut to comment code is ctrl + / & for un-commenting same ctrl+/


// Shortcut for bulk comment is Alt+Shift+A. Select the multiple code line and hit Alt+Shift+A

/* console.log("Welcome"); 
console.log("Welcome");
console.log("Welcome");
console.log("Welcome"); */


// 1. Diff between the var, let & const based on the scope.
/*
function scopeDiff()
{
if(true)
{
    var numb1 = 10;
    let numb2= 20;
    const numb3= 30;

    console.log(numb1);
    console.log(numb2);
    console.log(numb3);

}
    console.log(numb1); // can access inside a function : Functional scope
    console.log(numb2); // cannot access outside a block : Block scope
    console.log(numb3); // cannot access outside a block : Block scope.
}
scopeDiff()
*/

// 2. Declaration/ Value assignment
// Example1: var can be declared without initialization

/*var x; // This is declaration. We have just declared a variable
console.log(x);
x= 10; // This is called initialization. assigning a value to variable.
*/
// Example2= let can be declared without initialization.

/* let y; // This is declaration. We have just declared a variable
console.log(y);
y= 20;
console.log(y); */

// Example 3= const must be initiialized at the time of declaration.

// const z; : Incorrect
/* const z=10; // Correct
console.log(z); */

// 5. Hoisting

/* console.log(a); // Undefined is printed
var a= 10;
console.log(a); // 10 is printed. */


console.log(a); // for let & const cannot access "a" before initialization
let a= 10;
console.log(a); // 10 is printed.



