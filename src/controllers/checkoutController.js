const checkoutService = require("../services/checkoutService");

const checkout = (req, res, next) => {
  try {
    const { items, paymentMethod } = req.body;
    const result = checkoutService.computeCheckout({ items, paymentMethod });
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  checkout,
};
