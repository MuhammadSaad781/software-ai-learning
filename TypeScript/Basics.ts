let age: number = 27;
let name: string = "Saad";

function introduceDeveloper(name: string, experience: number): string {
    return `${name} has ${experience} years of experience`;
}
console.log(introduceDeveloper("Saad", 4));

function calculateSalary(monthlySalary:number, months:number):number{
    return monthlySalary*months;
}
console.log(calculateSalary(3000,12));
export {};