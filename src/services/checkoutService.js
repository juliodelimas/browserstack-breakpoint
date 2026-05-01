const productModel = require("../models/productModel");

const ALLOWED_PAYMENT_METHODS = ["cash", "credit_card"];

const computeCheckout = ({ items, paymentMethod }) => {
  if (!ALLOWED_PAYMENT_METHODS.includes(paymentMethod)) {
    const error = new Error("Payment method must be cash or credit_card");
    error.statusCode = 400;
    throw error;
  }

  if (!Array.isArray(items) || items.length === 0) {
    const error = new Error("Items are required");
    error.statusCode = 400;
    throw error;
  }

  const detailedItems = items.map((item) => {
    const productId = Number(item.productId);
    const quantity = Number(item.quantity);

    if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity <= 0) {
      const error = new Error("Each item must have a valid productId and quantity > 0");
      error.statusCode = 400;
      throw error;
    }

    const product = productModel.findById(productId);
    if (!product) {
      const error = new Error(`Product with id ${productId} not found`);
      error.statusCode = 404;
      throw error;
    }

    return {
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
      total: product.price * quantity,
    };
  });

  const subtotal = detailedItems.reduce((sum, item) => sum + item.total, 0);
  const discount = paymentMethod === "cash" ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return {
    items: detailedItems,
    paymentMethod,
    subtotal,
    discount,
    total,
  };
};

module.exports = {
  computeCheckout,
};
