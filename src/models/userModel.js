const bcrypt = require("bcryptjs");

const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    passwordHash: bcrypt.hashSync("alice123", 10),
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    passwordHash: bcrypt.hashSync("bob123", 10),
  },
  {
    id: 3,
    name: "Carol Williams",
    email: "carol@example.com",
    passwordHash: bcrypt.hashSync("carol123", 10),
  },
];

const findByEmail = (email) => users.find((user) => user.email === email);

const create = ({ name, email, passwordHash }) => {
  const nextId = users.length ? users[users.length - 1].id + 1 : 1;
  const newUser = { id: nextId, name, email, passwordHash };
  users.push(newUser);
  return newUser;
};

const getAll = () => users;

module.exports = {
  findByEmail,
  create,
  getAll,
};
