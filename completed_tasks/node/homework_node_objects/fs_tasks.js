// Задания 9-11: работа с FS
const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "users.json");

function writeInitialUsers() {
  const users = [
    { id: 1, name: "Dias", age: 20 },
    { id: 2, name: "Aruzhan", age: 19 },
    { id: 3, name: "Madina", age: 21 }
  ];
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf8");
  console.log("9) users.json создан/обновлен.");
}

function readAndPrintNames() {
  const raw = fs.readFileSync(usersFile, "utf8");
  const users = JSON.parse(raw);
  console.log("10) Имена:", users.map((u) => u.name).join(", "));
}

function incrementAgeAndSave() {
  const raw = fs.readFileSync(usersFile, "utf8");
  const users = JSON.parse(raw).map((u) => ({ ...u, age: u.age + 1 }));
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf8");
  console.log("11) Возраст всех пользователей увеличен на 1 и сохранен.");
}

writeInitialUsers();
readAndPrintNames();
incrementAgeAndSave();
