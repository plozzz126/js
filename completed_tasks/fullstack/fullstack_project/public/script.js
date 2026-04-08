const TOKEN_KEY = "fullstack_token";

function setMessage(text, isError = false) {
  const message = document.getElementById("message");
  if (!message) return;
  message.textContent = text;
  message.style.color = isError ? "#dc2626" : "#2563eb";
}

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function api(url, options = {}) {
  const response = await fetch(url, options);
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new Error(data.error || `HTTP ${response.status}`);
  }
  return data;
}

async function handleRegister() {
  const form = document.getElementById("registerForm");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const user = await api("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      setMessage(`Пользователь ${user.username} зарегистрирован.`);
      form.reset();
    } catch (error) {
      setMessage(error.message, true);
    }
  });
}

async function handleLogin() {
  const form = document.getElementById("loginForm");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const result = await api("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      setToken(result.token);
      setMessage("Вход успешный. Токен сохранен в localStorage.");
      form.reset();
    } catch (error) {
      setMessage(error.message, true);
    }
  });
}

async function loadProfile() {
  const meBox = document.getElementById("meBox");
  if (!meBox) return;

  try {
    const me = await api("/auth/me", { headers: authHeaders() });
    meBox.innerHTML = `
      <p><strong>ID:</strong> ${me.id}</p>
      <p><strong>Username:</strong> ${me.username}</p>
      <p><strong>Email:</strong> ${me.email}</p>
      <p><strong>Role:</strong> ${me.role}</p>
      <p><strong>Avatar:</strong> ${me.avatar ? `<a href="${me.avatar}" target="_blank">${me.avatar}</a>` : "нет"}</p>
    `;
  } catch (error) {
    meBox.textContent = "Не удалось загрузить профиль. Сначала выполните вход.";
    setMessage(error.message, true);
  }
}

function handleProfileUpdate() {
  const form = document.getElementById("profileForm");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    for (const [key, value] of Array.from(formData.entries())) {
      if (typeof value === "string" && !value.trim()) {
        formData.delete(key);
      }
    }

    try {
      const updated = await api("/auth/me", {
        method: "PUT",
        headers: authHeaders(),
        body: formData
      });
      setMessage(`Профиль обновлен: ${updated.username}`);
      form.reset();
      loadProfile();
    } catch (error) {
      setMessage(error.message, true);
    }
  });
}

function renderItems(items) {
  const box = document.getElementById("itemsBox");
  if (!box) return;

  box.innerHTML = "";
  if (!items.length) {
    box.innerHTML = "<p class='card'>Пока нет item-ов.</p>";
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "item";
    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.description || "-"}</p>
      <p>Создан: ${new Date(item.created_at).toLocaleString("ru-RU")}</p>
      ${item.image ? `<p>Image: <a href="${item.image}" target="_blank">${item.image}</a></p>` : ""}
      <div class="row">
        <button data-action="edit" data-id="${item.id}">Редактировать</button>
        <button data-action="delete" data-id="${item.id}" class="danger">Удалить</button>
      </div>
    `;
    box.appendChild(card);
  });
}

async function loadItems() {
  try {
    const items = await api("/items");
    renderItems(items);
  } catch (error) {
    setMessage(error.message, true);
  }
}

function handleCreateItem() {
  const form = document.getElementById("itemForm");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      await api("/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders()
        },
        body: JSON.stringify(payload)
      });
      setMessage("Item создан.");
      form.reset();
      loadItems();
    } catch (error) {
      setMessage(error.message, true);
    }
  });
}

function handleItemsActions() {
  const box = document.getElementById("itemsBox");
  box?.addEventListener("click", async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;

    const id = Number(target.dataset.id);
    const action = target.dataset.action;

    try {
      if (action === "delete") {
        await api(`/items/${id}`, {
          method: "DELETE",
          headers: authHeaders()
        });
        setMessage(`Item ${id} удален.`);
        loadItems();
      }

      if (action === "edit") {
        const title = prompt("Новый title:");
        if (!title) return;

        const description = prompt("Новый description:") || "";
        await api(`/items/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...authHeaders()
          },
          body: JSON.stringify({ title, description })
        });
        setMessage(`Item ${id} обновлен.`);
        loadItems();
      }
    } catch (error) {
      setMessage(error.message, true);
    }
  });
}

function boot() {
  const page = document.body.dataset.page;

  if (page === "register") handleRegister();
  if (page === "login") handleLogin();

  if (page === "profile") {
    loadProfile();
    handleProfileUpdate();
  }

  if (page === "items") {
    loadItems();
    handleCreateItem();
    handleItemsActions();
  }
}

boot();
