const users = [
  { id: 1, name: "Dias" },
  { id: 2, name: "Aruzhan" }
];

function getAll() {
  return [...users];
}

function addUser(user) {
  users.push(user);
  return getAll();
}

function removeUser(id) {
  const index = users.findIndex((u) => u.id === id);
  if (index >= 0) {
    users.splice(index, 1);
  }
  return getAll();
}

module.exports = { getAll, addUser, removeUser };
