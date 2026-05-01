const bcrypt = require("bcryptjs");
const userModel = require("../models/userModel");
const tokenService = require("./tokenService");

const register = ({ name, email, password }) => {
  const existingUser = userModel.findByEmail(email);
  if (existingUser) {
    const error = new Error("User already exists");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const newUser = userModel.create({ name, email, passwordHash });

  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
  };
};

const login = ({ email, password }) => {
  const user = userModel.findByEmail(email);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const token = tokenService.generateToken({
    userId: user.id,
    email: user.email,
  });

  return { token };
};

module.exports = {
  register,
  login,
};
