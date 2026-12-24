const developer = {
    name: "Saad",
    age: 27,

    skills: ["JavaScript", "React", "Node.js"],

    address: {
        city: "Catania",
        country: "Italy"
    },

    introduce() {
        return `I am ${this.name} from ${this.address.city}.`;
    }
};

console.log(developer.introduce());
console.log(developer.skills[1]);

developer.skills.push("Python");
developer.age = 28;

console.log(developer);