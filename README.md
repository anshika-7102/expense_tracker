# My Expense Tracker (Income & Expense Tracker)

A clean, beginner-friendly personal finance web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** for Milestone Project 1. It helps users record income and expenses, track their current balance in real time, filter transactions, and keep data saved in the browser using `localStorage`.

---

## Features

- **Summary Dashboard**: Displays **Total Income**, **Total Expenses**, and **Current Balance** (`Income - Expenses`) and updates automatically on every change.
- **Dynamic Transaction Form**:
  - Choose **Type** (`Income` or `Expense`) first.
  - When **Income** is selected, the form asks for **Income Source**, **Amount (₹)**, and **Date**, and hides the **Category** dropdown.
  - When **Expense** is selected, the form shows **Category** (`Food`, `Travel`, `Education`, `Shopping`, `Other`), **Description**, **Amount (₹)**, and **Date**.
- **Form Validation**: Checks that all required fields are filled (including Category for expenses) and that the amount is a positive number greater than zero, showing clear inline error messages.
- **Color-Coded Transaction List**: Highlights Income entries in green (`+`) showing their **Source**, and Expense entries in red (`-`) showing their **Category**, with a **Delete** button for each item.
- **Filter by Type**: Filter transactions by **All**, **Income**, or **Expense**.
- **Empty State Message**: Displays `"No transactions yet. Add your first transaction!"` when no entries exist.
- **Persistent Storage**: Saves transactions in `localStorage` so data remains available after refreshing the page.
- **Responsive Design**: Adapts cleanly to mobile, tablet, and desktop screens using CSS Grid, Flexbox, and media queries.

---

## Technologies Used

- **HTML5** (semantic layout, accessible form labels, input types)
- **CSS3** (CSS Grid, Flexbox, hover/focus effects, media queries)
- **Vanilla JavaScript (ES6+)** (`let`/`const`, arrow functions, destructuring, template literals, `filter()`, `reduce()`, `forEach()`, DOM manipulation, `localStorage`)

---

## Folder / File Structure

```text
expense-tracker/
├── index.html                  # Page structure, summary cards, form, and transaction list
├── style.css                   # Styling, colors, Grid/Flexbox layouts, and responsive rules
├── script.js                   # Dynamic form logic, validation, calculations, filtering, localStorage
├── screenshots/
│   └── dashboard.png           # Dashboard screenshot
└── README.md                   # Project documentation
```

---

## Project Screenshots

### Desktop Dashboard
![My Expense Tracker Dashboard](screenshots/dashboard.png)

---

## How to Run Locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/anshika-7102/expense_tracker.git
   ```
2. Open the `expense_tracker` folder on your computer.
3. Double-click **`index.html`** to open it in any web browser (Chrome, Edge, Firefox, etc.).
   - *(Optional)* If using VS Code, right-click `index.html` and choose **Open with Live Server**.

---

## How to Use the Application

1. **Select Type**: Choose **Income** or **Expense** from the **Type** dropdown.
2. **Fill Details**:
   - For **Income**, enter the **Income Source** (e.g., *Pocket Money*, *Scholarship*, *Stipend*), **Amount (₹)**, and **Date**.
   - For **Expense**, choose a **Category**, enter a **Description**, **Amount (₹)**, and **Date**.
3. **Add Transaction**: Click **Add Transaction** to update the summary cards and list immediately.
4. **Filter & Delete**: Use the **Filter** dropdown (`All`, `Income`, `Expense`) or click **Delete** next to any item.
5. **Refresh Safely**: Transactions are saved in your browser's `localStorage`, so refreshing keeps your entries intact.

---

## Publishing on GitHub Pages

1. Open your repository on GitHub (`https://github.com/anshika-7102/expense_tracker`) and click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment** -> **Source**, choose **Deploy from a branch**.
4. Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and refresh the **Pages** settings screen to see your live GitHub Pages URL.

---

## AI Assistance Note

AI assistance was used during this project for brainstorming ideas, generating starter code structure, debugging validation and DOM logic, and preparing beginner-friendly explanations.
