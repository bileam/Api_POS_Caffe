require("dotenv").config();
const express = require("express");
const app = express();
const ConnecDb = require("./config/db");
const connectDB = require("./config/db");

// buat connectsi database

connectDB();
app.use(express.json());

const CategoryRoutes = require("./route/RCategory");
const ProductRoutes = require("./route/RcProduct");
app.use("/category", CategoryRoutes);
app.use("/product", ProductRoutes);

app.get("/", (req, res) => {
  res.send("api success ranning");
});
// 69b8e209f95cca53c42a8d2e

app.listen("/", () => {
  console.log(`server running on port ${process.env.PORT}`);
});
