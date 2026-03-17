const express = require("express");
const router = express.Router();

const { AddProduct, get } = require("../Controller/CtProduct");

router.get("/get", get);
router.post("/add", AddProduct);

module.exports = router;
