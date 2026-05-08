// Arrow functions
//syntax

function sayHello() {
    console.log("Hello");
}
sayHello();

//arrow function syntax
const sayHelloArrow = () => {
    console.log("Hello from arrow function");
}
sayHelloArrow();

// const add = (a, b) => {
//     return a + b;
// }

const add = (a, b) => a + b; // One liner arrow function 
console.log(add(2, 3));
//This is more cleaner approach.

const addNumbers = (a, b) => {
    console.log(arguments); //arguments is an array-like object that contains the arguments passed to the function
}
//No arguments in arrow functions.
//arguments keyword

//in arrow fucntion first initialize the arguments and then call the function.
//hoisting


const obj={
    value=20,
    myFunction: function() {
        console.log(this.value);
    }
}
obj.myFunction();

//normal function this point caller
//arrow function scope global
//important
//this keyword
//these are the basic differences between normal functions and arrow functions