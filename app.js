require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const app = express();
//middleware
app.use(express.json());
app.use(morgan("combined"));
app.use(require("./src/middlewares/app.middleware"));
app.use("/products", require("./src/routes/product.routes"));

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log("Server is running successfully on port:", PORT);
});
