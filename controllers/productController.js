let products = require('../models/productModel');

// CREATE
exports.createProduct = (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || !price || !stock) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    stock
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created",
    data: newProduct
  });
};

exports.getProducts = (req, res) => {
  res.json(products);
};

exports.getProductById = (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

exports.updateProduct = (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.name = req.body.name || product.name;
  product.price = req.body.price || product.price;
  product.stock = req.body.stock || product.stock;

  res.json({
    message: "Product updated",
    data: product
  });
};

exports.deleteProduct = (req, res) => {
  products = products.filter(p => p.id != req.params.id);

  res.json({ message: "Product deleted" });
};