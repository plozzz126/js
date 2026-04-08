const BASE_URL = "https://dummyjson.com/users";

const usersContainer = document.getElementById("users");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");

function setState(type, message) {
  usersContainer.innerHTML = `<div class="${type}">${message}</div>`;
}

function renderUsers(users) {
  usersContainer.innerHTML = "";

  if (!users.length) {
    setState("empty", "Пользователь не найден 😔");
    return;
  }

  users.forEach((u) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${u.image}" alt="${u.firstName}" />
      <h3>${u.firstName} ${u.lastName}</h3>
      <p>Возраст: ${u.age}</p>
      <p>Город: ${u.address?.city ?? "-"}</p>
      <p>📧 ${u.email}</p>
      <button class="details" data-id="${u.id}">Подробнее</button>
    `;
    usersContainer.appendChild(card);
  });
}

function renderUserDetails(u) {
  usersContainer.innerHTML = `
    <article class="card">
      <img src="${u.image}" alt="${u.firstName}" />
      <h3>${u.firstName} ${u.lastName}</h3>
      <p>Возраст: ${u.age}</p>
      <p>Город: ${u.address.city}</p>
      <p>Улица: ${u.address.address}</p>
      <p>Компания: ${u.company.name}</p>
      <p>Профессия: ${u.company.title}</p>
      <p>📧 ${u.email}</p>
      <button id="backBtn" class="secondary">Назад к списку</button>
    </article>
  `;

  document.getElementById("backBtn")?.addEventListener("click", loadUsers);
}

async function requestJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

async function loadUsers() {
  setState("loading", "⏳ Загрузка...");
  try {
    const data = await requestJson(BASE_URL);
    renderUsers(data.users || []);
  } catch {
    setState("error", "Ошибка загрузки данных.");
  }
}

async function viewUser(id) {
  setState("loading", "Загрузка профиля...");
  try {
    const user = await requestJson(`${BASE_URL}/${id}`);
    renderUserDetails(user);
  } catch {
    setState("error", "Не удалось получить детали пользователя.");
  }
}

async function searchUsers() {
  const q = searchInput.value.trim();
  if (!q) {
    loadUsers();
    return;
  }

  setState("loading", "Поиск...");
  try {
    const data = await requestJson(`${BASE_URL}/search?q=${encodeURIComponent(q)}`);
    renderUsers(data.users || []);
  } catch {
    setState("error", "Ошибка поиска.");
  }
}

async function filterByGender(gender) {
  setState("loading", "Фильтрация...");
  try {
    const data = await requestJson(
      `${BASE_URL}/filter?key=gender&value=${encodeURIComponent(gender)}`
    );
    renderUsers(data.users || []);
  } catch {
    setState("error", "Ошибка фильтрации.");
  }
}

usersContainer.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const id = target.dataset.id;
  if (!id) return;
  viewUser(id);
});

searchBtn.addEventListener("click", searchUsers);
resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  loadUsers();
});

document.querySelectorAll("[data-gender]").forEach((btn) => {
  btn.addEventListener("click", () => filterByGender(btn.dataset.gender));
});

loadUsers();
