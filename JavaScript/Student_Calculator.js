
// ========================================
// PERSONAL EXPENSE CALCULATOR
// ========================================

// 1. Variables

const personName = "Saad";
const monthlyBudget = 1000;

let rent = 450;
let food = 250;
let transport = 80;
let entertainment = 120;

// 2. Calculate expenses

const totalExpenses = rent + food + transport + entertainment;

const remainingBudget = monthlyBudget - totalExpenses;

const percentageBudget = (totalExpenses / monthlyBudget) * 100;

// 3. Check budget status

let budgetStatus;

if (totalExpenses <= monthlyBudget) {
    budgetStatus = "In Budget";
} else {
    budgetStatus = "Over Budget";
}

// 4. Determine spending level

let spendingStatus;

if (percentageBudget >= 80) {
    spendingStatus = "High Spending";
} else if (percentageBudget >= 50) {
    spendingStatus = "Moderate Spending";
} else {
    spendingStatus = "Low Spending";
}

// 5. Display expense report

console.log("========== EXPENSE REPORT ==========");

console.log(`Name: ${personName}`);
console.log(`Monthly Budget: ${monthlyBudget} EUR`);

console.log("------------------------------------");

console.log(`Rent: ${rent} EUR`);
console.log(`Food: ${food} EUR`);
console.log(`Transport: ${transport} EUR`);
console.log(`Entertainment: ${entertainment} EUR`);

console.log("------------------------------------");

console.log(`Total Expenses: ${totalExpenses} EUR`);
console.log(`Remaining Budget: ${remainingBudget} EUR`);
console.log(`Budget Used: ${percentageBudget.toFixed(2)}%`);

console.log(`Budget Status: ${budgetStatus}`);
console.log(`Spending Status: ${spendingStatus}`);

console.log("====================================");
