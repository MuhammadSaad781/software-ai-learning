
// ==========================================
// DAY 4: JAVASCRIPT LOOPS
// ==========================================


// 1. FOR LOOP
// Uses an index to access array elements.

const skills = [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "TypeScript"
];

for (let i = 0; i < skills.length; i++) {
    console.log("Skill:", skills[i]);
}


// 2. FOR...OF LOOP
// Iterates directly over array values.

for (const skill of skills) {
    console.log("My skill:", skill);
}


// 3. FOR...IN LOOP
// Iterates over object property keys.

const developer = {
    name: "Saad",
    age: 27,
    country: "Italy",
    profession: "Software Engineer"
};

for (const key in developer) {
    console.log(`${key}: ${developer[key]}`);
}


// 4. BREAK
// Stops the entire loop when the condition is met.

const technologies = [
    "JavaScript",
    "React",
    "Node.js",
    "Python"
];

for (const technology of technologies) {
    if (technology === "Node.js") {
        break;
    }

    console.log(technology);
}


// 5. CONTINUE
// Skips the current iteration and continues the loop.

const numbers = [1, 2, 3, 4, 5, 6];

for (const number of numbers) {
    if (number % 2 === 0) {
        continue;
    }

    console.log(number);
}


// 6. FOR...OF WITH IF CONDITIONS
// Print only active developers.

const developers = [
    { name: "Saad", experience: 5, active: true },
    { name: "Ali", experience: 2, active: true },
    { name: "Sara", experience: 4, active: false },
    { name: "John", experience: 6, active: true }
];

for (const developer of developers) {
    if (developer.active === true) {
        console.log(developer.name);
    }
}


// 7. FOR...OF WITH MULTIPLE CONDITIONS
// Print active developers with at least 4 years of experience.

for (const developer of developers) {
    if (
        developer.active === true &&
        developer.experience >= 4
    ) {
        console.log(developer.name);
    }
}


// 8. MAP
// Creates a new array by transforming every element.

const prices = [100, 200, 300, 400];

const doubledPrices = prices.map(price => price * 2);

console.log(doubledPrices);


// 9. FILTER
// Creates a new array containing matching elements.

const experiencedDevelopers = developers.filter(
    developer => developer.experience >= 4
);

console.log(experiencedDevelopers);


// 10. FOREACH
// Executes a function for every array element.

skills.forEach(skill => {
    console.log("Technology:", skill);
});


// ==========================================
// QUICK REFERENCE
// ==========================================
//
// for          -> Loop with index control
// for...of     -> Iterate over values
// for...in     -> Iterate over object keys
// break        -> Stop the loop
// continue     -> Skip current iteration
// forEach()    -> Perform an action for each item
// map()        -> Transform array elements
// filter()     -> Select matching elements
//
