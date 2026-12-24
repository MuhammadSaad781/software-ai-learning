
// ==========================================
// DAY 2 - JAVASCRIPT FUNCTIONS, ARRAYS & OBJECTS
// ==========================================


// ==========================================
// 1. FUNCTIONS
// ==========================================

// Traditional function
function calculateArea(width, height) {
    return width * height;
}

console.log(calculateArea(10, 5)); // 50


// Parameters and arguments
function multiply(a, b) {
    return a * b;
}

console.log(multiply(5, 10)); // 50


// Return vs console.log
function getTotal() {
    return 100;
}

const result = getTotal();
console.log(result); // 100


// Function scope
const name = "Saad";

function greet() {
    const message = `Hello ${name}`;
    console.log(message);
}

greet();
// console.log(message); // ReferenceError: message is local


// ==========================================
// 2. ARROW FUNCTIONS
// ==========================================

const calculateDiscount = (price, discount) =>
    price - (price * discount / 100);

const isAdult = (age) => age >= 18;

console.log(calculateDiscount(200, 15)); // 170
console.log(isAdult(27)); // true


// ==========================================
// 3. DEFAULT PARAMETERS
// ==========================================

const calculatePrice = (price, tax = 10) => {
    return price + (price * tax / 100);
};

console.log(calculatePrice(100));     // 110
console.log(calculatePrice(100, 20)); // 120


// ==========================================
// 4. ARRAYS
// ==========================================

// Creating an array
const skills = [
    "JavaScript",
    "React",
    "React Native",
    "Node.js",
    "Python"
];

// Accessing elements (index starts at 0)
console.log(skills[0]); // JavaScript
console.log(skills[1]); // React
console.log(skills[2]); // React Native

// Array length
console.log(skills.length); // 5

// Updating an element
skills[4] = "TypeScript";

console.log(skills);


// ==========================================
// 5. ADDING AND REMOVING ELEMENTS
// ==========================================

const languages = ["JavaScript", "Python"];

// Add to the end
languages.push("TypeScript");

// Remove from the end
languages.pop();

// Add to the beginning
languages.unshift("Java");

// Remove from the beginning
languages.shift();

console.log(languages);


// ==========================================
// 6. SEARCHING ARRAYS
// ==========================================

const tools = ["VS Code", "Git", "Docker", "Node.js"];

// Check whether an element exists
console.log(tools.includes("Git")); // true
console.log(tools.includes("Python")); // false

// Find the index of an element
console.log(tools.indexOf("Docker")); // 2
console.log(tools.indexOf("React")); // -1


// ==========================================
// 7. SLICE VS SPLICE
// ==========================================

const originalSkills = [
    "JavaScript",
    "React",
    "Python",
    "Node.js"
];

// slice() creates a new array without changing original
const selectedSkills = originalSkills.slice(1, 3);

console.log(selectedSkills); // ["React", "Python"]
console.log(originalSkills); // Original unchanged


// splice() modifies the original array
const editableSkills = [
    "JavaScript",
    "React",
    "Python",
    "Node.js"
];

editableSkills.splice(1, 2);

console.log(editableSkills); // ["JavaScript", "Node.js"]


// ==========================================
// 8. MAP()
// ==========================================

// Creates a new array by transforming elements

const numbers = [1, 2, 3, 4];

const doubled = numbers.map(number => number * 2);

console.log(doubled); // [2, 4, 6, 8]
console.log(numbers); // Original unchanged


// ==========================================
// 9. FILTER()
// ==========================================

// Creates a new array containing matching elements

const ages = [16, 22, 14, 30, 18];

const adults = ages.filter(age => age >= 18);

console.log(adults); // [22, 30, 18]
console.log(ages); // Original unchanged


// ==========================================
// 10. FIND()
// ==========================================

// Returns the first matching element

const scores = [5, 12, 18, 25, 30];

const firstMatch = scores.find(score => score > 15);

console.log(firstMatch); // 18


// ==========================================
// 11. FOREACH()
// ==========================================

// Executes a function for every array element
// Does not return a new array

const prices = [100, 200, 300];

const forEachResult = prices.forEach(price => {
    console.log(price * 2);
});

// 200
// 400
// 600

console.log(forEachResult); // undefined


// ==========================================
// 12. JAVASCRIPT OBJECTS
// ==========================================

// An object stores data as key-value pairs.

const user = {
    name: "Saad",
    age: 27,
    country: "Italy",
    isLearningAI: true
};

// Accessing object properties

console.log(user.name); // Saad
console.log(user.age); // 27
console.log(user.country); // Italy

// Another way: bracket notation

console.log(user["name"]); // Saad
console.log(user["age"]); // 27


// ==========================================
// 13. ADDING AND UPDATING OBJECT PROPERTIES
// ==========================================

// Updating an existing property

user.age = 28;

// Adding a new property

user.email = "saad@example.com";

console.log(user);


// ==========================================
// 14. REMOVING OBJECT PROPERTIES
// ==========================================

delete user.email;

console.log(user);


// ==========================================
// 15. OBJECT METHODS
// ==========================================

// A function stored inside an object is called a method.

const person = {
    name: "Saad",
    age: 27,

    greet: function() {
        return `Hello, my name is ${this.name}`;
    }
};

console.log(person.greet()); // Hello, my name is Saad


// ==========================================
// 16. OBJECTS INSIDE ARRAYS
// ==========================================

// Very common when working with APIs and React.

const users = [
    {
        name: "Saad",
        age: 27,
        role: "Developer"
    },
    {
        name: "Ali",
        age: 22,
        role: "Designer"
    },
    {
        name: "Ahmed",
        age: 30,
        role: "Engineer"
    }
];

// Accessing an object inside an array

console.log(users[0].name); // Saad
console.log(users[1].role); // Designer

// Using map with objects

const userNames = users.map(user => user.name);

console.log(userNames); // ["Saad", "Ali", "Ahmed"]

// Using filter with objects

const experiencedUsers = users.filter(user => user.age >= 25);

console.log(experiencedUsers);

// Using find with objects

const selectedUser = users.find(user => user.name === "Ali");

console.log(selectedUser);


// ==========================================
// END OF DAY 2 JAVASCRIPT NOTES
// ==========================================
