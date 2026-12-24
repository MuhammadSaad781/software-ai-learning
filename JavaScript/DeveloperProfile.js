const developer = {
name:"Saad",
age:26,
country:"Italy",
profession:"Software Engineer",
skills:["JavaScript","React","React Native", "Python"],
experience:{
    years:5,
    level:"Intermediate"
},
introduce() {
return `My name is ${this.name}`;
}
}

developer.skills.push("Python");
developer.age=27;
console.log(Object.keys(developer)); 
console.log(Object.values(developer));
console.log(Object.entries(developer));

console.log(developer.hasOwnProperty("skills"));
