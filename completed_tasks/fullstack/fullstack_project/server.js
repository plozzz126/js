require("dotenv").config();
const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const { query } = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadsDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname) || ".bin";
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  }
});
const upload = multer({ storage });

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadsDir));
app.use(express.static(path.join(__dirname, "public")));

function createToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function auth(req, res, next) {
  const raw = req.headers.authorization || "";
  const token = raw.startsWith("Bearer ") ? raw.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Требуется токен" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: "Неверный токен" });
  }
}

// ---------- AUTH ----------
app.post("/auth/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: "username, email и password обязательны" });
    }

    const exists = await query("SELECT id FROM users WHERE email = $1", [email]);
    if (exists.rows.length) {
      return res.status(409).json({ error: "Пользователь с таким email уже существует" });
    }

    const hash = await bcrypt.hash(password, 10);
    const created = await query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email, role, avatar",
      [username, email, hash]
    );

    return res.status(201).json(created.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Ошибка регистрации", details: error.message });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "email и password обязательны" });
    }

    const userRes = await query("SELECT * FROM users WHERE email = $1", [email]);
    const user = userRes.rows[0];
    if (!user) {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }

    const token = createToken(user);
    return res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      }
    });
  } catch (error) {
    return res.status(500).json({ error: "Ошибка входа", details: error.message });
  }
});

app.get("/auth/me", auth, async (req, res) => {
  try {
    const me = await query(
      "SELECT id, username, email, avatar, role FROM users WHERE id = $1",
      [req.user.id]
    );

    if (!me.rows.length) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    return res.json(me.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Ошибка получения профиля", details: error.message });
  }
});

app.put("/auth/me", auth, upload.single("avatar"), async (req, res) => {
  try {
    const fields = [];
    const values = [];
    let idx = 1;

    if (req.body.username) {
      fields.push(`username = $${idx++}`);
      values.push(req.body.username);
    }

    if (req.body.email) {
      fields.push(`email = $${idx++}`);
      values.push(req.body.email);
    }

    if (req.body.password) {
      const hash = await bcrypt.hash(req.body.password, 10);
      fields.push(`password = $${idx++}`);
      values.push(hash);
    }

    if (req.file) {
      fields.push(`avatar = $${idx++}`);
      values.push(`/uploads/${req.file.filename}`);
    }

    if (!fields.length) {
      return res.status(400).json({ error: "Нет данных для обновления" });
    }

    values.push(req.user.id);

    const sql = `
      UPDATE users
      SET ${fields.join(", ")}
      WHERE id = $${idx}
      RETURNING id, username, email, avatar, role
    `;

    const updated = await query(sql, values);
    return res.json(updated.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Ошибка обновления профиля", details: error.message });
  }
});

// ---------- ITEMS CRUD ----------
app.get("/items", async (_, res) => {
  try {
    const list = await query("SELECT * FROM items ORDER BY created_at DESC");
    return res.json(list.rows);
  } catch (error) {
    return res.status(500).json({ error: "Ошибка получения items", details: error.message });
  }
});

app.get("/items/:id", async (req, res) => {
  try {
    const item = await query("SELECT * FROM items WHERE id = $1", [req.params.id]);
    if (!item.rows.length) {
      return res.status(404).json({ error: "Item не найден" });
    }
    return res.json(item.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Ошибка получения item", details: error.message });
  }
});

app.post("/items", auth, async (req, res) => {
  try {
    const { title, description, image } = req.body;
    if (!title) {
      return res.status(400).json({ error: "title обязателен" });
    }

    const created = await query(
      "INSERT INTO items (title, description, image) VALUES ($1, $2, $3) RETURNING *",
      [title, description || "", image || null]
    );

    return res.status(201).json(created.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Ошибка создания item", details: error.message });
  }
});

app.put("/items/:id", auth, async (req, res) => {
  try {
    const { title, description, image } = req.body;

    const updated = await query(
      `UPDATE items
       SET title = COALESCE($1, title),
           description = COALESCE($2, description),
           image = COALESCE($3, image)
       WHERE id = $4
       RETURNING *`,
      [title ?? null, description ?? null, image ?? null, req.params.id]
    );

    if (!updated.rows.length) {
      return res.status(404).json({ error: "Item не найден" });
    }

    return res.json(updated.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Ошибка обновления item", details: error.message });
  }
});

app.delete("/items/:id", auth, async (req, res) => {
  try {
    const deleted = await query("DELETE FROM items WHERE id = $1 RETURNING id", [req.params.id]);
    if (!deleted.rows.length) {
      return res.status(404).json({ error: "Item не найден" });
    }

    return res.json({ message: `Item ${req.params.id} удален` });
  } catch (error) {
    return res.status(500).json({ error: "Ошибка удаления item", details: error.message });
  }
});

app.get("/", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
