const products = require("../models/product");
const fs = require("fs");
class ProductController {
  getallProduct(req, res) {
    res.status(200).json(products);
  }
  getproductbyId(req, res) {
    const productId = req.params.id;
    const product = products.find((ele) => ele.id == productId);
    if (!product) {
      return res.status(404).json("product not found");
    } else {
      return res.status(200).json(product);
    }
  }
  createNewProduct(req, res) {
    const newId = products[products.length - 1].id + 1;
    const { name, price, category, description } = req.body;
    const newProduct = {
      id: newId,
      name,
      price,
      category,
      description,
    };
    products.push(newProduct);
    return res.status(201).json(newProduct);
  }
  updateProduct(req, res) {
    const productId = req.params.id;
    const productIndex = products.findIndex((ele) => ele.id == productId);
    const { name, description, category, price } = req.body;
    const updatedProduct = {
      id: productId,
      name,
      price,
      category,
      description,
    };
    products[productIndex] = updatedProduct;
    return res.status(200).json(updatedProduct);
  }
  deleteProduct(req, res) {
    const productId = req.params.id;
    const productIndex = products.findIndex((ele) => ele.id == productId);
    const deletedProduct = products.splice(productIndex, 1)[0];
    return res.status(200).json(deletedProduct);
  }
  exportProducts(req, res) {
    const data = JSON.stringify(products);
    fs.writeFileSync("products.json", data, "utf-8");
    const downloadURL = `${req.protocol}://${req.get("host")}/products`;
    return res.status(200).json({ download: downloadURL });
  }
}
module.exports = new ProductController();
