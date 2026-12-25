const text = "   I am learning Full Stack Development with JavaScript   ";

const cleanedText = text.trim();
const upperText = cleanedText.toUpperCase();
const lowerText = cleanedText.toLocaleLowerCase();

const characterCount = cleanedText.length;
const words = cleanedText.split(" ");
const wordCount = words.length;

const hasJavaScript = cleanedText.includes("JavaScript");
const updatedText = cleanedText.replace("JavaScript","Python");

console.log(`Cleaned text: ${cleanedText}`);
console.log(upperText);
console.log(lowerText);
console.log(`Character Count: ${characterCount}`);
console.log(`Word Count: ${wordCount}`);
console.log(`JavaScript exists: ${hasJavaScript}`);
console.log("Updated Text: "+ updatedText);
