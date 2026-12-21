const STORAGE_KEY = "expenseTrackerTransactions";

let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const transactionForm = document.getElementById("transaction-form");
const descriptionLabel = document.getElementById("description-label");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");
const categoryGroup = document.getElementById("category-group");
const categorySelect = document.getElementById("category");
const dateInput = document.getElementById("date");
const errorMessage = document.getElementById("error-message");

const totalIncomeEl = document.getElementById("total-income");
const totalExpensesEl = document.getElementById("total-expenses");
const currentBalanceEl = document.getElementById("current-balance");

const filterSelect = document.getElementById("filter-type");
const transactionList = document.getElementById("transaction-list");
const emptyState = document.getElementById("empty-state");

const saveTransactions = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

const formatCurrency = (value) => {
    return `₹${value.toFixed(2)}`;
};

function updateSummary() {
    const totalIncome = transactions
        .filter((item) => item.type === "Income")
        .reduce((sum, item) => sum + item.amount, 0);

    const totalExpenses = transactions
        .filter((item) => item.type === "Expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const balance = totalIncome - totalExpenses;

    totalIncomeEl.textContent = formatCurrency(totalIncome);
    totalExpensesEl.textContent = formatCurrency(totalExpenses);

    if (balance < 0) {
        currentBalanceEl.textContent = `-₹${Math.abs(balance).toFixed(2)}`;
        currentBalanceEl.classList.add("expense-text");
        currentBalanceEl.classList.remove("income-text");
    } else {
        currentBalanceEl.textContent = formatCurrency(balance);
        currentBalanceEl.classList.remove("expense-text");
        if (balance > 0) {
            currentBalanceEl.classList.add("income-text");
        } else {
            currentBalanceEl.classList.remove("income-text");
        }
    }
}

function deleteTransaction(id) {
    transactions = transactions.filter((item) => item.id !== id);
    saveTransactions();
    updateSummary();
    renderTransactions();
}

function renderTransactions() {
    const selectedFilter = filterSelect.value;

    let filteredTransactions = transactions;
    if (selectedFilter !== "All") {
        filteredTransactions = transactions.filter((item) => item.type === selectedFilter);
    }

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        emptyState.textContent = "No transactions yet. Add your first transaction!";
        emptyState.classList.remove("hidden");
        return;
    }

    if (filteredTransactions.length === 0) {
        emptyState.textContent = `No ${selectedFilter.toLowerCase()} transactions found.`;
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    filteredTransactions.forEach((transaction) => {
        const { id, description, amount, type, category, date } = transaction;

        const listItem = document.createElement("li");
        listItem.classList.add("transaction-item");

        if (type === "Income") {
            listItem.classList.add("income-item");
        } else {
            listItem.classList.add("expense-item");
        }

        const amountClass = type === "Income" ? "income-text" : "expense-text";
        const amountSign = type === "Income" ? "+" : "-";

        const infoDiv = document.createElement("div");
        infoDiv.classList.add("transaction-info");

        const titleEl = document.createElement("h3");
        titleEl.textContent = description;

        const metaEl = document.createElement("p");
        metaEl.classList.add("transaction-meta");

        if (type === "Income") {
            metaEl.textContent = `Source: ${description} • ${date}`;
        } else {
            metaEl.textContent = `${category} • ${date}`;
        }

        infoDiv.appendChild(titleEl);
        infoDiv.appendChild(metaEl);

        listItem.innerHTML = `
            <div class="transaction-right">
                <div class="transaction-amount-box">
                    <span class="transaction-amount ${amountClass}">
                        ${amountSign}${formatCurrency(amount)}
                    </span>
                    <span class="transaction-type-label ${amountClass}">${type}</span>
                </div>
                <button type="button" class="btn-delete">Delete</button>
            </div>
        `;
        listItem.prepend(infoDiv);

        const deleteBtn = listItem.querySelector(".btn-delete");
        deleteBtn.addEventListener("click", () => {
            deleteTransaction(id);
        });

        transactionList.appendChild(listItem);
    });
}

function updateFormFields() {
    const selectedType = typeSelect.value;

    if (selectedType === "Income") {
        descriptionLabel.textContent = "Income Source";
        descriptionInput.placeholder = "e.g., Pocket Money, Scholarship, Stipend, Freelancing, Gift";
        categoryGroup.classList.add("hidden");
        categorySelect.required = false;
        categorySelect.value = "";
    } else {
        descriptionLabel.textContent = "Description";
        descriptionInput.placeholder = "e.g., Lunch, Bus Ticket, Books";
        categoryGroup.classList.remove("hidden");
        categorySelect.required = true;
    }
}

function handleFormSubmit(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amountValue = parseFloat(amountInput.value);
    const type = typeSelect.value;
    const category = categorySelect.value;
    const date = dateInput.value;

    if (!description || !type || !date || amountInput.value.trim() === "") {
        errorMessage.textContent = "Please fill in all fields before adding a transaction.";
        return;
    }

    if (type === "Expense" && !category) {
        errorMessage.textContent = "Please select a category for your expense.";
        return;
    }

    if (isNaN(amountValue) || amountValue <= 0) {
        errorMessage.textContent = "Please enter a valid positive amount greater than 0.";
        return;
    }

    errorMessage.textContent = "";

    const newTransaction = {
        id: Date.now(),
        description: description,
        amount: amountValue,
        type: type,
        category: type === "Income" ? "" : category,
        date: date
    };

    transactions.unshift(newTransaction);

    saveTransactions();
    updateSummary();
    renderTransactions();
    transactionForm.reset();
    updateFormFields();
}

typeSelect.addEventListener("change", updateFormFields);
transactionForm.addEventListener("submit", handleFormSubmit);
filterSelect.addEventListener("change", renderTransactions);

updateFormFields();
updateSummary();
renderTransactions();
