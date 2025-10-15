const products = require("../models/product");
const productValidation = (req, res, next) => {
  const productId = req.params.id;
  const productIndex = products.findIndex((ele) => ele.id == productId);
  if (productIndex == -1) {
    return res.status(404).json("product not found");
  }
  next();
};
module.exports = productValidation;
