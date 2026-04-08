// Задание 14: Books API (без Express)
const http = require("http");
const fs = require("fs/promises");
const path = require("path");

const PORT = process.env.PORT || 5000;
const booksFile = path.join(__dirname, "books.json");

async function readBooks() {
  const raw = await fs.readFile(booksFile, "utf8");
  return JSON.parse(raw);
}

async function writeBooks(books) {
  await fs.writeFile(booksFile, JSON.stringify(books, null, 2), "utf8");
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
}

function collectBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const { pathname } = parsedUrl;

  if (req.method === "GET" && pathname === "/books") {
    const books = await readBooks();
    return sendJson(res, 200, books);
  }

  if (req.method === "POST" && pathname === "/books") {
    try {
      const raw = await collectBody(req);
      const payload = JSON.parse(raw || "{}");
      const books = await readBooks();
      const book = {
        id: books.length ? books[books.length - 1].id + 1 : 1,
        title: payload.title || "Untitled"
      };
      books.push(book);
      await writeBooks(books);
      return sendJson(res, 201, book);
    } catch {
      return sendJson(res, 400, { error: "Невалидный JSON" });
    }
  }

  if (req.method === "DELETE" && pathname.startsWith("/books/")) {
    const id = Number(pathname.split("/")[2]);
    if (!Number.isFinite(id)) {
      return sendJson(res, 400, { error: "Неверный id" });
    }

    const books = await readBooks();
    const next = books.filter((book) => book.id !== id);

    if (next.length === books.length) {
      return sendJson(res, 404, { error: "Книга не найдена" });
    }

    await writeBooks(next);
    return sendJson(res, 200, { message: `Книга ${id} удалена` });
  }

  return sendJson(res, 404, { error: "Маршрут не найден" });
});

server.listen(PORT, () => {
  console.log(`Books API started: http://localhost:${PORT}`);
});
