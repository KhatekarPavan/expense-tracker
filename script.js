const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");
const categorySelect = document.getElementById("category");
const dateInput = document.getElementById("date");
const addBtn = document.getElementById("add-btn");
const transactionList = document.getElementById("transaction-list");

const balanceEl = document.getElementById("balance");
const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");

const filterCategory = document.getElementById("filter-category");
const themeToggle = document.getElementById("theme-toggle");

let transactions =
  JSON.parse(localStorage.getItem("expense_data")) || [];

addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeSelect.value;
  const category = categorySelect.value;
  const date = dateInput.value;

  if (!title || amount <= 0 || !date) {
    alert("Please enter valid data");
    return;
  }

  transactions.push({
    id: Date.now(),
    title,
    amount,
    type,
    category,
    date,
  });

  saveAndRender();
  clearForm();
});

function saveAndRender() {
  localStorage.setItem("expense_data", JSON.stringify(transactions));
  renderTransactions(filterCategory.value);
  updateSummary();
}

function renderTransactions(filter = "all") {
  transactionList.innerHTML = "";

  transactions
    .filter(t => {
      if (filter === "all") return true;
      if (filter === "income" || filter === "expense") return t.type === filter;
      return t.category === filter;
    })
    .forEach(t => {
      const li = document.createElement("li");
      li.className = "transaction-item";

      li.innerHTML = `
        <span>${t.title} (${t.category})</span>
        <span class="transaction-amount ${t.type}">
          ${t.type === "income" ? "+" : "-"}₹${t.amount}
        </span>
      `;

      transactionList.appendChild(li);
    });
}

function updateSummary() {
  let income = 0, expense = 0;

  transactions.forEach(t =>
    t.type === "income" ? income += t.amount : expense += t.amount
  );

  totalIncomeEl.textContent = "₹" + income;
  totalExpenseEl.textContent = "₹" + expense;
  balanceEl.textContent = "₹" + (income - expense);
}

function clearForm() {
  titleInput.value = "";
  amountInput.value = "";
}

filterCategory.addEventListener("change", () => {
  renderTransactions(filterCategory.value);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

dateInput.value = new Date().toISOString().split("T")[0];

renderTransactions();
updateSummary();
