
// DAY 3 — JAVASCRIPT STRINGS

// 1. String declaration
const firstName = "Saad";
const country = "Italy";
const greeting = `Hello, welcome to ${country}`;

console.log("1. String declaration:");
console.log(firstName, country, greeting);


// 2. String length
const language = "JavaScript";

console.log("\n2. String length:");
console.log(language.length); // 10


// 3. Character access and indexing
console.log("\n3. Character access:");
console.log(language[0]);     // J
console.log(language[1]);     // a
console.log(language.at(-1)); // t
console.log(language.at(-2)); // p


// 4. String slicing
const word = "Programming";

console.log("\n4. String slicing:");
console.log(word.slice(0, 4)); // Prog
console.log(word.slice(4, 8)); // ramm
console.log(word.slice(-3));   // ing


// 5. includes(), startsWith(), endsWith()
const message = "I am learning JavaScript";

console.log("\n5. Searching strings:");
console.log(message.includes("JavaScript")); // true
console.log(message.includes("Python"));     // false
console.log(message.startsWith("I am"));     // true
console.log(message.endsWith("JavaScript")); // true

// String searches are case-sensitive
console.log(message.includes("javascript")); // false


// 6. Changing letter case
const name = "Muhammad Saad";

console.log("\n6. Changing letter case:");
console.log(name.toUpperCase()); // MUHAMMAD SAAD
console.log(name.toLowerCase()); // muhammad saad


// 7. Removing unnecessary spaces
const email = "   SAAD@GMAIL.COM   ";

console.log("\n7. Removing spaces:");
console.log(email.trim());      // SAAD@GMAIL.COM
console.log(email.trimStart()); // SAAD@GMAIL.COM
console.log(email.trimEnd());   // SAAD@GMAIL.COM


// 8. Replacing text
const oldMessage = "I love Python";

console.log("\n8. Replacing text:");
console.log(oldMessage.replace("Python", "JavaScript"));

const phone = "123-456-789";

console.log(phone.replace("-", " "));    // 123 456-789
console.log(phone.replaceAll("-", " ")); // 123 456 789


// 9. Splitting a string into an array
const skillsText = "React,Node.js,Python";
const skillsArray = skillsText.split(",");

console.log("\n9. Splitting:");
console.log(skillsArray);


// 10. Joining an array into a string
console.log("\n10. Joining:");
console.log(skillsArray.join(" | "));
// React | Node.js | Python


// 11. Combining array and string methods
const rawSkills = " React,Node.js,Python,React ";

const cleanedSkills = rawSkills.trim().split(",");

const upperCaseSkills = cleanedSkills.map(skill => skill.toUpperCase());

console.log("\n11. Combining methods:");
console.log(upperCaseSkills);
console.log(upperCaseSkills.includes("PYTHON")); // true
console.log(upperCaseSkills.join(" | "));


// 12. Template literals
const developerName = "Saad";
const skill = "React";

const profileMessage = `${developerName} is learning ${skill}.`;

console.log("\n12. Template literals:");
console.log(profileMessage);


// 13. String immutability
let username = "Saad";

// This does not change the original string
username[0] = "B";

console.log("\n13. String immutability:");
console.log(username); // Saad

// Reassigning the variable is allowed
username = "Muhammad";

console.log(username); // Muhammad


// 14. Practical exercise — clean a username
const rawName = "   mUhAmMaD sAaD   ";

let result = rawName.trim();
result = result.toLowerCase();
result = result.replace("muhammad", "saad");
result = result.toUpperCase();

console.log("\n14. Username cleaning:");
console.log(`Cleaned username: ${result}`);
// Cleaned username: SAAD SAAD
