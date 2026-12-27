
/*
====================================================
JAVASCRIPT INTERVIEW PREPARATION
TOPICS: SCOPE, HOISTING AND CLOSURES
====================================================

1. SCOPE
---------

Scope determines where a variable can be accessed.

Types of scope:

- Global Scope: Variables declared outside functions
  and blocks (depending on declaration type).

- Function Scope: Variables declared with var inside
  a function are accessible throughout that function.

- Block Scope: Variables declared with let and const
  inside {} are accessible only within that block.


2. GLOBAL AND LOCAL SCOPE
--------------------------

Global variables can be accessed inside functions.

Local variables are accessible only within their
declared function or block.

Example:
*/

let globalName = "Saad";

function greetUser() {
    let message = "Hello";

    console.log(globalName); // Saad
    console.log(message);    // Hello
}

greetUser();

console.log(globalName); // Saad

// console.log(message);
// ReferenceError: message is not defined


/*
3. VARIABLE SHADOWING
----------------------

When a local variable has the same name as an outer
variable, the local variable takes priority within
its scope.
*/

let age = 27;

function checkAge() {
    let age = 30;
    console.log(age); // 30
}

checkAge();

console.log(age); // 27


/*
4. var vs let vs const
-----------------------

var:
- Function-scoped.
- Can be redeclared.
- Can be reassigned.
- Hoisted and initialized with undefined.

let:
- Block-scoped.
- Cannot be redeclared in the same scope.
- Can be reassigned.
- Hoisted but inaccessible before initialization.

const:
- Block-scoped.
- Cannot be redeclared in the same scope.
- Cannot be reassigned.
- Hoisted but inaccessible before initialization.

Important:
const objects and arrays can still be mutated.
*/


// Example: Block scope

function scopeExample() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a); // 10

    // console.log(b); // ReferenceError
    // console.log(c); // ReferenceError
}

scopeExample();


/*
5. HOISTING
------------

Hoisting is JavaScript's behaviour of processing
declarations before executing the code.

var declarations are hoisted and initialized
with undefined.

let and const declarations are hoisted but remain
in the Temporal Dead Zone (TDZ) until initialized.

Function declarations are hoisted with their
function bodies.
*/


// Example 1: var hoisting

console.log(varExample); // undefined
var varExample = 10;


// Example 2: let hoisting

// console.log(letExample);
// ReferenceError: Cannot access before initialization

let letExample = 20;


// Example 3: Function declaration hoisting

sayHello();

function sayHello() {
    console.log("Hello!");
}


// Example 4: Local var shadows global var

var x = 10;

function example() {
    var x;

    console.log(x); // undefined

    x = 20;
}

example();


/*
6. TEMPORAL DEAD ZONE (TDZ)
----------------------------

The TDZ is the period between entering a scope and
the initialization of a let or const variable.

Accessing that variable before initialization
causes a ReferenceError.

typeof also throws a ReferenceError when accessing
a let or const variable inside its TDZ.
*/


/*
7. SCOPE CHAIN
---------------

JavaScript searches for a variable in this order:

1. Current scope
2. Enclosing scope
3. Outer enclosing scope
4. Global scope

It stops when it finds the variable.
*/

let globalValue = 100;

function outerFunction() {
    let outerValue = 50;

    function innerFunction() {
        console.log(outerValue); // 50
        console.log(globalValue); // 100
    }

    innerFunction();
}

outerFunction();


/*
8. CLOSURES
------------

A closure is created when an inner function retains
access to variables from its outer lexical scope,
even after the outer function has finished executing.

Closures allow functions to remember and use
variables from their original environment.
*/


// Example 1: Basic closure

function outer() {
    let name = "Saad";

    function inner() {
        console.log(name);
    }

    return inner;
}

const result = outer();

result(); // Saad


// Example 2: Counter using closure

function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter = createCounter();

counter(); // 1
counter(); // 2
counter(); // 3


// Example 3: Independent closures

function createIndependentCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter1 = createIndependentCounter();
const counter2 = createIndependentCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2

console.log(counter2()); // 1
console.log(counter2()); // 2


// Example 4: Closures with different values

function createUserGreeting(name) {
    return function () {
        return `Hello ${name}`;
    };
}

const user1 = createUserGreeting("Saad");
const user2 = createUserGreeting("Ali");

console.log(user1()); // Hello Saad
console.log(user2()); // Hello Ali


/*
9. CLOSURES FOR DATA PRIVACY
-----------------------------

Closures can be used to keep variables private.

An external function cannot directly access
private variables, but returned inner functions
can read and modify them.

This is an example of data encapsulation.
*/


// Practical example: User Profile

function createUser(name, email) {

    // Private variables
    let newName = name;
    let newEmail = email;

    return {

        // Access private name
        getName() {
            return newName;
        },

        // Access private email
        getEmail() {
            return newEmail;
        },

        // Update private email
        updateEmail(email) {
            newEmail = email;
        }
    };
}


// Create a user
const user = createUser("Saad", "saad@gmail.com");

// Get user information
console.log(user.getName());  // Saad
console.log(user.getEmail()); // saad@gmail.com

// Update email
user.updateEmail("newemail@gmail.com");

console.log(user.getEmail()); // newemail@gmail.com

// Private variables are not object properties
console.log(user.newName);  // undefined
console.log(user.newEmail); // undefined


/*
====================================================
INTERVIEW REVISION
====================================================

Q1. What is scope?
Answer: Scope determines where variables can be
accessed in JavaScript.

Q2. Difference between var, let and const?
Answer:
var is function-scoped.
let and const are block-scoped.

Q3. What is hoisting?
Answer: JavaScript processes declarations before
executing code. var is initialized with undefined,
while let and const remain in the TDZ until initialized.

Q4. What is variable shadowing?
Answer: A variable declared in an inner scope with
the same name as an outer variable takes priority
inside the inner scope.

Q5. What is the scope chain?
Answer: JavaScript searches the current scope first,
then moves through enclosing scopes until it finds
the variable or reaches the global scope.

Q6. What is a closure?
Answer: An inner function retains access to variables
from its outer lexical scope even after the outer
function has finished executing.

Q7. What are practical uses of closures?
Answer:
- Data privacy
- Encapsulation
- Maintaining state
- Function factories
- Callbacks and event handlers

Q8. Do separate closure instances share variables?
Answer: Not when each is created through a separate
call to the outer function. Each call creates its
own lexical environment.

====================================================
END
====================================================
*/
