const expenses = [
    {
        id: 1,
        title: "Monthly Rent",
        category: "Housing",
        amount: 450
    },
    {
        id: 2,
        title: "Groceries",
        category: "Food",
        amount: 250
    },
    {
        id: 3,
        title: "Bus Pass",
        category: "Transport",
        amount: 80
    },
    {
        id: 4,
        title: "Entertainment",
        category: "Leisure",
        amount: 120
    }
];
console.log("===== EXPENSE LIST =====");

expenses.forEach((expense) => {
    console.log(`ID: ${expense.id}`);
    console.log(`Title: ${expense.title}`);
    console.log(`Category: ${expense.category}`);
    console.log(`Amount: €${expense.amount}`);
    console.log("------------------------");
});

const addExpense = (id, title, category, amount) => {
    const newExpense = {
        id: id,
        title: title,
        category: category,
        amount: amount
    };

    expenses.push(newExpense);
};
addExpense(5, "Gym Membership", "Fitness", 35);
console.log("UPDATED EXPENSES:");
console.log(expenses);
