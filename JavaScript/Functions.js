const calculateArea = (width,height)=>{return width * height;}

const calculateDiscount = (price, discount) =>  price - (price * discount / 100);

const isAdult = (age) => age >= 18;

const greet = (name = "Guest") => {
    return `Hello, ${name}!`;
};


const calculatePrice = (price, tax = 10)=>{
    return`${price}+${tax}`
}
console.log(greet("Fajar"));
console.log(greet());
console.log(calculateArea(10, 5));
console.log(calculateDiscount(500, 15));
console.log(isAdult(20));
console.log(isAdult(16));