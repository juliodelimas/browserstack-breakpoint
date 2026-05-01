const authService = require("../services/authService");

const register = (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email and password are required" });
    }

    const result = authService.register({ name, email, password });
    return res.status(201).json(result);
  } catch (error) {
    return next(error);
  }
};

const login = (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const result = authService.login({ email, password });
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  register,
  login,
};
