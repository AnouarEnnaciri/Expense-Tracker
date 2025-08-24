// -----------------------
// Element Selectors
// -----------------------
const form = document.querySelector("#exp-form");
const desc = document.querySelector("#desc");
const amount = document.querySelector("#amount");
const date = document.querySelector("#date");
const category = document.querySelector("#category");

const list = document.querySelector("#list");
const totalEl = document.querySelector("#total");
const countEl = document.querySelector("#count");

// -----------------------
// State
// -----------------------
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// -----------------------
// Utilities
// -----------------------
const save = () => localStorage.setItem("expenses", JSON.stringify(expenses));

function render() {
  list.innerHTML = "";

  // Render each expense
  expenses.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.desc}</span>
      <span class="amount">${item.amount.toFixed(2)} MAD</span>
      <span>${item.category} • ${item.date}</span>
      <button class="delete" data-id="${item.id}">✖</button>
    `;
    list.appendChild(li);
  });

  // Update summary
  const sum = expenses.reduce((acc, e) => acc + e.amount, 0);
  totalEl.textContent = `${sum.toFixed(2)} MAD`;
  countEl.textContent = `${expenses.length} item(s)`;

  save();
}

// -----------------------
// Set Default Date
// -----------------------
(function initDefaults() {
  const today = new Date().toISOString().slice(0, 10);
  date.value = today;
})();

// -----------------------
// Add Expense
// -----------------------
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const d = desc.value.trim();
  const a = parseFloat(amount.value);

  if (!d || isNaN(a) || a < 0) return;

  expenses.push({
    id: crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now() + Math.random()),
    desc: d,
    amount: a,
    date: date.value || new Date().toISOString().slice(0, 10),
    category: category.value,
    createdAt: Date.now(),
  });

  desc.value = "";
  amount.value = "";

  render();
});

// -----------------------
// Delete Expense
// -----------------------
list.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete")) return;

  const id = e.target.dataset.id;
  expenses = expenses.filter((x) => x.id !== id);

  render();
});

// -----------------------
// Initial Render
// -----------------------
render();
