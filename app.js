require("dotenv").config();
const express = require("express");
const app = express();
const ConnecDb = require("./config/db");
const connectDB = require("./config/db");
app.use("/uploads", express.static("uploads"));

// buat connectsi database

connectDB();
app.use(express.json());

const CategoryRoutes = require("./route/RCategory");
const ProductRoutes = require("./route/RcProduct");
const transaksiRouter = require("./route/RTransaksi");
app.use("/category", CategoryRoutes);
app.use("/product", ProductRoutes);
app.use("/transaksi", transaksiRouter);

app.get("/", (req, res) => {
  res.send("api success ranning");
});
// 69b8e209f95cca53c42a8d2e

app.listen(process.env.PORT || 3000, () => {
  console.log("server running");
});
