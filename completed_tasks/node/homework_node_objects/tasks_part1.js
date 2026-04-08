// Часть 1 (пункты 1-5): объекты и массивы объектов

// 1) Объект пользователя + formatted()
const user = {
  id: 1,
  name: "Dias",
  age: 20,
  city: "Astana",
  formatted() {
    return `${this.name}, ${this.age} лет, город: ${this.city}`;
  }
};

// 2) Массив товаров: вывод только дешевых
const products = [
  { id: 1, title: "Phone", price: 180000 },
  { id: 2, title: "Cable", price: 1800 },
  { id: 3, title: "Mouse", price: 9000 }
];

// 3) Работа с вложенным объектом
const profile = {
  username: "aruzhan",
  settings: {
    theme: "light",
    language: "ru"
  }
};
profile.settings.theme = "dark";

// 4) Поиск пользователя по id
const users = [
  { id: 1, name: "Dias", age: 20 },
  { id: 2, name: "Aruzhan", age: 19 },
  { id: 3, name: "Madina", age: 21 }
];
const foundUser = users.find((u) => u.id === 2);

// 5) Средний возраст
const averageAge = users.reduce((sum, u) => sum + u.age, 0) / users.length;

console.log("1) formatted:", user.formatted());
console.log("2) дешевые товары:", products.filter((p) => p.price < 10000));
console.log("3) вложенный объект:", profile);
console.log("4) найденный пользователь:", foundUser);
console.log("5) средний возраст:", averageAge.toFixed(2));
