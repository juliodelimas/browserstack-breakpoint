const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Headphones", price: 150 },
  { id: 3, name: "Mouse", price: 50 },
];

const findById = (id) => products.find((product) => product.id === id);

const getAll = () => products;

module.exports = {
  findById,
  getAll,
};
