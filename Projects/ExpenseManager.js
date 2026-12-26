
const expenses = [
    { id: 1, title: "Monthly Rent", category: "Housing", amount: 450 },
    { id: 2, title: "Groceries", category: "Food", amount: 250 },
    { id: 3, title: "Bus Pass", category: "Transport", amount: 80 },
    { id: 4, title: "Entertainment", category: "Leisure", amount: 120 }
];

// 1. Add a new expense
function addExpense(id, title, category, amount) {
    const newExpense = { id, title, category, amount };
    expenses.push(newExpense);
}

addExpense(5, "Gym Membership", "Fitness", 35);


// 2. Display all expenses using for...of
function displayExpenses() {
    for (const expense of expenses) {
        console.log(
            `${expense.title}: €${expense.amount}`
        );
    }
}


// 3. Calculate total using reduce()
function calculateTotal() {
    return expenses.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);
}


// 4. Calculate total using for...of
function calculateTotalWithLoop() {
    let total = 0;

    for (const expense of expenses) {
        total += expense.amount;
    }

    return total;
}


// 5. Find expense by ID using find()
function getExpenseById(id) {
    const foundExpense = expenses.find(
        expense => expense.id === id
    );

    if (foundExpense) {
        return foundExpense;
    } else {
        return "Expense not found";
    }
}


// 6. Filter expenses by category
function getExpensesByCategory(category) {
    return expenses.filter(
        expense => expense.category === category
    );
}


// 7. Get expense summary using map()
function getExpenseSummary() {
    return expenses.map(
        expense => `${expense.title}: €${expense.amount}`
    );
}


// 8. Get only expense titles using map()
function getExpenseTitles() {
    return expenses.map(
        expense => expense.title
    );
}


// 9. Get titles of expenses above a given amount
// Combines filter() and map()
function getExpensiveExpenses(minAmount) {
    return expenses
        .filter(expense => expense.amount > minAmount)
        .map(expense => expense.title);
}


// 10. Display results
console.log("\n--- All Expenses ---");
displayExpenses();

console.log("\n--- Total Using reduce() ---");
console.log(calculateTotal());

console.log("\n--- Total Using for...of ---");
console.log(calculateTotalWithLoop());

console.log("\n--- Find Expense by ID ---");
console.log(getExpenseById(2));

console.log("\n--- Filter by Category: Food ---");
console.log(getExpensesByCategory("Food"));

console.log("\n--- Expense Summary ---");
console.log(getExpenseSummary());

console.log("\n--- Expense Titles ---");
console.log(getExpenseTitles());

console.log("\n--- Expenses Above €100 ---");
console.log(getExpensiveExpenses(100));
