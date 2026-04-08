const VISITS_KEY = "hw_visits";
const QUOTE_KEY = "hw_quote";
const NOTES_KEY = "hw_notes";
const THEME_KEY = "hw_theme";

const visitsEl = document.getElementById("visits");
const quoteInput = document.getElementById("quoteInput");
const quoteText = document.getElementById("quoteText");
const saveQuoteBtn = document.getElementById("saveQuoteBtn");
const clearQuoteBtn = document.getElementById("clearQuoteBtn");
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesList = document.getElementById("notesList");

function safeParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function updateVisits() {
  const current = Number(localStorage.getItem(VISITS_KEY) || 0) + 1;
  localStorage.setItem(VISITS_KEY, String(current));
  visitsEl.textContent = `Вы открывали эту страницу ${current} раз.`;
}

function loadQuote() {
  const quote = localStorage.getItem(QUOTE_KEY);
  quoteText.textContent = quote ? `Твоя цитата: ${quote}` : "Цитата пока не сохранена.";
  quoteInput.value = quote || "";
}

function saveQuote() {
  const value = quoteInput.value.trim();
  if (!value) return;
  localStorage.setItem(QUOTE_KEY, value);
  loadQuote();
}

function clearQuote() {
  localStorage.removeItem(QUOTE_KEY);
  loadQuote();
}

function getNotes() {
  return safeParse(localStorage.getItem(NOTES_KEY), []);
}

function setNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = getNotes();
  notesList.innerHTML = "";

  if (notes.length === 0) {
    notesList.innerHTML = "<li class='value'>Заметок пока нет.</li>";
    return;
  }

  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.className = "note-item";
    li.innerHTML = `
      <span>${note}</span>
      <button data-index="${index}">Удалить</button>
    `;
    notesList.appendChild(li);
  });
}

function addNote() {
  const text = noteInput.value.trim();
  if (!text) return;

  const notes = getNotes();
  notes.push(text);
  setNotes(notes);

  noteInput.value = "";
  renderNotes();
}

function removeNote(index) {
  const notes = getNotes();
  notes.splice(index, 1);
  setNotes(notes);
  renderNotes();
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_KEY, theme);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(saved);
}

saveQuoteBtn.addEventListener("click", saveQuote);
clearQuoteBtn.addEventListener("click", clearQuote);
addNoteBtn.addEventListener("click", addNote);

notesList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const index = Number(target.dataset.index);
  removeNote(index);
});

document.querySelectorAll("[data-theme]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
});

updateVisits();
loadQuote();
renderNotes();
initTheme();
