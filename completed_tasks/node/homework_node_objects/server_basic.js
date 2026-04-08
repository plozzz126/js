// Задания 12-13: HTTP сервер + мини-API /products
const http = require("http");

const PORT = process.env.PORT || 4000;

let products = [
  { id: 1, title: "Phone", price: 150000 },
  { id: 2, title: "Laptop", price: 550000 }
];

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
  const { method, url } = req;

  if (method === "GET" && url === "/") {
    return sendJson(res, 200, { message: "Главная страница" });
  }

  if (method === "GET" && url === "/about") {
    return sendJson(res, 200, { message: "Страница About" });
  }

  if (method === "GET" && url === "/time") {
    return sendJson(res, 200, { time: new Date().toISOString() });
  }

  if (method === "GET" && url === "/products") {
    return sendJson(res, 200, products);
  }

  if (method === "POST" && url === "/products") {
    try {
      const raw = await collectBody(req);
      const payload = JSON.parse(raw || "{}");
      const next = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        title: payload.title || "Untitled",
        price: Number(payload.price) || 0
      };
      products.push(next);
      return sendJson(res, 201, next);
    } catch (error) {
      return sendJson(res, 400, { error: "Невалидный JSON" });
    }
  }

  return sendJson(res, 404, { error: "Маршрут не найден" });
});

server.listen(PORT, () => {
  console.log(`Basic server started: http://localhost:${PORT}`);
});
