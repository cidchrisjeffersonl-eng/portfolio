const STORAGE_KEY = "pocket-ledger-preview-v1";
const form = document.querySelector("#entry-form");
const formMessage = document.querySelector("#form-message");
const transactionList = document.querySelector("#transaction-list");
const emptyState = document.querySelector("#empty-state");
const dateInput = document.querySelector("#date");
const currency = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

dateInput.value = new Date().toLocaleDateString("en-CA");
document.querySelector("#current-month").textContent =
  new Intl.DateTimeFormat("en-PH", { month: "long", year: "numeric" }).format(new Date());

let entries;
try {
  entries = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  if (!Array.isArray(entries)) throw new TypeError("Stored transaction data is invalid.");
} catch {
  entries = [];
  formMessage.textContent = "Could not read saved entries. Clear this preview’s browser storage to continue.";
  form.querySelector("button[type=submit]").disabled = true;
}

function renderEntries() {
  const now = new Date();
  const monthEntries = entries.filter((entry) => {
    const date = new Date(`${entry.date}T00:00:00`);
    return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
  });
  const income = monthEntries
    .filter((entry) => entry.kind === "income")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const expenses = monthEntries
    .filter((entry) => entry.kind === "expense")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const balance = entries.reduce(
    (sum, entry) => sum + (entry.kind === "income" ? entry.amount : -entry.amount),
    0,
  );

  document.querySelector("#total-balance").textContent = currency.format(balance);
  document.querySelector("#monthly-income").textContent = currency.format(income);
  document.querySelector("#monthly-expenses").textContent = currency.format(expenses);
  document.querySelector("#record-count").textContent =
    `${String(entries.length).padStart(2, "0")} RECORDS`;
  transactionList.replaceChildren();
  emptyState.hidden = entries.length > 0;

  for (const entry of [...entries].sort((a, b) => b.date.localeCompare(a.date))) {
    const isIncome = entry.kind === "income";
    const row = document.createElement("article");
    row.className = "transaction-row";

    const sign = document.createElement("span");
    sign.className = `transaction-sign ${entry.kind}`;
    sign.setAttribute("aria-hidden", "true");
    sign.textContent = isIncome ? "+" : "−";

    const description = document.createElement("div");
    description.className = "transaction-description";
    const title = document.createElement("strong");
    title.textContent = entry.description;
    const details = document.createElement("span");
    details.textContent = `${entry.category} · ${new Intl.DateTimeFormat("en-PH", {
      dateStyle: "medium",
    }).format(new Date(`${entry.date}T00:00:00`))}`;
    description.append(title, details);

    const amount = document.createElement("strong");
    amount.className = `transaction-amount${isIncome ? " income" : ""}`;
    amount.textContent = `${isIncome ? "+" : "−"}${currency.format(entry.amount)}`;

    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${entry.description}`);
    remove.addEventListener("click", () => {
      persistEntries(entries.filter((item) => item.id !== entry.id));
    });

    row.append(sign, description, amount, remove);
    transactionList.append(row);
  }
}

function persistEntries(nextEntries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
    entries = nextEntries;
    formMessage.textContent = "";
    renderEntries();
    return true;
  } catch {
    formMessage.textContent = "Could not save this entry in browser storage.";
    return false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const amount = Number(data.get("amount"));
  if (!Number.isFinite(amount) || amount <= 0) {
    formMessage.textContent = "Enter an amount greater than zero.";
    return;
  }

  const entry = {
    id: crypto.randomUUID(),
    description: String(data.get("description")).trim(),
    amount,
    category: String(data.get("category")).trim(),
    date: String(data.get("date")),
    kind: String(data.get("kind")),
  };
  if (!entry.description || !entry.category) {
    formMessage.textContent = "Description and category cannot be empty.";
    return;
  }
  if (!persistEntries([...entries, entry])) return;
  form.reset();
  dateInput.value = new Date().toLocaleDateString("en-CA");
});

renderEntries();
